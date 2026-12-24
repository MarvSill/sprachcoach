package ch.sprachcoach.app;

import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/**
 * Vorlesen über die Sprachausgabe des Handys.
 * Probiert der Reihe nach: Standard-Sprachdienst, Google-Sprachdienst, alle übrigen –
 * bis einer die gewünschte Sprache wirklich spricht. Sonst kommt eine klare Fehlermeldung zurück.
 * Alles läuft auf dem Haupt-Thread, deshalb braucht es keine Sperren.
 */
@CapacitorPlugin(name = "Vorlesen")
public class VorlesenPlugin extends Plugin {

    private static final String GOOGLE = "com.google.android.tts";
    private static final long INIT_TIMEOUT = 6000;
    private static final long START_TIMEOUT = 6000;

    private static class Engine {

        final String pkg; // "" = Standard-Sprachdienst des Handys
        TextToSpeech tts;
        boolean ready;
        final List<Runnable> waiting = new ArrayList<>();

        Engine(String pkg) {
            this.pkg = pkg;
        }
    }

    private static class Job {

        PluginCall call;
        String id;
        String text;
        Locale locale;
        float rate;
        List<String> todo;
        String current;
        boolean started;
        String error = "no_voice";
    }

    private final Handler main = new Handler(Looper.getMainLooper());
    private final Map<String, Engine> engines = new HashMap<>();
    private final Map<String, String> engineForLang = new HashMap<>();
    private Job job;
    private int counter = 0;

    @Override
    public void load() {
        main.post(() -> withEngine("", () -> {}));
    }

    @PluginMethod
    public void speak(PluginCall call) {
        main.post(() -> {
            cancelJob();
            Job j = new Job();
            j.call = call;
            j.text = call.getString("text", "");
            j.locale = Locale.forLanguageTag(call.getString("lang", "en-GB"));
            j.rate = call.getFloat("rate", 1f);
            job = j;
            // Zuerst den Standard-Dienst starten: nur er kann die übrigen Dienste auflisten.
            withEngine("", () -> {
                if (job != j) return;
                j.todo = candidates(j.locale);
                next(j);
            });
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        main.post(() -> {
            cancelJob();
            call.resolve();
        });
    }

    /** Öffnet die Stelle, an der man Stimmen laden kann: "voices", "settings" oder "google". */
    @PluginMethod
    public void openHelp(PluginCall call) {
        String what = call.getString("what", "settings");
        List<Intent> tries = new ArrayList<>();
        if ("voices".equals(what)) tries.add(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA).setPackage(GOOGLE));
        if ("google".equals(what)) {
            tries.add(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + GOOGLE)));
            tries.add(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + GOOGLE)));
        }
        tries.add(new Intent("com.android.settings.TTS_SETTINGS"));
        tries.add(new Intent(android.provider.Settings.ACTION_SETTINGS));
        for (Intent i : tries) {
            try {
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(i);
                resetEngines(); // danach neu suchen, vielleicht gibt es jetzt eine Stimme
                call.resolve();
                return;
            } catch (Exception ignored) {}
        }
        call.reject("Einstellungen nicht gefunden", "error");
    }

    // ---------- Sprachdienste ----------

    private void withEngine(String pkg, Runnable then) {
        Engine e = engines.get(pkg);
        if (e != null && e.waiting.isEmpty()) {
            then.run();
            return;
        }
        if (e != null) {
            e.waiting.add(then);
            return;
        }
        final Engine n = new Engine(pkg);
        engines.put(pkg, n);
        n.waiting.add(then);
        TextToSpeech.OnInitListener onInit = status ->
            main.post(() -> {
                n.ready = status == TextToSpeech.SUCCESS;
                if (n.ready) prepare(n);
                finishInit(n);
            });
        try {
            n.tts = pkg.isEmpty() ? new TextToSpeech(getContext(), onInit) : new TextToSpeech(getContext(), onInit, pkg);
        } catch (Exception ex) {
            main.post(() -> finishInit(n));
        }
        main.postDelayed(() -> finishInit(n), INIT_TIMEOUT);
    }

    private void finishInit(Engine e) {
        List<Runnable> list = new ArrayList<>(e.waiting);
        e.waiting.clear();
        for (Runnable r : list) r.run();
        // Nicht gestartet: beim nächsten Antippen neu versuchen statt für immer stumm zu bleiben.
        if (!e.ready && engines.get(e.pkg) == e) {
            engines.remove(e.pkg);
            shutdown(e);
        }
    }

    private void prepare(Engine e) {
        e.tts.setAudioAttributes(
            new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_MEDIA)
                .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                .build()
        );
        e.tts.setOnUtteranceProgressListener(
            new UtteranceProgressListener() {
                @Override
                public void onStart(String id) {
                    main.post(() -> {
                        if (job != null && id.equals(job.id)) job.started = true;
                    });
                }

                @Override
                public void onDone(String id) {
                    main.post(() -> done(id));
                }

                @Override
                public void onError(String id) {
                    main.post(() -> failed(id));
                }

                @Override
                public void onError(String id, int code) {
                    main.post(() -> failed(id));
                }
            }
        );
    }

    private List<String> candidates(Locale l) {
        List<String> out = new ArrayList<>();
        String known = engineForLang.get(l.toLanguageTag());
        if (known != null) out.add(known);
        if (!out.contains("")) out.add("");
        Engine def = engines.get("");
        String defPkg = null;
        List<String> others = new ArrayList<>();
        if (def != null && def.ready) {
            try {
                defPkg = def.tts.getDefaultEngine();
                for (TextToSpeech.EngineInfo i : def.tts.getEngines()) others.add(i.name);
            } catch (Exception ignored) {}
        }
        if (!GOOGLE.equals(defPkg) && !out.contains(GOOGLE)) out.add(GOOGLE);
        for (String p : others) if (!p.equals(defPkg) && !out.contains(p)) out.add(p);
        return out;
    }

    // ---------- Sprechen ----------

    private void next(Job j) {
        if (job != j) return;
        if (j.todo.isEmpty()) {
            job = null;
            engineForLang.remove(j.locale.toLanguageTag());
            j.call.reject("Vorlesen nicht möglich", j.error);
            return;
        }
        String pkg = j.todo.remove(0);
        withEngine(pkg, () -> {
            if (job != j) return;
            Engine e = engines.get(pkg);
            if (e == null || !e.ready || !trySpeak(j, e)) next(j);
        });
    }

    private boolean trySpeak(Job j, Engine e) {
        try {
            if (!chooseVoice(e.tts, j.locale)) return false;
            j.error = "failed"; // Stimme ist da, ab jetzt wäre es ein Fehler beim Sprechen
            e.tts.setSpeechRate(j.rate);
            e.tts.setPitch(1f);
            final String id = "v" + (++counter);
            j.id = id;
            j.current = e.pkg;
            j.started = false;
            if (e.tts.speak(j.text, TextToSpeech.QUEUE_FLUSH, new Bundle(), id) != TextToSpeech.SUCCESS) return false;
            main.postDelayed(
                () -> {
                    if (job == j && id.equals(j.id) && !j.started) failed(id);
                },
                START_TIMEOUT
            );
            return true;
        } catch (Exception ex) {
            return false;
        }
    }

    private boolean chooseVoice(TextToSpeech tts, Locale want) {
        int r = tts.setLanguage(want);
        if (r < TextToSpeech.LANG_AVAILABLE) r = tts.setLanguage(new Locale(want.getLanguage()));
        boolean langOk = r >= TextToSpeech.LANG_AVAILABLE;
        Voice now = null;
        Set<Voice> all = null;
        try {
            now = tts.getVoice();
            all = tts.getVoices();
        } catch (Exception ignored) {}
        if (langOk && (now == null || installed(now))) return true;
        // Gemeldete Stimme ist noch nicht geladen: andere Stimme derselben Sprache suchen, am liebsten offline.
        Voice best = null;
        int bestScore = -1;
        if (all != null) {
            for (Voice v : all) {
                if (v == null || v.getLocale() == null || !sameLanguage(v.getLocale(), want) || !installed(v)) continue;
                int s = (v.isNetworkConnectionRequired() ? 0 : 2) + (sameCountry(v.getLocale(), want) ? 1 : 0);
                if (s > bestScore) {
                    bestScore = s;
                    best = v;
                }
            }
        }
        if (best != null && tts.setVoice(best) == TextToSpeech.SUCCESS) return true;
        return langOk; // trotzdem versuchen; klappt es nicht, meldet der Dienst einen Fehler
    }

    private static boolean installed(Voice v) {
        Set<String> f = v.getFeatures();
        return f == null || !f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED);
    }

    // Manche Dienste melden dreistellige Kürzel (nld statt nl, GBR statt GB).
    private static boolean sameLanguage(Locale a, Locale b) {
        if (a.getLanguage().equalsIgnoreCase(b.getLanguage())) return true;
        try {
            return a.getISO3Language().equalsIgnoreCase(b.getISO3Language());
        } catch (Exception ex) {
            return false;
        }
    }

    private static boolean sameCountry(Locale a, Locale b) {
        if (a.getCountry().equalsIgnoreCase(b.getCountry())) return true;
        try {
            return a.getCountry().equalsIgnoreCase(b.getISO3Country());
        } catch (Exception ex) {
            return false;
        }
    }

    private void done(String id) {
        Job j = job;
        if (j == null || !id.equals(j.id)) return;
        job = null;
        engineForLang.put(j.locale.toLanguageTag(), j.current);
        JSObject ret = new JSObject();
        ret.put("muted", muted());
        j.call.resolve(ret);
    }

    private void failed(String id) {
        Job j = job;
        if (j == null || !id.equals(j.id)) return;
        j.id = null;
        stopEngine(j.current);
        next(j);
    }

    private void cancelJob() {
        Job j = job;
        job = null;
        if (j == null) return;
        if (j.current != null) stopEngine(j.current);
        j.call.resolve(); // unterbrochen ist kein Fehler
    }

    private void stopEngine(String pkg) {
        Engine e = engines.get(pkg);
        try {
            if (e != null && e.ready) e.tts.stop();
        } catch (Exception ignored) {}
    }

    private boolean muted() {
        AudioManager am = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        return am != null && am.getStreamVolume(AudioManager.STREAM_MUSIC) == 0;
    }

    private void shutdown(Engine e) {
        try {
            if (e.tts != null) e.tts.shutdown();
        } catch (Exception ignored) {}
    }

    private void resetEngines() {
        main.post(() -> {
            cancelJob();
            List<Engine> old = new ArrayList<>(engines.values());
            engines.clear();
            engineForLang.clear();
            for (Engine e : old) shutdown(e);
        });
    }

    @Override
    protected void handleOnDestroy() {
        resetEngines();
    }
}

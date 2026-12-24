// Nur in der Android-App geladen (siehe scripts/build-web.mjs).
// Anmeldung + Speichern über Supabase, Vorlesen über die Android-Sprachausgabe, Zurück-Taste.
(() => {
  'use strict';
  const cfg = window.SC_CONFIG || {};
  const Plugins = window.Capacitor?.Plugins || {};
  const TABLE = 'sprachcoach_progress';
  const SKIP = 'sprachcoach.skipLogin';
  // Ohne eingetragenes Supabase-Projekt: keine Anmeldung, alles bleibt auf dem Handy.
  const cloudOn = !!(cfg.url && cfg.anon && window.supabase);
  const sb = cloudOn ? window.supabase.createClient(cfg.url, cfg.anon, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'sprachcoach-auth' } }) : null;
  let user = null, resolved = false, resolveReady;
  const readyP = new Promise(r => { resolveReady = u => { if (!resolved) { resolved = true; r(u); } }; });

  const css = `
  #login{position:fixed;inset:0;z-index:100;background:var(--bg);overflow-y:auto;padding:calc(var(--sat) + 40px) 22px calc(var(--sab) + 30px)}
  #login .box{max-width:420px;margin:0 auto;display:grid;gap:14px}
  #login .logo{width:76px;height:76px;border-radius:22px;background:#2b5cff;display:grid;place-items:center;color:#fff;font-weight:800;font-size:30px;position:relative}
  #login .logo i{position:absolute;right:-8px;bottom:-8px;width:34px;height:34px;border-radius:12px;background:#f26300;border:4px solid var(--bg)}
  #login h1{font-size:32px;margin-top:8px}
  #login label{font-size:13px;font-weight:700;color:var(--mute);display:grid;gap:6px}
  #login input{min-height:54px;border-radius:14px;border:2px solid var(--line);background:var(--bg);padding:0 14px;font-size:17px;color:var(--ink)}
  #login input:focus{border-color:#2b5cff;outline:none}
  #login .tabs2{display:grid;grid-template-columns:1fr 1fr;background:var(--card);border-radius:14px;padding:4px}
  #login .tabs2 button{min-height:44px;border-radius:11px;font-weight:800}
  #login .tabs2 button.on{background:var(--bg);box-shadow:0 1px 4px rgba(0,0,0,.12)}
  #login .err{color:var(--bad);font-size:14px;font-weight:600;min-height:20px}
  #login .ok{color:var(--ok)}
  #login .skip{min-height:48px;color:var(--mute);font-weight:700;text-decoration:underline}`;

  function showLogin() {
    if (!cloudOn || document.getElementById('login')) return;
    if (!document.getElementById('loginCss')) { const s = document.createElement('style'); s.id = 'loginCss'; s.textContent = css; document.head.appendChild(s); }
    let mode = 'in';
    const el = document.createElement('div'); el.id = 'login';
    el.innerHTML = `<form class="box" id="loginForm" novalidate>
      <div class="logo">Aa<i></i></div>
      <h1>Sprachcoach</h1>
      <p class="mute">Englisch und Niederländisch lernen. Melde dich an, damit dein Fortschritt sicher gespeichert ist – auch auf einem neuen Handy.</p>
      <div class="tabs2"><button type="button" data-m="in" class="on">Anmelden</button><button type="button" data-m="up">Konto erstellen</button></div>
      <label>E-Mail<input id="lgMail" type="email" autocomplete="email" inputmode="email" required></label>
      <label>Passwort<input id="lgPw" type="password" autocomplete="current-password" minlength="6" required></label>
      <div class="err" id="lgErr" role="alert"></div>
      <button class="btn block" id="lgBtn" type="submit">Anmelden</button>
      <button class="skip" type="button" id="lgSkip">Ohne Konto weiter</button>
    </form>`;
    document.body.appendChild(el);
    const $ = id => document.getElementById(id);
    el.querySelectorAll('.tabs2 button').forEach(b => b.onclick = () => {
      mode = b.dataset.m; el.querySelectorAll('.tabs2 button').forEach(x => x.classList.toggle('on', x === b));
      $('lgBtn').textContent = mode === 'in' ? 'Anmelden' : 'Konto erstellen';
      $('lgPw').autocomplete = mode === 'in' ? 'current-password' : 'new-password'; $('lgErr').textContent = '';
    });
    $('lgSkip').onclick = () => { try { localStorage.setItem(SKIP, '1'); } catch (e) { } el.remove(); resolveReady(null); };
    $('loginForm').onsubmit = async e => {
      e.preventDefault();
      const email = $('lgMail').value.trim(), password = $('lgPw').value;
      const err = $('lgErr'); err.classList.remove('ok');
      if (!/^\S+@\S+\.\S+$/.test(email)) { err.textContent = 'Bitte eine gültige E-Mail eingeben.'; return; }
      if (password.length < 6) { err.textContent = 'Das Passwort braucht mindestens 6 Zeichen.'; return; }
      $('lgBtn').disabled = true; err.textContent = mode === 'in' ? 'Anmelden …' : 'Konto wird erstellt …';
      try {
        const r = mode === 'in' ? await sb.auth.signInWithPassword({ email, password }) : await sb.auth.signUp({ email, password });
        if (r.error) throw r.error;
        if (!r.data.session) { err.classList.add('ok'); err.textContent = 'Fast geschafft: Bestätige deine E-Mail über den Link im Postfach und melde dich dann an.'; $('lgBtn').disabled = false; return; }
        user = r.data.session.user;
        try { localStorage.removeItem(SKIP); } catch (e) { }
        el.remove();
        if (resolved) window.SCOnLogin?.(); else resolveReady(user);
      } catch (x) {
        const m = String(x?.message || x);
        err.textContent = /invalid login/i.test(m) ? 'E-Mail oder Passwort stimmt nicht.' : /already registered|already exists/i.test(m) ? 'Für diese E-Mail gibt es schon ein Konto – bitte anmelden.' : /network|fetch/i.test(m) ? 'Keine Internetverbindung.' : 'Das hat nicht geklappt: ' + m;
        $('lgBtn').disabled = false;
      }
    };
  }

  async function start() {
    if (!cloudOn) { resolveReady(null); return; }
    try { const { data } = await sb.auth.getSession(); user = data.session?.user || null; } catch (e) { user = null; }
    let skip = false; try { skip = !!localStorage.getItem(SKIP); } catch (e) { }
    if (user || skip) resolveReady(user); else showLogin();
  }
  sb?.auth.onAuthStateChange((_ev, session) => { user = session?.user || null; });

  // Vorlesen mit der Android-Sprachausgabe (VorlesenPlugin.java)
  const TTSP = Plugins.Vorlesen;
  let told = false, toldMuted = 0;
  // tapped = Knopf angetippt (nicht automatisch vorgelesen): dann bei Problemen immer Hilfe zeigen
  async function speak(text, langCode, rate, tapped) {
    try {
      if (!TTSP) throw { code: 'failed' };
      const r = await TTSP.speak({ text, lang: langCode, rate: rate || 1 });
      if (r && r.muted && (tapped || !toldMuted)) { toldMuted = 1; note('Medienlautstärke ist auf 0 – bitte lauter stellen'); }
    } catch (e) {
      if (!tapped && told) return;
      told = true;
      voiceHelp(langCode, e && e.code);
    }
  }
  let noteT;
  function note(t) {
    const el = document.getElementById('toast'); if (!el) return;
    el.textContent = t; el.classList.add('on'); clearTimeout(noteT); noteT = setTimeout(() => el.classList.remove('on'), 3500);
  }
  function voiceHelp(langCode, code) {
    if (document.getElementById('voiceHelp')) return;
    const name = /^nl/.test(langCode) ? 'niederländische' : 'englische';
    const el = document.createElement('div'); el.id = 'voiceHelp';
    el.style.cssText = 'position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.55);display:grid;place-items:center;padding:20px;overflow-y:auto';
    el.innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="vhT" style="background:var(--bg);color:var(--ink);border-radius:22px;padding:22px;max-width:420px;width:100%;display:grid;gap:12px">
      <h2 id="vhT">${code === 'no_voice' ? `Die ${name} Stimme fehlt` : 'Vorlesen hat nicht geklappt'}</h2>
      <p>${code === 'no_voice' ? `Dein Handy hat noch keine ${name} Stimme.` : `Die ${name} Stimme deines Handys antwortet nicht.`} So behebst du das:</p>
      <ol style="margin:0;padding-left:20px;display:grid;gap:6px"><li>„Stimme laden“ antippen und die Sprache herunterladen.</li><li>Geht das nicht: „Google-Sprachdienst holen“ installieren oder aktualisieren.</li><li>Zurück in die App und nochmals „Anhören“ drücken.</li></ol>
      <button class="btn block" data-w="voices">Stimme laden</button>
      <button class="btn ghost block" data-w="google">Google-Sprachdienst holen</button>
      <button class="btn line block" data-w="settings">Sprachausgabe-Einstellungen</button>
      <button class="btn ghost block" data-w="">Schliessen</button></div>`;
    el.onclick = e => {
      const b = e.target.closest('button');
      if (!b && e.target !== el) return;
      el.remove();
      if (b && b.dataset.w && TTSP) TTSP.openHelp({ what: b.dataset.w }).catch(() => { });
    };
    document.body.appendChild(el);
  }

  // Zuhören mit der Spracherkennung des Handys (für das Aussprache-Training).
  // Liefert bis zu 5 Vorschläge, was gesagt wurde. Fragt beim ersten Mal nach der Mikrofon-Erlaubnis.
  const SRP = Plugins.SpeechRecognition;
  async function hear(langCode, onListening) {
    if (!SRP) throw { code: 'unavailable' };
    const av = await SRP.available().catch(() => ({ available: false }));
    if (!av || !av.available) throw { code: 'unavailable' };
    let p = await SRP.checkPermissions().catch(() => ({}));
    if (p.speechRecognition !== 'granted') p = await SRP.requestPermissions().catch(() => ({}));
    if (p.speechRecognition !== 'granted') throw { code: 'not_granted' };
    if (onListening) onListening();
    try {
      const r = await SRP.start({ language: langCode, maxResults: 5, partialResults: false, popup: false });
      return ((r && r.matches) || []).map(String).filter(t => t.trim());
    } catch (e) {
      const m = String((e && (e.message || e.code)) || e || '');
      if (/no match|no speech|client side/i.test(m)) return [];
      if (/permission/i.test(m)) throw { code: 'not_granted' };
      if (/network|server/i.test(m)) throw { code: 'net' };
      if (/busy/i.test(m)) throw { code: 'busy' };
      throw { code: 'error' };
    }
  }
  // stop() des Plugins liefert nie eine Antwort – deshalb nicht darauf warten
  function stopHear() { try { const r = SRP && SRP.stop(); if (r && r.catch) r.catch(() => { }); } catch (e) { } }

  // Zurück-Taste
  Plugins.App?.addListener?.('backButton', () => {
    const vh = document.getElementById('voiceHelp'); if (vh) { vh.remove(); return; }
    if (document.getElementById('login')) { Plugins.App.minimizeApp?.(); return; }
    if (window.SCBack && window.SCBack()) return;
    Plugins.App.minimizeApp?.();
  });

  window.SCNative = {
    ready: () => readyP,
    canLogin: cloudOn,
    canHear: !!SRP,
    hear,
    stopHear,
    email: () => user?.email || '',
    async load() {
      const { data, error } = await sb.from(TABLE).select('profile,p_en,p_nl').eq('user_id', user.id).maybeSingle();
      if (error) throw error; return data;
    },
    async save(col, val) {
      if (!user) throw new Error('nicht angemeldet');
      const { error } = await sb.from(TABLE).upsert({ user_id: user.id, [col]: val, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
      if (error) throw error;
    },
    speak, stop: () => TTSP?.stop?.().catch(() => { }),
    showLogin,
    async logout() { try { await sb?.auth.signOut(); } catch (e) { } try { localStorage.removeItem(SKIP); } catch (e) { } },
  };
  start();
})();

/* Learning hub runtime: hash router, progress, and reusable lesson widgets.
   Views: #home (course map) and #lesson-<chapter>-<n> (e.g. #lesson-1-1). */
(function () {
  "use strict";
  var HUB = window.HUB;
  var KEY = "ac297p-hub-v1";
  var app = document.getElementById("app");

  /* ---------- progress (browser storage is a convenience; never required) ---------- */
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY) || "{}"); return { done: s.done || {}, quiz: s.quiz || {}, last: s.last || null, focus: !!s.focus }; }
    catch (e) { return { done: {}, quiz: {}, last: null, focus: false }; }
  }
  var state = load(), L=HUB.learn, dispose=null;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ } }
  function setDone(id, on) { if (on) state.done[id] = true; else delete state.done[id]; save(); updateProgress(); }

  function readyCount() { return HUB.order.filter(function (l) { return HUB.lessons[l.id]; }).length; }
  function doneCount() { return HUB.order.filter(function (l) { return state.done[l.id]; }).length; }
  function updateProgress() {
    var total = HUB.order.length, d = doneCount();
    var t = document.getElementById("prog-text"), f = document.getElementById("prog-fill");
    if (t) t.textContent = d + " / " + total + " lessons";
    if (f) f.style.width = (100 * d / total) + "%";
  }

  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- home ---------- */
  function renderHome() {
    document.title = "AC-297P Learning Hub";
    var next = HUB.order.find(function (l) { return HUB.lessons[l.id] && !state.done[l.id]; }) || HUB.order.find(function (l) { return HUB.lessons[l.id]; });
    var c = HUB.course;
    var h = '';
    h += '<header class="home-hero"><div class="wrap">';
    h += '<div><div class="eyebrow">' + esc(c.code) + ' · ' + esc(c.term) + '</div>';
    h += '<h1>' + esc(c.name) + '</h1>';
    h += '<p>Every reading module from the course, rebuilt with diagrams, worked examples you can play with, and a practice check at the end of each lesson.</p>';
    const last=HUB.order.find(l=>l.id===state.last);
    if(last) h+='<a class="btn" href="#lesson-'+last.id+'/resume">Resume '+last.num+' · '+esc(L.state.sections[last.id]||last.title)+' →</a> ';
    if (next && next!==last) h += '<a class="btn" href="#lesson-' + next.id + '">' + (state.done[next.id] ? "Review " : "Start ") + next.num + ' · ' + esc(next.title) + ' →</a>';
    h += '</div>';
    h += '<div class="ledger-card" aria-label="Your progress">';
    h += '<div class="row"><span>Lessons in the course</span><span>' + HUB.order.length + '</span></div>';
    h += '<div class="row"><span>Independent exercises solved</span><span>' + Object.values(L.state.labs).filter(v=>v.solo).length + '</span></div>';
    h += '<div class="row"><span>Marked complete</span><span>' + doneCount() + '</span></div>';
    h += '<div class="row total"><span>Still to go</span><span>' + (HUB.order.length - doneCount()) + '</span></div>';
    h += '</div></div></header>';

    h += '<main class="wrap units">'+L.nav();
    c.units.forEach(function (u, ui) {
      var ls = HUB.order.filter(function (l) { return l.unitIndex === ui; });
      var nd = ls.filter(function (l) { return state.done[l.id]; }).length;
      h += '<section><div class="unit-head"><span class="eyebrow">Exam unit ' + (ui + 1) + '</span><h2>' + esc(u.name) + '</h2>';
      h += '<span class="count">Chapters ' + u.chapters[0].n + '–' + u.chapters[u.chapters.length - 1].n + ' · ' + nd + ' of ' + ls.length + ' done</span></div>';
      h += '<div class="chapters">';
      u.chapters.forEach(function (ch) {
        h += '<article class="chapter"><div class="chapter-top"><div class="chapter-num">' + ch.n + '</div><div><h3>' + esc(ch.title) + '</h3>';
        h += '<div class="meta">' + ch.lessons.length + ' lessons</div></div></div><ul class="lesson-list">';
        ch.lessons.forEach(function (t, i) {
          var id = ch.n + "-" + (i + 1), num = ch.n + "." + (i + 1), ready = !!HUB.lessons[id];
          var st = state.quiz[id]>=75 && state.done[id] ? '<span class="status done">Passed</span>' : state.done[id] ? '<span class="status done">Read</span>' : ready ? '<span class="status ready">Open</span>' : '<span class="status soon">Soon</span>';
          var au = HUB.talk && HUB.talk.has(id) ? '<span class="has-talk" title="Has an audio lesson">' + HUB.talk.icon + '</span>' : '';
          if (ready) h += '<li><a class="lesson-link ready" href="#lesson-' + id + '"><span class="num">' + num + '</span><span>' + esc(t) + au + '</span>' + st + '</a></li>';
          else h += '<li><a class="lesson-link pending" href="#lesson-' + id + '"><span class="num">' + num + '</span><span>' + esc(t) + '</span>' + st + '</a></li>';
        });
        /* end-of-chapter statement problems (assets/problems.js) */
        (HUB.problemSets || []).filter(function (p) { return p.chapter === ch.n; }).forEach(function (p) {
          h += '<li><a class="lesson-link ready prob" href="#practice/problems/' + p.id + '"><span class="num">' + ch.n + '.P</span><span>' + esc(p.title) + '</span><span class="status">Practice</span></a></li>';
        });
        h += '</ul><a class="study-link" href="#chapter-'+ch.n+'">Chapter map & drills →</a></article>';
      });
      h += '</div><div class="exam-milestone"><span class="tag">Exam</span><strong>' + esc(u.exam) + '</strong><a class="study-link" href="#practice/quiz/unit'+(ui+1)+'">Mock exam →</a><span>covers chapters ' + u.chapters[0].n + '–' + u.chapters[u.chapters.length - 1].n + '</span></div></section>';
    });
    h += '</main>';
    app.innerHTML = h;
    if (HUB.voice) HUB.voice.mount("home", app);
  }

  /* ---------- lesson ---------- */
  function renderLesson(id) {
    var idx = HUB.order.findIndex(function (l) { return l.id === id; });
    if (idx < 0) { location.hash = "home"; return; }
    var meta = HUB.order[idx], def = HUB.lessons[id];
    var prev = HUB.order[idx - 1], next = HUB.order[idx + 1];
    document.title = meta.num + " " + meta.title + " · AC-297P";
    var crumbs = '<nav class="crumbs"><a href="#home">Course map</a><span>/</span><span>Chapter ' + meta.chapter.n + ': ' + esc(meta.chapter.title) + '</span></nav>';

    if (!def) {
      app.innerHTML = '<main class="wrap soon-page">' + crumbs + '<div class="eyebrow">Lesson ' + meta.num + '</div><h1>' + esc(meta.title) + '</h1>' +
        '<p>This lesson has not been built yet. Paste the module text from Canvas into the chat and it will be added here.</p>' +
        '<p><a class="btn ghost" href="#home">Back to the course map</a></p></main>';
      if (HUB.voice) HUB.voice.mount("soon", app);
      return;
    }
    state.last = id; save();
    var example = HUB.guides && HUB.examples && HUB.examples[id];

    var h = '<div class="focusbar" id="focusbar"><div class="wrap fb-row">' +
      '<button type="button" class="fb-exit" id="fb-exit" aria-label="Exit focus mode">✕<span> Exit focus</span></button>' +
      '<div class="fb-title"><span class="num">' + meta.num + '</span> <span id="fb-sec"></span></div>' +
      '<span class="fb-count num" id="fb-count"></span>' +
      '<button type="button" class="fb-exit fb-voice" data-vo-toggle aria-pressed="false" aria-label="Voice-over">' + (HUB.voice ? HUB.voice.iconSpeaker : '') + '<span> Voice</span></button></div>' +
      '<div class="wrap fb-segs" id="fb-segs"></div></div>';
    h += '<header class="lesson-hero"><div class="wrap">';
    h += '<div class="hero-top">' + crumbs + '<button type="button" class="btn ghost small focus-btn" id="focus-btn" title="Show one section at a time, without the rest of the site (F)">' +
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><circle cx="12" cy="12" r="2.5"/></svg>Focus mode</button>' +
      '<button type="button" class="btn ghost small listen-btn" id="listen-btn" title="Read this lesson aloud (V toggles voice-over)">' + (HUB.voice ? HUB.voice.iconSpeaker : '') + 'Read aloud</button></div>';
    h += '<div class="lesson-title"><div class="lesson-tab">' + meta.num + '</div><h1>' + esc(meta.title) + '</h1></div>';
    h += '<a class="study-link quick-drill" href="#chapter-'+meta.chapter.n+'">Chapter map & drills →</a>';
    if (def.summary) h += '<p class="lesson-sub">' + def.summary + '</p>';
    if (example) h += '<button type="button" class="gx-outline" aria-expanded="false" aria-controls="gx-outline-body">Lesson goals</button><div id="gx-outline-body" hidden>';
    if (def.objectives) {
      h += '<div class="objectives">';
      def.objectives.forEach(function (o, i) { h += '<div class="objective"><b>' + (i + 1) + '</b><span>' + o + '</span></div>'; });
      h += '</div>';
    }
    if (example) h += '</div>';
    if (HUB.talk && HUB.talk.has(id)) h += '<section class="talk" id="talk" aria-label="Audio lesson"></section>';
    h += '</div></header>';
    h += '<div class="wrap lesson-layout"><aside class="toc"><div class="eyebrow">In this lesson</div><ol id="toc"></ol></aside>';
    h += '<main class="lesson-body" id="lesson-body">' + (example ? HUB.guides.render(example) : "") + def.html;
    h += '<nav class="focus-nav" id="focus-nav"><button type="button" id="fn-prev"></button><button type="button" class="next" id="fn-next"></button></nav>';
    h += '<footer class="lesson-foot"><div class="complete-row"><button class="btn" id="complete-btn"></button><span class="hint" id="complete-hint"></span></div>';
    h += '<nav class="foot-nav">';
    h += prev ? '<a href="#lesson-' + prev.id + '"><span class="dir">← Previous</span>' + prev.num + ' ' + esc(prev.title) + '</a>' : '<span><span class="dir">Start of course</span>—</span>';
    h += next ? '<a class="next" href="#lesson-' + next.id + '"><span class="dir">Next →</span>' + next.num + ' ' + esc(next.title) + '</a>' : '<span class="next"><span class="dir">End of course</span>—</span>';
    h += '</nav></footer></main></div>';
    app.innerHTML = h;

    var body = document.getElementById("lesson-body");
    const drill=document.createElement("section");
    drill.className="sec";drill.dataset.toc="Your turn";
    drill.innerHTML='<div class="eyebrow kind try">Your turn</div><h2>Work through a new case</h2><div class="study-drill"></div><div class="learn-nav"><a href="#chapter-'+meta.chapter.n+'">Chapter map</a><a href="#case-'+(meta.unitIndex+1)+'">Full simulator</a><a href="#dictionary">Dictionary</a></div>';
    body.querySelector('[data-toc="Practice check"]').before(drill);
    L.mountDrill(drill.querySelector(".study-drill"),id);
    buildToc(body);
    mountWidgets(body, def, id);
    wireComplete(id);
    if (typeof def.init === "function") {
      try { def.init(body, api); } catch (e) { console.error("Lesson init failed", e); }
    }
    if(id==="13-4"){
      const table=body.querySelector("#ei-t"),ctrl=document.createElement("button");
      ctrl.className="btn ghost small schedule-toggle";
      ctrl.textContent="Show full schedule";
      ctrl.setAttribute("aria-expanded","false");
      ctrl.onclick=()=>{const full=table.classList.toggle("full");ctrl.textContent=full?"Show selected period":"Show full schedule";ctrl.setAttribute("aria-expanded",full)};
      table.parentElement.before(ctrl);
    }
    if (example) {
      var outline = app.querySelector(".gx-outline"), goals = document.getElementById("gx-outline-body");
      outline.addEventListener("click", function () {
        goals.hidden = !goals.hidden;
        outline.setAttribute("aria-expanded", String(!goals.hidden));
      });
    }
    if (HUB.guides) HUB.guides.bind(body, def, example);
    setupFocus(body, id);
    var lb = document.getElementById("listen-btn");
    lb.addEventListener("click", function () { if (HUB.voice) HUB.voice.listenAll(); });
    if (HUB.voice) HUB.voice.mount("lesson", app, def.pronounce, id);
    if (HUB.talk && HUB.talk.has(id)) HUB.talk.mount(document.getElementById("talk"), id);
  }

  /* ---------- focus mode: one section at a time, no site chrome ---------- */
  var focusCtl = null;
  function setupFocus(body, id) {
    var secs = Array.prototype.slice.call(body.querySelectorAll("section[data-toc]"));
    if (!secs.length) return;
    var hero = document.querySelector(".lesson-hero"), foot = body.querySelector(".lesson-foot");
    var segs = document.getElementById("fb-segs"), prevB = document.getElementById("fn-prev"), nextB = document.getElementById("fn-next");
    var i = 0;
    const picker=document.createElement("select");
    picker.className="study-picker";
    picker.setAttribute("aria-label","Jump to section");
    picker.innerHTML=secs.map((s,j)=>'<option value="'+j+'">'+(j+1)+' · '+esc(s.dataset.toc)+'</option>').join('');
    body.before(picker);
    const target=/\/section-(\d+)$/.exec(location.hash);
    const name=target?Object.keys(HUB.connections[id].sections)[Number(target[1])-1]:location.hash.endsWith("/resume")?L.state.sections[id]:null;
    const resume=name?secs.findIndex(s=>s.dataset.toc===name):-1;
    function remember(j){
      picker.value=j;
      if(L.state.sections[id]!==secs[j].dataset.toc){L.state.sections[id]=secs[j].dataset.toc;L.save()}
    }
    let frame=0;
    function scroll(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(body.isConnected&&!state.focus)remember(currentInView())})}
    window.addEventListener("scroll",scroll,{passive:true});
    const prevDispose=dispose;
    dispose=()=>{if(prevDispose)prevDispose();window.removeEventListener("scroll",scroll);cancelAnimationFrame(frame)};
    picker.onchange=()=>{const j=+picker.value;remember(j);secs[j].scrollIntoView({block:"start"})};
    segs.innerHTML = secs.map(function (s, j) {
      return '<button type="button" class="seg-b" data-j="' + j + '" aria-label="Section ' + (j + 1) + ': ' + esc(s.getAttribute("data-toc")) + '"><i></i></button>';
    }).join("");
    function label(dir, j) { return '<span class="dir">' + dir + '</span>' + esc(secs[j].getAttribute("data-toc")); }
    function paint() {
      var on = !!state.focus;
      document.body.classList.toggle("focus-mode", on);
      secs.forEach(function (s, j) { s.hidden = on && j !== i; });
      hero.hidden = on && i !== 0;
      foot.hidden = on && i !== secs.length - 1;
      if (!on) return;
      remember(i);
      document.getElementById("fb-sec").textContent = secs[i].getAttribute("data-toc");
      document.getElementById("fb-count").textContent = (i + 1) + " / " + secs.length;
      segs.querySelectorAll(".seg-b").forEach(function (b, j) { b.classList.toggle("done", j < i); b.classList.toggle("on", j === i); });
      prevB.hidden = i === 0; nextB.hidden = i === secs.length - 1;
      if (i > 0) prevB.innerHTML = label("← Previous section", i - 1);
      if (i < secs.length - 1) nextB.innerHTML = label("Next section →", i + 1);
    }
    if (HUB.maps) HUB.maps.mount(body, id, function (j) {
      if (state.focus) go(j);
      else secs[j].scrollIntoView({ block: "start" });
      var heading = secs[j].querySelector("h2");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    });
    function go(j) {
      i = Math.max(0, Math.min(secs.length - 1, j)); paint(); window.scrollTo(0, 0);
      if (HUB.voice) HUB.voice.sectionChanged(secs[i]);
    }
    HUB.focusReveal = function (el) {
      if (!state.focus) return;
      var j = el.closest(".lesson-hero") ? 0 : secs.findIndex(function (s) { return s.contains(el); });
      if (j >= 0 && j !== i) { i = j; paint(); }
    };
    function currentInView() {
      var k = 0;
      secs.forEach(function (s, j) { if (s.getBoundingClientRect().top < 140) k = j; });
      return window.scrollY < 200 ? 0 : k;
    }
    function set(on) {
      if (on) i = currentInView();
      state.focus = on; save(); paint();
      if (on) window.scrollTo(0, 0); else secs[i].scrollIntoView({ block: "start" });
    }
    document.getElementById("focus-btn").addEventListener("click", function () { set(true); });
    document.getElementById("fb-exit").addEventListener("click", function () { set(false); });
    prevB.addEventListener("click", function () { go(i - 1); });
    nextB.addEventListener("click", function () { go(i + 1); });
    segs.addEventListener("click", function (e) { var b = e.target.closest(".seg-b"); if (b) go(+b.getAttribute("data-j")); });
    focusCtl = {
      key: function (e) {
        if (e.key === "f" || e.key === "F") { set(!state.focus); return true; }
        if (!state.focus) return false;
        if (e.key === "Escape") { set(false); return true; }
        if (e.key === "ArrowRight") { go(i + 1); return true; }
        if (e.key === "ArrowLeft") { go(i - 1); return true; }
        return false;
      }
    };
    if(resume>=0)i=resume;
    paint();
    if(resume>=0&&!state.focus)requestAnimationFrame(()=>{if(body.isConnected)secs[resume].scrollIntoView({block:"start"})});
  }
  document.addEventListener("keydown", function (e) {
    if (!focusCtl || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
    if (focusCtl.key(e)) e.preventDefault();
  });

  function wireComplete(id) {
    var btn = document.getElementById("complete-btn"), hint = document.getElementById("complete-hint");
    function paint() {
      var d = !!state.done[id];
      btn.textContent = d ? "✓ Completed" : "Mark as read";
      btn.classList.toggle("ghost", d);
      hint.textContent = d ? "Tap again to un-mark." : "Scoring 75% or better on the practice check marks it for you.";
    }
    btn.addEventListener("click", function () { setDone(id, !state.done[id]); paint(); toast(state.done[id] ? "Lesson marked complete" : "Marked as not complete"); });
    paint();
    api.repaintComplete = paint;
  }

  function buildToc(body) {
    var toc = document.getElementById("toc");
    var secs = Array.prototype.slice.call(body.querySelectorAll("section[data-toc]"));
    var btns = secs.map(function (s) {
      var li = document.createElement("li"), b = document.createElement("button");
      b.type = "button"; b.textContent = s.getAttribute("data-toc");
      b.addEventListener("click", function () { s.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); });
      li.appendChild(b); toc.appendChild(li); return b;
    });
    if (!("IntersectionObserver" in window) || !secs.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { var i = secs.indexOf(en.target); btns.forEach(function (b, j) { b.classList.toggle("on", i === j); }); }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    secs.forEach(function (s) { io.observe(s); });
    dispose=()=>io.disconnect();
  }

  /* ---------- widgets ---------- */
  function mountWidgets(body, def, id) {
    HUB.mountIn = function (el) { mountWidgets(el, def, id); };
    /* repeat so a widget whose output contains another widget (e.g. a journal entry inside a worked solution) gets mounted too */
    for (var pass = 0; pass < 3; pass++) {
      var todo = body.querySelectorAll("[data-widget]:not([data-mounted])");
      if (!todo.length) break;
      todo.forEach(function (el) { el.setAttribute("data-mounted", ""); mountOne(el, def, id); });
    }
  }
  function mountOne(el, def, id) {
    (function () {
      var kind = el.getAttribute("data-widget"), key = el.getAttribute("data-key");
      if (kind === "cards") cards(el, (def.cards || {})[key] || []);
      else if (kind === "sorter") sorter(el, (def.sorters || {})[key]);
      else if (kind === "quiz") quiz(el, def.quiz || [], id);
      else if (HUB.widgets && HUB.widgets[kind]) {
        var data = (def.data || {})[key];
        if (data) { try { HUB.widgets[kind](el, data, key); } catch (e) { console.error("Widget " + kind + "/" + key + " failed", e); } }
        else console.error("No data for widget " + kind + "/" + key);
      }
    })();
  }

  /* Flashcards: the back shows the lesson's definition, then "in plain words" and an example
     from defs/ch<N>.js (HUB.defs[term]) when available. */
  function cards(el, list) {
    var extra = list.some(function (c) { return HUB.defs && HUB.defs[c.term]; });
    el.className = "tiles" + (extra ? " cardset" : "");
    el.innerHTML = list.map(function (c) {
      var d = (HUB.defs && HUB.defs[c.term]) || [];
      return '<button type="button" class="flip" aria-pressed="false"><div class="flip-inner">' +
        '<div class="flip-face front"><span class="term">' + c.term + '</span>' + (c.sub ? '<span class="hint">' + c.sub + '</span>' : '') +
        '<span class="cue">' + (d.length ? "Tap to flip · definition, plain words, example" : "Tap to flip") + '</span></div>' +
        '<div class="flip-face back"><span class="term">' + c.term + '</span>' +
        (d.length ? '<span class="fl-k" data-no-voice>Definition</span>' : '') + '<span class="fl-def">' + c.back + '</span>' +
        (d[0] ? '<span class="fl-x plain"><span class="fl-k">In plain words: </span>' + d[0] + '</span>' : '') +
        (d[1] ? '<span class="fl-x ex"><span class="fl-k">For example: </span>' + d[1] + '</span>' : '') +
        '</div></div></button>';
    }).join("");
    el.querySelectorAll(".flip").forEach(function (f) {
      f.addEventListener("click", function () {
        var on = f.classList.toggle("on"); f.setAttribute("aria-pressed", on);
        if (on && HUB.voice) HUB.voice.say(f.querySelector(".flip-face.back").textContent.replace(f.querySelector(".back .term").textContent, ""));
      });
    });
  }

  /* The same pacing for short classification exercises and end-of-lesson checks.
     Keep each row mounted so review, narration and keyboard focus use the original text. */
  function sorter(el, cfg) {
    if (!cfg) return;
    var questions = cfg.items.map(function (it) {
      return { q: it.text, options: cfg.categories.map(function (c) { return c.label; }),
        answer: cfg.categories.findIndex(function (c) { return c.id === it.cat; }), why: it.why };
    });
    checkDeck(el, questions, null, cfg.categories);
  }

  function quiz(el, qs, id) {
    checkDeck(el, qs, id, null);
  }

  function checkDeck(el, all, id, categories, retry) {
    var qs = retry || all, missed = [], current = 0;
    if(!categories) qs=qs.map(q=>{const j=q.key?Number(q.key.split(":")[1]):all.indexOf(q);return L.mix(all[j],id+":"+j)});
    if (!qs.length) return;
    var short = !!categories, single = short && qs.length === 1;
    var h = '<div class="check-deck">';
    if (!single) h += '<div class="check-head"><span></span><progress max="' + qs.length + '" value="0" aria-label="Questions answered"></progress></div>';
    qs.forEach(function (q, i) {
      h += '<div class="' + (short ? 'sorter-item' : 'quiz-q') + '" data-i="' + i + '"' + (i ? ' hidden' : '') + '>';
      h += short ? '<div class="q" tabindex="-1">' + q.q + '</div><div class="choice-row">' :
        '<div class="stem" tabindex="-1"><span class="n">' + String(i + 1).padStart(2, "0") + '</span><span>' + q.q + '</span></div><div class="opts">';
      q.options.forEach(function (o, j) {
        h += short ? '<button type="button" class="choice" data-cat="' + categories[j].id + '">' + o + '</button>' :
          '<button type="button" class="opt" data-j="' + j + '"><span class="letter">' + String.fromCharCode(65 + j) + '</span><span>' + o + '</span></button>';
      });
      h += '</div></div>';
    });
    el.innerHTML = h + '<button type="button" class="btn check-next" hidden>Next question →</button>' +
      '<div class="quiz-result" hidden></div></div>';
    var rows = el.querySelectorAll(short ? ".sorter-item" : ".quiz-q");
    var next = el.querySelector(".check-next"), result = el.querySelector(".quiz-result");
    var head = el.querySelector(".check-head");
    if (HUB.voice && !short) HUB.voice.decorateQuiz(el);
    function count(n) {
      if (!head) return;
      head.querySelector("span").textContent = (retry ? "Retry · " : "") + "Question " + (current + 1) + " of " + qs.length;
      head.querySelector("progress").value = n;
    }
    function focusQuestion() {
      var prompt = el.querySelector(".quiz-q:not([hidden]) .stem, .sorter-item:not([hidden]) .q");
      prompt.focus({ preventScroll: true });
      var box = el.getBoundingClientRect();
      if (box.top < 85 || box.bottom > window.innerHeight) el.scrollIntoView({ block: "start" });
    }
    function restart(subset) {
      checkDeck(el, all, id, categories, subset);
      focusQuestion();
    }
    count(0);
    next.addEventListener("click", function () {
      rows[current].hidden = true;
      rows[++current].hidden = false;
      next.hidden = true;
      count(current);
      focusQuestion();
      if (HUB.voice) HUB.voice.say(rows[current]);
    });
    rows.forEach(function (row, i) {
      var q = qs[i], buttons = row.querySelectorAll(short ? ".choice" : ".opt");
      buttons.forEach(function (b, j) {
        b.addEventListener("click", function () {
          if (i !== current || b.disabled) return;
          var ok = j === q.answer;
          if(!short)L.note(q.key,ok,!!retry);
          buttons.forEach(function (opt) { opt.disabled = true; });
          buttons[q.answer].classList.add("right");
          if (!ok) { b.classList.add("wrong"); missed.push(q); }
          var fb = document.createElement("div");
          fb.className = "feedback " + (ok ? "right" : "wrong");
          fb.setAttribute("role", "status");
          fb.innerHTML = (ok ? "<b>Correct.</b> " : "<b>Correct answer — " + q.options[q.answer] + ".</b> ") +
            (!ok&&!short?L.explain(q,j):q.why||"");
          row.appendChild(fb);
          if(!ok&&!short)fb.insertAdjacentHTML("afterend",L.coach(q));
          count(current + 1);
          if (i + 1 === qs.length) finish(fb);
          else {
            next.hidden = false;
            next.focus({ preventScroll: true });
            next.scrollIntoView({ block: "nearest" });
            if (HUB.voice) HUB.voice.say(fb);
          }
        });
      });
    });
    function finish(fb) {
      var right = qs.length - missed.length, pct = Math.round(100 * right / qs.length), pass = pct >= 75;
      var graded = !short && !retry;
      if (graded) {
        L.score("lesson-"+id,right,qs.length);
        state.quiz[id] = Math.max(state.quiz[id] || 0, pct);
        if (pass) state.done[id] = true;
        save(); updateProgress(); if (api.repaintComplete) api.repaintComplete();
        if (pass) toast("Passed · lesson marked complete");
      }
      result.hidden = false;
      result.classList.toggle("fail", graded && !pass);
      var status = right + ' of ' + qs.length + ' correct.';
      if (graded) status += pass ? " Lesson complete." : " Try the full check again to reach 75%.";
      if (retry && !short) status += " This practice round keeps your full score unchanged.";
      result.innerHTML = (graded ? L.history("lesson-"+id) : "") + (graded ? '<div class="big">' + pct + '%</div>' : '') +
        (single && short ? '' : '<div role="status">' + status + '</div>') +
        (missed.length && !single ? '<button type="button" class="btn small" data-missed>Retry missed (' + missed.length + ')</button>' : '') +
        (qs.length > 1 ? '<button type="button" class="btn ghost small" aria-expanded="false" data-review>Review answers</button>' : '') +
        '<button type="button" class="btn ghost small" data-reset>' + (short ? 'Reset' : 'Retake full check') + '</button>';
      result.querySelector("[data-reset]").onclick = function () { restart(); };
      var again = result.querySelector("[data-missed]"), review = result.querySelector("[data-review]");
      if (again) again.onclick = function () { restart(missed); };
      if (review) review.onclick = function () {
        var expand = review.getAttribute("aria-expanded") === "false";
        rows.forEach(function (row, i) { row.hidden = !expand && i !== current; });
        head.hidden = expand;
        review.textContent = expand ? "Close review" : "Review answers";
        review.setAttribute("aria-expanded", String(expand));
        if (expand) focusQuestion();
      };
      result.querySelector("button").focus({ preventScroll: true });
      result.scrollIntoView({ block: "nearest" });
      if (HUB.voice) HUB.voice.say(single ? fb : fb.textContent + " " + status);
    }
  }

  /* helpers handed to lesson init() */
  var api = {
    money: function (n, dec) {
      var s = Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
      return (n < 0 ? "(" : "") + "$" + s + (n < 0 ? ")" : "");
    },
    toast: toast,
    reducedMotion: function () { return matchMedia("(prefers-reduced-motion: reduce)").matches; }
  };
  HUB.api = api;

  /* ---------- router ---------- */
  function route() {
    var hsh = (location.hash || "").replace(/^#/, "");
    if(dispose){dispose();dispose=null}
    HUB.practice.stop();
    if(hsh==="review")hsh="practice/quiz/due";
    const study=/^(study|tutor(?:-\d+-\d+-\d+)?|exams|dictionary|chapter-([1-9]|1[0-4])|case-[1-4])$/.test(hsh);
    var m = /^lesson-(\d+-\d+)(?:\/(?:resume|section-\d+))?$/.exec(hsh);
    var pm = /^practice(?:\/(cards|quiz|problems))?(?:\/([\w-]+))?$/.exec(hsh);
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var on = a.getAttribute("data-nav") === (pm || study ? "practice" : m ? "" : "home");
      a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    focusCtl = null; HUB.focusReveal = null;
    if (HUB.talk) HUB.talk.stop();
    document.body.classList.remove("focus-mode");
    if(study)L.page(app,hsh);
    else if (pm && HUB.practice) HUB.practice.render(app, pm[1] || "cards", pm[2] || "all");
    else if (m) renderLesson(m[1]); else renderHome();
    window.scrollTo(0, 0);
    updateProgress();
  }
  window.addEventListener("hashchange", route);
  route();
})();

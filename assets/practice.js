/* Practice: flashcards and multiple choice drawn from every lesson's cards and quiz.
   Route: #practice/<cards|quiz>/<scope>, scope = all | ch<N> | <chapter>-<n> (e.g. ch3, 3-5).
   Flashcard backs show the lesson's definition plus the extra angles in HUB.defs[term]
   ([in plain words, example]) supplied by defs/ch<N>.js. */
(function () {
  "use strict";
  var HUB = window.HUB;
  var KEY = "ac297p-practice";
  HUB.defs = HUB.defs || {};
  HUB.addDefs = function (o) { for (var k in o) HUB.defs[k] = o[k]; };

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  var S = load(); S.known = S.known || {}; S.best = S.best || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var LETTERS = "ABCDEFGH";

  /* ---------- content by scope ---------- */
  function lessonsIn(scope) {
    var ready = HUB.order.filter(function (l) { return HUB.lessons[l.id]; });
    if (scope === "all" || scope === "due") return ready;
    if (/^unit[1-4]$/.test(scope)) return ready.filter(l=>l.unitIndex===Number(scope.slice(-1))-1);
    var m = /^ch(\d+)$/.exec(scope);
    if (m) return ready.filter(function (l) { return String(l.chapter.n) === m[1]; });
    return ready.filter(function (l) { return l.id === scope; });
  }
  function cardsFor(scope) {
    var seen = {}, out = [];
    lessonsIn(scope).forEach(function (l) {
      var cards = HUB.lessons[l.id].cards || {};
      Object.keys(cards).forEach(function (k) {
        cards[k].forEach(function (c) {
          if (!c.term || seen[c.term]) return;
          seen[c.term] = true;
          out.push({ term: c.term, back: c.back, lesson: l });
        });
      });
    });
    return out;
  }
  function questionsFor(scope) {
    var out = [];
    lessonsIn(scope).forEach(function (l) {
      (HUB.lessons[l.id].quiz || []).forEach(function (q, i) { out.push({ q: q, lesson: l, key: l.id + ":" + i }); });
    });
    return out;
  }
  function scopeName(scope) {
    if (scope === "due") return "your review queue";
    if (/^unit[1-4]$/.test(scope)) return HUB.course.units[Number(scope.slice(-1))-1].name;
    if (scope === "all") return "the whole course";
    var m = /^ch(\d+)$/.exec(scope);
    if (m) { var l = lessonsIn(scope)[0]; return "Chapter " + m[1] + (l ? ": " + l.chapter.title : ""); }
    var ls = lessonsIn(scope)[0];
    return ls ? "Lesson " + ls.num + ": " + ls.title : scope;
  }
  function chapterOf(scope) {
    var m = /^ch(\d+)$/.exec(scope); if (m) return m[1];
    m = /^(\d+)-\d+$/.exec(scope); return m ? m[1] : null;
  }

  /* ---------- page shell ---------- */
  var root, mode, scope;
  function go(m, s) { location.hash = "practice/" + m + "/" + s; }

  function render(app, m, s) {
    if (m === "problems" && HUB.problems) { root = app; mode = "problems"; HUB.problems.render(app, s); return; }
    root = app; mode = m === "quiz" ? "quiz" : "cards"; scope = lessonsIn(s).length ? s : "all";
    document.title = (mode === "quiz" ? "Multiple choice" : "Flashcards") + " · Practice · AC-297P";
    var chapters = [];
    HUB.order.forEach(function (l) { if (HUB.lessons[l.id] && chapters.indexOf(l.chapter) < 0) chapters.push(l.chapter); });
    var cur = chapterOf(scope);
    var h = '<header class="pr-head"><div class="wrap">';
    h += '<div class="eyebrow">Practice</div><h1>' + (mode === "quiz" ? "Multiple choice" : "Flashcards") + '</h1>';
    h += '<p>' + (mode === "quiz" ? "Test yourself with questions from any chapter or lesson. You'll see the explanation after each answer." : "Flip through the key terms. Each card explains the term three ways: the definition, in plain words, and an example.") + '</p>';
    h += '<div class="pr-modes" role="tablist" aria-label="Practice mode">' +
      '<a role="tab" href="#practice/cards/' + scope + '" class="' + (mode === "cards" ? "on" : "") + '" aria-selected="' + (mode === "cards") + '">' + IC.cards + 'Flashcards</a>' +
      '<a role="tab" href="#practice/quiz/' + scope + '" class="' + (mode === "quiz" ? "on" : "") + '" aria-selected="' + (mode === "quiz") + '">' + IC.quiz + 'Multiple choice</a>' +
      (HUB.problems ? '<a role="tab" href="#practice/problems/tx" aria-selected="false">' + IC.sheet + 'Statement problems</a>' : '') + '</div>';
    h += HUB.learn.nav();
    if(mode==="quiz") h += '<div class="pr-chips">'+HUB.course.units.map((u,i)=>'<a class="chip '+(scope==="unit"+(i+1)?"on":"")+'" href="#practice/quiz/unit'+(i+1)+'">Unit '+(i+1)+'</a>').join('')+'</div>';
    h += '<div class="pr-scope"><div class="pr-label">Section</div><div class="pr-chips" role="group" aria-label="Chapter">';
    h += '<a href="#practice/' + mode + '/all" class="chip' + (scope === "all" ? " on" : "") + '">All chapters</a>';
    chapters.forEach(function (c) { h += '<a href="#practice/' + mode + '/ch' + c.n + '" class="chip' + (String(c.n) === cur ? " on" : "") + '" title="' + esc(c.title) + '">Ch ' + c.n + '</a>'; });
    h += '</div>';
    if (cur) {
      var ls = lessonsIn("ch" + cur), ch = ls[0].chapter;
      h += '<div class="pr-chips pr-lessons" role="group" aria-label="Lesson"><span class="pr-chtitle">' + esc(ch.title) + '</span>';
      h += '<a href="#practice/' + mode + '/ch' + cur + '" class="chip' + (scope === "ch" + cur ? " on" : "") + '">Whole chapter</a>';
      ls.forEach(function (l) { h += '<a href="#practice/' + mode + '/' + l.id + '" class="chip' + (scope === l.id ? " on" : "") + '" title="' + esc(l.title) + '">' + l.num + ' <span>' + esc(l.title) + '</span></a>'; });
      h += '</div>';
    }
    h += '</div></div></header>';
    h += '<main class="wrap pr-main" id="pr-main"></main>';
    app.innerHTML = h;
    if (mode === "quiz") quizSetup(); else cardsStart();
    app.querySelectorAll(".pr-chips .chip.on").forEach(function (c) {
      var row = c.parentElement; if (row.scrollWidth > row.clientWidth) row.scrollLeft = c.offsetLeft - row.clientWidth / 2 + c.offsetWidth / 2;
    });
    if (HUB.voice) HUB.voice.mount("practice", app);
  }

  var IC = {
    cards: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 6V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/></svg>',
    sheet: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4M14 16h2"/></svg>',
    prev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    flip: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>'
  };

  /* ---------- flashcards ---------- */
  var deck, all, ci, flipped, onlyLearning;
  function cardsStart() {
    all = cardsFor(scope); onlyLearning = false; deck = all.slice(); ci = 0; flipped = false;
    if (!all.length) { document.getElementById("pr-main").innerHTML = '<p class="pr-empty">No flashcards in this section yet.</p>'; return; }
    drawCards();
  }
  function knownCount() { return all.filter(function (c) { return S.known[c.term]; }).length; }
  function drawCards() {
    var main = document.getElementById("pr-main");
    if (onlyLearning) deck = deck.filter(function (c) { return !S.known[c.term]; });
    var k = knownCount();
    var h = '<div class="fc-bar"><span class="fc-count num" aria-live="polite">' + (deck.length ? "Card " + (ci + 1) + " of " + deck.length : "0 cards") + '</span>' +
      '<span class="fc-known"><span class="fc-meter"><span style="width:' + (100 * k / all.length).toFixed(1) + '%"></span></span>' + k + ' of ' + all.length + ' known</span>' +
      '<span class="fc-tools"><button type="button" class="pbtn small" id="fc-shuffle">' + IC.shuffle + 'Shuffle</button>' +
      '<label class="fc-only"><input type="checkbox" id="fc-only"' + (onlyLearning ? " checked" : "") + '> Only cards I\'m still learning</label></span></div>';
    if (!deck.length) {
      h += '<div class="fc-done"><h2>You know every card here.</h2><p>Nice work. Reset to study them all again, or pick another section.</p><button type="button" class="btn" id="fc-reset">Mark all as still learning</button></div>';
      main.innerHTML = h; wireCardTools();
      document.getElementById("fc-reset").addEventListener("click", function () { all.forEach(function (c) { delete S.known[c.term]; }); save(); onlyLearning = false; deck = all.slice(); ci = 0; drawCards(); });
      return;
    }
    var c = deck[ci], d = HUB.defs[c.term] || [], isK = !!S.known[c.term];
    h += '<div class="fc-stage"><button type="button" class="fc-nav" id="fc-prev" aria-label="Previous card"' + (ci ? "" : " disabled") + '>' + IC.prev + '</button>';
    h += '<div class="fc-card' + (flipped ? " flipped" : "") + '" id="fc-card" tabindex="0" role="button" aria-label="Flashcard: ' + esc(c.term) + '. Press to flip.">' +
      '<div class="fc-inner">' +
      '<div class="fc-face fc-front" aria-hidden="' + flipped + '"><a class="fc-tag" href="#lesson-' + c.lesson.id + '">Lesson ' + c.lesson.num + '</a>' + (isK ? '<span class="fc-badge">Known</span>' : '') +
      '<h2>' + esc(c.term) + '</h2><span class="fc-hint">Tap the card or press Space to see what it means</span></div>' +
      '<div class="fc-face fc-back" aria-hidden="' + !flipped + '"><div class="fc-bterm">' + esc(c.term) + '</div><dl class="fc-defs">' +
      '<div><dt>Definition</dt><dd>' + esc(c.back) + '</dd></div>' +
      (d[0] ? '<div><dt>In plain words</dt><dd>' + esc(d[0]) + '</dd></div>' : '') +
      (d[1] ? '<div><dt>Example</dt><dd>' + esc(d[1]) + '</dd></div>' : '') +
      '</dl></div></div></div>';
    h += '<button type="button" class="fc-nav" id="fc-next" aria-label="Next card"' + (ci < deck.length - 1 ? "" : " disabled") + '>' + IC.next + '</button></div>';
    h += '<div class="fc-actions"><button type="button" class="pbtn" id="fc-flip">' + IC.flip + (flipped ? "Show term" : "Flip") + '</button>' +
      '<button type="button" class="pbtn learn' + (!isK ? " on" : "") + '" id="fc-learning">Still learning</button>' +
      '<button type="button" class="pbtn got' + (isK ? " on" : "") + '" id="fc-got">Got it ✓</button></div>';
    h += '<p class="fc-keys">Keys: Space flips · ← → move between cards</p><p class="fc-swipe">Swipe the card left or right to move between cards</p>';
    main.innerHTML = h;
    wireCardTools();
    var card = document.getElementById("fc-card");
    function flip() { flipped = !flipped; card.classList.toggle("flipped", flipped); document.getElementById("fc-flip").innerHTML = IC.flip + (flipped ? "Show term" : "Flip");
      card.querySelector(".fc-front").setAttribute("aria-hidden", flipped); card.querySelector(".fc-back").setAttribute("aria-hidden", !flipped);
      if (flipped && HUB.voice && HUB.voice.isOn()) HUB.voice.say(c.term + ". " + c.back + (d[0] ? " In plain words: " + d[0] : "") + (d[1] ? " For example: " + d[1] : "")); }
    card.addEventListener("click", function (e) { if (e.target.closest("a")) return; flip(); });
    card.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); flip(); } });
    var sx = null, sy = 0, swiped = false;
    card.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiped = false; }, { passive: true });
    card.addEventListener("touchend", function (e) {
      if (sx == null) return; var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) { swiped = true; move(dx < 0 ? 1 : -1); }
    });
    card.addEventListener("click", function (e) { if (swiped) { e.stopImmediatePropagation(); swiped = false; } }, true);
    document.getElementById("fc-flip").addEventListener("click", flip);
    document.getElementById("fc-prev").addEventListener("click", function () { move(-1); });
    document.getElementById("fc-next").addEventListener("click", function () { move(1); });
    document.getElementById("fc-got").addEventListener("click", function () { mark(c, true); });
    document.getElementById("fc-learning").addEventListener("click", function () { mark(c, false); });
    cardKeys.flip = flip;
  }
  function wireCardTools() {
    document.getElementById("fc-shuffle").addEventListener("click", function () { deck = shuffle(onlyLearning ? all.filter(function (c) { return !S.known[c.term]; }) : all); ci = 0; flipped = false; drawCards(); });
    document.getElementById("fc-only").addEventListener("change", function (e) { onlyLearning = e.target.checked; deck = all.slice(); ci = 0; flipped = false; drawCards(); });
  }
  function move(dir) {
    var n = ci + dir; if (n < 0 || n >= deck.length) return;
    ci = n; flipped = false; drawCards(); var c = document.getElementById("fc-card"); if (c) c.focus({ preventScroll: true });
  }
  function mark(c, known) {
    if (known) S.known[c.term] = true; else delete S.known[c.term];
    save();
    if (onlyLearning && known) { deck = deck.filter(function (x) { return x !== c; }); if (ci >= deck.length) ci = Math.max(0, deck.length - 1); flipped = false; drawCards(); return; }
    if (ci < deck.length - 1) { ci++; flipped = false; }
    drawCards();
  }
  var cardKeys = {};
  document.addEventListener("keydown", function (e) {
    if (!root || !document.getElementById("fc-card") || mode !== "cards") return;
    var t = e.target, tag = t && t.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === " " && !(tag === "BUTTON" || tag === "A")) { e.preventDefault(); if (cardKeys.flip) cardKeys.flip(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
  });

  /* ---------- multiple choice ---------- */
  var run, timer;
  const L=HUB.learn;
  function saved(){try{return JSON.parse(sessionStorage.getItem("ac297p-run-"+scope))}catch{return null}}
  function persist(value){try{sessionStorage.setItem("ac297p-run-"+scope,JSON.stringify(value))}catch{}}
  function hydrate(snapshot){
    run={...snapshot,list:snapshot.list.map(it=>({...it,lesson:HUB.order.find(l=>l.id===it.id)}))};
    drawQ();
  }
  function checkpoint(){
    persist({...run,list:run.list.map(({lesson,...it})=>({...it,id:lesson.id}))});
  }
  function clock(){
    if(!run || !run.end)return;
    const time=document.getElementById("exam-clock");
    if(!time){clearInterval(timer);return}
    const left=Math.ceil((run.end-Date.now())/1000);
    if(left<=0){finish();return}
    time.textContent="Time left "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0");
  }
  function stop(){clearInterval(timer);run=null}
  function sampleUnit(pool){
    const byChapter={};
    shuffle(pool).forEach(it=>(byChapter[it.lesson.chapter.n] ||= []).push(it));
    const list=[];
    while(list.length<20)for(const bucket of Object.values(byChapter)){
      if(bucket.length && list.length<20)list.push(bucket.pop());
    }
    // Replace one item in each chapter with a fresh calculation.
    for(const ch of Object.keys(byChapter)){
      const eligible=shuffle(HUB.order.filter(l=>l.chapter.n===Number(ch)));
      const scale=2+Math.floor(Math.random()*6);
      for(const l of eligible){
        const d=L.challenge(l.id,scale),step=d.steps.find(s=>typeof s.value==="number" && s.value>0);
        if(!step)continue;
        const a=step.value;
        const options=[a,a+Math.max(1,Math.round(a*.2)),Math.floor(a*.5),2*a+1].map(v=>String(Math.round(v*100)/100));
        if(new Set(options).size<4)continue;
        const pos=list.findIndex(it=>it.lesson.chapter.n===Number(ch));
        list[pos]={lesson:l,key:l.id+":drill",fresh:true,q:{q:d.scene+" "+step.label+"?",options,answer:0,why:step.hint}};
        break;
      }
    }
    return shuffle(list);
  }
  function quizSetup() {
    var pool = questionsFor(scope), main = document.getElementById("pr-main");
    const prev=saved();
    if(scope==="due"){
      const index=new Map(pool.map(it=>[it.key,it]));
      pool=L.due().map(k=>index.get(k)).filter(Boolean);
    }
    var best = L.history("practice-"+scope);
    var sizes = [10, 20, 50].filter(function (n) { return n < pool.length; });
    var h = '<div class="pq-setup"><h2>' + pool.length + ' questions in ' + esc(scopeName(scope)) + '</h2>';
    if(prev)h+='<button class="btn" id="continue-run">Resume '+(prev.end?'timed exam':'practice')+' · '+(prev.i+1)+' of '+prev.list.length+'</button><p class="hint">Starting a new set replaces this unfinished attempt.</p>';
    if(best) h+=best;
    if(/^unit[1-4]$/.test(scope))h+='<div class="study-call"><h3>Mock exam</h3><p>20 mixed questions including fresh calculations · 25 minutes · explanations at the end. The clock continues if you leave. Unanswered questions count as missed.</p>'+L.history("exam-"+scope)+'<button class="btn" id="timed">Start timed exam</button> <a class="btn ghost" href="#case-'+scope.slice(-1)+'">Practical case</a></div>';
    if(!pool.length)h+='<p>No reviews due. Try a new chapter or check back tomorrow.</p>';
    if(pool.length){
    h += '<p>How many do you want to answer? '+(scope==="due"?"We’ll start with your most frequent mistakes.":"Questions are picked at random.")+'</p><div class="pq-sizes">';
    sizes.forEach(function (n) { h += '<button type="button" class="pbtn" data-n="' + n + '">' + n + ' questions</button>'; });
    h += '<button type="button" class="pbtn primary" data-n="' + pool.length + '">All ' + pool.length + '</button></div></div>';
    }
    main.innerHTML = h;
    if(prev)main.querySelector('#continue-run').onclick=()=>hydrate(prev);
    const timed=main.querySelector('#timed');
    if(timed)timed.onclick=()=>startQuiz(sampleUnit(pool),false,true);
    main.querySelectorAll("[data-n]").forEach(function (b) { b.addEventListener("click", function () { startQuiz((scope==="due"?pool:shuffle(pool)).slice(0, +b.getAttribute("data-n"))); }); });
    if (HUB.voice) HUB.voice.mount("practice", root);
  }
  function startQuiz(list,retry,timed) {
    run={list:list.map(it=>({...it,q:L.mix(it.fresh?it.q:HUB.lessons[it.lesson.id].quiz[Number(it.key.split(":")[1])],it.key)})),i:0,picks:[],retry:!!retry||scope==="due",end:timed?Date.now()+1500000:0};
    drawQ();
  }
  function drawQ() {
    var it = run.list[run.i], q = it.q, main = document.getElementById("pr-main");
    var h = '<div class="pq-top"><span class="num">Question ' + (run.i + 1) + ' of ' + run.list.length + '</span><span class="pq-meter"><span style="width:' + (100 * run.i / run.list.length).toFixed(1) + '%"></span></span>' +
      '<a href="#lesson-' + it.lesson.id + '" class="fc-tag">Lesson ' + it.lesson.num + '</a></div>';
    h += '<div class="pq-card"><p class="pq-q">' + q.q + '</p><div class="pq-opts" role="group" aria-label="Answer choices">';
    q.options.forEach(function (o, j) { h += '<button type="button" class="pq-opt" data-j="' + j + '"><span class="pq-l">' + LETTERS[j] + '</span><span>' + o + '</span></button>'; });
    h += '</div><div class="pq-fb" id="pq-fb" aria-live="polite"></div></div>';
    if(run.end)h=h.replace(/<a [^>]*class="fc-tag".*?<\/a>/,'<strong id="exam-clock"></strong>');
    main.innerHTML = h;
    main.querySelectorAll(".pq-opt").forEach(function (b) { b.addEventListener("click", function () { answer(+b.getAttribute("data-j")); }); });
    checkpoint();
    clearInterval(timer);
    if(run.end){timer=setInterval(clock,500);clock();if(!run)return;}
    if(run.picks[run.i]!=null){answer(run.picks[run.i],true);return}
    var first = main.querySelector(".pq-opt"); if (first) first.focus({ preventScroll: true });
    toMain();
    if (HUB.voice) HUB.voice.mount("practice", root);
  }
  function answer(j,restoring) {
    if(!run)return;
    if(run.end && Date.now()>=run.end){finish();return}
    var it = run.list[run.i], q = it.q, ok = j === q.answer, main = document.getElementById("pr-main");
    run.picks[run.i] = j;
    if(run.end){if(run.i+1===run.list.length)finish();else{run.i++;drawQ()} return}
    if(!restoring&&!it.fresh)L.note(it.key,ok,run.retry && scope!=="due");
    checkpoint();
    main.querySelectorAll(".pq-opt").forEach(function (b) {
      var k = +b.getAttribute("data-j"); b.disabled = true;
      if (k === q.answer) b.classList.add("right"); else if (k === j) b.classList.add("wrong"); else b.classList.add("dim");
    });
    var last = run.i === run.list.length - 1;
    var explanation = ok?q.why:L.explain(q,j);
    document.getElementById("pq-fb").innerHTML = '<div class="pq-verdict ' + (ok ? "ok" : "no") + '">' + (ok ? "Correct!" : "Not quite. The answer is " + LETTERS[q.answer] + ": " + q.options[q.answer] + ".") + '</div>' +
      (explanation ? '<p class="pq-why">' + explanation + '</p>' : '') +
      (!ok?L.coach(q):'') +
      '<div class="pq-next"><a href="#lesson-' + it.lesson.id + '" class="pq-review">Review lesson ' + it.lesson.num + '</a><button type="button" class="btn" id="pq-go">' + (last ? "See my score" : "Next question →") + '</button></div>';
    var go = document.getElementById("pq-go"); go.focus({ preventScroll: true });
    go.addEventListener("click", function () { if (last) finish(); else { run.i++; drawQ(); } });
  }
  function toMain() {
    var m = document.getElementById("pr-main"), top = m.getBoundingClientRect().top + window.scrollY - 70;
    if (window.scrollY > top) window.scrollTo({ top: Math.max(0, top) });
  }
  function finish() {
    var right = run.list.filter(function (it, i) { return run.picks[i] === it.q.answer; }).length, n = run.list.length, pct = Math.round(100 * right / n);
    var missed = run.list.filter(function (it, i) { return run.picks[i] !== it.q.answer; });
    clearInterval(timer);persist(null);
    
    if(run.end)run.list.forEach((it,i)=>{if(!it.fresh)L.note(it.key,run.picks[i]===it.q.answer)});
    if(!run.retry)L.score((run.end?"exam-":"practice-")+scope,right,n);
    var h = '<div class="pq-result"><div class="pq-score"><span class="pq-big num">' + pct + '%</span><span>' + right + ' of ' + n + ' correct</span></div>' +
      '<p>' + (missed.length ? "Check the reasoning below, then retry what you missed." : "All answers correct. Try an independent exercise to check your understanding.") + '</p><div class="pq-sizes">';
    if(run.end){
      const chapters=[...new Set(run.list.map(it=>it.lesson.chapter.n))].sort((a,b)=>a-b);
      h+='<div class="exam-summary">'+chapters.map(ch=>{
        const total=run.list.filter(it=>it.lesson.chapter.n===ch).length;
        const correct=total-missed.filter(it=>it.lesson.chapter.n===ch).length;
        return '<a class="study-link" href="#chapter-'+ch+'">Chapter '+ch+' · '+correct+'/'+total+' →</a>';
      }).join('')+'</div>';
    }
    if(run.retry)h+='<span>Review only · full scores unchanged</span>';
    if(run.end)h+='<a class="btn ghost" href="#case-'+scope.slice(-1)+'">Next · practical case</a>';
    if (missed.length) h += '<button type="button" class="pbtn primary" id="pq-retry">Retry the ' + missed.length + ' I missed</button>';
    h += '<button type="button" class="pbtn" id="pq-new">New set</button></div></div>';
    if (missed.length) {
      h += '<h3 class="pq-mh">Questions to review</h3><ol class="pq-missed">';
      run.list.forEach(function (it, i) {
        if (run.picks[i] === it.q.answer) return;
        h += '<li><p class="pq-q">' + it.q.q + '</p><p><span class="pq-yours">Your answer: ' + (it.q.options[run.picks[i]]||"Unanswered") + '</span><br><span class="pq-correct">Correct: ' + it.q.options[it.q.answer] + '</span></p>' +
          (it.q.why ? '<p class="pq-why">' + L.explain(it.q,run.picks[i]) + '</p>' : '') + L.coach(it.q) + '<a href="#lesson-' + it.lesson.id + '" class="pq-review">Lesson ' + it.lesson.num + '</a></li>';
      });
      h += '</ol>';
    }
    document.getElementById("pr-main").innerHTML = h;
    if (missed.length) document.getElementById("pq-retry").addEventListener("click", function () { startQuiz(shuffle(missed),true); });
    run=null;
    document.getElementById("pq-new").addEventListener("click", quizSetup);
    toMain();
    if (HUB.voice) HUB.voice.mount("practice", root);
  }

  HUB.practice = { render: render, stop, sampleUnit };
})();

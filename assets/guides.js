/* Short worked examples at the start of a lesson. These never change saved scores. */
(function () {
  "use strict";
  var HUB = window.HUB;
  function text(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function usd(n) { return "$" + n.toLocaleString("en-US"); }

  function diagram(example) {
    var rows = example.rows;
    if (example.kind === "split") {
      var total = rows[0][1];
      return '<div class="gx-split"><div class="gx-total">' + text(rows[0][0]) + '<strong>' + usd(total) + '</strong></div>' +
        '<div class="gx-bar" aria-hidden="true" data-no-voice>' +
        rows.slice(1).map(function (r) { return '<i style="flex:' + r[1] + '"></i>'; }).join("") + '</div>' +
        '<div class="gx-parts">' + rows.slice(1).map(function (r) {
          return '<div><span>' + text(r[0]) + '</span><strong>' + usd(r[1]) + '</strong></div>';
        }).join("") + '</div></div>';
    }
    if (example.kind === "entry") {
      return '<table class="gx-entry" data-say="Debit ' + text(rows[0][0]) + ' ' + usd(rows[0][1]) + '. Credit ' + text(rows[1][0]) + ' ' + usd(rows[1][1]) + '."><thead><tr><th scope="col">Account</th><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead>' +
        '<tbody><tr><th scope="row">' + text(rows[0][0]) + '</th><td>' + usd(rows[0][1]) + '</td><td></td></tr>' +
        '<tr><th scope="row">' + text(rows[1][0]) + '</th><td></td><td>' + usd(rows[1][1]) + '</td></tr></tbody></table>';
    }
    if (example.kind === "t") {
      var account = rows[0], balance = account[1] - account[2];
      return '<div class="gx-t"><strong>' + text(account[0]) + '</strong><div><span>Debit</span>' + usd(account[1]) +
        '</div><div><span>Credit</span>' + usd(account[2]) + '</div><b>' + usd(Math.abs(balance)) +
        (balance > 0 ? " debit balance" : balance < 0 ? " credit balance" : " balance") + '</b></div>';
    }
    return '<div class="gx-chain gx-' + example.kind + '">' + rows.map(function (r, i) {
      var marker = example.kind === "flow" ? '<span class="gx-number" aria-hidden="true" data-no-voice>' + (i + 1) + '</span>' : '';
      return '<div>' + marker + '<span>' + text(r[0]) + '</span><strong>' + text(r[1]) + '</strong></div>';
    }).join("") + '</div>';
  }

  function render(example) {
    return '<section class="sec gx" data-toc="Worked example">' +
      '<div class="eyebrow kind try">Worked example</div><h2>' + text(example.title) + '</h2>' +
      '<p>' + text(example.scene) + '</p><div class="gx-figure ws-say">' + diagram(example) + '</div>' +
      '<p class="gx-why">' + text(example.why) + '</p>' +
      '<div class="gx-check"><div class="eyebrow">Try it yourself</div><div class="gx-prompt ws-say">' + text(example.check.question) +
      '</div><div class="gx-options ws-say" data-say="' + text(example.check.choices.join(' or ')) + '?">' + example.check.choices.map(function (option) {
        return '<button class="opt" type="button">' + text(option) + '</button>';
      }).join("") + '</div><div class="gx-feedback" role="status"></div>' +
      '<button type="button" class="gx-reset" hidden>Try again</button></div></section>';
  }

  function bindCheck(body, check) {
    var box = body.querySelector(".gx-check"), options = box.querySelectorAll(".opt");
    var feedback = box.querySelector(".gx-feedback"), reset = box.querySelector(".gx-reset");
    options.forEach(function (opt, i) {
      opt.addEventListener("click", function () {
        var ok = i === check.answer;
        options.forEach(function (b) { b.disabled = true; });
        options[check.answer].classList.add("right");
        if (!ok) opt.classList.add("wrong");
        feedback.className = "gx-feedback feedback " + (ok ? "right" : "wrong");
        feedback.innerHTML = "<b>" + (ok ? "Correct." : "The answer is " + text(check.choices[check.answer]) + ".") + "</b> " + text(check.feedback);
        reset.hidden = false;
        reset.focus({ preventScroll: true });
        reset.scrollIntoView({ block: "nearest" });
        if (HUB.voice) HUB.voice.say(feedback);
      });
    });
    reset.addEventListener("click", function () {
      options.forEach(function (b) { b.disabled = false; b.classList.remove("right", "wrong"); });
      feedback.textContent = "";
      feedback.className = "gx-feedback";
      reset.hidden = true;
      options[0].focus();
    });
  }

  /* Link the first mention of a lesson term in each section to its own card.
     Restrict replacements to prose, leaving widgets, controls and formulas alone. */
  function linkTerms(body, def) {
    var cards = (def.cards && def.cards.terms || []).filter(function (c) {
      return c.term.length >= 3 && !/[<>]/.test(c.term);
    }).sort(function (a, b) { return b.term.length - a.term.length; });
    if (!cards.length) return;
    var terms = new Map();
    cards.forEach(function (c) {
      var name = c.term.toLowerCase().replace(/ \([^)]*\)/g, "");
      terms.set(name, c);
      if (/^(liabilities|assets|expenses|dividends|receivables|equity securities|debt securities|trading securities|current liabilities)$/.test(name)) {
        terms.set(name.endsWith("ies") ? name.slice(0, -3) + "y" : name.slice(0, -1), c);
      }
    });
    var names = Array.from(terms.keys()).sort(function (a, b) { return b.length - a.length; }).map(function (name) { return name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    var pattern = new RegExp("\\b(" + names.join("|") + ")(?:s)?\\b", "gi");
    var open = null, serial = 0;
    function close() {
      if (!open) return;
      open.trigger.setAttribute("aria-expanded", "false");
      open.note.hidden = true;
      open = null;
    }
    body.querySelectorAll("section[data-toc]").forEach(function (section) {
      var seen = new Set();
      section.querySelectorAll(":scope > p, :scope > .callout > p, :scope > .grid2 > .tile > p").forEach(function (p) {
        if (p.closest("[data-widget]") || p.querySelector("input, select, button, [aria-live]")) return;
        var walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function (node) {
          if (node.parentElement.closest("a, button, code, svg, [data-link], [data-no-voice]")) return;
          var value = node.nodeValue, fragment = document.createDocumentFragment(), start = 0;
          for (var match of value.matchAll(pattern)) {
            var card = terms.get(match[1].toLowerCase());
            if (!card || seen.has(card.term) || seen.size >= 4) continue;
            seen.add(card.term);
            fragment.append(value.slice(start, match.index));
            fragment.append(termButton(card, match[0], p));
            start = match.index + match[0].length;
          }
          if (start) { fragment.append(value.slice(start)); node.replaceWith(fragment); }
        });
      });
    });
    function termButton(card, label, paragraph) {
      var btn = document.createElement("button"), note = document.createElement("aside");
      var extra = (HUB.defs && HUB.defs[card.term]) || [];
      btn.type = "button"; btn.className = "gx-term"; btn.textContent = label;
      btn.title = "Explain " + card.term;
      btn.setAttribute("aria-label", "Explain " + label);
      note.id = "term-note-" + (++serial);
      note.className = "gx-note"; note.hidden = true;
      note.innerHTML = '<strong>' + text(card.term) + '</strong><p>' + (extra[0] || card.back) + '</p>' +
        (extra[1] ? '<p><b>Example</b> ' + extra[1] + '</p>' : '');
      paragraph.after(note);
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", note.id);
      btn.addEventListener("click", function () {
        var show = note.hidden;
        close();
        if (!show) return;
        open = { trigger: btn, note: note };
        btn.setAttribute("aria-expanded", "true"); note.hidden = false;
        note.scrollIntoView({ block: "nearest" });
        if (HUB.voice) HUB.voice.say(note);
      });
      return btn;
    }
  }

  HUB.guides = { render: render, bind: function (body, def, example) {
    if (example) bindCheck(body, example.check);
    linkTerms(body, def);
  }};
})();

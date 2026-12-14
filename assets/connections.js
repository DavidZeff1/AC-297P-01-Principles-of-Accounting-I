/* Render the same section diagrams in place and in the lesson's recap. */
(function () {
  "use strict";
  var HUB = window.HUB;
  var words = { "+": "plus", "−": "minus", "×": "times", "÷": "divided by", "=": "equals" };
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function node(label, extra) {
    var parts = label.split("~");
    return '<div class="cm-node ' + (extra || "") + '"><strong>' + esc(parts[0]) + '</strong>' +
      (parts[1] ? '<span>' + esc(parts[1]) + '</span>' : '') + '</div>';
  }
  function diagram(data) {
    var kind = data[0], items = data.slice(1), html, count;
    var speech = items.map(function (s) { return words[s] || s.replace("~", ", "); }).join(kind === "formula" ? " " : ". ");
    if (kind === "branch") {
      var root = items.shift();
      count = items.length;
      html = node(root, "cm-root") + '<div class="cm-branches">' + items.map(function (s) {
        return '<div class="cm-arm">' + node(s) + '</div>';
      }).join("") + '</div>';
    } else {
      var formula = kind === "formula";
      var equal = items.indexOf("=");
      count = formula ? (items.length + 1) / 2 : items.length;
      html = items.map(function (s, i) {
        if (formula && i % 2) return '<span class="cm-op" aria-hidden="true">' + esc(s) + '</span>';
        var arrow = i && !formula ? '<span class="cm-arrow" aria-hidden="true"></span>' : '';
        var result = formula && equal === 1 ? i === 0 : i === items.length - 1;
        return arrow + node(s, result ? "cm-result" : "");
      }).join("");
    }
    return '<div class="cm-graph cm-' + kind + ' cm-n' + count + ' ws-say" style="--cm-count:' + count +
      '" data-say="' + esc(speech) + '">' + html + '</div>';
  }

  var icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="2" width="8" height="5" rx="1"/><path d="M12 7v5M5 17v-5h14v5"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/></svg>';
  function mount(body, id, jump) {
    var lesson = HUB.connections && HUB.connections[id];
    if (!lesson) return;
    var sections = Array.from(body.querySelectorAll("section[data-toc]"));
    var topics = sections.map(function (el, index) {
      var name = el.getAttribute("data-toc");
      return { name: name, el: el, index: index, chart: lesson.sections[name] };
    });
    var content = topics.filter(function (topic) { return topic.chart; });
    var recap = topics.find(function (topic) { return topic.name === "Recap"; });
    if (!recap) return;
    function link(topic, label) {
      return '<button type="button" class="cm-jump" data-cm-go="' + topic.index + '">' + esc(label) + '</button>';
    }
    function switcher(label, index) {
      return '<button type="button" class="cm-switch" aria-expanded="false" aria-controls="cm-more-' + index +
        '">' + esc(label) + '</button>';
    }
    function heading(label) {
      return '<div class="cm-title">' + icon + esc(label) + '</div>';
    }
    function reviewRow(topic, i) {
      return '<div class="cm-review-row">' + switcher((i + 1) + '. ' + topic.name, "review-" + i) +
        '<div hidden class="cm-content" id="cm-more-review-' + i + '">' + diagram(topic.chart) +
        link(topic, "Revisit section →") + '</div></div>';
    }

    topics.forEach(function (topic) {
      var box = document.createElement("div");
      box.className = "cm-box";
      if (topic === recap) {
        box.classList.add("cm-review");
        box.innerHTML = heading("How it all fits together") + diagram(lesson.overview) +
          '<div class="cm-head"><strong>Section diagrams</strong><button type="button" class="cm-expand">Show all</button></div>' +
          content.map(reviewRow).join("");
        topic.el.querySelector("h2").after(box);
        return;
      }
      var caption = topic.chart ? "Section summary" : topic.name === "Practice check" ? "Review help" : "Connections";
      box.innerHTML = '<div class="cm-head">' + heading(caption) + switcher("Lesson map", topic.index) + '</div>' +
        (topic.chart ? diagram(topic.chart) : '') +
        '<div hidden class="cm-content" id="cm-more-' + topic.index + '">' +
        '<div class="cm-subtitle">How it all fits together</div>' + diagram(lesson.overview) +
        link(recap, "Review all section diagrams →") + '</div>';
      if (!topic.chart) box.classList.add("cm-compact");
      if (topic.chart) {
        var recall = document.createElement("button");
        recall.className = "cm-recall";
        recall.type = "button";
        recall.textContent = "Test yourself · hide a step";
        var graph = box.querySelector(".cm-graph");
        var nodes = graph.querySelectorAll(".cm-node");
        var index = nodes.length - 1, original = graph.dataset.say;
        recall.onclick = function () {
          var covered = graph.querySelector(".cm-covered");
          if (covered) {
            covered.classList.remove("cm-covered");
            covered.removeAttribute("aria-label");
            graph.dataset.say = original;
            index = (index + nodes.length - 1) % nodes.length;
            recall.textContent = "Hide another step";
          } else {
            nodes[index].classList.add("cm-covered");
            nodes[index].setAttribute("aria-label", "Missing step");
            graph.dataset.say = "Recall the missing step.";
            recall.textContent = "Reveal the missing step";
          }
        };
        box.appendChild(recall);
      }
      topic.el.appendChild(box);
    });

    var controls = Array.from(recap.el.querySelectorAll(".cm-switch"));
    var all = recap.el.querySelector(".cm-expand");
    function toggle(btn, show) {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      panel.hidden = !show;
      btn.setAttribute("aria-expanded", String(show));
    }
    function sync() {
      all.textContent = controls.every(function (b) { return b.getAttribute("aria-expanded") === "true"; }) ? "Collapse all" : "Show all";
    }
    body.addEventListener("click", function (e) {
      var b = e.target.closest(".cm-box button");
      if (!b || b.classList.contains("cm-recall")) return;
      if (b.hasAttribute("data-cm-go")) {
        jump(Number(b.getAttribute("data-cm-go")));
        return;
      }
      if (b === all) {
        var expand = controls.some(function (c) { return c.getAttribute("aria-expanded") !== "true"; });
        controls.forEach(function (c) { toggle(c, expand); });
      } else {
        var show = b.getAttribute("aria-expanded") !== "true";
        toggle(b, show);
        if (show) {
          var panel = document.getElementById(b.getAttribute("aria-controls"));
          panel.scrollIntoView({ block: "nearest" });
          if (HUB.voice) HUB.voice.say(panel.querySelector(".cm-graph"));
        }
      }
      sync();
    });
  }
  HUB.maps = { mount: mount, diagram: diagram };
})();

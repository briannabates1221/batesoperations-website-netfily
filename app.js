// Hero inspection: the pair starts at thumbnail size, then opens for checking.
(function () {
  var table = document.querySelector("[data-inspect]");
  if (!table) return;
  var panel = table.querySelector(".panel");
  var title = document.getElementById("i-title");
  var text = document.getElementById("i-text");
  var count = document.getElementById("i-count");
  var row = document.getElementById("i-found");
  var boxes = table.querySelectorAll("[data-box]");
  var toggle = document.getElementById("i-toggle");
  var cta = document.getElementById("i-cta");
  var found = 0;

  function tally() {
    count.textContent = found + " of 2 found";
    boxes.forEach(function (b, i) { b.classList.toggle("on", i < found); });
  }

  function size(thumb) {
    table.classList.toggle("is-thumb", thumb);
    toggle.textContent = thumb ? "View at full size" : "Back to thumbnail";
    row.hidden = thumb;
    if (thumb) {
      panel.classList.remove("verdict");
      if (cta) { cta.hidden = true; toggle.classList.remove("plain"); }
      title.textContent = "At thumbnail size, they look the same.";
      text.textContent = "One is the approved reference. One is the AI file. Open them up and look again.";
    } else if (found < 2) {
      title.textContent = "Two details changed.";
      text.textContent = "Click the parts of the AI file that do not match the reference.";
    } else {
      verdict();
    }
    tally();
  }

  function verdict() {
    panel.classList.add("verdict");
    if (cta) { cta.hidden = false; toggle.classList.add("plain"); }
    title.textContent = "Decision: Reject";
    text.textContent = "You found both. The label says Oak Wash, 200 mL. The reference says Oat Wash, 250 mL. Now picture 50 files like this the night before client review.";
  }

  toggle.addEventListener("click", function () {
    size(!table.classList.contains("is-thumb"));
  });

  table.querySelectorAll(".spot").forEach(function (spot) {
    spot.addEventListener("click", function () {
      if (spot.classList.contains("found")) return;
      if (spot.dataset.diff) {
        spot.classList.add("found");
        found += 1;
        if (found === 2) verdict();
        else {
          title.textContent = "That is one.";
          text.textContent = spot.dataset.diff;
        }
      } else {
        spot.classList.add("same");
        title.textContent = "This part matches.";
        text.textContent = spot.dataset.same;
      }
      tally();
    });
  });

  toggle.hidden = false;
  size(true);
})();

// Intake form: say so early when a batch is larger than the pilot covers.
(function () {
  [["images", 50, "images"], ["skus", 15, "SKUs"]].forEach(function (r) {
    var input = document.getElementById(r[0]);
    var hint = document.getElementById(r[0] + "-hint");
    if (!input || !hint) return;
    var usual = hint.textContent;
    input.addEventListener("input", function () {
      var over = Number(input.value) > r[1];
      hint.textContent = over ? "A $149 single batch stops at " + r[1] + " " + r[2] + ". Send it anyway and I will tell you what is possible." : usual;
      hint.classList.toggle("over", over);
    });
  });
})();

// Cost calculator: rework from the visitor's own numbers.
(function () {
  var miss = document.getElementById("c-miss");
  var hours = document.getElementById("c-hours");
  var rate = document.getElementById("c-rate");
  var out = document.getElementById("c-total");
  if (!miss || !hours || !rate || !out) return;
  function n(el) { var v = parseFloat(el.value); return isFinite(v) && v > 0 ? v : 0; }
  function run() {
    var total = Math.round(n(miss) * n(hours) * n(rate));
    out.textContent = "$" + total.toLocaleString("en-US");
  }
  [miss, hours, rate].forEach(function (el) { el.addEventListener("input", run); });
  run();
})();

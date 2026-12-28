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

// Intake: preserve the existing Netlify form and preselect the actual request.
(function () {
  var form = document.getElementById("request-form");
  if (!form) return;
  var inputs = Array.prototype.slice.call(form.querySelectorAll('input[name="request"]'));
  var images = document.getElementById("images");
  var skus = document.getElementById("skus");
  var imageHint = document.getElementById("images-hint");
  var skuHint = document.getElementById("skus-hint");
  var summary = document.getElementById("request-summary");
  var button = document.getElementById("request-submit");
  var key = new URLSearchParams(window.location.search).get("request");
  var allowed = ["free","batch","monthly","sample"];
  if (allowed.indexOf(key) !== -1) {
    var chosen = document.getElementById("request-" + key);
    if (chosen) chosen.checked = true;
  }
  function update() {
    var selected = inputs.find(function (i) { return i.checked; });
    if (!selected) {
      images.removeAttribute("max");
      images.setCustomValidity("");
      imageHint.textContent = "Free test: up to 5 stills. Paid batch: up to 50 stills.";
      skuHint.textContent = "Paid batch: maximum 15 SKUs.";
      imageHint.classList.toggle("over", false);
      skuHint.classList.toggle("over", false);
      summary.textContent = "Choose an option above. The free test is $0; submitting a request is free.";
      button.textContent = "Send my request";
      return;
    }
    var mode = selected.id.replace("request-", "");
    var free = mode === "free", monthly = mode === "monthly", sample = mode === "sample";
    var maxImages = free ? 5 : 50;
    var count = Number(images.value);
    var over = !sample && count > maxImages;
    var skuOver = !sample && !free && Number(skus.value) > 15;
    if (free) {
      images.setAttribute("max","5");
      images.setCustomValidity(over ? "A free test covers up to five images. Choose the batch option for more." : "");
    } else {
      images.removeAttribute("max");
      images.setCustomValidity("");
    }
    imageHint.textContent = sample ? "Not needed for the fictional sample." : (over ? (free ? "Choose five or fewer for the free test, or select the paid batch." : "The paid batch covers up to 50 stills; larger requests need separate scope.") : (free ? "Up to five stills in your free test." : "Up to 50 stills per paid batch."));
    skuHint.textContent = sample ? "Not needed for the fictional sample." : (free ? "Provide the matching approved reference for each SKU." : (skuOver ? "The paid batch covers up to 15 SKUs; larger requests need separate scope." : "Maximum 15 SKUs per paid batch."));
    imageHint.classList.toggle("over",over);
    skuHint.classList.toggle("over",skuOver);
    summary.textContent = free ? "Free test: up to five stills. No payment or obligation. I will agree on a private file transfer before reviewing." : monthly ? "Monthly QA: $499/month, up to four batches. This is an inquiry, not a subscription or payment." : sample ? "Fictional sample only: no actual product files are needed." : "$149 batch: up to 50 stills and 15 SKUs. Submitting a request is free; payment instructions follow acceptance by email. The 48-hour window begins after acceptance and receipt of complete inputs.";
    button.textContent = free ? "Request my free 5-image test" : monthly ? "Ask about monthly QA" : sample ? "Request fictional sample" : "Request my $149 batch check";
  }
  inputs.forEach(function(i){i.addEventListener("change",update);});
  images.addEventListener("input",update); skus.addEventListener("input",update);
  update();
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

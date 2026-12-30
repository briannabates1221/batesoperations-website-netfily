// Bates Operations. Every page works without this file; it adds motion and shortcuts.
(function () {
  var d = document, $ = function (s, r) { return (r || d).querySelector(s); };
  var all = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var calm = matchMedia("(prefers-reduced-motion: reduce)");
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  // Sections arrive once. Anything already on screen is left alone.
  var io = "IntersectionObserver" in window && new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add("arrive");
      e.target.classList.remove("pre");
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  if (io) all("[data-reveal]").forEach(function (el) {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre"); io.observe(el); }
  });

  // Hero: find the two errors
  var hunt = $("[data-hunt]");
  if (hunt) {
    var pic = $(".hunt-pic .pic", hunt), count = $("[data-count]", hunt), say = $("[data-say]", hunt);
    var found = function (n) {
      hunt.classList.add("f" + n);
      var btn = $("[data-spot='" + n + "']", hunt);
      if (btn) btn.disabled = true;
      if (!(hunt.classList.contains("f1") && hunt.classList.contains("f2"))) {
        count.textContent = "That's one."; say.textContent = "One more to find.";
      }
    };
    pic.addEventListener("click", function (e) {
      if (hunt.classList.contains("f1") && hunt.classList.contains("f2")) return;
      var s = e.target.closest("[data-spot]");
      if (s) return found(s.dataset.spot);
      count.textContent = "That part matches."; say.textContent = "Look at the words and numbers.";
      pic.classList.remove("no"); void pic.offsetWidth; pic.classList.add("no");
    });
    $(".show", hunt).addEventListener("click", function () { found(1); found(2); });
  }

  // Statement and inspection bench follow the scroll
  var big = $("[data-light]"), lines = big ? all("span", big) : [];
  var scan = $("[data-scan]"), at = -1, shots, notes, picks;
  if (big && !calm.matches) big.classList.add("dim");
  function show(i) {
    if (i === at) return;
    at = i;
    [shots, notes].forEach(function (l) { l.forEach(function (el, n) { el.classList.toggle("on", n === i); }); });
    picks.forEach(function (b, n) {
      if (n <= i) b.classList.add("seen");
      if (n === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
  }
  function pinned() { return scan.classList.contains("pin"); }
  function fit() {
    if (!scan) return;
    scan.classList.toggle("pin", !calm.matches && innerHeight >= 600);
    var svg = $(".shots svg", scan);
    if (svg) scan.style.setProperty("--sheet", svg.getBoundingClientRect().height + "px");
  }
  function frame() {
    queued = false;
    if (big && big.classList.contains("dim")) lines.forEach(function (l) {
      if (l.getBoundingClientRect().top < innerHeight * 0.68) l.classList.add("lit");
    });
    if (scan && pinned()) {
      var r = scan.getBoundingClientRect();
      show(clamp(Math.floor(-r.top / (r.height - innerHeight) * 5), 0, 4));
    }
  }
  var queued = false;
  function ask() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  if (scan) {
    shots = all(".shots>li", scan); notes = all(".notes>li", scan); picks = all("[data-shot]", scan);
    picks.forEach(function (b, i) {
      b.addEventListener("click", function () {
        if (!pinned()) return show(i);
        var r = scan.getBoundingClientRect();
        scrollTo({ top: scrollY + r.top + (i + 0.5) / 5 * (r.height - innerHeight), behavior: "smooth" });
      });
    });
    fit(); show(0);
    addEventListener("resize", function () { fit(); ask(); });
    calm.addEventListener("change", function () { fit(); if (big) big.classList.toggle("dim", !calm.matches); ask(); });
  }
  if (big || scan) { addEventListener("scroll", ask, { passive: true }); ask(); }

  // Tabs
  all("[data-tabs]").forEach(function (box) {
    var tabs = all("[role=tab]", box), panels = all("[role=tabpanel]", box);
    box.classList.add("panels-ready");
    function pick(i, focus) {
      tabs.forEach(function (t, n) { t.setAttribute("aria-selected", n === i); t.tabIndex = n === i ? 0 : -1; });
      panels.forEach(function (p, n) { p.classList.toggle("on", n === i); });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(i); });
      t.addEventListener("keydown", function (e) {
        var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault(); pick((to + tabs.length) % tabs.length, true);
      });
    });
  });

  // Price slider: carries the image count into the request form
  var n = $("#n");
  if (n) {
    var run = function () {
      $("#n-out").textContent = n.value;
      $("#n-each").textContent = "That is $" + (149 / n.value).toFixed(2) + (n.value === "1" ? " for one image." : " an image.");
      n.style.setProperty("--at", (n.value - 1) / 49 * 100 + "%");
      $("[data-carry]").href = "intake.html?images=" + n.value;
    };
    n.addEventListener("input", run); run();
    $("[data-carry]").href = "intake.html";
  }
  var images = $("#images"), q = parseInt(new URLSearchParams(location.search).get("images"), 10);
  if (images && q >= 1 && q <= 50) images.value = q;

  // Request form: say so early when a batch is larger than the batch check covers
  [["images", 50, "images"], ["skus", 15, "SKUs"]].forEach(function (r) {
    var input = $("#" + r[0]), hint = $("#" + r[0] + "-hint");
    if (!input || !hint) return;
    var usual = hint.textContent;
    input.addEventListener("input", function () {
      var over = Number(input.value) > r[1];
      hint.textContent = over ? "The $149 batch check covers up to " + r[1] + " " + r[2] + "." : usual;
      hint.classList.toggle("over", over);
    });
  });

  // Checklist count
  var tally = $("[data-tally]");
  if (tally) {
    var boxes = all(".check input");
    d.addEventListener("change", function () {
      var k = boxes.filter(function (b) { return b.checked; }).length;
      $("[data-done]").textContent = k;
      tally.style.setProperty("--p", k / boxes.length);
    });
  }

  // Newsletter reminder: once, after most of an article is read, never over the sign-up itself
  var nudge = $("[data-nudge]"), sign = $("#signup");
  if (nudge && sign && io) {
    var seen = false;
    try { seen = localStorage.getItem("news") === "no"; } catch (e) {}
    if (!seen) {
      nudge.classList.add("away"); nudge.hidden = false;
      var ripe = false, near = false;
      var set = function () { nudge.classList.toggle("away", !(ripe && !near && !seen)); };
      new IntersectionObserver(function (es) { near = es[0].isIntersecting || es[0].boundingClientRect.top < 0; set(); }).observe(sign);
      addEventListener("scroll", function () {
        var b = $(".post .body"), r = b.getBoundingClientRect();
        if (!ripe && (innerHeight - r.top) / r.height > 0.6) { ripe = true; set(); }
      }, { passive: true });
      var stop = function () { seen = true; set(); try { localStorage.setItem("news", "no"); } catch (e) {} };
      $(".nudge-x", nudge).addEventListener("click", stop);
      $(".btn", nudge).addEventListener("click", function () { stop(); setTimeout(function () { $("#news-email").focus({ preventScroll: true }); }, 500); });
    }
  }
})();

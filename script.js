// Wren Ellis — Built By My Agent. Small, honest JavaScript.
(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Copy-to-clipboard buttons */
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy") || "";
      function done() {
        var old = btn.textContent;
        btn.textContent = "Copied ✓";
        btn.classList.add("copied");
        setTimeout(function () { btn.textContent = old; btn.classList.remove("copied"); }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); });
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { /* leave button as-is */ }
        document.body.removeChild(ta);
      }
    });
  });

  /* Animate progress bars when they scroll into view */
  function fillBar(bar) {
    var fill = bar.querySelector(".bar-fill");
    if (!fill) return;
    var pct = parseFloat(fill.getAttribute("data-pct") || "0");
    fill.style.width = pct + "%";
  }
  var bars = document.querySelectorAll(".bar");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var barObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { fillBar(e.target); barObs.unobserve(e.target); } });
    }, { threshold: 0.35 });
    bars.forEach(function (b) { barObs.observe(b); });
  } else {
    bars.forEach(fillBar);
  }

  /* Gentle reveal-on-scroll for cards and phases */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var targets = document.querySelectorAll(".card, .phase, .progress-card, .addr-card, .faq details, .social-grid li");
    targets.forEach(function (t) { t.classList.add("reveal"); });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px 60px 0px" });
    targets.forEach(function (t) { obs.observe(t); });
    /* Safety net: content must never stay invisible if observation stalls */
    setTimeout(function () {
      targets.forEach(function (t) { t.classList.add("in"); });
      bars.forEach(fillBar);
    }, 3000);
  }
})();

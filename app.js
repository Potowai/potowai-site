/* Language preference only. No content is injected, hidden or animated here.
   The preference is set when a visitor uses the visible language link; the
   English root then honours it on a later visit. /fr/ is real static HTML. */
(function () {
  "use strict";

  var switcher = document.getElementById("langToggle");
  if (switcher) {
    switcher.addEventListener("click", function () {
      try {
        localStorage.setItem("potowai-lang", switcher.getAttribute("lang") || "en");
      } catch (error) {
        /* storage may be unavailable — the link still works on its own */
      }
    });
  }

  var isRoot = window.location.pathname === "/" || window.location.pathname === "";
  var isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
  if (!isRoot || !isHttp) return;

  try {
    var url = new URL(window.location.href);
    if (localStorage.getItem("potowai-lang") === "fr" && !url.searchParams.has("lang")) {
      window.location.replace("/fr/");
    }
  } catch (error) {
    /* no redirect — the static English page remains fully usable */
  }
})();

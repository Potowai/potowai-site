/* Harbour House Cafe demo.
   All editable content lives in menu.json. See EDITING.md or open admin.html. */
(function () {
  "use strict";

  var FILTERS = {
    all: function () { return true; },
    vegetarian: function (tags) { return tags.indexOf("V") > -1 || tags.indexOf("VG") > -1 || tags.indexOf("VGA") > -1; },
    vegan: function (tags) { return tags.indexOf("VG") > -1 || tags.indexOf("VGA") > -1; },
    "gluten-free": function (tags) { return tags.indexOf("GF") > -1 || tags.indexOf("GFA") > -1; },
    kids: function (tags, sectionTitle) { return /kids/i.test(sectionTitle); }
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function price(p) {
    if (p === null || p === undefined) return "";
    return "$" + (Number.isInteger(p) ? p : p.toFixed(2));
  }

  function openStatus(hours) {
    var el = document.getElementById("open-status");
    if (!el || !hours) return;
    try {
      var now = new Date(new Date().toLocaleString("en-US", { timeZone: "Pacific/Auckland" }));
      var mins = now.getHours() * 60 + now.getMinutes();
      var open = parseInt(hours.opens.slice(0, 2), 10) * 60 + parseInt(hours.opens.slice(3), 10);
      var close = parseInt(hours.closes.slice(0, 2), 10) * 60 + parseInt(hours.closes.slice(3), 10);
      el.textContent = mins >= open && mins < close ? "· Open now" : "· Opens 7am";
    } catch (e) { /* keep quiet */ }
  }

  function itemHtml(item) {
    var tags = item.tags || [];
    var tagText = tags.length ? ' <span class="menu-item-tags">' + esc(tags.join(" · ")) + "</span>" : "";
    var html = '<div class="menu-item"><div class="menu-item-head">' +
      '<span class="menu-item-name">' + esc(item.name) + tagText + "</span>" +
      '<span class="menu-item-dots"></span>' +
      '<span class="menu-item-price">' + esc(price(item.price)) + "</span></div>";
    if (item.description) html += '<p class="menu-item-desc">' + esc(item.description) + "</p>";
    (item.variants || []).forEach(function (v) {
      html += '<div class="menu-variant"><span>' + esc(v.name) +
        (v.label ? ' <span class="menu-item-tags">' + esc(v.label) + "</span>" : "") +
        '</span><span class="menu-item-dots"></span><span>' + esc(price(v.price)) + "</span></div>";
    });
    return html + "</div>";
  }

  function renderMenu(data, filter) {
    var list = document.getElementById("menu-list");
    var test = FILTERS[filter] || FILTERS.all;
    var html = "";
    (data.menu.sections || []).forEach(function (section) {
      var items = (section.items || []).filter(function (item) {
        return test(item.tags || [], section.title || "");
      });
      if (!items.length) return;
      html += '<div class="menu-section"><h3>' + esc(section.title) + "</h3>" +
        items.map(itemHtml).join("") + "</div>";
    });
    if (filter === "all" && data.menu.addons) {
      var addons = data.menu.addons.items.map(function (a) {
        return esc(a.name) + " " + esc(price(a.price));
      }).join(" &nbsp;·&nbsp; ");
      html += '<div class="menu-section"><h3>' + esc(data.menu.addons.title) + "</h3>" +
        '<p class="addons-line">' + addons + "</p></div>";
    }
    list.innerHTML = html || '<p class="loading">Nothing in this filter today. Ask us, we can usually adapt a dish.</p>';
  }

  function paragraphs(el, texts) {
    if (!el) return;
    el.innerHTML = (texts || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  }

  function render(data) {
    openStatus(data.hours);
    if (data.welcome) document.getElementById("welcome-text").textContent = data.welcome;
    if (data.menu && data.menu.intro) document.getElementById("menu-intro").textContent = data.menu.intro;
    paragraphs(document.getElementById("about-text"), data.about && data.about.paragraphs);
    paragraphs(document.getElementById("coffee-text"), data.coffee && data.coffee.paragraphs);
    if (data.functions) {
      var f = document.getElementById("functions-text");
      f.innerHTML = "<p>" + esc(data.functions.intro || "") + "</p>" +
        (data.functions.items || []).map(function (i) {
          return "<p><strong>" + esc(i.title) + ".</strong> " + esc(i.text) + "</p>";
        }).join("");
    }
    var gallery = document.getElementById("gallery");
    gallery.innerHTML = (data.gallery || []).slice(0, 6).map(function (g) {
      return '<img src="' + esc(g.url) + '" alt="' + esc(g.alt) + '" loading="lazy">';
    }).join("");
    document.getElementById("reviews-list").innerHTML = (data.reviews || []).map(function (r) {
      return '<div class="review"><p class="review-stars" aria-label="' + esc(r.rating) + ' out of 5 stars">★★★★★</p>' +
        '<p class="review-text">“' + esc(r.text) + '”</p>' +
        '<p class="review-name">' + esc(r.name) + " · " + esc(r.source) + (r.date ? " · " + esc(r.date) : "") + "</p></div>";
    }).join("");
    document.getElementById("faq-list").innerHTML = (data.faqs || []).map(function (f) {
      return '<div class="faq-item"><h3>' + esc(f.question) + "</h3><p>" + esc(f.answer) + "</p></div>";
    }).join("");
    renderMenu(data, "all");

    document.querySelectorAll(".filters button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filters button").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderMenu(data, btn.getAttribute("data-filter"));
      });
    });

    /* FAQ structured data, built from the same content. */
    var faqLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": (data.faqs || []).map(function (f) {
        return { "@type": "Question", "name": f.question,
                 "acceptedAnswer": { "@type": "Answer", "text": f.answer } };
      })
    };
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(faqLd);
    document.head.appendChild(script);
  }

  fetch("menu.json")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(render)
    .catch(function () {
      document.getElementById("menu-list").innerHTML =
        '<p class="loading">Menu unavailable here. Please call <a href="tel:+6478665637">07 866 5637</a>.</p>';
    });
})();

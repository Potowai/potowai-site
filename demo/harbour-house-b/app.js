/* ==========================================================================
   THE HARBOUR HOUSE CAFE — CONCEPT DEMO
   app.js — renders editable content from content.js and wires up behaviour.

   Nothing in here needs editing to change menu, prices, hours or reviews.
   Edit content.js instead.

   1. Bind business details (hours strip, phones, address, email, links...)
   2. Render menu from CONTENT.menu
   3. Render filter chips + filter behaviour
   4. Render seasonal specials, regulars' favourites and reviews
   5. Live open/closed status on Pacific/Auckland time
   6. Highlight the current section in the sticky nav
   ========================================================================== */

(function () {
  'use strict';

  var C = window.CONTENT;
  if (!C) {
    console.error('content.js did not load — site content unavailable.');
    return;
  }

  /* ------------------------------ helpers ------------------------------- */

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function getPath(obj, path) {
    return String(path).split('.').reduce(function (acc, key) {
      return acc == null ? undefined : acc[key];
    }, obj);
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function icon(name, extraClass) {
    return (
      '<svg class="icon' + (extraClass ? ' ' + extraClass : '') +
      '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>'
    );
  }

  function formatPrice(price) {
    if (price === null || price === undefined) return null;
    return Number.isInteger(price) ? String(price) : Number(price).toFixed(2);
  }

  /* ---------------------- 1. bind business details ---------------------- */

  function applyBindings() {
    $$('[data-bind]').forEach(function (el) {
      var value = getPath(C, el.getAttribute('data-bind'));
      if (value !== undefined && value !== null) el.textContent = String(value);
    });
    $$('[data-bind-href]').forEach(function (el) {
      var value = getPath(C, el.getAttribute('data-bind-href'));
      if (value) el.setAttribute('href', value);
    });
    $$('[data-bind-src]').forEach(function (el) {
      var value = getPath(C, el.getAttribute('data-bind-src'));
      if (value) el.setAttribute('src', value);
    });
  }

  /* --------------------------- 2. menu render --------------------------- */

  function tagDisplay(code) {
    return code === 'KIDS' ? 'Kids' : code;
  }

  function tagLabel(code) {
    return (C.tagLabels && C.tagLabels[code]) || code;
  }

  function menuItemHTML(item) {
    var tags = Array.isArray(item.tags) ? item.tags : [];
    var variants = Array.isArray(item.variants) ? item.variants : [];
    var priceText = formatPrice(item.price);
    var priceHTML = priceText === null
      ? '<span class="menu-price menu-price--ask">Ask at counter</span>'
      : '<span class="menu-price">$' + esc(priceText) + '</span>';

    var head = variants.length
      ? '<div class="menu-item-head">' +
          '<h4 class="menu-item-name">' + esc(item.name) + '</h4>' +
        '</div>'
      : '<div class="menu-item-head">' +
          '<h4 class="menu-item-name">' + esc(item.name) + '</h4>' +
          '<span class="menu-leader" aria-hidden="true"></span>' +
          priceHTML +
        '</div>';

    var variantsHTML = variants.length
      ? '<ul class="menu-variants" role="list">' +
          variants.map(function (variant) {
            var vPrice = formatPrice(variant.price);
            var vTags = Array.isArray(variant.tags) ? variant.tags : [];
            return (
              '<li class="menu-variant">' +
                '<span class="menu-variant-name">' + esc(variant.name) +
                  (vTags.length
                    ? ' <span class="menu-variant-tag">(' + esc(vTags.map(tagDisplay).join(', ')) + ')</span>'
                    : '') +
                '</span>' +
                '<span class="menu-leader" aria-hidden="true"></span>' +
                (vPrice === null
                  ? '<span class="menu-price menu-price--ask">Ask at counter</span>'
                  : '<span class="menu-price">$' + esc(vPrice) + '</span>') +
              '</li>'
            );
          }).join('') +
        '</ul>'
      : '';

    var meta = '';
    if (item.favourite || tags.length) {
      meta = '<div class="menu-item-meta">' +
        (item.favourite
          ? '<span class="menu-fav">' + icon('star', 'icon--tiny') + 'Regulars’ favourite</span>'
          : '') +
        (tags.length
          ? '<ul class="menu-tags" role="list" aria-label="Dietary">' +
            tags.map(function (code) {
              return '<li><span class="tag" title="' + esc(tagLabel(code)) +
                '" aria-label="' + esc(tagLabel(code)) + '">' + esc(tagDisplay(code)) + '</span></li>';
            }).join('') +
            '</ul>'
          : '') +
        '</div>';
    }

    return (
      '<li class="menu-item" data-tags="' + esc(tags.join(' ')) + '">' +
        head +
        (item.desc ? '<p class="menu-item-desc">' + esc(item.desc) + '</p>' : '') +
        variantsHTML +
        meta +
      '</li>'
    );
  }

  function renderMenu() {
    var root = $('#menuRoot');
    if (!root) return;
    root.innerHTML = C.menu.map(function (group) {
      return (
        '<section class="menu-group" data-group="' + esc(group.id) + '" aria-labelledby="menu-' + esc(group.id) + '">' +
          '<div class="menu-group-head">' +
            '<h3 class="menu-group-title" id="menu-' + esc(group.id) + '">' + esc(group.title) + '</h3>' +
            (group.note ? '<p class="menu-group-note">' + esc(group.note) + '</p>' : '') +
          '</div>' +
          '<ul class="menu-items" role="list">' +
            group.items.map(menuItemHTML).join('') +
          '</ul>' +
        '</section>'
      );
    }).join('');
  }

  /* ------------------- 3. filters + dietary legend ---------------------- */

  var activeFilter = 'all';

  function renderLegend() {
    var legend = $('#menuLegend');
    if (!legend || !Array.isArray(C.legend)) return;
    legend.innerHTML = C.legend.map(function (code) {
      return '<span class="legend-item"><strong>' + esc(tagDisplay(code)) + '</strong> ' +
        esc(tagLabel(code)) + '</span>';
    }).join('') +
      '<span class="legend-item"><strong>' + icon('star', 'icon--tiny') + '</strong> Regulars’ favourite</span>';
  }

  function renderFilters() {
    var wrap = $('#menuFilters');
    if (!wrap) return;
    wrap.innerHTML = C.filters.map(function (filter) {
      return '<button type="button" class="chip" data-filter="' + esc(filter.id) +
        '" aria-pressed="' + (filter.id === activeFilter ? 'true' : 'false') + '">' +
        esc(filter.label) + '</button>';
    }).join('');
  }

  function applyFilter(filterId) {
    var filter = C.filters.filter(function (f) { return f.id === filterId; })[0] || C.filters[0];
    activeFilter = filter.id;

    $$('#menuFilters .chip').forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === filter.id ? 'true' : 'false');
    });

    var total = 0;
    var shown = 0;

    $$('#menuRoot .menu-group').forEach(function (group) {
      var groupShown = 0;
      $$('.menu-item', group).forEach(function (item) {
        total += 1;
        var tags = (item.getAttribute('data-tags') || '').split(' ').filter(Boolean);
        var match = !filter.tags || filter.tags.some(function (t) { return tags.indexOf(t) !== -1; });
        item.hidden = !match;
        if (match) {
          shown += 1;
          groupShown += 1;
        }
      });
      group.hidden = groupShown === 0;
    });

    var status = $('#filterStatus');
    if (status) {
      if (filter.id === 'all') {
        status.textContent = 'Showing all ' + total + ' dishes';
      } else if (shown === 0) {
        status.textContent = 'No dishes match “' + filter.label + '” — try another filter';
      } else {
        status.textContent = 'Showing ' + shown + ' of ' + total + ' dishes · ' + filter.label;
      }
    }

    var root = $('#menuRoot');
    if (root) {
      var existing = $('.menu-empty', root);
      if (shown === 0) {
        if (!existing) {
          var empty = document.createElement('p');
          empty.className = 'menu-empty';
          empty.textContent = 'Nothing matches this filter in the sample menu. Try “All”.';
          root.appendChild(empty);
        }
      } else if (existing) {
        existing.remove();
      }
    }
  }

  function wireFilters() {
    var wrap = $('#menuFilters');
    if (!wrap) return;
    wrap.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('button[data-filter]') : null;
      if (!chip) return;
      applyFilter(chip.getAttribute('data-filter'));
    });
  }

  /* ------------- 4. specials, favourites and reviews render ------------- */

  function renderSpecials() {
    var el = $('#specials');
    if (!el) return;
    var list = Array.isArray(C.specials) ? C.specials : [];
    if (!list.length) {
      el.hidden = true;
      return;
    }
    el.innerHTML = list.map(function (special) {
      return (
        '<article class="special">' +
          '<p class="special-label">' + icon('leaf') + esc(special.label) + '</p>' +
          '<div class="special-body">' +
            '<h3 class="special-name">' +
              esc(special.name) +
              (special.favourite
                ? '<span class="special-fav">' + icon('star', 'icon--tiny') + 'Regulars’ favourite</span>'
                : '') +
            '</h3>' +
            (special.desc ? '<p class="special-desc">' + esc(special.desc) + '</p>' : '') +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderFavourites() {
    var list = $('#favouritesList');
    if (!list) return;
    list.innerHTML = (C.favourites || []).map(function (name) {
      var label = typeof name === 'string' ? name : name.name;
      return '<li>' + icon('star', 'icon--tiny') + '<span>' + esc(label) + '</span></li>';
    }).join('');
  }

  function renderReviews() {
    var grid = $('#reviewsGrid');
    if (!grid) return;
    grid.innerHTML = (C.reviews || []).map(function (review) {
      var stars = '';
      for (var i = 0; i < 5; i += 1) {
        stars += '<svg class="icon icon--star' + (i < review.rating ? '' : ' icon--star-muted') +
          '" aria-hidden="true" focusable="false"><use href="#i-star"></use></svg>';
      }
      var metaParts = [review.source, review.rating + '/5'];
      if (review.date) metaParts.push(review.date);
      return (
        '<figure class="review-card">' +
          '<div class="review-stars" role="img" aria-label="Rated ' + esc(review.rating) + ' out of 5">' + stars + '</div>' +
          '<blockquote class="review-quote"><p>' + esc(review.text) + '</p></blockquote>' +
          '<figcaption class="review-foot">' +
            '<span class="review-name">' + esc(review.name) + '</span>' +
            '<span class="review-meta">' + esc(metaParts.join(' · ')) + '</span>' +
          '</figcaption>' +
        '</figure>'
      );
    }).join('');
  }

  /* ------------------- 5. live open/closed status ----------------------- */

  function parseHM(value) {
    var parts = String(value).split(':');
    return Number(parts[0]) * 60 + Number(parts[1]);
  }

  function aucklandNow() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: C.hours.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(new Date());
    var hour = 0;
    var minute = 0;
    parts.forEach(function (part) {
      if (part.type === 'hour') hour = Number(part.value);
      if (part.type === 'minute') minute = Number(part.value);
    });
    return hour * 60 + minute;
  }

  var lastStatusKey = '';

  function updateOpenStatus() {
    var el = $('#openStatus');
    if (!el) return;

    var state = 'closed';
    var text;

    try {
      var now = aucklandNow();
      var opens = parseHM(C.hours.open24);
      var closes = parseHM(C.hours.close24);

      if (now >= opens && now < closes) {
        state = 'open';
        text = 'Open now — closes ' + C.hours.closeLabel;
      } else if (now < opens) {
        text = 'Closed now — opens ' + C.hours.openLabel + ' today';
      } else {
        text = 'Closed now — opens ' + C.hours.openLabel + ' tomorrow';
      }
    } catch (error) {
      text = C.hours.strip;
    }

    var key = state + '|' + text;
    if (key === lastStatusKey && el.getAttribute('data-state') === state) return;
    lastStatusKey = key;

    el.setAttribute('data-state', state);
    el.innerHTML = '<span class="status-dot" aria-hidden="true"></span><span class="status-text">' +
      esc(text) + '</span>';
  }

  /* --------------------- 6. sticky nav scroll spy ----------------------- */

  function wireScrollSpy() {
    var links = $$('.nav-list a[data-nav]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    var byId = {};
    links.forEach(function (link) { byId[link.getAttribute('data-nav')] = link; });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) { link.removeAttribute('aria-current'); });
        var current = byId[entry.target.id];
        if (current) current.setAttribute('aria-current', 'location');
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    ['story', 'menu', 'coffee', 'functions', 'reviews', 'visit'].forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* ------------------------------ init --------------------------------- */

  applyBindings();
  renderLegend();
  renderFilters();
  renderMenu();
  wireFilters();
  applyFilter(activeFilter);
  renderSpecials();
  renderFavourites();
  renderReviews();

  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 30000);
  wireScrollSpy();
})();

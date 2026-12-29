/* ==========================================================================
   THE HARBOUR HOUSE CAFE — CONCEPT DEMO APP
   --------------------------------------------------------------------------
   Vanilla JS, no build step. Reads window.HARBOUR_DATA (content.js) and
   renders the page. You should not need to edit this file to change hours,
   prices, menu items, specials or reviews — edit content.js instead.

   What lives here:
   - binding simple text/attributes from content.js into index.html
   - the live open/closed pill (Pacific/Auckland time, from content.js hours)
   - the hours table, info strip, contact links and map
   - the menu renderer + working dietary filter chips
   - the reviews grid
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.HARBOUR_DATA;

  /* ----------------------------- helpers ------------------------------- */

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function esc(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function icon(name, extraClass) {
    return '<svg class="icon' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true" focusable="false"><use href="#i-' + esc(name) + '"></use></svg>';
  }

  function getPath(obj, path) {
    return String(path).split('.').reduce(function (acc, key) {
      return acc === null || acc === undefined ? undefined : acc[key];
    }, obj);
  }

  function interpolate(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : match;
    });
  }

  /* ----------------------------- time ---------------------------------- */

  function toMinutes(hhmm) {
    var parts = String(hhmm || '').split(':');
    var h = parseInt(parts[0], 10);
    var m = parseInt(parts[1] || '0', 10);
    if (isNaN(h)) h = 0;
    if (isNaN(m)) m = 0;
    return h * 60 + m;
  }

  /* "07:00" -> "7am", "14:30" -> "2:30pm" */
  function formatTime(hhmm) {
    var total = toMinutes(hhmm);
    var hours24 = Math.floor(total / 60) % 24;
    var minutes = total % 60;
    var suffix = hours24 >= 12 ? 'pm' : 'am';
    var hours12 = hours24 % 12;
    if (hours12 === 0) hours12 = 12;
    return hours12 + (minutes ? ':' + (minutes < 10 ? '0' + minutes : minutes) : '') + suffix;
  }

  function formatRange(open, close) {
    return formatTime(open) + ' – ' + formatTime(close);
  }

  /* Current weekday + minutes in the cafe's time zone (Pacific/Auckland). */
  function getZonedNow(date, timeZone) {
    var tz = timeZone || (DATA.hours && DATA.hours.timeZone) || 'Pacific/Auckland';
    try {
      var parts = new Intl.DateTimeFormat('en-NZ', {
        timeZone: tz,
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(date);
      var out = {};
      parts.forEach(function (part) { out[part.type] = part.value; });
      return {
        day: out.weekday,
        minutes: (parseInt(out.hour, 10) % 24) * 60 + parseInt(out.minute, 10)
      };
    } catch (err) {
      /* Very old browser: fall back to local time rather than break the page. */
      var labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return {
        day: labels[date.getDay()],
        minutes: date.getHours() * 60 + date.getMinutes()
      };
    }
  }

  /* Returns { open, pill, day, minutes } for a given Date (default: now). */
  function getOpenState(date) {
    var when = date instanceof Date ? date : new Date();
    var days = (DATA.hours && DATA.hours.days) || [];
    var now = getZonedNow(when);
    var todayIdx = -1;
    var i;

    for (i = 0; i < days.length; i += 1) {
      if (days[i].key === now.day) { todayIdx = i; break; }
    }

    var today = todayIdx >= 0 ? days[todayIdx] : null;
    if (today && today.open && today.close) {
      var openM = toMinutes(today.open);
      var closeM = toMinutes(today.close);
      var isOpen = closeM > openM
        ? (now.minutes >= openM && now.minutes < closeM)
        : (now.minutes >= openM || now.minutes < closeM);

      if (isOpen) {
        return {
          open: true,
          pill: 'Open now · until ' + formatTime(today.close),
          day: today.key,
          minutes: now.minutes
        };
      }
      if (closeM > openM && now.minutes < openM) {
        return {
          open: false,
          pill: 'Closed now · opens ' + formatTime(today.open) + ' today',
          day: today.key,
          minutes: now.minutes
        };
      }
    }

    /* Closed: find the next day with opening hours. */
    if (days.length) {
      for (var step = 1; step <= days.length; step += 1) {
        var idx = todayIdx >= 0 ? (todayIdx + step) % days.length : step - 1;
        var next = days[idx];
        if (next && next.open && next.close) {
          var whenText = step === 1 ? ' tomorrow' : ' ' + next.name;
          return {
            open: false,
            pill: 'Closed now · opens ' + formatTime(next.open) + whenText,
            day: today ? today.key : null,
            minutes: now.minutes
          };
        }
      }
    }

    return { open: false, pill: 'Closed now', day: today ? today.key : null, minutes: now.minutes };
  }

  function updateOpenStatus() {
    var pill = $('#open-pill');
    var text = $('#open-pill-text');
    if (!pill || !text) return;
    var state = getOpenState(new Date());
    pill.setAttribute('data-state', state.open ? 'open' : 'closed');
    pill.classList.toggle('status-pill--open', state.open);
    pill.classList.toggle('status-pill--closed', !state.open);
    text.textContent = state.pill;
  }

  /* ----------------------------- bindings ------------------------------ */

  function bindContent() {
    $all('[data-bind]').forEach(function (el) {
      var value = getPath(DATA, el.getAttribute('data-bind'));
      if (value !== undefined && value !== null) el.textContent = String(value);
    });

    /* Long e-mail addresses may wrap: allow a clean break right after the "@". */
    $all('[data-bind-email]').forEach(function (el) {
      var value = getPath(DATA, el.getAttribute('data-bind-email'));
      if (value === undefined || value === null) return;
      var text = String(value);
      var at = text.indexOf('@');
      el.textContent = '';
      if (at === -1) {
        el.textContent = text;
        return;
      }
      el.appendChild(document.createTextNode(text.slice(0, at + 1)));
      el.appendChild(document.createElement('wbr'));
      el.appendChild(document.createTextNode(text.slice(at + 1)));
    });

    var attrs = [
      ['data-bind-href', 'href'],
      ['data-bind-src', 'src'],
      ['data-bind-alt', 'alt'],
      ['data-bind-title', 'title'],
      ['data-bind-aria', 'aria-label']
    ];
    attrs.forEach(function (pair) {
      $all('[' + pair[0] + ']').forEach(function (el) {
        var value = getPath(DATA, el.getAttribute(pair[0]));
        if (value !== undefined && value !== null && el.getAttribute(pair[1]) !== String(value)) {
          el.setAttribute(pair[1], String(value));
        }
      });
    });
  }

  /* ----------------------------- hours --------------------------------- */

  function hoursAreUniform() {
    var days = (DATA.hours && DATA.hours.days) || [];
    if (!days.length) return false;
    return days.every(function (d) {
      return d.open && d.close && d.open === days[0].open && d.close === days[0].close;
    });
  }

  function renderInfoStrip() {
    var list = $('#info-strip');
    if (!list) return;
    var hours = DATA.hours || {};
    var labels = hours.infoLabels || {};
    var address = (DATA.business && DATA.business.address) || {};
    var phone = (DATA.business && DATA.business.phones && DATA.business.phones[0]) || null;

    var uniform = hoursAreUniform();
    var hoursValue = uniform ? formatRange(hours.days[0].open, hours.days[0].close) : 'See hours below';

    var items = [
      { icon: 'clock', label: uniform ? (labels.hours || 'Open daily') : 'Opening hours', value: hoursValue },
      { icon: 'fork', label: labels.kitchen || 'Kitchen', value: 'Menu until ' + formatTime(hours.kitchenClose) },
      { icon: 'pin', label: labels.address || 'Find us', value: [address.line1, address.line2].filter(Boolean).join(', ') },
      { icon: 'phone', label: labels.phone || 'Call', value: phone ? phone.display : '', href: phone ? phone.href : '' }
    ];

    list.innerHTML = items.map(function (item) {
      var value = esc(item.value);
      if (item.href) value = '<a href="' + esc(item.href) + '">' + value + '</a>';
      return '<li class="info-item">' +
        '<span class="info-item__icon" aria-hidden="true">' + icon(item.icon) + '</span>' +
        '<div class="info-item__text">' +
          '<p class="info-item__label">' + esc(item.label) + '</p>' +
          '<p class="info-item__value">' + value + '</p>' +
        '</div>' +
      '</li>';
    }).join('');
  }

  function renderHoursTable() {
    var body = $('#hours-body');
    if (!body) return;
    var days = (DATA.hours && DATA.hours.days) || [];
    var todayKey = getZonedNow(new Date()).day;

    body.innerHTML = days.map(function (day) {
      var isToday = day.key === todayKey;
      var value = day.open && day.close ? formatRange(day.open, day.close) : 'Closed';
      return '<tr' + (isToday ? ' class="is-today"' : '') + '>' +
        '<th scope="row">' + esc(day.name) + (isToday ? ' <span class="today-tag">Today</span>' : '') + '</th>' +
        '<td>' + esc(value) + '</td>' +
      '</tr>';
    }).join('');

    var notes = $('#hours-notes');
    if (notes) {
      notes.innerHTML = ((DATA.hours && DATA.hours.notes) || []).map(function (note) {
        return '<li class="fine-note">' + esc(note) + '</li>';
      }).join('');
    }
  }

  /* ----------------------------- story / cabinet / functions ----------- */

  function renderParagraphs(selector, paragraphs) {
    var el = $(selector);
    if (!el) return;
    el.innerHTML = (paragraphs || []).map(function (text) {
      return '<p>' + esc(text) + '</p>';
    }).join('');
  }

  function renderStory() {
    var story = DATA.story || {};
    renderParagraphs('#story-paragraphs', story.paragraphs);
    var facts = $('#story-facts');
    if (!facts) return;
    facts.innerHTML = (story.facts || []).map(function (fact) {
      return '<div class="fact">' +
        '<dt class="fact__label">' + esc(fact.label) + '</dt>' +
        '<dd class="fact__value">' + esc(fact.value) + '</dd>' +
      '</div>';
    }).join('');
  }

  function renderCabinet() {
    var cabinet = DATA.cabinet || {};
    renderParagraphs('#cabinet-paragraphs', cabinet.paragraphs);
    var favourites = $('#cabinet-favourites');
    if (!favourites) return;
    favourites.innerHTML = (cabinet.favourites || []).map(function (item) {
      return '<li class="pill">' + esc(item) + '</li>';
    }).join('');
  }

  function renderFunctions() {
    var functions = DATA.functions || {};
    var list = $('#functions-points');
    if (!list) return;
    list.innerHTML = (functions.points || []).map(function (point) {
      return '<li class="feature">' +
        '<span class="feature__icon" aria-hidden="true">' + icon(point.icon || 'leaf') + '</span>' +
        '<div class="feature__body">' +
          '<h3 class="feature__title">' + esc(point.title) + '</h3>' +
          '<p class="feature__text">' + esc(point.text) + '</p>' +
        '</div>' +
      '</li>';
    }).join('');
  }

  function renderGallery() {
    var grid = $('#gallery-grid');
    if (!grid) return;
    var items = (DATA.gallery && DATA.gallery.items) || [];
    grid.innerHTML = items.map(function (item) {
      return '<figure class="gallery__item">' +
        '<img class="gallery__img" src="' + esc(item.src) + '" alt="' + esc(item.alt || '') + '"' +
        (item.width ? ' width="' + esc(item.width) + '"' : '') +
        (item.height ? ' height="' + esc(item.height) + '"' : '') +
        ' loading="lazy" decoding="async">' +
      '</figure>';
    }).join('');
  }

  function renderOrdering() {
    var wrap = $('#menu-ordering');
    if (!wrap) return;
    var ordering = (DATA.menu && DATA.menu.ordering) || null;
    if (!ordering || !ordering.items || !ordering.items.length) {
      wrap.innerHTML = '';
      return;
    }
    wrap.innerHTML = '<h3 class="ordering__title">' + esc(ordering.title || 'Good to know') + '</h3>' +
      '<ul class="ordering__list">' + ordering.items.map(function (item) {
        return '<li>' + esc(item) + '</li>';
      }).join('') + '</ul>';
  }

  /* ----------------------------- contact ------------------------------- */

  function renderContact() {
    var list = $('#visit-phones');
    if (!list) return;
    var phones = (DATA.business && DATA.business.phones) || [];
    list.innerHTML = phones.map(function (phone) {
      return '<li class="contact-row">' +
        '<span class="contact-label">' + esc(phone.label) + '</span>' +
        '<a class="contact-link" href="' + esc(phone.href) + '">' + icon('phone') + '<span>' + esc(phone.display) + '</span></a>' +
      '</li>';
    }).join('');
  }

  /* ----------------------------- menu ---------------------------------- */

  var activeFilter = 'all';

  function formatPrice(price) {
    if (price === null || price === undefined || price === '') return null;
    var n = Number(price);
    if (isNaN(n)) return String(price);
    var prefix = (DATA.menu && DATA.menu.pricePrefix) || '$';
    return prefix + (n % 1 === 0 ? n.toFixed(0) : n.toFixed(2));
  }

  /* Does an item match the active chip?
     The "gluten-free" chip also includes dishes marked "gluten-free-available";
     the "vegan" chip also includes dishes marked "vegan-available". */
  function itemMatches(item, filterKey) {
    if (filterKey === 'all') return true;
    var tags = item.tags || [];
    if (filterKey === 'gluten-free') {
      return tags.indexOf('gluten-free') !== -1 || tags.indexOf('gluten-free-available') !== -1;
    }
    if (filterKey === 'vegan') {
      return tags.indexOf('vegan') !== -1 || tags.indexOf('vegan-available') !== -1;
    }
    return tags.indexOf(filterKey) !== -1;
  }

  function priceMarkup(item, tbcText) {
    var price = formatPrice(item.price);
    if (price === null) {
      return '<span class="price-tbc">' + esc(tbcText) + '</span>';
    }
    return '<span class="visually-hidden">Price: </span>' + esc(price);
  }

  function renderChips() {
    var wrap = $('#menu-filters');
    if (!wrap) return;
    wrap.innerHTML = ((DATA.menu && DATA.menu.filters) || []).map(function (filter) {
      return '<button type="button" class="chip" data-filter="' + esc(filter.key) + '" aria-pressed="' +
        (filter.key === activeFilter ? 'true' : 'false') + '">' + esc(filter.label) + '</button>';
    }).join('');
  }

  function renderSpecials(container, filterKey) {
    var specials = DATA.specials || {};
    if (!specials.enabled || !specials.items || !specials.items.length) return { html: '', count: 0 };
    var shown = specials.items.filter(function (item) { return itemMatches(item, filterKey); });
    if (!shown.length) return { html: '', count: 0 };
    var html = shown.map(function (item) {
      return '<aside class="special" aria-label="' + esc(specials.eyebrow || 'Special') + '">' +
        '<p class="special__eyebrow">' + esc(specials.eyebrow || 'Special') + '</p>' +
        '<div class="special__row">' +
          '<h3 class="special__name">' + esc(item.name) + '</h3>' +
          '<p class="special__price">' + priceMarkup(item, specials.priceTbcText || 'Ask at counter') + '</p>' +
        '</div>' +
        (item.description ? '<p class="special__desc">' + esc(item.description) + '</p>' : '') +
      '</aside>';
    }).join('');
    return { html: html, count: shown.length };
  }

  function renderMenu(filterKey) {
    var board = $('#menu-list');
    if (!board) return;
    var menu = DATA.menu || {};
    var dietary = menu.dietary || {};
    var filters = menu.filters || [];
    var filter = filterKey || activeFilter || 'all';
    activeFilter = filter;

    var totalShown = 0;
    var sectionsHtml = '';

    (menu.sections || []).forEach(function (section) {
      if (section.hidden) return;
      var items = (section.items || []).filter(function (item) { return itemMatches(item, filter); });
      if (!items.length) return;
      totalShown += items.length;

      var itemsHtml = items.map(function (item) {
        var tags = (item.tags || []).map(function (tag) {
          return '<li class="tag">' + esc(dietary[tag] || tag) + '</li>';
        }).join('');
        var price = section.noPrice ? null : formatPrice(item.price);
        var priceHtml = '';
        if (!section.noPrice) {
          priceHtml = price === null
            ? '<p class="menu-item__price"><span class="price-tbc">' + esc(menu.priceTbcText || 'Price to confirm') + '</span></p>'
            : '<p class="menu-item__price"><span class="visually-hidden">Price: </span>' + esc(price) + '</p>';
        }
        return '<li class="menu-item" data-tags="' + esc((item.tags || []).join(' ')) + '">' +
          '<div class="menu-item__main">' +
            '<h4 class="menu-item__name">' + esc(item.name) +
              (item.favourite ? ' <span class="menu-item__fav">Favourite</span>' : '') +
            '</h4>' +
            priceHtml +
            (item.description ? '<p class="menu-item__desc">' + esc(item.description) + '</p>' : '') +
            (tags ? '<ul class="menu-item__tags" aria-label="Dietary tags">' + tags + '</ul>' : '') +
          '</div>' +
        '</li>';
      }).join('');

      sectionsHtml += '<section class="menu-group" aria-labelledby="menu-group-' + esc(section.id) + '">' +
        '<h3 id="menu-group-' + esc(section.id) + '">' + esc(section.name) + '</h3>' +
        (section.note ? '<p class="menu-group__note">' + esc(section.note) + '</p>' : '') +
        '<ul class="menu-items">' + itemsHtml + '</ul>' +
      '</section>';
    });

    var specialsResult = renderSpecials(board, filter);
    var html = specialsResult.html + sectionsHtml;
    if (!sectionsHtml && !specialsResult.html) {
      html = '<p class="menu-empty">' + esc(menu.emptyText || 'No dishes match this filter.') + '</p>';
    }
    board.innerHTML = html;

    /* Update chips */
    $all('.chip', $('#menu-filters')).forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === filter ? 'true' : 'false');
    });

    /* Update live status line */
    var status = $('#menu-status');
    if (status) {
      var def = filters.filter(function (f) { return f.key === filter; })[0] || { label: filter };
      if (filter === 'all') {
        status.textContent = interpolate(menu.statusAllText || 'Showing all {count} items', { count: totalShown });
      } else {
        status.textContent = interpolate(menu.statusFilterText || 'Showing {count} {filter} {itemWord}', {
          count: totalShown,
          filter: String(def.label || filter).toLowerCase(),
          itemWord: totalShown === 1 ? (menu.statusItemSingular || 'item') : (menu.statusItemPlural || 'items')
        });
      }
    }
  }

  function initMenu() {
    var wrap = $('#menu-filters');
    renderChips();
    if (wrap) {
      wrap.addEventListener('click', function (event) {
        var chip = event.target.closest ? event.target.closest('.chip') : null;
        if (!chip) return;
        renderMenu(chip.getAttribute('data-filter'));
      });
    }
    renderMenu('all');
  }

  /* ----------------------------- reviews ------------------------------- */

  function starsMarkup(rating) {
    var count = Math.max(0, Math.min(5, Math.round(Number(rating) || 5)));
    var stars = '';
    for (var i = 0; i < count; i += 1) stars += icon('star', 'icon--star');
    return '<span class="stars" role="img" aria-label="Rated ' + count + ' out of 5">' + stars + '</span>';
  }

  function initials(name) {
    return String(name || '').trim().split(/\s+/).map(function (part) { return part.charAt(0); }).join('').slice(0, 2).toUpperCase();
  }

  function renderReviews() {
    var grid = $('#reviews-grid');
    if (!grid) return;
    var reviews = DATA.reviews || {};
    var rating = DATA.rating || {};
    var secondary = rating.secondary || null;

    var summary = '<div class="review-summary">' +
      '<p class="review-summary__label">' + esc(reviews.summaryLabel || 'Reviews') + '</p>' +
      '<p class="review-summary__score">' + icon('star', 'icon--star') + '<span>' + esc(rating.value) + '</span><span class="review-summary__outof">/5</span></p>' +
      '<p class="review-summary__count">from ' + esc(rating.count) + ' ' + esc(rating.source || 'Google') + ' reviews</p>' +
      (secondary
        ? '<hr class="review-summary__rule">' +
          '<p class="review-summary__secondary">' + esc(secondary.value) + ' ' + esc(reviews.secondaryLabel || 'on ' + (secondary.source || '')) + ' · ' + esc(secondary.count) + ' reviews</p>'
        : '') +
      '<p class="review-summary__checked">' + esc(reviews.checkedLabel || 'Checked') + ' ' + esc(rating.checked) + '</p>' +
    '</div>';

    var cards = (reviews.items || []).map(function (review) {
      var meta = review.source || 'Google';
      if (review.date) meta += ' review · ' + review.date;
      return '<figure class="review-card">' +
        starsMarkup(review.rating) +
        '<blockquote><p>“' + esc(review.quote) + '”</p></blockquote>' +
        '<figcaption>' +
          '<span class="avatar" aria-hidden="true">' + esc(initials(review.name)) + '</span>' +
          '<span class="review-meta">' +
            '<span class="review-name">' + esc(review.name) + '</span>' +
            '<span class="review-source">' + esc(meta) + '</span>' +
          '</span>' +
        '</figcaption>' +
      '</figure>';
    }).join('');

    grid.innerHTML = summary + cards;
  }

  /* ----------------------------- init ---------------------------------- */

  function init() {
    if (!DATA) {
      if (window.console) console.error('Harbour House demo: content.js did not load.');
      return;
    }
    bindContent();
    renderInfoStrip();
    renderHoursTable();
    renderStory();
    renderCabinet();
    renderGallery();
    renderFunctions();
    renderOrdering();
    renderContact();
    initMenu();
    renderReviews();
    updateOpenStatus();

    /* Keep the open/closed pill fresh without reloading. */
    window.setInterval(updateOpenStatus, 30000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) updateOpenStatus();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* Exposed for debugging / tests only. */
  window.HarbourApp = {
    getOpenState: getOpenState,
    formatTime: formatTime,
    formatPrice: formatPrice,
    filterMenu: renderMenu
  };
})();

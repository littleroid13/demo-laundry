/**
 * ==========================================================================
 * REUSABLE LANDING PAGE — Main JavaScript
 * Vanilla JS, no dependencies. Works directly from file:// without build tools.
 *
 * Features:
 *   1. Token replacement ({name}, {address}, {city}, {hours}, {phone}, {tagline})
 *   2. Full theme CSS variable derivation & SEO meta tag injection
 *   3. Dynamic rendering of all sections, labels, icons & social buttons
 *   4. Text logo fallback when business.logo is empty
 *   5. Mobile hamburger menu toggle, smooth scroll, & scroll-reveal animations
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', function () {

  // ==================================================================
  // HELPER FUNCTIONS
  // ==================================================================

  /**
   * Replace {name}, {address}, {city}, {hours}, {phone}, and {tagline}
   * tokens in any string using the master values in SITE_CONFIG.business.
   */
  function resolveTokens(text, cfg) {
    if (!text || typeof text !== 'string') return text || '';
    var biz = (cfg && cfg.business) || {};
    var tokens = {
      '{name}': biz.name || '',
      '{address}': biz.address || '',
      '{city}': biz.city || '',
      '{hours}': biz.hours || '',
      '{phone}': biz.phoneDisplay || '',
      '{tagline}': biz.tagline || ''
    };
    return text.replace(/\{(name|address|city|hours|phone|tagline)\}/g, function (match) {
      return tokens[match] !== undefined ? tokens[match] : match;
    });
  }

  /**
   * Build a wa.me link from SITE_CONFIG.whatsapp.number and an optional message.
   * Resolves tokens in the message before URL-encoding.
   * Returns '' if no WhatsApp number is configured.
   */
  function buildWhatsAppUrl(message, cfg) {
    var config = cfg || (typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG : {});
    if (!config.whatsapp || !config.whatsapp.number) {
      return '';
    }
    var base = 'https://wa.me/' + config.whatsapp.number;
    var resolved = resolveTokens(message || '', config);
    if (resolved.trim() !== '') {
      return base + '?text=' + encodeURIComponent(resolved);
    }
    return base;
  }

  /**
   * Mix two hex colors (#rrggbb) by weight (0 = hex1, 1 = hex2).
   * Used to derive light/dim/dark theme shades from theme.primary.
   */
  function mixHex(hex1, hex2, weight) {
    var parse = function (h) {
      var clean = String(h || '').replace('#', '');
      if (clean.length === 3) {
        clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
      }
      if (clean.length !== 6) return null;
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16)
      ];
    };
    var c1 = parse(hex1);
    var c2 = parse(hex2);
    if (!c1 || !c2) return hex1;
    var r = Math.round(c1[0] * (1 - weight) + c2[0] * weight);
    var g = Math.round(c1[1] * (1 - weight) + c2[1] * weight);
    var b = Math.round(c1[2] * (1 - weight) + c2[2] * weight);
    return '#' + [r, g, b].map(function (v) {
      return v.toString(16).padStart(2, '0');
    }).join('');
  }

  /**
   * Find an element by its [data-config="..."] attribute.
   */
  function getConfigEl(key) {
    return document.querySelector('[data-config="' + key + '"]');
  }

  /**
   * Resolve tokens and set textContent on a [data-config] element,
   * or hide it (or a wrapper) if the value is empty.
   */
  function setTextOrHide(key, value, wrapperKey, cfg) {
    var el = getConfigEl(key);
    if (!el) return;
    var resolved = resolveTokens(value !== undefined && value !== null ? String(value) : '', cfg);
    if (resolved.trim() === '') {
      var target = wrapperKey ? getConfigEl(wrapperKey) : el;
      if (target) target.style.display = 'none';
      return;
    }
    el.textContent = resolved;
  }

  /**
   * Set textContent if value is non-empty (without hiding if omitted).
   */
  function setTextIfPresent(key, value, cfg) {
    var el = getConfigEl(key);
    if (!el || !value) return;
    el.textContent = resolveTokens(String(value), cfg);
  }

  /**
   * Escape HTML special characters when building markup strings safely.
   */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Helper to set a <meta> tag's content attribute.
   */
  function setMetaContent(selector, value, cfg) {
    var el = document.querySelector(selector);
    if (el && value) {
      el.setAttribute('content', resolveTokens(value, cfg));
    }
  }

  /**
   * Render an image logo or fall back to a colored initial circle if logo is empty.
   */
  function renderLogoOrFallback(imgKey, fallbackKey, biz) {
    var imgEl = getConfigEl(imgKey);
    var fallbackEl = getConfigEl(fallbackKey);
    var name = (biz && biz.name) ? biz.name.trim() : '';

    if (biz && biz.logo && biz.logo.trim() !== '') {
      if (imgEl) {
        imgEl.src = biz.logo;
        imgEl.alt = (name || 'Brand') + ' Logo';
        imgEl.style.display = '';
      }
      if (fallbackEl) fallbackEl.style.display = 'none';
    } else {
      if (imgEl) imgEl.style.display = 'none';
      if (fallbackEl) {
        fallbackEl.textContent = name ? name.charAt(0).toUpperCase() : '?';
        fallbackEl.style.display = 'inline-flex';
      }
    }
  }


  // ==================================================================
  // 1. RENDER ALL CONTENT FROM SITE_CONFIG
  // ==================================================================
  if (typeof SITE_CONFIG !== 'undefined') {
    applyTheme(SITE_CONFIG);
    renderSEO(SITE_CONFIG);
    renderLabels(SITE_CONFIG);
    renderHeader(SITE_CONFIG);
    renderHero(SITE_CONFIG);
    renderServices(SITE_CONFIG);
    renderHowItWorks(SITE_CONFIG);
    renderGallery(SITE_CONFIG);
    renderLocation(SITE_CONFIG);
    renderCtaBanner(SITE_CONFIG);
    renderFloatingWhatsApp(SITE_CONFIG);
    renderFooter(SITE_CONFIG);
    renderMobileNav(SITE_CONFIG);
  }

  /**
   * Apply all theme colors & font family from SITE_CONFIG.theme to CSS variables.
   * Derives --color-primary-fixed, --color-primary-fixed-dim, and
   * --color-on-primary-fixed from theme.primary when not explicitly specified.
   */
  function applyTheme(cfg) {
    var theme = cfg.theme || {};
    var root = document.documentElement;

    if (theme.primary) {
      root.style.setProperty('--color-primary', theme.primary);
      root.style.setProperty(
        '--color-primary-fixed',
        theme.primaryFixed || mixHex(theme.primary, '#ffffff', 0.86)
      );
      root.style.setProperty(
        '--color-primary-fixed-dim',
        theme.primaryFixedDim || mixHex(theme.primary, '#ffffff', 0.68)
      );
      root.style.setProperty(
        '--color-on-primary-fixed',
        theme.onPrimaryFixed || mixHex(theme.primary, '#000000', 0.45)
      );
    } else {
      if (theme.primaryFixed)    root.style.setProperty('--color-primary-fixed', theme.primaryFixed);
      if (theme.primaryFixedDim) root.style.setProperty('--color-primary-fixed-dim', theme.primaryFixedDim);
      if (theme.onPrimaryFixed)  root.style.setProperty('--color-on-primary-fixed', theme.onPrimaryFixed);
    }

    if (theme.primaryContainer) root.style.setProperty('--color-primary-container', theme.primaryContainer);
    if (theme.secondary)        root.style.setProperty('--color-secondary', theme.secondary);
    if (theme.accent)           root.style.setProperty('--color-tertiary-fixed', theme.accent);
    if (theme.onAccent)         root.style.setProperty('--color-on-tertiary-fixed', theme.onAccent);
    if (theme.fontFamily)       root.style.setProperty('--font-family', theme.fontFamily);
  }

  /**
   * Populate document.title, SEO meta tags, Open Graph tags, and favicon.
   */
  function renderSEO(cfg) {
    var seo = cfg.seo || {};
    var biz = cfg.business || {};

    if (seo.title) {
      document.title = resolveTokens(seo.title, cfg);
    } else if (biz.name) {
      document.title = biz.name;
    }

    setMetaContent('meta[name="description"]', seo.description, cfg);
    setMetaContent('meta[name="keywords"]', seo.keywords, cfg);
    setMetaContent('meta[name="author"]', seo.author || biz.name, cfg);
    setMetaContent('meta[property="og:title"]', seo.ogTitle, cfg);
    setMetaContent('meta[property="og:description"]', seo.ogDescription, cfg);
    setMetaContent('meta[property="og:image"]', seo.ogImage, cfg);

    var faviconEl = getConfigEl('favicon');
    if (faviconEl && biz.logo) {
      faviconEl.setAttribute('href', biz.logo);
    }
  }

  /**
   * Populate configurable navigation labels and Material icons (labels.nav, labels.icons).
   */
  function renderLabels(cfg) {
    var labels = cfg.labels || {};
    var nav = labels.nav || {};
    var icons = labels.icons || {};

    // Header, mobile dropdown, and footer nav links
    setTextIfPresent('nav-services', nav.services, cfg);
    setTextIfPresent('nav-how', nav.howItWorks, cfg);
    setTextIfPresent('nav-gallery', nav.gallery, cfg);
    setTextIfPresent('nav-location', nav.location, cfg);

    setTextIfPresent('mobile-nav-services', nav.services, cfg);
    setTextIfPresent('mobile-nav-how', nav.howItWorks, cfg);
    setTextIfPresent('mobile-nav-gallery', nav.gallery, cfg);
    setTextIfPresent('mobile-nav-location', nav.location, cfg);

    setTextIfPresent('footer-nav-services', nav.services, cfg);
    setTextIfPresent('footer-nav-how', nav.howItWorks, cfg);
    setTextIfPresent('footer-nav-location', nav.location, cfg);

    // Mobile bottom navigation labels & icons
    setTextIfPresent('bottom-home-label', nav.mobileHome, cfg);
    setTextIfPresent('bottom-services-label', nav.mobileServices, cfg);
    setTextIfPresent('bottom-tracking-label', nav.mobileTracking, cfg);
    setTextIfPresent('bottom-help-label', nav.mobileHelp, cfg);

    setTextIfPresent('bottom-home-icon', icons.mobileHome, cfg);
    setTextIfPresent('bottom-services-icon', icons.mobileServices, cfg);
    setTextIfPresent('bottom-tracking-icon', icons.mobileTracking, cfg);
    setTextIfPresent('bottom-help-icon', icons.mobileHelp, cfg);

    // Schedule / pickup button icon
    setTextIfPresent('location-schedule-icon', icons.scheduleButton, cfg);
  }

  /**
   * Populate Header: logo (or initial fallback), brand name, phone link, WhatsApp button.
   */
  function renderHeader(cfg) {
    var biz = cfg.business || {};
    var wa = cfg.whatsapp || {};

    var brandLink = getConfigEl('brand-link');
    if (brandLink && biz.name) {
      brandLink.setAttribute('aria-label', biz.name + ' — Home');
    }

    renderLogoOrFallback('brand-logo', 'brand-logo-fallback', biz);
    setTextOrHide('brand-name', biz.name, null, cfg);

    var phoneEl = getConfigEl('header-phone');
    if (phoneEl) {
      if (biz.phoneDisplay && biz.phoneLink) {
        phoneEl.href = 'tel:+' + biz.phoneLink.replace(/^\+/, '');
        setTextOrHide('header-phone-text', biz.phoneDisplay, null, cfg);
      } else {
        phoneEl.style.display = 'none';
      }
    }

    var headerWaEl = getConfigEl('header-wa');
    if (headerWaEl) {
      var waUrl = buildWhatsAppUrl(wa.messages ? wa.messages.header : '', cfg);
      if (waUrl) {
        headerWaEl.href = waUrl;
        setTextOrHide('header-wa-text', wa.headerButtonText || 'Chat via WhatsApp', null, cfg);
      } else {
        headerWaEl.style.display = 'none';
      }
    }
  }

  /**
   * Populate Hero: badge, headline, description, CTAs, trust stats, image, floating badges.
   */
  function renderHero(cfg) {
    var hero = cfg.hero || {};
    var wa = cfg.whatsapp || {};

    if (hero.badge && hero.badge.text) {
      setTextOrHide('hero-badge-icon', hero.badge.icon || 'star', null, cfg);
      setTextOrHide('hero-badge-text', hero.badge.text, null, cfg);
    } else {
      var badgeEl = getConfigEl('hero-badge');
      if (badgeEl) badgeEl.style.display = 'none';
    }

    var titleEl = getConfigEl('hero-title');
    if (titleEl) {
      if (hero.headline) {
        var html = escapeHtml(resolveTokens(hero.headline, cfg));
        if (hero.headlineHighlight) {
          html += ' <span class="highlight">' + escapeHtml(resolveTokens(hero.headlineHighlight, cfg)) + '</span>';
        }
        titleEl.innerHTML = html;
      } else {
        titleEl.style.display = 'none';
      }
    }

    setTextOrHide('hero-desc', hero.description, null, cfg);

    var heroWaBtn = getConfigEl('hero-wa-btn');
    if (heroWaBtn) {
      var orderMsg = wa.messages ? wa.messages.generalOrder : '';
      var waUrl = buildWhatsAppUrl(orderMsg, cfg);
      if (waUrl && hero.primaryCtaText) {
        heroWaBtn.href = waUrl;
        setTextOrHide('hero-wa-text', hero.primaryCtaText, null, cfg);
      } else {
        heroWaBtn.style.display = 'none';
      }
    }

    var secondaryBtn = getConfigEl('hero-secondary-btn');
    if (secondaryBtn) {
      if (hero.secondaryCtaText) {
        setTextOrHide('hero-secondary-text', hero.secondaryCtaText, null, cfg);
      } else {
        secondaryBtn.style.display = 'none';
      }
    }

    var trustEl = getConfigEl('hero-trust');
    if (trustEl) {
      var stats = Array.isArray(hero.trustStats) ? hero.trustStats : [];
      if (stats.length === 0) {
        trustEl.style.display = 'none';
      } else {
        trustEl.innerHTML = stats.map(function (stat, index) {
          var dot = index > 0 ? '<span class="trust-dot" aria-hidden="true"></span>' : '';
          return dot +
            '<div class="trust-item">' +
              '<div class="trust-icon ' + escapeHtml(stat.colorClass || 'trust-icon--blue') + '">' +
                '<span class="icon" aria-hidden="true">' + escapeHtml(stat.icon || 'verified') + '</span>' +
              '</div>' +
              '<span><strong>' + escapeHtml(resolveTokens(stat.value, cfg)) + '</strong> ' +
                escapeHtml(resolveTokens(stat.label, cfg)) + '</span>' +
            '</div>';
        }).join('');
      }
    }

    var imgEl = getConfigEl('hero-image');
    var cardEl = getConfigEl('hero-image-card');
    if (imgEl && cardEl) {
      if (hero.image) {
        imgEl.src = hero.image;
        imgEl.alt = resolveTokens(hero.imageAlt || '', cfg);
      } else {
        cardEl.style.display = 'none';
      }

      var badges = Array.isArray(hero.floatingBadges) ? hero.floatingBadges : [];
      badges.forEach(function (badge) {
        if (!badge || !badge.value) return;
        var div = document.createElement('div');
        if (badge.type === 'express') {
          div.className = 'hero-float-express';
          div.innerHTML =
            '<div class="float-icon">' +
              '<span class="icon" aria-hidden="true">' + escapeHtml(badge.icon || 'bolt') + '</span>' +
            '</div>' +
            '<div>' +
              (badge.label ? '<p class="float-label">' + escapeHtml(resolveTokens(badge.label, cfg)) + '</p>' : '') +
              '<p class="float-value">' + escapeHtml(resolveTokens(badge.value, cfg)) + '</p>' +
            '</div>';
        } else {
          div.className = 'hero-float-delivery';
          div.innerHTML =
            '<span class="icon" aria-hidden="true">' + escapeHtml(badge.icon || 'local_shipping') + '</span>' +
            '<span>' + escapeHtml(resolveTokens(badge.value, cfg)) + '</span>';
        }
        cardEl.appendChild(div);
      });
    }
  }

  /**
   * Populate Services & Pricing: section header, cards (with optional photo), extra note.
   */
  function renderServices(cfg) {
    var services = cfg.services || {};
    var sectionEl = document.getElementById('services');
    var items = Array.isArray(services.items) ? services.items : [];

    if (sectionEl && items.length === 0) {
      sectionEl.style.display = 'none';
      return;
    }

    setTextOrHide('services-label', services.sectionLabel, null, cfg);
    setTextOrHide('services-title', services.sectionTitle, null, cfg);
    setTextOrHide('services-desc', services.sectionDescription, null, cfg);

    var gridEl = getConfigEl('pricing-grid');
    if (gridEl) {
      gridEl.innerHTML = items.map(function (item) {
        var isPopular = Boolean(item.popular);
        var cardClass = 'pricing-card' + (isPopular ? ' pricing-card--popular' : '');
        var badgeHtml = (isPopular && item.popularBadgeText)
          ? '<div class="pricing-badge">' + escapeHtml(resolveTokens(item.popularBadgeText, cfg)) + '</div>'
          : '';

        // Optional product/service photo at the top of the card
        var hasImage = item.image && String(item.image).trim() !== '';
        var mediaHtml = hasImage
          ? '<div class="pricing-card-image">' +
              '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(resolveTokens(item.name || '', cfg)) + '" loading="lazy">' +
            '</div>'
          : '<div class="pricing-icon ' + escapeHtml(item.iconColorClass || 'pricing-icon--blue') + '">' +
              '<span class="icon" aria-hidden="true">' + escapeHtml(item.icon || 'water_drop') + '</span>' +
            '</div>';

        var features = Array.isArray(item.features) ? item.features : [];
        var featuresHtml = features.map(function (feat) {
          var textClass = feat.highlight ? ' class="feature-highlight"' : '';
          return '<li>' +
            '<span class="icon" aria-hidden="true">' + escapeHtml(feat.icon || 'check_circle') + '</span>' +
            '<span' + textClass + '>' + escapeHtml(resolveTokens(feat.text, cfg)) + '</span>' +
          '</li>';
        }).join('');

        var waUrl = buildWhatsAppUrl(item.whatsappMessage || '', cfg);
        var btnClass = 'btn-pricing ' + (isPopular ? 'btn-pricing--filled' : 'btn-pricing--outline');
        var btnHtml = (waUrl && item.ctaText)
          ? '<a href="' + escapeHtml(waUrl) + '" class="' + btnClass + '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(resolveTokens(item.ctaText, cfg)) +
            '</a>'
          : '';

        return '<div class="' + cardClass + '">' +
          badgeHtml +
          '<div>' +
            mediaHtml +
            '<h3 class="text-headline-md">' + escapeHtml(resolveTokens(item.name, cfg)) + '</h3>' +
            '<p class="pricing-subtitle">' + escapeHtml(resolveTokens(item.subtitle || '', cfg)) + '</p>' +
            '<div class="pricing-price">' +
              '<span class="pricing-amount">' + escapeHtml(resolveTokens(item.price, cfg)) + '</span>' +
              (item.unit ? '<span class="pricing-unit">' + escapeHtml(resolveTokens(item.unit, cfg)) + '</span>' : '') +
            '</div>' +
            '<ul class="pricing-features">' + featuresHtml + '</ul>' +
          '</div>' +
          btnHtml +
        '</div>';
      }).join('');
    }

    setTextOrHide('pricing-note-text', services.extraNote, 'pricing-note', cfg);
  }

  /**
   * Populate How to Order: section header & steps array.
   */
  function renderHowItWorks(cfg) {
    var howto = cfg.howItWorks || {};
    var sectionEl = document.getElementById('how-it-works');
    var steps = Array.isArray(howto.steps) ? howto.steps : [];

    if (sectionEl && steps.length === 0) {
      sectionEl.style.display = 'none';
      return;
    }

    setTextOrHide('howto-label', howto.sectionLabel, null, cfg);
    setTextOrHide('howto-title', howto.sectionTitle, null, cfg);
    setTextOrHide('howto-desc', howto.sectionDescription, null, cfg);

    var gridEl = getConfigEl('steps-grid');
    if (gridEl) {
      gridEl.innerHTML = steps.map(function (step, index) {
        var tagHtml = step.tagText
          ? '<div class="step-tag ' + escapeHtml(step.tagColorClass || 'step-tag--green') + '">' +
              '<span class="icon" aria-hidden="true">' + escapeHtml(step.icon || 'check_circle') + '</span>' +
              '<span>' + escapeHtml(resolveTokens(step.tagText, cfg)) + '</span>' +
            '</div>'
          : '';

        return '<div class="step-card">' +
          '<div class="step-number" aria-hidden="true">' + (index + 1) + '</div>' +
          '<h3 class="text-headline-sm">' + escapeHtml(resolveTokens(step.title, cfg)) + '</h3>' +
          '<p class="text-body-md">' + escapeHtml(resolveTokens(step.description, cfg)) + '</p>' +
          tagHtml +
        '</div>';
      }).join('');
    }
  }

  /**
   * Populate Photo Gallery: section header & gallery items array.
   */
  function renderGallery(cfg) {
    var gallery = cfg.gallery || {};
    var sectionEl = document.getElementById('gallery');
    var items = Array.isArray(gallery.items) ? gallery.items : [];

    if (sectionEl && items.length === 0) {
      sectionEl.style.display = 'none';
      return;
    }

    setTextOrHide('gallery-label', gallery.sectionLabel, null, cfg);
    setTextOrHide('gallery-title', gallery.sectionTitle, null, cfg);
    setTextOrHide('gallery-desc', gallery.sectionDescription, null, cfg);

    var gridEl = getConfigEl('gallery-grid');
    if (gridEl) {
      gridEl.innerHTML = items.map(function (item) {
        return '<div class="gallery-card">' +
          '<div class="gallery-card-image">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(resolveTokens(item.alt || item.title || '', cfg)) + '" loading="lazy">' +
          '</div>' +
          '<div class="gallery-card-body">' +
            '<h4>' + escapeHtml(resolveTokens(item.title, cfg)) + '</h4>' +
            '<p>' + escapeHtml(resolveTokens(item.caption, cfg)) + '</p>' +
          '</div>' +
        '</div>';
      }).join('');
    }
  }

  /**
   * Populate Location & Operating Hours using master business values + location labels.
   */
  function renderLocation(cfg) {
    var loc = cfg.location || {};
    var biz = cfg.business || {};
    var wa = cfg.whatsapp || {};

    var mapImg = getConfigEl('location-map-img');
    if (mapImg) {
      if (loc.mapImage) {
        mapImg.src = loc.mapImage;
        mapImg.alt = resolveTokens(loc.mapAlt || '', cfg);
      } else {
        mapImg.style.display = 'none';
      }
    }

    if (loc.pinTitle || loc.pinSubtitle) {
      setTextOrHide('location-pin-title', loc.pinTitle, null, cfg);
      setTextOrHide('location-pin-subtitle', loc.pinSubtitle, null, cfg);
    } else {
      var pinEl = getConfigEl('location-pin');
      if (pinEl) pinEl.style.display = 'none';
    }

    setTextOrHide('location-radius', loc.radiusText, null, cfg);

    var mapsLinkEl = getConfigEl('location-maps-link');
    var mapsUrl = biz.mapsLink || biz.mapsUrl || '';
    if (mapsLinkEl) {
      if (mapsUrl) {
        mapsLinkEl.href = mapsUrl;
        setTextOrHide('location-maps-text', loc.mapsLinkText || 'Buka di Google Maps', null, cfg);
      } else {
        mapsLinkEl.style.display = 'none';
      }
    }

    setTextOrHide('location-open-text', biz.openStatusText, 'location-open-badge', cfg);
    setTextOrHide('location-details-title', loc.detailsTitle, null, cfg);

    setTextOrHide('location-address-label', loc.addressLabel || 'Alamat Utama', null, cfg);
    setTextOrHide('location-address', biz.address, 'location-address-row', cfg);

    setTextOrHide('location-hours-label', loc.hoursLabel || 'Jam Operasional', null, cfg);
    setTextOrHide('location-hours', biz.hours, 'location-hours-row', cfg);
    setTextOrHide('location-hours-note', biz.hoursNote, null, cfg);

    setTextOrHide('location-phone-label', loc.phoneLabel || 'Customer Service & Hotline', null, cfg);
    var phoneText = biz.phoneDisplay
      ? biz.phoneDisplay + (loc.phoneSuffix ? ' ' + loc.phoneSuffix : '')
      : '';
    setTextOrHide('location-phone', phoneText, 'location-phone-row', cfg);

    var scheduleBtn = getConfigEl('location-schedule-btn');
    if (scheduleBtn) {
      var scheduleUrl = buildWhatsAppUrl(wa.messages ? wa.messages.schedulePickup : '', cfg);
      if (scheduleUrl && loc.scheduleButtonText) {
        scheduleBtn.href = scheduleUrl;
        setTextOrHide('location-schedule-text', loc.scheduleButtonText, null, cfg);
      } else {
        scheduleBtn.style.display = 'none';
      }
    }
  }

  /**
   * Populate CTA Banner section.
   */
  function renderCtaBanner(cfg) {
    var cta = cfg.ctaBanner || {};
    var wa = cfg.whatsapp || {};
    var sectionEl = getConfigEl('cta-banner');

    if (sectionEl && !cta.heading && !cta.text) {
      sectionEl.style.display = 'none';
      return;
    }

    setTextOrHide('cta-heading', cta.heading, null, cfg);
    setTextOrHide('cta-text', cta.text, null, cfg);

    var btnEl = getConfigEl('cta-btn');
    if (btnEl) {
      var ctaUrl = buildWhatsAppUrl(wa.messages ? wa.messages.ctaBanner : '', cfg);
      if (ctaUrl && cta.buttonText) {
        btnEl.href = ctaUrl;
        setTextOrHide('cta-btn-text', cta.buttonText, null, cfg);
      } else {
        btnEl.style.display = 'none';
      }
    }
  }

  /**
   * Populate Floating WhatsApp Button (bottom-right).
   */
  function renderFloatingWhatsApp(cfg) {
    var wa = cfg.whatsapp || {};
    var fabWrapper = getConfigEl('fab-whatsapp');
    var fabBtn = getConfigEl('fab-wa-btn');
    if (!fabWrapper || !fabBtn) return;

    var waUrl = buildWhatsAppUrl(wa.messages ? wa.messages.floatingButton : '', cfg);
    if (!waUrl) {
      fabWrapper.style.display = 'none';
      return;
    }

    fabBtn.href = waUrl;
    setTextOrHide('fab-tooltip', wa.floatingTooltip, null, cfg);
  }

  /**
   * Populate Footer: logo (or initial fallback), brand name, copyright
   * (with business.name, current year, and optional "Sejak {yearFounded}"),
   * and social icon buttons (hidden if all social links are empty).
   */
  function renderFooter(cfg) {
    var biz = cfg.business || {};
    var social = cfg.social || {};

    renderLogoOrFallback('footer-logo', 'footer-logo-fallback', biz);
    setTextOrHide('footer-brand-name', biz.name, null, cfg);

    // Build copyright from business.name, yearFounded, current year, and tagline
    var copyEl = getConfigEl('footer-copyright');
    if (copyEl) {
      var year = new Date().getFullYear();
      var brandName = biz.name || '';
      var founded = biz.yearFounded ? ' · Sejak ' + biz.yearFounded : '';
      var tagline = biz.tagline ? ' ' + biz.tagline : '';
      copyEl.textContent = '© ' + year + (brandName ? ' ' + brandName : '') + founded + '. All rights reserved.' + tagline;
    }

    // Social icon buttons (Instagram, Facebook, TikTok)
    var socialEl = getConfigEl('footer-social');
    if (socialEl) {
      var socialIcons = [
        {
          key: 'instagram',
          label: 'Instagram',
          svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>'
        },
        {
          key: 'facebook',
          label: 'Facebook',
          svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>'
        },
        {
          key: 'tiktok',
          label: 'TikTok',
          svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/></svg>'
        }
      ];

      var html = socialIcons.map(function (item) {
        var url = social[item.key];
        if (!url || url.trim() === '') return '';
        return '<a href="' + escapeHtml(url) + '" class="footer-social-btn" target="_blank" rel="noopener noreferrer" aria-label="' + item.label + '">' +
          item.svg +
        '</a>';
      }).join('');

      if (html === '') {
        socialEl.style.display = 'none';
      } else {
        socialEl.innerHTML = html;
      }
    }
  }

  /**
   * Populate Mobile Bottom Navigation Help WhatsApp link.
   */
  function renderMobileNav(cfg) {
    var wa = cfg.whatsapp || {};
    var helpBtn = getConfigEl('mobile-help-btn');
    if (!helpBtn) return;

    var helpUrl = buildWhatsAppUrl(wa.messages ? wa.messages.help : '', cfg);
    if (helpUrl) {
      helpBtn.href = helpUrl;
    } else {
      helpBtn.style.display = 'none';
    }
  }


  // ==================================================================
  // 2. MOBILE MENU TOGGLE
  // ==================================================================
  var menuToggle = document.getElementById('menuToggle');
  var mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      var icon = menuToggle.querySelector('.icon');
      if (icon) {
        icon.textContent = isOpen ? 'close' : 'menu';
      }
    });
  }


  // ==================================================================
  // 3. CLOSE MOBILE MENU ON NAV LINK CLICK
  // ==================================================================
  if (mobileNav) {
    var mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('is-open');
        if (menuToggle) {
          menuToggle.setAttribute('aria-expanded', 'false');
          var icon = menuToggle.querySelector('.icon');
          if (icon) icon.textContent = 'menu';
        }
      });
    });
  }


  // ==================================================================
  // 4. SMOOTH SCROLL WITH HEADER OFFSET
  // ==================================================================
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        var header = document.querySelector('.site-header');
        var headerHeight = header ? header.offsetHeight : 0;
        var targetPosition = targetEl.getBoundingClientRect().top
                             + window.pageYOffset
                             - headerHeight
                             - 16;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  // ==================================================================
  // 5. HEADER SHADOW ON SCROLL
  // ==================================================================
  var siteHeader = document.querySelector('.site-header');

  if (siteHeader) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        siteHeader.style.boxShadow = '0 4px 24px -2px rgba(30,64,175,0.10), 0 2px 8px -1px rgba(0,0,0,0.04)';
      } else {
        siteHeader.style.boxShadow = '';
      }
    }, { passive: true });
  }


  // ==================================================================
  // 6. SCROLL-REVEAL ANIMATIONS
  // ==================================================================
  var revealElements = document.querySelectorAll(
    '.pricing-card, .step-card, .gallery-card, .hero-content, .hero-visual, ' +
    '.map-card, .details-card, .cta-banner-inner'
  );

  revealElements.forEach(function (el) {
    el.classList.add('reveal');
  });

  var style = document.createElement('style');
  style.textContent =
    '.reveal {' +
      'opacity: 0;' +
      'transform: translateY(24px);' +
      'transition: opacity 0.6s ease-out, transform 0.6s ease-out;' +
    '}' +
    '.reveal.is-visible {' +
      'opacity: 1;' +
      'transform: translateY(0);' +
    '}';
  document.head.appendChild(style);

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }


  // ==================================================================
  // 7. MOBILE BOTTOM NAV ACTIVE STATE
  // ==================================================================
  var bottomNavItems = document.querySelectorAll('.mobile-bottom-nav-item');
  bottomNavItems.forEach(function (item) {
    item.addEventListener('click', function () {
      bottomNavItems.forEach(function (nav) {
        nav.classList.remove('active');
      });
      this.classList.add('active');
    });
  });

});

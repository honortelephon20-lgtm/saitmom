(function () {
  'use strict';

  const config = window.HAIR_FM_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[char]));
  const imagePath = (path) => `./${String(path || '').replace(/^\.\//, '')}`;
  const formatPrice = (value) => value && String(value).trim() ? String(value).trim() : 'Цена по запросу';
  const telegramLink = (message) => `${config.TG_PERSONAL_URL || 'https://t.me/EkatSivkova'}?text=${encodeURIComponent(message)}`;

  // Задержка считается только для одновременно появившихся элементов.
  const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries, observer) => {
    let order = 0;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.style.setProperty('--reveal-delay', `${Math.min(order++, 4) * 55}ms`);
      target.classList.add('is-visible');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px 36px' }) : null;

  function observeReveals(elements) {
    if (!revealObserver) return;
    elements.forEach((element) => {
      element.classList.add('reveal');
      revealObserver.observe(element);
    });
  }

  const getProductImages = (product) => {
    const images = Array.isArray(product?.images) ? product.images.filter(Boolean) : [];
    const qualityImages = images.filter((path) => !/(?:thumb|thumbnail|preview)/i.test(String(path)));
    return qualityImages.length ? qualityImages : images;
  };
  const cleanDescription = (description, price) => {
    const normalizedPrice = String(price || '').replace(/[^0-9]/g, '');
    return String(description || '').split(/\r?\n/).filter((line) => {
      const value = line.trim();
      const lineDigits = value.replace(/[^0-9]/g, '');
      const hasCurrency = /(?:\u20BD|руб(?:\.|лей)?|р\.)\s*$/i.test(value);
      return !(normalizedPrice && lineDigits === normalizedPrice && hasCurrency);
    }).join('\n').trim();
  };
  function populateConfig() {
    $$('[data-config]').forEach((element) => {
      const key = element.dataset.config;
      if (config[key] !== undefined) element.textContent = config[key];
    });
    $$('[data-config-href]').forEach((element) => {
      const key = element.dataset.configHref;
      if (config[key]) element.setAttribute('href', config[key]);
    });
  }

  function setupDisclosure(root, toggle, panel, name) {
    const setOpen = (open) => {
      panel.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', (open ? 'Закрыть ' : 'Открыть ') + name);
    };
    toggle.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
    document.addEventListener('click', (event) => {
      if (!root.contains(event.target) || event.target.closest('a, [data-open-request]')) setOpen(false);
    });
    root.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !root.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && panel.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function setupContact() {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="floating-contact">
        <button type="button" class="floating-toggle" aria-controls="quickLinks" aria-label="Открыть способы связи" aria-expanded="false">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M3 4h18v13H10l-6 4v-4H3zM7 9h10M7 12.5h6"/>
          </svg>
        </button>
        <div class="floating-menu" id="quickLinks">
          <a data-config-href="TG_PERSONAL_URL" href="https://t.me/EkatSivkova">Telegram @EkatSivkova</a>
          <a data-config-href="PHONE_LINK" href="tel:+79506375313">Позвонить</a>
          <a data-config-href="VK_URL" href="https://vk.ru/hairfm_ekb">ВКонтакте</a>
          <a data-config-href="TG_CHANNEL_URL" href="https://t.me/hairfm_ekb">Канал Telegram</a>
        </div>
      </div>`);
    const root = $('.floating-contact');
    setupDisclosure(root, $('.floating-toggle'), $('.floating-menu'), 'способы связи');
    const contacts = $('#contacts');
    const header = $('.site-header');
    const calculator = $('.calculator-card');
    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      const card = calculator?.getBoundingClientRect();
      const overCalculator = card && card.right > window.innerWidth - 64 &&
        card.top < window.innerHeight && card.bottom > window.innerHeight - 64;
      root.hidden = !root.matches(':focus-within') &&
        (window.scrollY < 240 || overCalculator || contacts.getBoundingClientRect().top < window.innerHeight);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // Сенсорной прокруткой и инерцией управляет браузер. Мышь захватываем
  // только после начала перетаскивания, чтобы не потерять клики по кнопкам.
  function setupDragScroll() {
    $$('.drag-scroll').forEach((scroller) => {
      let dragged = false;
      scroller.addEventListener('pointerdown', (event) => {
        dragged = false;
        if (event.pointerType !== 'mouse' || event.button !== 0 || scroller.scrollWidth <= scroller.clientWidth) return;
        const start = scroller.scrollLeft;
        const move = (e) => {
          if (e.pointerId !== event.pointerId) return;
          const delta = event.clientX - e.clientX;
          if (!dragged && Math.abs(delta) < 6) return;
          if (!dragged) {
            dragged = true;
            scroller.setPointerCapture(event.pointerId);
            scroller.classList.add('is-dragging');
          }
          scroller.scrollLeft = start + delta;
        };
        const finish = () => {
          scroller.classList.remove('is-dragging');
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', finish);
          window.removeEventListener('pointercancel', finish);
          window.removeEventListener('blur', finish);
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', finish);
        window.addEventListener('pointercancel', finish);
        window.addEventListener('blur', finish);
      });
      scroller.addEventListener('click', (event) => {
        if (dragged && event.detail) {
          event.preventDefault();
          event.stopPropagation();
          dragged = false;
        }
      }, true);
      scroller.addEventListener('wheel', (event) => {
        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || event.ctrlKey) return;
        const remaining = scroller.scrollWidth - scroller.clientWidth - scroller.scrollLeft;
        if (event.deltaY > 0 ? remaining < 1 : scroller.scrollLeft < 1) return;
        event.preventDefault();
        scroller.scrollBy({ left: event.deltaY * (event.deltaMode === 1 ? 16 : 1), behavior: 'instant' });
      }, { passive: false });
    });
  }

  function lockPageScroll() {
    const root = document.documentElement;
    if (root.classList.contains('dialog-open')) return;
    if (!CSS.supports('scrollbar-gutter: stable')) {
      const gap = Math.max(0, window.innerWidth - root.clientWidth);
      root.style.setProperty('--scrollbar-gap', `${gap}px`);
    }
    root.classList.add('dialog-open');
  }

  function unlockPageScroll() {
    if ($('dialog[open]')) return;
    const root = document.documentElement;
    root.classList.remove('dialog-open');
    root.style.removeProperty('--scrollbar-gap');
  }

  // Оставляем dialog в верхнем слое до завершения перехода. Браузер
  // сохраняет фокус в окне и возвращает его при вызове close().
  function setupDialog(dialog) {
    const finish = () => {
      if (dialog.classList.contains('is-open')) return;
      dialog.close();
      dialog.setAttribute('aria-hidden', 'true');
      unlockPageScroll();
    };
    const close = () => {
      if (!dialog.classList.contains('is-open')) return;
      dialog.classList.remove('is-open');
      const transitions = dialog.getAnimations?.() || [];
      if (transitions.length) Promise.allSettled(transitions.map((animation) => animation.finished)).then(finish);
      else finish();
    };
    dialog.addEventListener('close', unlockPageScroll);
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      close();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target.closest('[data-dialog-close]')) return close();
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (dialog.id === 'lightbox' || event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) close();
    });
    return () => {
      lockPageScroll();
      dialog.setAttribute('aria-hidden', 'false');
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      // Применяем начальное состояние без чтения геометрии окна.
      void getComputedStyle(dialog).opacity;
      dialog.classList.add('is-open');
    };
  }

  function setupModal() {
    document.body.insertAdjacentHTML('beforeend', `
      <dialog class="modal" id="booking-modal" aria-hidden="true" aria-labelledby="requestTitle">
        <button class="modal-close" type="button" aria-label="Закрыть окно" data-dialog-close>×</button>
        <p class="eyebrow">Hair FM &nbsp;/&nbsp; Екатеринбург</p>
        <h2 id="requestTitle">Оставить заявку</h2>
        <p class="modal-copy">Мы подготовим сообщение для @EkatSivkova. Проверьте и отправьте его в Telegram.</p>
        <form id="requestForm">
          <label>Ваше имя
            <input id="requestName" name="name" autocomplete="name" required pattern=".*\\S.*" autofocus placeholder="Как к вам обращаться?">
          </label>
          <label>Услуга или товар
            <textarea id="requestSubject" name="subject" rows="2" placeholder="Например, блонд 60 см"></textarea>
          </label>
          <label>Комментарий
            <textarea id="requestNote" name="note" rows="3" placeholder="Пожелания, удобная дата или вопрос"></textarea>
          </label>
          <button type="submit" class="btn btn-primary">Открыть Telegram</button>
          <p id="modalStatus" role="status"></p>
        </form>
        <div class="modal-actions">
          <a class="btn btn-outline" data-config-href="VK_URL" href="https://vk.ru/hairfm_ekb">ВКонтакте</a>
          <a class="btn btn-outline" data-config-href="PHONE_LINK" href="tel:+79506375313">Позвонить</a>
        </div>
      </dialog>`);
    const showModal = setupDialog($('#booking-modal'));
    const status = $('#modalStatus');
    const open = (subject = '', note = '') => {
      $('#requestSubject').value = subject;
      $('#requestNote').value = note;
      status.textContent = '';
      showModal();
    };
    window.openHairFmRequest = open;
    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-open-request]');
      if (button && !button.disabled) open(button.dataset.requestSubject, button.dataset.requestNote);
    });
    $('#requestForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const name = $('#requestName').value.trim();
      const subject = $('#requestSubject').value.trim() || 'Консультация по услугам Hair FM';
      const note = $('#requestNote').value.trim();
      const parts = [`Здравствуйте! Меня зовут ${name}.`, `Моя заявка — ${subject}.`];
      if (note) parts.push(note);
      parts.push('Свяжитесь со мной, пожалуйста.');
      const target = telegramLink(parts.join('\n'));
      window.open(target, '_blank', 'noopener');
      status.innerHTML = 'Сообщение подготовлено. <a target="_blank" rel="noopener">Открыть чат ещё раз</a>';
      $('a', status).href = target;
    });
  }

  function setupServices() {
    const grid = $('#serviceGrid');
    if (!grid) return;
    const compact = grid.classList.contains('service-rail');
    const tag = compact ? 'h3' : 'h2';
    grid.innerHTML = STUDIO_SERVICES.map((service) => {
      const title = escapeHtml(service.title);
      const description = `<p class="service-description" id="description-${service.id}"${compact ? ' hidden' : ''}>${escapeHtml(service.description)}</p>`;
      return `<article class="service-card">
        <div class="service-media">
          <img src="./assets/services/service_${service.id}.jpg" alt="${escapeHtml(service.alt)}" loading="lazy" decoding="async" draggable="false">
          <span class="service-number">0${service.id}</span>
          ${compact ? `${description}<button type="button" class="service-toggle" aria-label="Описание услуги «${title}»" aria-expanded="false" aria-controls="description-${service.id}"></button>` : ''}
        </div>
        <div class="service-body">
          <${tag}>${title}</${tag}>
          ${compact ? '' : description}
          <strong class="service-price">${escapeHtml(service.price)}</strong>
        </div>
        <button class="btn btn-primary" type="button" data-open-request data-request-subject="${title}">Записаться</button>
      </article>`;
    }).join('');
    if (!compact) {
      grid.insertAdjacentHTML('beforeend', `<div class="consultation">
        <p class="eyebrow">Hair FM &nbsp;/&nbsp; Студия</p>
        <h2>С чего начать?</h2>
        <p>Напишите мастеру о желаемой длине и оттенке. В чате можно приложить фото волос.</p>
        <button type="button" class="btn btn-dark" data-open-request data-request-subject="Консультация по услугам студии">Получить консультацию</button>
      </div>`);
      return;
    }
    $$('.service-toggle', grid).forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const description = document.getElementById(toggle.getAttribute('aria-controls'));
        description.hidden = !description.hidden;
        toggle.setAttribute('aria-expanded', String(!description.hidden));
      });
    });
    const [prev, next] = $$('.rail-controls button');
    const update = () => {
      prev.disabled = grid.scrollLeft < 1;
      next.disabled = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 1;
    };
    [prev, next].forEach((button) => button.addEventListener('click', () => {
      const step = grid.children[1].offsetLeft - grid.children[0].offsetLeft;
      grid.scrollBy({ left: Number(button.dataset.step) * step });
    }));
    grid.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function setupLightbox() {
    document.body.insertAdjacentHTML('beforeend', `
      <dialog class="lightbox" id="lightbox" aria-hidden="true" aria-label="Фотографии товара">
        <button class="lightbox-close" type="button" aria-label="Закрыть фото" data-dialog-close autofocus>×</button>
        <button class="lightbox-arrow prev" type="button" aria-label="Предыдущее фото">←</button>
        <img class="lightbox-image" alt="" decoding="async">
        <button class="lightbox-arrow next" type="button" aria-label="Следующее фото">→</button>
        <p class="lightbox-caption" aria-live="polite"></p>
      </dialog>`);
    const lightbox = $('#lightbox');
    const showLightbox = setupDialog(lightbox);
    const image = $('.lightbox-image', lightbox);
    let items = [];
    let index = 0;
    let title = '';
    const show = (next) => {
      index = (next + items.length) % items.length;
      image.src = imagePath(items[index]);
      image.alt = title;
      $('.lightbox-caption').textContent = `${title} · ${index + 1} / ${items.length}`;
    };
    $('.lightbox-arrow.prev').addEventListener('click', () => show(index - 1));
    $('.lightbox-arrow.next').addEventListener('click', () => show(index + 1));
    let startTouch = null;
    lightbox.addEventListener('touchstart', (event) => {
      startTouch = event.touches.length === 1 && !event.target.closest('button') ? event.touches[0] : null;
    }, { passive: true });
    lightbox.addEventListener('touchcancel', () => { startTouch = null; });
    lightbox.addEventListener('touchend', (event) => {
      const start = startTouch;
      startTouch = null;
      if (!start || items.length < 2 || event.touches.length) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      if (Math.abs(dx) < 44 || Math.abs(dx) < 1.4 * Math.abs(dy)) return;
      if (event.cancelable) event.preventDefault();
      show(index + (dx < 0 ? 1 : -1));
    }, { passive: false });
    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') show(index - 1);
      if (event.key === 'ArrowRight') show(index + 1);
    });
    return (paths, start, name) => {
      items = paths;
      title = name;
      $$('.lightbox-arrow').forEach((arrow) => { arrow.hidden = items.length < 2; });
      show(start);
      showLightbox();
    };
  }

  function tierFor(product) {
    const text = `${product.title || ''} ${product.description || ''}`.toLowerCase().replace(/ё/g, 'е');
    if (text.includes('ультра премиум') || text.includes('ультрапремиум')) return 'Ультра Премиум';
    if (text.includes('отборн')) return 'Отборные';
    if (text.includes('русск')) return 'Русские';
    if (text.includes('детск')) return 'Детские';
    if (text.includes('премиум')) return 'Премиум';
    return 'Комфорт/Стандарт';
  }

  function matchesLength(item, filter) {
    if (filter === 'all') return true;
    // Название имеет приоритет, в описании могут встречаться другие размеры.
    const match = `${item.title} ${item.description}`.match(/(\d{2,3})\s*см/i);
    if (!match) return false;
    const cm = Number(match[1]);
    if (filter === '40-50') return cm >= 40 && cm <= 50;
    if (filter === '55-60') return cm >= 55 && cm <= 60;
    return cm >= 65;
  }

  function setupFavorites(byId) {
    const bar = $('#favoritesBar');
    if (!bar) return null;
    const key = 'hairfm.favorites';
    const view = $('#showFavorites');
    const count = $('#favoritesCount');
    const ids = new Set();
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(saved)) {
        saved.forEach((id) => {
          const item = byId.get(String(id));
          if (item) ids.add(item.id);
        });
      }
    } catch {
      // При недоступном хранилище подборка работает до закрытия страницы.
    }

    const update = () => {
      count.textContent = ids.size;
      bar.hidden = !ids.size;
      document.body.classList.toggle('has-favorites', Boolean(ids.size));
    };
    const toggle = (id) => {
      if (ids.has(id)) ids.delete(id);
      else ids.add(id);
      try {
        localStorage.setItem(key, JSON.stringify([...ids]));
      } catch {
        bar.title = 'Подборка сохранится только до закрытия страницы';
      }
      update();
    };
    $('#sendFavorites').addEventListener('click', () => {
      const selected = Array.from(ids, (id) => byId.get(String(id)));
      const lines = (compact) => selected.map(({ id, title, price }) =>
        `#${id}${compact ? '' : ' ' + title} — ${formatPrice(price)}`).join('\n');
      const list = lines(false);
      // Для большой подборки оставляем все артикулы и цены в одном сообщении.
      const message = 'Здравствуйте! Подскажите, пожалуйста, есть ли в наличии эти позиции?\n' +
        (list.length > 3900 ? lines(true) : list);
      window.open(telegramLink(message), '_blank', 'noopener');
    });
    update();
    return { ids, toggle, view };
  }

  async function copyProductLink(button, id) {
    const url = new URL('./catalog.html', document.baseURI);
    url.hash = `item-${id}`;
    const label = $('span', button);
    const body = button.closest('.product-body');
    try {
      await navigator.clipboard.writeText(url.href);
    } catch {
      // На HTTP и при запрете доступа к буферу даём скопировать ссылку вручную.
      if (!$('.manual-copy', body)) {
        body.insertAdjacentHTML('beforeend', `
          <label class="manual-copy">Скопируйте выделенную ссылку
            <input type="text" readonly>
          </label>`);
      }
      const field = $('.manual-copy input', body);
      field.value = url.href;
      field.focus({ preventScroll: true });
      field.select();
      return;
    }
    $('.manual-copy', body)?.remove();
    label.textContent = 'Скопировано';
    setTimeout(() => { label.textContent = 'Поделиться'; }, 2200);
  }

  function setupCatalog() {
    const grid = $('#catalogGrid');
    if (!grid || typeof CATALOG_DATA === 'undefined') return;
    const openLightbox = setupLightbox();
    const limit = Number(grid.dataset.preview);
    const count = $('#catalogCount');
    const search = $('#catalogSearch');
    const filters = $$('[data-filter]');
    const lengths = $$('[data-length]');
    const allProducts = $('#allProducts');
    const byId = new Map(CATALOG_DATA.map((item) => [String(item.id), item]));
    const favorites = setupFavorites(byId);
    const featured = new Map([[22, 'Кудри'], [52, 'Блонд'], [43, 'Тёмно-русые'], [53, 'Детский блонд']]);
    const selected = new URLSearchParams(location.search).get('category');
    let activeFilter = filters.find((btn) => btn.dataset.filter === selected)?.dataset.filter || 'Все';
    let activeLength = 'all';
    let onlyFavorites = false;
    const normalize = (text) => text.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();

    const renderCard = (product) => {
      const images = getProductImages(product);
      const shortTitle = limit && featured.get(product.id);
      const title = escapeHtml(shortTitle || product.title);
      let description = cleanDescription(product.description, product.price);
      const dimensions = description.match(/(\d+)\s*см,?\s*(\d+)\s*грамм/i);
      if (shortTitle && dimensions) description = `${dimensions[1]} см · ${dimensions[2]} г`;
      const gallery = images.length > 1 ? `
        <button class="carousel-arrow prev" type="button" data-carousel="prev" aria-label="Предыдущее фото">‹</button>
        <button class="carousel-arrow next" type="button" data-carousel="next" aria-label="Следующее фото">›</button>
        <div class="carousel-dots">${images.map((_, i) => `<button class="carousel-dot${i ? '' : ' active'}" type="button" data-dot-index="${i}" aria-label="Фото ${i + 1}"></button>`).join('')}</div>` : '';
      const tag = limit ? 'h3' : 'h2';
      const heart = favorites ? `
        <button type="button" class="favorite-btn" aria-label="В избранное — ${title}, артикул ${product.id}" aria-pressed="${favorites.ids.has(product.id)}">
          <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 21 3.8 13C-1 8 2.6 2 7.5 3.2 9.6 3.6 11 5 12 6.4 13 5 14.4 3.6 16.5 3.2 21.4 2 25 8 20.2 13Z"/>
          </svg>
        </button>` : '';
      return `<article class="product-card" id="item-${product.id}" tabindex="-1" data-product-id="${product.id}" data-image-index="0">
        <div class="product-media">
          <span class="product-badge">${tierFor(product)}</span>
          ${heart}
          <button type="button" class="product-zoom" aria-label="Увеличить фото «${title}»">
            <img class="product-image" src="${escapeHtml(imagePath(images[0]))}" alt="${title}" loading="lazy" decoding="async">
          </button>
          ${gallery}
        </div>
        <div class="product-body">
          <${tag} class="product-title">${title}</${tag}>
          <p class="product-description">${escapeHtml(description)}</p>
          ${description.length > 90 || description.split('\n').length > 3 ? '<button class="more-description" type="button" aria-expanded="false">Подробнее</button>' : ''}
          <div class="product-meta">
            <strong class="product-price">${escapeHtml(formatPrice(product.price))}</strong>
            <span class="product-id">#${product.id}</span>
            <button type="button" class="share-btn" title="Скопировать ссылку на товар № ${product.id}" aria-live="polite">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                <path d="M10 13a5 5 0 0 0 7.5.5l4-4a5 5 0 0 0-7-7l-2.3 2.3M14 11a5 5 0 0 0-7.5-.5l-4 4a5 5 0 0 0 7 7l2.3-2.3"/>
              </svg>
              <span>Поделиться</span>
            </button>
          </div>
        </div>
        <button class="btn btn-primary order-btn" type="button">Заказать</button>
      </article>`;
    };

    const render = () => {
      const query = normalize(search?.value || '');
      let filtered = CATALOG_DATA.filter((product) => {
        if (onlyFavorites && !favorites.ids.has(product.id)) return false;
        if (!matchesLength(product, activeLength)) return false;
        const haystack = normalize(`${product.title} ${product.description} ${product.price} #${product.id}`);
        return (activeFilter === 'Все' || tierFor(product) === activeFilter) && haystack.includes(query);
      });
      if (limit) {
        // На главной показываем несколько разных оттенков из той же базы.
        if (activeFilter === 'Все') filtered = Array.from(featured.keys(), (id) => byId.get(String(id))).filter(Boolean);
        filtered = filtered.slice(0, limit);
        allProducts.href = './catalog.html' + (activeFilter === 'Все' ? '' : '?category=' + encodeURIComponent(activeFilter));
      }
      $$('.reveal', grid).forEach((card) => revealObserver?.unobserve(card));
      grid.innerHTML = filtered.length ? filtered.map(renderCard).join('') :
        '<div class="empty-state"><strong>Ничего не нашли</strong>Измените запрос или выберите другую категорию.</div>';
      observeReveals($$('.product-card', grid));
      if (count) count.textContent = onlyFavorites
        ? `В избранном показано ${filtered.length} из ${favorites.ids.size}`
        : `Показано ${filtered.length} из ${CATALOG_DATA.length}`;
    };

    grid.addEventListener('click', (event) => {
      const card = event.target.closest('.product-card');
      const button = event.target.closest('button');
      if (!card || !button) return;
      const product = byId.get(card.dataset.productId);
      const images = getProductImages(product);
      const current = Number(card.dataset.imageIndex);
      if (button.matches('.share-btn')) {
        copyProductLink(button, product.id);
      } else if (button.matches('.favorite-btn')) {
        favorites.toggle(product.id);
        button.setAttribute('aria-pressed', String(favorites.ids.has(product.id)));
        if (onlyFavorites) {
          if (!favorites.ids.size) setFavoritesView(false);
          else render();
        }
      } else if (button.matches('.product-zoom')) {
        openLightbox(images, current, product.title);
      } else if (button.matches('.carousel-arrow, .carousel-dot')) {
        const index = button.matches('.carousel-dot') ? Number(button.dataset.dotIndex) :
          (current + (button.dataset.carousel === 'prev' ? -1 : 1) + images.length) % images.length;
        card.dataset.imageIndex = String(index);
        $('.product-image', card).src = imagePath(images[index]);
        $$('.carousel-dot', card).forEach((dot, i) => dot.classList.toggle('active', i === index));
      } else if (button.matches('.more-description')) {
        const expanded = $('.product-description', card).classList.toggle('expanded');
        button.textContent = expanded ? 'Свернуть' : 'Подробнее';
        button.setAttribute('aria-expanded', String(expanded));
      } else if (button.matches('.order-btn')) {
        const subject = `${tierFor(product)} · ${product.title}`;
        window.openHairFmRequest(subject, `Цена: ${formatPrice(product.price)}. Артикул: #${product.id}.`);
      }
    });

    const markActive = (buttons, button) => {
      buttons.forEach((item) => {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      const list = button.parentElement;
      const center = button.getBoundingClientRect().left - list.getBoundingClientRect().left +
        (button.offsetWidth - list.clientWidth) / 2;
      list.scrollBy({ left: center });
    };
    // При изменении фильтра в закреплённой панели показываем начало новой выдачи.
    const showStart = (always = false) => {
      if (!count) return;
      const top = $('.site-header').offsetHeight + $('.catalog-toolbar').offsetHeight + 8;
      const offset = count.getBoundingClientRect().top - top;
      if (always || offset < -1) window.scrollBy({ top: offset, behavior: 'instant' });
    };
    const setFavoritesView = (enabled, scrollToStart = true) => {
      onlyFavorites = enabled;
      favorites.view.setAttribute('aria-pressed', String(enabled));
      favorites.view.textContent = enabled ? 'Весь каталог' : 'Показать';
      activeFilter = 'Все';
      activeLength = 'all';
      search.value = '';
      markActive(filters, filters[0]);
      markActive(lengths, lengths[0]);
      render();
      if (scrollToStart) showStart(true);
    };
    favorites?.view.addEventListener('click', () => setFavoritesView(!onlyFavorites));
    [...filters, ...lengths].forEach((button) => button.addEventListener('click', () => {
      showStart();
      if (button.dataset.length) {
        activeLength = button.dataset.length;
        markActive(lengths, button);
      } else {
        activeFilter = button.dataset.filter;
        markActive(filters, button);
      }
      render();
    }));
    search?.addEventListener('input', () => { showStart(); render(); });
    markActive(filters, filters.find((btn) => btn.dataset.filter === activeFilter));
    render();

    if (limit) return;
    const guide = $('.category-guide');
    const toolbar = $('.catalog-filters');
    const followLink = () => {
      if (location.hash === '#category-guide') {
        guide.open = true;
        return;
      }
      const id = location.hash.match(/^#item-(\d+)$/)?.[1];
      if (!byId.has(id)) return;
      // Сбрасываем только мешающие просмотру фильтры, сохраняя саму подборку.
      const anchor = `item-${id}`;
      if (!document.getElementById(anchor)) setFavoritesView(false, false);
      const card = document.getElementById(anchor);
      const sticky = getComputedStyle(toolbar).position === 'sticky';
      card.style.scrollMarginTop = `${sticky ? toolbar.offsetHeight : 0}px`;
      card.focus({ preventScroll: true });
      card.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    window.addEventListener('hashchange', followLink);
    guide.addEventListener('click', (event) => {
      // Повторный переход по тому же артикулу не вызывает hashchange.
      if (event.target.closest('a')?.hash === location.hash) followLink();
    });
    followLink();
  }

  function setupCalculator() {
    const input = $('#weightInput');
    if (!input) return;
    const range = $('#weightRange');
    const output = $('#calcValue');
    const cta = $('#calcRequest');
    const rate = 13000;
    const format = new Intl.NumberFormat('ru-RU');
    const update = () => {
      const valid = input.validity.valid;
      cta.disabled = !valid;
      output.classList.toggle('invalid', !valid);
      input.setAttribute('aria-invalid', String(!valid));
      if (!valid) {
        output.value = input.validity.stepMismatch ? 'Укажите вес с точностью до 0,1 кг' : 'Укажите вес от 100 до 200 кг';
        cta.dataset.requestNote = '';
        return;
      }
      const weight = input.valueAsNumber;
      range.value = input.value;
      range.style.setProperty('--progress', `${100 * (weight - range.min) / (range.max - range.min)}%`);
      output.value = `${format.format(weight * rate)} ₽`;
      cta.dataset.requestNote = `Расчёт: ${format.format(weight)} кг × 13 000 ₽ = ${output.value}.`;
    };
    range.addEventListener('input', () => {
      input.value = range.value;
      update();
    });
    input.addEventListener('input', update);
    update();
  }

  setupDisclosure($('.navbar'), $('.nav-toggle'), $('.nav-links'), 'меню');
  setupContact();
  setupModal();
  populateConfig();
  setupServices();
  observeReveals($$('.section-head, .service-card, .consultation, .process-steps li, .industrial-section, .review-card, .faq-section, .contact-grid'));
  setupDragScroll();
  setupCatalog();
  setupCalculator();
}());

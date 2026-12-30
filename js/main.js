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

  function setupNavigation() {
    const toggle = $('.nav-toggle');
    const links = $('.nav-links');
    if (!toggle || !links) return;
    const close = () => { links.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-links a').forEach((link) => link.addEventListener('click', close));
    document.addEventListener('click', (event) => {
      if (!links.contains(event.target) && !toggle.contains(event.target)) close();
    });
  }

  function setupReveal() {
    const items = $$('.reveal');
    if (!items.length || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    items.forEach((item) => observer.observe(item));
  }

  function setupFloatingContact() {
    const root = $('.floating-contact');
    const toggle = $('.floating-toggle');
    if (!root || !toggle) return;
    toggle.addEventListener('click', () => {
      const open = root.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (event) => {
      if (!root.contains(event.target)) {
        root.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  let modal;
  let requestForm;
  let subjectInput;
  let noteInput;
  let modalStatus;

  function openRequestModal(subject = '', note = '') {
    if (!modal) return;
    if (subjectInput) subjectInput.value = subject;
    if (noteInput) noteInput.value = note;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    window.setTimeout(() => $('#requestName')?.focus(), 80);
  }

  function closeRequestModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (modalStatus) modalStatus.textContent = '';
  }

  function setupDragScroll() {
    $$('.drag-scroll').forEach((scroller) => {
      let pointerDown = false;
      let startX = 0;
      let startScrollLeft = 0;
      let moved = false;
      let pointerId = null;

      scroller.addEventListener('pointerdown', (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        pointerDown = true;
        moved = false;
        pointerId = event.pointerId;
        startX = event.clientX;
        startScrollLeft = scroller.scrollLeft;
        scroller.classList.add('is-dragging');
        if (event.pointerType === 'mouse') scroller.setPointerCapture?.(event.pointerId);
      });

      scroller.addEventListener('pointermove', (event) => {
        if (!pointerDown) return;
        const deltaX = event.clientX - startX;
        if (Math.abs(deltaX) > 6) moved = true;
        if (moved) scroller.scrollLeft = startScrollLeft - deltaX;
      });

      const finishDrag = () => {
        if (!pointerDown) return;
        pointerDown = false;
        scroller.classList.remove('is-dragging');
        if (moved) {
          scroller.dataset.dragged = 'true';
          window.setTimeout(() => { delete scroller.dataset.dragged; }, 0);
        }
        if (pointerId !== null && scroller.hasPointerCapture?.(pointerId)) scroller.releasePointerCapture(pointerId);
        pointerId = null;
      };

      scroller.addEventListener('pointerup', finishDrag);
      scroller.addEventListener('pointercancel', finishDrag);
      scroller.addEventListener('lostpointercapture', finishDrag);
      scroller.addEventListener('click', (event) => {
        if (scroller.dataset.dragged === 'true') {
          event.preventDefault();
          event.stopPropagation();
          delete scroller.dataset.dragged;
        }
      }, true);
      scroller.addEventListener('wheel', (event) => {
        if (scroller.scrollWidth <= scroller.clientWidth) return;
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          scroller.scrollLeft += event.deltaY;
          event.preventDefault();
        }
      }, { passive: false });
    });
  }
  function setupModal() {
    modal = $('#requestModal');
    if (!modal) return;
    requestForm = $('#requestForm', modal);
    subjectInput = $('#requestSubject', modal);
    noteInput = $('#requestNote', modal);
    modalStatus = $('#modalStatus', modal);
    $$('.modal-close, [data-close-modal]', modal).forEach((button) => button.addEventListener('click', closeRequestModal));
    modal.addEventListener('click', (event) => { if (event.target === modal) closeRequestModal(); });
    requestForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = $('#requestName', modal)?.value.trim();
      const subject = subjectInput?.value.trim() || 'консультация по услугам Hair FM';
      const note = noteInput?.value.trim();
      if (!name) return;
      const parts = [`Здравствуйте! Меня зовут ${name}.`, `Интересует: ${subject}.`];
      if (note) parts.push(`Комментарий: ${note}`);
      parts.push('Свяжитесь со мной, пожалуйста.');
      const target = `${config.TG_PERSONAL_URL || 'https://t.me/EkatSivkova'}?text=${encodeURIComponent(parts.join(' '))}`;
      window.open(target, '_blank', 'noopener');
      if (modalStatus) modalStatus.textContent = 'Сообщение подготовлено. Открываем Telegram для отправки.';
    });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && modal.classList.contains('is-open')) closeRequestModal(); });
    $$('[data-open-request]').forEach((button) => {
      button.addEventListener('click', () => openRequestModal(button.dataset.requestSubject || '', button.dataset.requestNote || ''));
    });
    window.openHairFmRequest = openRequestModal;
  }

  let lightbox;
  let lightboxImage;
  let lightboxItems = [];
  let lightboxIndex = 0;

  function updateLightbox() {
    const path = lightboxItems[lightboxIndex];
    if (!path || !lightboxImage) return;
    lightboxImage.src = imagePath(path);
    lightboxImage.alt = `Фото товара ${lightboxIndex + 1}`;
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }
  function openLightbox(items, index = 0, alt = '') {
    if (!lightbox || !items?.length) return;
    lightboxItems = items;
    lightboxIndex = Math.max(0, Math.min(Number(index) || 0, items.length - 1));
    updateLightbox();
    lightboxImage.alt = alt || lightboxImage.alt;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }
  function setupLightbox() {
    lightbox = $('#lightbox');
    if (!lightbox) return;
    lightboxImage = $('.lightbox-image', lightbox);
    $('.lightbox-close', lightbox)?.addEventListener('click', closeLightbox);
    $('.lightbox-arrow.prev', lightbox)?.addEventListener('click', () => { lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length; updateLightbox(); });
    $('.lightbox-arrow.next', lightbox)?.addEventListener('click', () => { lightboxIndex = (lightboxIndex + 1) % lightboxItems.length; updateLightbox(); });
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (event) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') { lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length; updateLightbox(); }
      if (event.key === 'ArrowRight') { lightboxIndex = (lightboxIndex + 1) % lightboxItems.length; updateLightbox(); }
    });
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

  function setupCatalog() {
    const grid = $('#catalogGrid');
    const source = typeof CATALOG_DATA !== 'undefined' ? CATALOG_DATA : [];
    if (!grid || !Array.isArray(source)) return;
    const data = source;
    const count = $('#catalogCount');
    const search = $('#catalogSearch');
    const filterButtons = $$('.filter-btn');
    const byId = new Map(data.map((item) => [String(item.id), item]));
    let activeFilter = 'Все';
    let query = '';

    const renderCard = (product) => {
      const item = product;
      const images = getProductImages(item);
      const tier = tierFor(item);
      const firstImage = Array.isArray(item.images) && item.images.length ? item.images[0] : (images[0] || '');
      const dots = images.length > 1 ? `<div class="carousel-dots" aria-label="Выбор фото">${images.map((_, index) => `<button class="carousel-dot${index === 0 ? ' active' : ''}" type="button" data-dot-index="${index}" aria-label="Фото ${index + 1}"></button>`).join('')}</div>` : '';
      const arrows = images.length > 1 ? `<button class="carousel-arrow prev" type="button" data-carousel="prev" aria-label="Предыдущее фото">‹</button><button class="carousel-arrow next" type="button" data-carousel="next" aria-label="Следующее фото">›</button>` : '';
      return `<article class="product-card" data-product-id="${escapeHtml(product.id)}" data-image-index="0">
        <div class="product-media">
          <span class="product-badge">${escapeHtml(tier)}</span>
          <img class="product-image" src="${imagePath(firstImage)}" alt="${escapeHtml(product.title)}" loading="lazy" decoding="async">
          ${arrows}${dots}
        </div>
        <div class="product-body">
          <h2 class="product-title">${escapeHtml(product.title || 'Волосы Hair FM')}</h2>
          <p class="product-description">${escapeHtml(cleanDescription(product.description, product.price))}</p>
          <div class="product-meta"><strong class="product-price">${escapeHtml(formatPrice(product.price))}</strong><span class="product-id">#${escapeHtml(product.id)}</span></div>
          <button class="btn btn-primary btn-small order-btn" type="button">Заказать / уточнить</button>
        </div>
      </article>`;
    };

    const render = () => {
      const filtered = data.filter((product) => {
        const tier = tierFor(product);
        const haystack = `${product.title || ''} ${product.description || ''} ${product.price || ''}`.toLowerCase();
        return (activeFilter === 'Все' || tier === activeFilter) && (!query || haystack.includes(query));
      });
      grid.innerHTML = filtered.length ? filtered.map(renderCard).join('') : '<div class="empty-state"><strong>Ничего не нашли</strong>Попробуйте изменить запрос или выбрать другую категорию.</div>';
      if (count) count.textContent = `${filtered.length} ${filtered.length === 1 ? 'позиция' : 'позиций'} в каталоге`;
      bindCards();
    };

    const bindCards = () => {
      $$('.product-card', grid).forEach((card) => {
        const product = byId.get(card.dataset.productId);
        if (!product) return;
        const images = getProductImages(product);
        const image = $('.product-image', card);
        const setImage = (index) => {
          if (!images.length) return;
          const nextIndex = (index + images.length) % images.length;
          card.dataset.imageIndex = String(nextIndex);
          image.src = imagePath(images[nextIndex]);
          $$('.carousel-dot', card).forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === nextIndex));
        };
        image?.addEventListener('click', () => openLightbox(images, Number(card.dataset.imageIndex), product.title));
        $$('.carousel-arrow', card).forEach((button) => button.addEventListener('click', () => {
          const current = Number(card.dataset.imageIndex) || 0;
          setImage(button.dataset.carousel === 'prev' ? current - 1 : current + 1);
        }));
        $$('.carousel-dot', card).forEach((dot) => dot.addEventListener('click', () => setImage(Number(dot.dataset.dotIndex))));
        $('.order-btn', card)?.addEventListener('click', () => {
          const subject = `${tierFor(product)} · ${product.title || 'товар из каталога'}`;
          window.openHairFmRequest?.(subject, `Цена: ${formatPrice(product.price)}. Артикул: #${product.id}.`);
        });
      });
    };

    filterButtons.forEach((button) => button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'Все';
      filterButtons.forEach((item) => item.classList.toggle('active', item === button));
      render();
    }));
    search?.addEventListener('input', () => { query = search.value.trim().toLowerCase(); render(); });
    render();
  }

  function setupCalculator() {
    const input = $('#weightInput');
    const output = $('#calcValue');
    const label = $('#calcWeightLabel');
    const cta = $('#calcRequest');
    if (!input || !output) return;
    const rate = 13000;
    const update = () => {
      const value = Math.max(0, Number.parseFloat(input.value) || 0);
      output.textContent = `${new Intl.NumberFormat('ru-RU').format(value * rate)} ₽`;
      if (label) label.textContent = value ? `${value} кг × 13 000 ₽` : 'Введите вес партии';
      if (cta) cta.dataset.requestNote = value ? `Расчёт: ${value} кг × 13 000 ₽ = ${new Intl.NumberFormat('ru-RU').format(value * rate)} ₽.` : '';
    };
    input.addEventListener('input', update);
    cta?.addEventListener('click', () => {
      const value = Math.max(0, Number.parseFloat(input.value) || 0);
      window.openHairFmRequest?.('Промышленное окрашивание', value ? `Расчёт: ${value} кг × 13 000 ₽ = ${new Intl.NumberFormat('ru-RU').format(value * rate)} ₽.` : 'Нужен расчёт стоимости партии.');
    });
    update();
  }

  populateConfig();
  setupNavigation();
  setupReveal();
  setupFloatingContact();
  setupModal();
  setupLightbox();
  setupCatalog();
  setupCalculator();
}());

(() => {
  const site = window.AWD_SITE;
  if (!site) return;

  const asset = file => `assets/awd-web/${file}`;
  const priorityPhoto = key => {
    const storageKey = `awd-photo-${key}`;
    let number;
    try { number = Number(sessionStorage.getItem(storageKey)); } catch (_) { /* Session storage can be unavailable. */ }
    if (!site.photoNumbers.includes(number)) {
      // Squaring the random value gives lower-numbered photos a higher chance of selection.
      number = site.photoNumbers[Math.floor(Math.random() ** 2 * site.photoNumbers.length)];
      try { sessionStorage.setItem(storageKey, String(number)); } catch (_) { /* Keep the in-memory choice. */ }
    }
    return `training-${String(number).padStart(2, "0")}.jpg`;
  };
  const heroImage = document.querySelector(".hero-image");
  if (heroImage) heroImage.src = asset(priorityPhoto("home-hero"));
  document.querySelectorAll("[data-priority-photo]").forEach(image => {
    image.src = asset(priorityPhoto(image.dataset.priorityPhoto));
  });
  const menu = document.querySelector(".menu-button");
  const nav = document.querySelector("#navigation");
  const toast = document.querySelector(".toast");
  let toastTimer;

  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("open", open);
    nav?.classList.toggle("open", open);
  });

  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu?.setAttribute("aria-expanded", "false");
    menu?.classList.remove("open");
    nav?.classList.remove("open");
  }));

  const serviceGrid = document.querySelector("[data-service-grid]");
  if (serviceGrid) {
    serviceGrid.innerHTML = site.services.map(service => `
      <a class="service-card" href="dich-vu/index.html?nhom=${service.slug}" aria-label="Xem dịch vụ ${service.title}">
        <img src="${asset(service.cardImage || service.image)}" alt="Hoạt động tư vấn và đào tạo AWD cho ${service.title}" loading="lazy">
        <span class="service-number">${service.number}</span>
        <h3>${service.title}</h3>
        <p>${service.summary}</p>
        <span class="service-link">Khám phá giải pháp →</span>
      </a>`).join("");
  }

  const interest = document.querySelector("#consult-interest");
  if (interest) {
    interest.innerHTML = `<option value="">Chọn nội dung quan tâm</option>${site.services.map(service => `<option value="${service.slug}">${service.title}</option>`).join("")}<option value="cong-cu-ho-tro">Đào tạo AI / website / profile / video</option><option value="khac">Khác</option>`;
    const requestedInterest = new URLSearchParams(location.search).get("interest");
    if (requestedInterest && [...interest.options].some(option => option.value === requestedInterest)) interest.value = requestedInterest;
  }

  const consultForm = document.querySelector("#consult-form");
  consultForm?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const name = new FormData(form).get("name");
    form.reset();
    if (toast) {
      toast.textContent = `Cảm ơn ${name}. AWD Việt Nam sẽ liên hệ lại trong thời gian sớm nhất.`;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
    }
  });

  const promotionMarkup = `
    <section class="promo-banner-section" aria-label="Chương trình nổi bật AWD Việt Nam">
      <div class="container">
        <article class="promo-banner">
          <img data-promo-image alt="Hoạt động đào tạo và tư vấn AWD Việt Nam">
          <div class="promo-copy">
            <p class="eyebrow" data-promo-label></p>
            <h2 id="promo-title" data-promo-title></h2>
            <p data-promo-copy></p>
            <a class="button gold" href="#contact">Đăng ký tư vấn</a>
            <div class="promo-dots" aria-hidden="true" data-promo-dots></div>
          </div>
        </article>
      </div>
    </section>`;
  document.querySelector(".hero")?.insertAdjacentHTML("afterend", promotionMarkup);

  const banner = document.querySelector(".promo-banner");
  const promoImage = banner.querySelector("[data-promo-image]");
  const promoLabel = banner.querySelector("[data-promo-label]");
  const promoTitle = banner.querySelector("[data-promo-title]");
  const promoCopy = banner.querySelector("[data-promo-copy]");
  const promoDots = banner.querySelector("[data-promo-dots]");
  let promotionIndex = 0;
  let rotationTimer;

  const renderPromotion = () => {
    const promotion = site.promotions[promotionIndex];
    banner.classList.add("is-switching");
    promoImage.src = asset(promotion.image);
    promoLabel.textContent = promotion.label;
    promoTitle.textContent = promotion.title;
    promoCopy.textContent = promotion.copy;
    promoDots.innerHTML = site.promotions.map((_, index) => `<i class="${index === promotionIndex ? "active" : ""}"></i>`).join("");
    requestAnimationFrame(() => banner.classList.remove("is-switching"));
  };

  renderPromotion();
  setInterval(() => {
    promotionIndex = (promotionIndex + 1) % site.promotions.length;
    renderPromotion();
  }, 5200);
})();

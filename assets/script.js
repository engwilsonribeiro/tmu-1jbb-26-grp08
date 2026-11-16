const bannerSlides = document.querySelectorAll('.banner-slide');
const bannerDots = document.querySelectorAll('.banner-dot');
const themeToggle = document.getElementById('themeToggle');
const siteTopo = document.querySelector('.site-topo');
const cartCount = document.getElementById('cartCount');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const promoCountdown = document.getElementById('promoCountdown');

let bannerIndex = 0;
let lastScrollY = window.scrollY;
let cartItems = 0;

function atualizarCarrinho() {
  if (cartCount) {
    cartCount.textContent = String(cartItems);
  }
}

function adicionarCarrinho(nome, valor) {
  cartItems += 1;
  atualizarCarrinho();

  if (typeof window !== 'undefined' && typeof window.alert === 'function') {
    window.alert(`${nome} adicionado ao carrinho por ${valor}.`);
  }
}

function atualizarContagemPromocao() {
  const agora = new Date();
  const meiaNoite = new Date(
    agora.getFullYear(),
    agora.getMonth(),
    agora.getDate() + 1,
  );
  const segundosRestantes = Math.max(
    0,
    Math.floor((meiaNoite.getTime() - agora.getTime()) / 1000),
  );
  const horas = Math.floor(segundosRestantes / 3600);
  const minutos = Math.floor((segundosRestantes % 3600) / 60);
  const segundos = segundosRestantes % 60;

  promoCountdown.textContent = [horas, minutos, segundos]
    .map((unidade) => String(unidade).padStart(2, '0'))
    .join(':');
}

function handleHeaderScroll() {
  if (!siteTopo) return;

  const currentScrollY = window.scrollY;

  if (currentScrollY > lastScrollY && currentScrollY > 80) {
    siteTopo.classList.add('is-hidden');
  } else {
    siteTopo.classList.remove('is-hidden');
  }

  lastScrollY = currentScrollY;
}

function showBannerSlide(index) {
  if (!bannerSlides.length) return;

  bannerIndex = (index + bannerSlides.length) % bannerSlides.length;

  bannerSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === bannerIndex);
  });

  bannerDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === bannerIndex);
  });
}

if (bannerSlides.length > 0) {
  setInterval(() => {
    showBannerSlide(bannerIndex + 1);
  }, 4000);
}

bannerDots.forEach((dot, index) => {
  dot.addEventListener('click', () => showBannerSlide(index));
});

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');

    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.title = isDark ? 'Ativar modo claro' : 'Ativar modo escuro';
  });
}

if (searchBtn && searchInput) {
  searchBtn.addEventListener('click', () => {
    const termo = searchInput.value.trim();

    if (!termo) {
      searchInput.focus();
      return;
    }

    const cards = document.querySelectorAll('.produto, .categoria');

    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const visible = text.includes(termo.toLowerCase());
      card.style.display = visible ? '' : 'none';
    });
  });
}

if (promoCountdown) {
  atualizarContagemPromocao();
  setInterval(atualizarContagemPromocao, 1000);
}

atualizarCarrinho();
window.addEventListener('scroll', handleHeaderScroll, { passive: true });

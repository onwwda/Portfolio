const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menuToggle = document.querySelector('.menu_toggle');
const mainNav = document.querySelector('.main_nav');

const navOverlay = document.querySelector('.nav_overlay');
const mobileNav = window.matchMedia('(max-width: 600px)');

function setNavOpen(open) {
  mainNav.classList.toggle('is_open', open);
  navOverlay.classList.toggle('active', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => {
  setNavOpen(!mainNav.classList.contains('is_open'));
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setNavOpen(false));
});

// 메뉴 바깥 배경 클릭 시 닫기
navOverlay.addEventListener('click', () => setNavOpen(false));

// PC 화면으로 전환 시 메뉴 닫기
mobileNav.addEventListener('change', event => {
  if (!event.matches) setNavOpen(false);
});

const heroEffect = document.getElementById('hero_effect');
const lens = document.getElementById('hero_lens');
const zoomContent = document.getElementById('lens_zoom_content');
const heroLines = [...document.querySelectorAll('.hero_line')];
const secretElements = [...document.querySelectorAll('#hero_secrets .hero_secret')];
let decodeComplete = false;

function startDecode() {
  if (prefersReducedMotion) { decodeComplete = true; return; }
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';
  const originals = heroLines.map(line => line.dataset.final);
  const start = performance.now();
  function frame(now) {
    const progress = Math.min((now - start) / 1800, 1);
    heroLines.forEach((line, lineIndex) => {
      const finalText = originals[lineIndex];
      const locked = Math.floor(finalText.length * progress);
      line.firstChild.textContent = [...finalText].map((ch, index) => ch === ' ' || index < locked ? ch : characters[Math.floor(Math.random() * characters.length)]).join('');
    });
    if (progress < 1) requestAnimationFrame(frame);
    else {
      heroLines.forEach((line, i) => { line.firstChild.textContent = originals[i]; });
      decodeComplete = true;
      prepareZoom();
    }
  }
  requestAnimationFrame(frame);
}

// 돋보기 안에서는 숨겨진 글자를 1.4배 확대해서 보여줌
const zoomScale = 1.4;
function prepareZoom() {
  zoomContent.innerHTML = '';
  const titleCopy = document.getElementById('hero_title').cloneNode(true);
  titleCopy.removeAttribute('id');
  const secretCopy = document.getElementById('hero_secrets').cloneNode(true);
  secretCopy.removeAttribute('id');
  zoomContent.append(titleCopy, secretCopy);
  zoomContent.style.width = `${heroEffect.clientWidth}px`;
  zoomContent.style.height = `${heroEffect.clientHeight}px`;
  zoomContent.style.transform = `scale(${zoomScale})`;
}
startDecode();
if (prefersReducedMotion) prepareZoom();
window.addEventListener('resize', prepareZoom);
heroEffect.addEventListener('pointermove', event => {
  if (!decodeComplete || event.pointerType === 'touch' || window.innerWidth <= 600) return;
  const rect = heroEffect.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  lens.style.left = `${x}px`;
  lens.style.top = `${y}px`;
  // 확대된 원본의 동일한 좌표가 돋보기 중심에 오도록 정렬
  zoomContent.style.left = `${58 - x * zoomScale}px`;
  zoomContent.style.top = `${58 - y * zoomScale}px`;
  lens.classList.add('is_visible');
});

heroEffect.addEventListener('pointerleave', () => lens.classList.remove('is_visible'));
// 모바일: 숨겨진 문구는 탭할 때 순서대로 보임
let mobileMessageIndex = 0;
heroEffect.addEventListener('click', () => {
  if (window.innerWidth > 600 || !decodeComplete) return;
  secretElements.forEach((el, i) => el.classList.toggle('mobile_revealed', i === mobileMessageIndex));
  mobileMessageIndex = (mobileMessageIndex + 1) % secretElements.length;
});

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is_shown'); observer.unobserve(entry.target); }
  }), { threshold: .15 });
  reveals.forEach(item => observer.observe(item));
} else reveals.forEach(item => item.classList.add('is_shown'));

// SELECTED WORKS 이미지 클릭 시 사이트 이동
document.querySelectorAll('.project_image').forEach(image => {
  image.addEventListener('click', () => {
    const card = image.closest('.project_card');
    const link = card.querySelector('.project_link');

    if (link) {
      window.open(link.href, '_blank', 'noopener,noreferrer');
    }
  });
});

// WORKS ARCHIVE
const archiveLinks = {
  YESKEY: 'https://onwwda.github.io/YK/',
  TIRETECH: 'https://onwwda.github.io/tiretech/',
  PROJECT: 'https://onwwda.github.io/project/',
  'HOTEL LARGO': 'https://onwwda.github.io/hotelLargo/',
  VIDEO: 'https://onwwda.github.io/video/',
  FASHION: 'https://onwwda.github.io/fashion/',
  FILTER: 'https://onwwda.github.io/filter/',
  NETFLIX: 'https://onwwda.github.io/NF/',
  HOLLYS: 'https://onwwda.github.io/holly/',
  'SHOPPING MALL': 'https://onwwda.github.io/shoppingmall/',
  'SNOW PEAK': 'https://onwwda.github.io/SP/',
  SOMANSA: 'https://onwwda.github.io/SO/',
  SUBWAY: 'https://onwwda.github.io/SW/',
  TRAVELOCITY: 'https://onwwda.github.io/travelocity/',
  'ONE SCROLL': 'https://onwwda.github.io/oneScroll/',
  RESPONSIVE: 'https://onwwda.github.io/responsive/',
  LIBER: 'https://onwwda.github.io/Liber/'
};

// 화살표 클릭 시 사이트 이동
document.querySelectorAll('.archive_arrow').forEach(button => {
  button.addEventListener('click', () => {
    const project = button.dataset.project;
    const link = archiveLinks[project];

    if (link) {
      window.open(link, '_blank');
    }
  });
});

// 썸네일 클릭 시 사이트 이동
document.querySelectorAll('.archive_image').forEach(image => {
  image.addEventListener('click', () => {
    const card = image.closest('.archive_card');
    const project = card.querySelector('.archive_arrow').dataset.project;
    const link = archiveLinks[project];

    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  });
});

const archiveCards = [...document.querySelectorAll('.archive_card')];
const filters = [...document.querySelectorAll('.filter_btn')];
const moreButton = document.getElementById('more_btn');
let activeFilter = 'all';
let showAll = false;
function updateArchive() {
  const matching = archiveCards.filter(card => activeFilter === 'all' || card.dataset.category.split(' ').includes(activeFilter));
  archiveCards.forEach(card => { card.hidden = true; });
  matching.forEach((card, index) => { card.hidden = !showAll && index >= 8; });
  moreButton.hidden = matching.length <= 8;
  moreButton.textContent = showAll ? '접기' : '자세히 보기';
  moreButton.setAttribute('aria-expanded', String(showAll));
}
filters.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  showAll = false;
  filters.forEach(item => { const active = item === button; item.classList.toggle('is_active', active); item.setAttribute('aria-pressed', String(active)); });
  updateArchive();
}));
moreButton.addEventListener('click', () => { showAll = !showAll; updateArchive(); });
updateArchive();


// 요청한 섹션별 스크롤 애니메이션
if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const observeOnce = (element, callback, threshold = 0.2) => {
    if (!element) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          callback(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold });
    observer.observe(element);
  };

  // SKILLS: 제목은 왼쪽에서, 스킬은 아래에서 순차적으로 등장
  const skillsSection = document.querySelector('.skills');
  observeOnce(skillsSection, () => {
    document.getElementById('skills_title')?.classList.add('is_visible');
    document.querySelectorAll('.skills_grid .skill_item').forEach((item, index) => {
      item.style.transitionDelay = `${0.3 + index * 0.1}s`;
      item.classList.add('is_visible');
    });
  }, 0.35);

  // SELECTED WORKS: 제목 영역과 프로젝트 카드를 각각 스크롤 진입 시 등장
  const selectedSection = document.querySelector('.selected');
  observeOnce(selectedSection, () => {
    selectedSection.querySelectorAll(':scope > .eyebrow, :scope > .selected_title, :scope > .section_sub').forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.12}s`;
      item.classList.add('is_visible');
    });
  }, 0.3);

  document.querySelectorAll('.project_card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.12}s`;
    observeOnce(card, target => target.classList.add('is_visible'), 0.2);
  });

  // ARCHIVE: 제목 -> 필터 -> 카드 그리드 순서로 등장
  const archiveSection = document.querySelector('.archive');
  observeOnce(archiveSection, () => {
    const heading = archiveSection.querySelector('.archive_heading');
    const filters = archiveSection.querySelector('.archive_filters');
    const grid = archiveSection.querySelector('.archive_grid');
    if (heading) heading.classList.add('is_visible');
    if (filters) {
      filters.style.transitionDelay = '.3s';
      filters.classList.add('is_visible');
    }
    if (grid) {
      grid.style.transitionDelay = '.6s';
      grid.classList.add('is_visible');
    }
  }, 0.2);

  // PROMISE: 패널은 아래에서, 내부 요소는 요청한 방향으로 등장
  const promisePanel = document.querySelector('.promise_panel');
  observeOnce(promisePanel, panel => {
    panel.classList.add('is_visible');
    panel.querySelector(':scope > p:first-child')?.classList.add('is_visible');
    panel.querySelector('h2')?.classList.add('is_visible');
    panel.querySelector('.promise_caption')?.classList.add('is_visible');
    panel.querySelector('.promise_circle')?.classList.add('is_visible');
  }, 0.3);
} else {
  document.getElementById('skills_title')?.classList.add('is_visible');
  document.querySelectorAll('.skills_grid .skill_item, .selected > .eyebrow, .selected > .selected_title, .selected > .section_sub, .project_card, .archive_heading, .archive_filters, .archive_grid, .promise_panel, .promise_panel > p:first-child, .promise_panel h2, .promise_caption, .promise_circle').forEach(item => item.classList.add('is_visible'));
}

/* ============================================
   SuperPlat Global JavaScript
   Header/Footer injection, Dark mode, Navigation
   ============================================ */

(function () {
  'use strict';

  /* ── Detect base path (relative to mockup root) ── */
  const depth = (function () {
    const path = window.location.pathname;
    const mockupIdx = path.indexOf('/mockup/');
    if (mockupIdx === -1) return '';
    const sub = path.slice(mockupIdx + 8); // after /mockup/
    const segments = sub.split('/').filter(s => s && s !== 'index.html');
    return segments.length > 0 ? '../' : '';
  })();

  // Fallback: detect by script src
  const getBase = () => {
    const scripts = document.querySelectorAll('script[src*="global.js"]');
    if (scripts.length > 0) {
      const src = scripts[0].getAttribute('src');
      return src.replace('assets/js/global.js', '');
    }
    return depth;
  };

  const BASE = getBase();

  /* ── Header HTML ── */
  function injectHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    header.innerHTML = `
      <div class="header-inner">
        <a href="${BASE}index.html" class="header-logo">SUPER<span>PLAT</span></a>

        <nav class="header-nav">
          <div class="nav-item">
            <span class="nav-link">About <span class="nav-arrow">▾</span></span>
            <div class="nav-dropdown">
              <a href="${BASE}service/index.html" class="dropdown-link">슈퍼플랫이란?</a>
              <a href="${BASE}service/index.html?tab=pc" class="dropdown-link">PC 서비스</a>
              <a href="${BASE}service/index.html?tab=mobile" class="dropdown-link">모바일 서비스</a>
              <a href="${BASE}service/index.html?tab=web" class="dropdown-link">웹 서비스</a>
            </div>
          </div>
          <div class="nav-item">
            <span class="nav-link">World <span class="nav-arrow">▾</span></span>
            <div class="nav-dropdown">
              <a href="${BASE}worldview/index.html" class="dropdown-link">세계관</a>
              <a href="${BASE}worldview/index.html#ip" class="dropdown-link">IP 콜라보레이션</a>
              <a href="${BASE}worldview/index.html#characters" class="dropdown-link">캐릭터 갤러리</a>
            </div>
          </div>
          <div class="nav-item">
            <span class="nav-link">News <span class="nav-arrow">▾</span></span>
            <div class="nav-dropdown">
              <a href="${BASE}news/index.html?tab=notice" class="dropdown-link">공지사항</a>
              <a href="${BASE}news/index.html?tab=update" class="dropdown-link">업데이트</a>
              <a href="${BASE}news/index.html?tab=event" class="dropdown-link">이벤트</a>
              <a href="${BASE}community/index.html" class="dropdown-link">커뮤니티</a>
            </div>
          </div>
          <div class="nav-item">
            <span class="nav-link">Support <span class="nav-arrow">▾</span></span>
            <div class="nav-dropdown">
              <a href="${BASE}support/index.html" class="dropdown-link">FAQ</a>
              <a href="${BASE}support/index.html#inquiry" class="dropdown-link">1:1 문의</a>
              <a href="${BASE}download/index.html" class="dropdown-link">다운로드</a>
            </div>
          </div>
          <a href="${BASE}store/index.html" class="nav-link">Store</a>
        </nav>

        <div class="header-actions">
          <select class="lang-select" aria-label="Language">
            <option value="ko">KR</option>
            <option value="en">EN</option>
          </select>
          <button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle dark mode">
            <span class="theme-icon">☀</span>
          </button>
          <a href="${BASE}login/index.html" class="header-login">LOGIN</a>
          <a href="${BASE}download/index.html" class="btn-play">PLAY NOW</a>
        </div>

        <button class="mobile-menu-btn" onclick="toggleMobileMenu()" aria-label="Menu">☰</button>
      </div>

      <div class="mobile-menu" id="mobileMenu">
        <div class="mobile-nav-group" data-group="about">
          <div class="mobile-nav-title" onclick="toggleMobileGroup(this)">
            About <span class="arrow">▾</span>
          </div>
          <div class="mobile-subnav">
            <a href="${BASE}service/index.html">슈퍼플랫이란?</a>
            <a href="${BASE}service/index.html?tab=pc">PC 서비스</a>
            <a href="${BASE}service/index.html?tab=mobile">모바일 서비스</a>
            <a href="${BASE}service/index.html?tab=web">웹 서비스</a>
          </div>
        </div>
        <div class="mobile-nav-group" data-group="world">
          <div class="mobile-nav-title" onclick="toggleMobileGroup(this)">
            World <span class="arrow">▾</span>
          </div>
          <div class="mobile-subnav">
            <a href="${BASE}worldview/index.html">세계관</a>
            <a href="${BASE}worldview/index.html#ip">IP 콜라보레이션</a>
            <a href="${BASE}worldview/index.html#characters">캐릭터 갤러리</a>
          </div>
        </div>
        <div class="mobile-nav-group" data-group="news">
          <div class="mobile-nav-title" onclick="toggleMobileGroup(this)">
            News <span class="arrow">▾</span>
          </div>
          <div class="mobile-subnav">
            <a href="${BASE}news/index.html?tab=notice">공지사항</a>
            <a href="${BASE}news/index.html?tab=update">업데이트</a>
            <a href="${BASE}news/index.html?tab=event">이벤트</a>
            <a href="${BASE}community/index.html">커뮤니티</a>
          </div>
        </div>
        <div class="mobile-nav-group" data-group="support">
          <div class="mobile-nav-title" onclick="toggleMobileGroup(this)">
            Support <span class="arrow">▾</span>
          </div>
          <div class="mobile-subnav">
            <a href="${BASE}support/index.html">FAQ</a>
            <a href="${BASE}support/index.html#inquiry">1:1 문의</a>
            <a href="${BASE}download/index.html">다운로드</a>
          </div>
        </div>
        <a href="${BASE}store/index.html" class="mobile-nav-title" style="border-bottom:1px solid var(--border-color)">Store</a>
        <div class="mobile-actions">
          <a href="${BASE}login/index.html" class="btn btn--secondary" style="text-align:center">LOGIN</a>
          <a href="${BASE}download/index.html" class="btn btn--primary" style="text-align:center">PLAY NOW</a>
        </div>
      </div>
    `;
  }

  /* ── Footer HTML ── */
  function injectFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-top">
          <div class="footer-brand">
            <div class="footer-logo">SUPERPLAT</div>
            <p class="footer-tagline">함께 즐기는 소셜 월드, AI 페르소나와 함께</p>
            <span class="footer-ue-badge">Powered by Unreal Engine 5</span>
          </div>
          <div class="footer-links">
            <div class="footer-col">
              <h4>About</h4>
              <a href="${BASE}service/index.html?tab=pc">PC 서비스</a>
              <a href="${BASE}service/index.html?tab=mobile">모바일 서비스</a>
              <a href="${BASE}service/index.html?tab=web">웹 서비스</a>
            </div>
            <div class="footer-col">
              <h4>Support</h4>
              <a href="${BASE}support/index.html">FAQ</a>
              <a href="${BASE}support/index.html#inquiry">1:1 문의</a>
              <a href="${BASE}download/index.html">다운로드</a>
            </div>
            <div class="footer-col">
              <h4>Store</h4>
              <a href="${BASE}store/index.html">웹 상점</a>
            </div>
            <div class="footer-col">
              <h4>Community</h4>
              <div class="footer-social">
                <a href="https://discord.gg/BNRVBgJd" class="social-icon" target="_blank" aria-label="Discord">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
                </a>
                <a href="https://www.instagram.com/superplat.official/" class="social-icon" target="_blank" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                </a>
                <a href="https://www.youtube.com/@SuperPlat.official" class="social-icon" target="_blank" aria-label="YouTube">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="footer-legal">
            <a href="#">이용약관</a>
            <a href="#">개인정보처리방침</a>
            <a href="#">쿠키정책</a>
          </div>
          <p>&copy; ${new Date().getFullYear()} The Crossing Lab. All rights reserved.</p>
        </div>
      </div>
    `;
  }

  /* ── Dark Mode ── */
  function initTheme() {
    const saved = localStorage.getItem('sp-theme');
    if (saved === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
    updateThemeIcon();
  }

  window.toggleTheme = function () {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'light') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('sp-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('sp-theme', 'light');
    }
    updateThemeIcon();
  };

  function updateThemeIcon() {
    const icon = document.querySelector('.theme-icon');
    if (!icon) return;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    icon.textContent = isLight ? '☾' : '☀';
  }

  /* ── Mobile Menu ── */
  window.toggleMobileMenu = function () {
    const menu = document.getElementById('mobileMenu');
    const btn = document.querySelector('.mobile-menu-btn');
    if (menu.classList.contains('active')) {
      menu.classList.remove('active');
      btn.textContent = '☰';
      document.body.style.overflow = '';
    } else {
      menu.classList.add('active');
      btn.textContent = '✕';
      document.body.style.overflow = 'hidden';
    }
  };

  window.toggleMobileGroup = function (el) {
    const group = el.closest('.mobile-nav-group');
    group.classList.toggle('open');
  };

  /* ── Tabs ── */
  window.initTabs = function () {
    document.querySelectorAll('.tabs').forEach(tabContainer => {
      const buttons = tabContainer.querySelectorAll('.tab-btn');
      const contentId = tabContainer.dataset.tabs;
      const contents = document.querySelectorAll(`[data-tab-group="${contentId}"] .tab-content`);

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.remove('active'));
          contents.forEach(c => c.classList.remove('active'));
          btn.classList.add('active');
          const target = document.getElementById(btn.dataset.tab);
          if (target) target.classList.add('active');
        });
      });
    });

    // URL param tab activation
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam) {
      const targetBtn = document.querySelector(`[data-tab="${tabParam}"]`);
      if (targetBtn) targetBtn.click();
    }
  };

  /* ── Accordion ── */
  window.initAccordions = function () {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.closest('.accordion-item');
        const wasOpen = item.classList.contains('open');
        // Close others in same group
        item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });
  };

  /* ── Auto Slider ── */
  window.initSliders = function () {
    document.querySelectorAll('.slider').forEach(slider => {
      const track = slider.querySelector('.slider__track');
      const slides = slider.querySelectorAll('.slider__slide');
      const dots = slider.querySelectorAll('.slider__dot');
      if (!track || slides.length === 0) return;

      let current = 0;
      let interval;
      const isPaused = { value: false };

      function goTo(index) {
        current = index % slides.length;
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
      }

      function startAuto() {
        interval = setInterval(() => {
          if (!isPaused.value) goTo(current + 1);
        }, 4000);
      }

      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => goTo(i));
      });

      slider.addEventListener('mouseenter', () => { isPaused.value = true; });
      slider.addEventListener('mouseleave', () => { isPaused.value = false; });

      goTo(0);
      startAuto();
    });
  };

  /* ── Scroll Fade-in ── */
  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    injectHeader();
    injectFooter();
    updateThemeIcon();
    initScrollAnimations();

    if (document.querySelector('.tabs')) window.initTabs();
    if (document.querySelector('.accordion-item')) window.initAccordions();
    if (document.querySelector('.slider')) window.initSliders();
  });
})();

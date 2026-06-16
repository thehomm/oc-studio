/* ========================================
   OC Studio — 交互脚本
   ======================================== */

// 页面加载后初始化
document.addEventListener('DOMContentLoaded', () => {

  // ---- 1. 滚动进度条 ----
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  document.body.prepend(progress);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progress.style.width = scrollPercent + '%';
  });

  // ---- 2. 导航栏隐藏/显示 ----
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 80 && currentScroll > lastScroll) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }

    lastScroll = currentScroll;
  });

  // ---- 3. 汉堡菜单 ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // 点击链接后关闭菜单
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ---- 4. 滚动动画 (Intersection Observer) ----
  const revealElements = document.querySelectorAll('.reveal');

  // Hero 区域特殊处理：进入时自动触发
  const heroTitle = document.querySelector('.hero-title');
  const heroSub = document.querySelector('.hero-sub');
  const heroActions = document.querySelector('.hero-actions');

  // 延迟触发 hero 动画
  setTimeout(() => {
    if (heroTitle) heroTitle.classList.add('visible');
  }, 200);
  setTimeout(() => {
    if (heroSub) heroSub.classList.add('visible');
  }, 400);
  setTimeout(() => {
    if (heroActions) heroActions.classList.add('visible');
  }, 600);

  // Intersection Observer 通用
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // 可见后不再观察
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // ---- 5. 平滑锚点滚动 (兼容不支持 scroll-behavior 的浏览器) ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});

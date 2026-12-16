// スクロールで表示する演出を有効にする（JSが動かない環境では最初から表示）
document.documentElement.classList.add('js');

// モバイルメニューの開閉
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

const setMenu = (open) => {
  nav.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  document.body.style.overflow = open ? 'hidden' : '';
};

navToggle?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

// メニュー内リンクをタップしたら閉じる
nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// スクロールしたらヘッダーに背景を付ける
const header = document.querySelector('.site-header');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 画面に入った要素をふわっと表示する
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-in'));
}

// 事業紹介とメンバーの写真：画面に入ったらカラーにする（色が付くのはスマホ幅のときだけ。CSS側で制御）
const bizMedia = document.querySelectorAll('.biz-media, .member-photo');
if ('IntersectionObserver' in window) {
  const colorIo = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-color');
        colorIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  bizMedia.forEach((el) => colorIo.observe(el));
} else {
  bizMedia.forEach((el) => el.classList.add('is-color'));
}

// フッターの年号を自動更新
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ロゴ（#top）クリックでページ最上部へスムーズスクロール
document.querySelectorAll('a[href="#top"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

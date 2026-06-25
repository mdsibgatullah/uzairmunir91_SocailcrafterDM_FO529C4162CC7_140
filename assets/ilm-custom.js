const headerLeft = document.querySelector('.m-header__left');

const checkMenu = () => {
  const activeMenu = document.querySelector(
    '.m-mega-menu[style*="pointer-events: auto"]'
  );

  headerLeft?.classList.toggle('menu-active', !!activeMenu);
};

setInterval(checkMenu, 100);

function closeAllMenus() {
  document.querySelectorAll('.m-mega-menu__column.open').forEach((menu) => {
    menu.style.height = '0px';
    menu.style.opacity = '0';
    menu.style.visibility = 'hidden';
    menu.classList.remove('open');
  });
}

document.addEventListener('click', (e) => {
  if (!headerLeft?.contains(e.target)) {
    setTimeout(() => {
      document.querySelectorAll('.m-mega-menu').forEach((menu) => {
        menu.style.pointerEvents = 'none';
        menu.style.height = "0px";
        menu.style.opacity = "0";
        menu.style.visibility = "hidden";
      });
    }, 0);
  }

  if (!e.target.closest('.kopi')) {
    closeAllMenus();
  }
});
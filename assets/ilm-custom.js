console.log("this is active")
const headerLeft = document.querySelector('.m-header__left');

const checkMenu = () => {
  const activeMenu = document.querySelector('.m-mega-menu[style*="pointer-events: auto"]');

  headerLeft.classList.toggle('menu-active', !!activeMenu);
};

document.addEventListener("click", function (e) {
  if (!e.target.closest(".m-header__left")) {
    document
      .querySelector(".m-header__left")
      ?.classList.remove("menu-active");
  }
}); 

setInterval(checkMenu, 100);
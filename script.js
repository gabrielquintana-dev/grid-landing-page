const openButton = document.querySelector(".menu-toggle");
const closeButton = document.querySelector(".drawer-close");
const drawer = document.querySelector("#side-drawer");
const drawerLinks = drawer ? drawer.querySelectorAll("a") : [];

function setDrawerState(isOpen) {
  if (!drawer || !openButton) return;

  drawer.hidden = !isOpen;
  document.body.classList.toggle("menu-open", isOpen);
  openButton.setAttribute("aria-expanded", String(isOpen));

  if (isOpen && closeButton) {
    closeButton.focus();
  } else if (!isOpen) {
    openButton.focus();
  }
}

openButton?.addEventListener("click", () => setDrawerState(true));
closeButton?.addEventListener("click", () => setDrawerState(false));

drawerLinks.forEach((link) => {
  link.addEventListener("click", () => setDrawerState(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer && !drawer.hidden) {
    setDrawerState(false);
  }
});
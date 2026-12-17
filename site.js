const $ = (selector) => document.querySelector(selector);
$("#links").append($(".stores").cloneNode(true));
const menu = $(".menu");
const toggle = (open) => menu.setAttribute("aria-expanded", open);
menu.onclick = () => toggle(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggle(false);
    menu.focus();
  }
});
const dialog = $("dialog");
const video = $("video");
for (const button of document.querySelectorAll("[data-demo]")) {
  button.onclick = () => {
    dialog.showModal();
    video.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
  };
}
$(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
dialog.onclose = () => video.pause();
const choices = document.querySelectorAll(".choices button");
for (const button of choices) {
  button.onclick = () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    for (const item of choices)
      item.setAttribute("aria-pressed", item === button);
    const screen = $("#screen");
    screen.src = "assets/" + button.dataset.img + ".webp";
    screen.alt = button.textContent;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      screen.animate(
        [
          { opacity: 0.5, transform: "translateY(6px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 240, easing: "ease-out" },
      );
    }
  };
}

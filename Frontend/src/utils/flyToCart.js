export const flyToCart = (imgEl, cartEl) => {
  if (!imgEl || !cartEl) return;

  const imgRect = imgEl.getBoundingClientRect();
  const cartRect = cartEl.getBoundingClientRect();

  const flyingImg = imgEl.cloneNode(true);
  flyingImg.style.position = "fixed";
  flyingImg.style.left = imgRect.left + "px";
  flyingImg.style.top = imgRect.top + "px";
  flyingImg.style.width = imgRect.width + "px";
  flyingImg.style.height = imgRect.height + "px";
  flyingImg.style.zIndex = 1000;
  flyingImg.style.transition = "all 0.8s ease-in-out";
  flyingImg.style.objectFit = "cover";
  document.body.appendChild(flyingImg);

  // Force DOM update before animation
  requestAnimationFrame(() => {
    flyingImg.style.left = cartRect.left + "px";
    flyingImg.style.top = cartRect.top + "px";
    flyingImg.style.width = "20px";
    flyingImg.style.height = "20px";
    flyingImg.style.opacity = 0.5;
  });

  flyingImg.addEventListener("transitionend", () => flyingImg.remove());
};

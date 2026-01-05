(function highlightNav() {
  const links = document.querySelectorAll("nav a");
  const current = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(link => {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
    }
  });
})();

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const zoomImages = document.querySelectorAll(".box img, .reflection-img");

zoomImages.forEach(img => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.add("show");
  });
});

if (lightbox) {
  lightbox.addEventListener("click", e => {
    if (e.target !== lightboxImg) {
      lightbox.classList.remove("show");
    }
  });
}

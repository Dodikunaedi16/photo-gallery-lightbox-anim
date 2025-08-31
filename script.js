// Lightbox functionality dengan animasi
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const lightboxCaption = document.querySelector(".lightbox-caption");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src.replace("/600/400", "/1200/800");
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.dataset.description;
    lightbox.style.display = "flex";
    setTimeout(() => lightbox.classList.add("show"), 10);
  });
});

function hideLightbox() {
  lightbox.classList.remove("show");
  setTimeout(() => { lightbox.style.display = "none"; }, 300);
}

closeBtn.addEventListener("click", hideLightbox);
lightbox.addEventListener("click", e => {
  if (e.target === lightbox) hideLightbox();
});

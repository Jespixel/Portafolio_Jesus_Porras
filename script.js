
document.addEventListener("scroll", () => {
  const secciones = document.querySelectorAll("section");
  secciones.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      sec.classList.add("visible");
    }
  });
});

// main.js
// Efecto de aparición elegante para las secciones de la página (scroll reveal)

document.addEventListener("DOMContentLoaded", () => {
  console.log("Cyberpunk Data Portfolio loaded ✔");

  // Seleccionamos el hero y todas las secciones
  const blocks = document.querySelectorAll(".hero, section");

  // Clase inicial (estado oculto)
  blocks.forEach((block) => {
    block.classList.add("before-view");
  });

  // IntersectionObserver para ir mostrando secciones
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          entry.target.classList.remove("before-view");
          obs.unobserve(entry.target); // ya apareció, no se observa más
        }
      });
    },
    {
      threshold: 0.25, // porcentaje visible para activar la animación
    }
  );

  blocks.forEach((block) => observer.observe(block));
});

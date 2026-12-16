document.addEventListener('DOMContentLoaded', () => {
    const badges = document.querySelectorAll('.song-badge');

    badges.forEach((badge, index) => {
        badge.addEventListener('click', () => {
            badge.style.transform = 'scale(0.95)';
            setTimeout(() => {
                badge.style.transform = 'scale(1)';
            }, 150);
            
            console.log(`Reproduciendo vibra número ${index + 1}`);
        });
    });
});

async function cargarVibes() {
  const respuesta = await fetch("/api/vibes");
  const vibes = await respuesta.json();
  const galeria = document.getElementById("galeria");

  vibes.forEach((vibe) => {
    const tarjeta = document.createElement("figure");
    tarjeta.className = "vibe-card";

    const img = document.createElement("img");
    img.src = vibe.image;
    img.alt = vibe.label;

    const nombre = document.createElement("figcaption");
    nombre.textContent = vibe.label;

    tarjeta.append(img, nombre);
    galeria.append(tarjeta);
  });
}

cargarVibes();

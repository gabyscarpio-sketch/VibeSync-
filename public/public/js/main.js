const VIBES_CATALOG = [
  {
    id: "jazz-nocturno",
    label: "Jazz nocturno",
    cover: "/img/vibes/jazz-nocturno.jpg",
    slides: [
      "/img/vibes/jazz-nocturno.jpg",
      "/img/vibes/bar-jazz.jpg",
      "/img/vibes/jazz-3.jpg",
    ],
    keywords: ["nocturno", "tranquilo", "melancólico"],
  },
  {
    id: "septiembre",
    label: "Septiembre",
    // Fallback porque septiembre.jpg no está en public/img/vibes/
    cover: "/img/vibes/neblina.jpg",
    slides: [
      "/img/vibes/neblina.jpg",
      "/img/vibes/neblina2.jpg",
      "/img/vibes/neblina3.jpg",
    ],
    keywords: ["acústico", "melancólico", "tranquilo"],
  },
  {
    id: "distopico",
    label: "Distópico",
    cover: "/img/vibes/distopico1.jpg",
    slides: [
      "/img/vibes/distopico1.jpg",
      "/img/vibes/distopico2.jpg",
      "/img/vibes/distopico3.jpg",
    ],
    keywords: ["nocturno", "sintético", "oscuro"],
  },
];

const state = {
  vibeId: VIBES_CATALOG[0].id,
  keywords: [...VIBES_CATALOG[0].keywords],
  tracks: [],
};

function getActiveVibe() {
  return VIBES_CATALOG.find((v) => v.id === state.vibeId) || VIBES_CATALOG[0];
}

function syncCarouselImages() {
  const vibe = getActiveVibe();
  const slideImgs = document.querySelectorAll(".hero.carousel .slides img.slide");

  slideImgs.forEach((img, index) => {
    const nextSrc = vibe.slides[index] || vibe.slides[0];
    if (nextSrc && img.getAttribute("src") !== nextSrc) {
      img.setAttribute("src", nextSrc);
    }
    img.alt = `${vibe.label} (${index + 1})`;
  });
}

function initCarousels() {
  const carousels = document.querySelectorAll(".hero.carousel");

  carousels.forEach((carousel) => {
    const slidesContainer = carousel.querySelector(".slides");
    const slides = carousel.querySelectorAll(".slide");
    if (!slidesContainer || slides.length === 0) return;

    let currentIndex = 0;

    const goTo = (index) => {
      currentIndex = (index + slides.length) % slides.length;
      slidesContainer.scrollTo({
        left: slidesContainer.clientWidth * currentIndex,
        behavior: "smooth",
      });
    };

    carousel.querySelector("[data-prev]")?.addEventListener("click", () => {
      goTo(currentIndex - 1);
    });

    carousel.querySelector("[data-next]")?.addEventListener("click", () => {
      goTo(currentIndex + 1);
    });
  });
}

async function loadTracksForActiveVibe() {
  const vibe = getActiveVibe();
  const params = new URLSearchParams({
    vibe: vibe.id,
    keywords: state.keywords.join(","),
  });

  try {
    const res = await fetch(`/api/tracks?${params.toString()}`);
    if (!res.ok) return;
    const data = await res.json();
    state.tracks = Array.isArray(data.tracks) ? data.tracks : [];
    renderSongButtons();
  } catch {
    // Si aún no existe /api/tracks, mantiene el texto actual sin romper la UI
  }
}

function renderSongButtons() {
  const buttons = document.querySelectorAll(".song-btn");
  buttons.forEach((btn, idx) => {
    const track = state.tracks[idx];
    if (!track) return;
    const label = track.artist ? `${track.title} — ${track.artist}` : track.title;
    const textNode = [...btn.childNodes].find(
      (n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0
    );
    if (textNode) {
      textNode.textContent = ` ${label} `;
    }
  });
}

function setVibe(vibeId) {
  const found = VIBES_CATALOG.find((v) => v.id === vibeId);
  if (!found) return;
  state.vibeId = found.id;
  state.keywords = [...found.keywords];
  syncCarouselImages();
  loadTracksForActiveVibe();
}

document.addEventListener("DOMContentLoaded", () => {
  initCarousels();
  syncCarouselImages();
  loadTracksForActiveVibe();

  document.querySelectorAll("[data-vibe]").forEach((el) => {
    el.addEventListener("click", () => setVibe(el.dataset.vibe));
  });
});

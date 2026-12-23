const portfolioItems = [
  { page: "Page 01", category: "highlights", title: "Profile & Birthday Plate", file: "page-01-profile.jpg.jpg" },
  { page: "Page 01", category: "journey", title: "Davao Airport Baggage Reclaim", file: "page-01-intro-airport-davao.jfif" },
  { page: "Page 02", category: "journey", title: "Davao International Airport Group", file: "page-02-intro.jfif" },
  { page: "Page 03", category: "journey", title: "Aerial View from Airplane Window", file: "page-03-airplane-window.jfif" },
  { page: "Page 03", category: "journey", title: "PAL Boarding Pass (PR 2346)", file: "page-03-boarding-passes.jfif" },
  { page: "Page 04", category: "journey", title: "Welcome to Cebu Arrival", file: "page-04-cebu-airport-arrival.jfif" },
  { page: "Page 04", category: "companies", title: "Mariosoft Q&A Session", file: "page-04-macriosoft.jfif" },
  { page: "Page 05", category: "highlights", title: "bai Hotel Cebu at Night", file: "page-05-bai-hotel.jpg" },
  { page: "Page 05", category: "food", title: "bai Hotel Cebu Breakfast", file: "page-05-breakfast.jfif" },
  { page: "Page 05", category: "companies", title: "Cubeworks Overview & Sensors", file: "page-05-cubeworks (2).jfif" },
  { page: "Page 05", category: "companies", title: "Cubeworks Tank & HMI Display", file: "page-05-cubeworks (3).jfif" },
  { page: "Page 05", category: "companies", title: "Cubeworks Group Photo", file: "page-05-cubeworks (4).jfif" },
  { page: "Page 05", category: "companies", title: "Cubeworks Leadership Slide", file: "page-05-cubeworks.jfif" },
  { page: "Page 05", category: "companies", title: "Mariosoft Hands-On Session", file: "page-05-macriosoft-hand-on.jfif" },
  { page: "Page 06", category: "companies", title: "Rivan IT Networking Lab", file: "page-06-rivan-it.jfif" },
  { page: "Page 06", category: "companies", title: "Rivan IT Cebu Entrance", file: "page-06-rivan-it-lab.jfif" },
  { page: "Page 06", category: "companies", title: "Rivan IT Fiber Optic Session", file: "page-06-rivan-it-session.jfif" },
  { page: "Page 07", category: "companies", title: "Sandbox x MATA Wall", file: "page-07-mata.jpg" },
  { page: "Page 07", category: "companies", title: "MATA Technologies Presentation", file: "page-07-mata-group.jfif" },
  { page: "Page 08", category: "highlights", title: "Anjo World Entrance", file: "page-08-anjo-world-entrance.jfif" },
  { page: "Page 08", category: "highlights", title: "Anjo World Friends Group", file: "page-08-anjo-world-friends.jfif" },
  { page: "Page 08", category: "highlights", title: "Snow World Cebu Group", file: "page-08-anjo-world-snow-group.jfif" },
  { page: "Page 08", category: "highlights", title: "Anjo World Wristbands", file: "page-08-anjo-world-wristbands.jpg" },
  { page: "Page 09", category: "companies", title: "About Sansan Session", file: "page-09-sansan.jfif" },
  { page: "Page 10", category: "culture", title: "Planetarium & CET Educ-Tour", file: "page-10-culture.jfif" },
  { page: "Page 10", category: "journey", title: "Homebound Group Shot", file: "page-10-homebound.jfif" },
  { page: "Page 11", category: "culture", title: "City Hall & Heritage Stop", file: "page-11-culture-magallans-cross.jfif" },
  { page: "Page 11", category: "culture", title: "Magellan's Cross Pavilion", file: "page-11-culture-magellans-cross.jpg" },
  { page: "Page 11", category: "culture", title: "Magellan's Cross Marker Detail", file: "page-11-culture-magellans-cross-detail.jpg" },
  { page: "Page 12", category: "journey", title: "Boarding Bombardier Q400", file: "page-12-closing-plane.jfif" },
  { page: "Page 13", category: "food", title: "Vikings SM City Cebu", file: "page-13-vikings.jfif" },
  { page: "Page 14", category: "highlights", title: "Airport Group Selfie", file: "page-14-airport-selfie.jpg" },
  { page: "Page 14", category: "highlights", title: "Cebu Night View", file: "page-14-cebu-night-view.jpg" },
  { page: "Page 14", category: "food", title: "SOMAC Korean Buffet", file: "page-14-somac-sign.jpg" },
  { page: "Page 14", category: "food", title: "Birthday Plate Celebration", file: "page-14-viking-cake.jfif" }
];

const STORAGE_KEY = "adv103_journals_v1";

function renderGallery(filter = "all") {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;

  const filtered = filter === "all"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === filter);

  grid.innerHTML = filtered.map((item) => {
    const src = `images/${item.file}`;
    return `
      <article class="card" data-category="${item.category}">
        <div class="card-media">
          <img src="${src}" alt="${item.title}" loading="lazy" onclick="openLightbox('${src}', '${item.title}')" />
        </div>
        <div class="card-body">
          <div class="card-tag">${item.page} • ${item.category}</div>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-file">${item.file}</p>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      const parent = img.parentElement;
      if (!parent || parent.querySelector(".img-fallback")) return;
      img.style.display = "none";
      const fallback = document.createElement("div");
      fallback.className = "img-fallback";
      fallback.style.cssText = "height:100%;display:flex;align-items:center;justify-content:center;padding:14px;text-align:center;color:#9ca3af;font-size:0.82rem;";
      fallback.textContent = `Missing: ${img.getAttribute("src")}`;
      parent.appendChild(fallback);
    });
  });
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.filter || "all");
    });
  });
}

function openLightbox(src, title) {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  if (!box || !img) return;
  img.src = src;
  img.alt = title;
  box.classList.add("open");
}

function setupLightbox() {
  const box = document.getElementById("lightbox");
  if (!box) return;
  box.addEventListener("click", (e) => {
    if (e.target === box) {
      box.classList.remove("open");
    }
  });
}

function loadJournals() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [
      { stop: "Mariosoft & Cubeworks", note: "Natutunan ko ang aktuwal na daloy ng industrial IoT, HMI monitoring, at Q&A discussions." },
      { stop: "Rivan IT Cebu & MATA", note: "Hands-on sa fiber optic splicing at networking lab, plus insight sa virtual maps at tech careers." },
      { stop: "Culture & Heritage Stops", note: "Mas naging makabuluhan ang tour dahil sa kasaysayan ng Cebu at samahan ng klase." }
    ];
  } catch {
    return [];
  }
}

function renderJournals() {
  const list = document.getElementById("journalList");
  if (!list) return;
  const journals = loadJournals();
  list.innerHTML = journals.map((entry) => `
    <div class="journal-item">
      <strong>${entry.stop}</strong>
      <p>${entry.note}</p>
    </div>
  `).join("");
}

function setupJournalForm() {
  const form = document.getElementById("journalForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const stopInput = document.getElementById("journalStop");
    const noteInput = document.getElementById("journalNote");
    const stop = stopInput?.value.trim();
    const note = noteInput?.value.trim();
    if (!stop || !note) return;

    const journals = loadJournals();
    journals.unshift({ stop, note });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(journals));

    stopInput.value = "";
    noteInput.value = "";
    renderJournals();
  });
}

function setupCertificateUpload() {
  const input = document.getElementById("certInput");
  const list = document.getElementById("certList");
  if (!input || !list) return;

  input.addEventListener("change", () => {
    list.innerHTML = "";
    Array.from(input.files || []).forEach((file) => {
      const url = URL.createObjectURL(file);
      const item = document.createElement("div");
      item.className = "journal-item";
      if (file.type.startsWith("image/")) {
        item.innerHTML = `<strong>${file.name}</strong><div style="margin-top:8px;"><img src="${url}" alt="${file.name}" style="max-width:320px;border-radius:10px;display:block;" /></div>`;
      } else {
        item.innerHTML = `<strong>${file.name}</strong><p><a href="${url}" target="_blank" rel="noopener" style="color:#67e8f9;">Open PDF Preview</a></p>`;
      }
      list.appendChild(item);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderGallery("all");
  setupFilters();
  setupLightbox();
  renderJournals();
  setupJournalForm();
  setupCertificateUpload();
});
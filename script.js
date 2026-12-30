const accessPassword = "042826";
const notes = [
  { month: "January", season: "winter", flower: "snowdrop", title: "I never expected us", message: "Baby, I honestly never expected that we would become this close. It started with simple conversations, and little by little you became part of my everyday life—the person I wanted to tell even the smallest things to. Talking to you felt easy, and somehow you became special before I even realized it. Looking back, it makes me smile that this is where our story began. I didn't know where it would lead, but I'm so grateful I met you and that we let our connection grow. If I could revisit the beginning of us, I would choose that unexpected closeness all over again. It became one of the loveliest parts of my year.", color: "rose" },
  { month: "February", season: "winter", flower: "hellebore", title: "Busy days, still you", message: "Baby, February was a quiet month because we were both busy with school, but being busy never made you any less special to me. Even a little time to talk was something I looked forward to. I'm proud of how hard you work, and I hope you know that even when our days get full, you still have a special place in mine.", color: "pink" },
  { month: "March", season: "spring", flower: "crocus", title: "All those little hints", message: "Baby, March was when we started feeling each other out, AHAHAHA. It's so cute to remember the little hints, the butterflies, and wondering if we were feeling the same thing. It was also the first time you introduced me to your people—to Cuz and Jul—and even though I was a little nervous, it meant so much that you let me be part of your world. That was one of the moments when I realized how special what we were building could be.", color: "green" },
  { month: "April", season: "spring", flower: "tulip", title: "April 28, our little beginning", message: "And then something finally happened on April 28, hehe! Baby, I'll never forget the day that what we'd been quietly feeling started to become ours. It still makes me giddy to think that we went from being close to becoming us. Thank you for choosing me and starting this new chapter by my side. April 28 will always be one of my favorite dates, because it's where our love story began.", color: "lilac" },
  { month: "May", season: "spring", flower: "lily-of-the-valley", title: "The first page of us", message: "Baby, this was our first month knowing we were really together. I'm so happy I got to know you not just as my crush or someone close to me, but as the person I choose and love. I hope you felt how thankful I was to have you beside me as we began this new chapter. I want to keep making this relationship a safe, happy place for both of us.", color: "butter" },
  { month: "June", season: "summer", flower: "rose", title: "My favorite kind of comfort", message: "Baby, with so much going on around us, it comforts me just knowing I have you. Even a simple conversation can make my day feel lighter. I hope I can be that kind of comfort for you too—someone who listens, stays close, and feels like home, even in the middle of an ordinary day.", color: "peach" },
  { month: "July", season: "summer", flower: "sunflower", title: "Thank you for choosing us", message: "Baby, I never take your trust, your time, or your love for granted. Thank you for choosing us, even when the timing or the day isn't perfect. I want to keep choosing you, listening to you, and finding little ways to make sure you feel loved. I'm grateful for every day I get to call you mine.", color: "berry" },
  { month: "August", season: "summer", flower: "lavender", title: "Loving every version of you", message: "Baby, every day there's something new about you that I appreciate. I want to know every version of you—the happy, tired, quiet, silly, and everything in between. You never have to be anyone but yourself with me. Exactly as you are is exactly who I want.", color: "lilac" },
  { month: "September", season: "autumn", flower: "dahlia", title: "Always on your side", message: "Baby, when your mind feels full or the day feels heavy, I hope you remember you don't have to face everything alone. I'm here to listen, understand, and support you. I may not always know the perfect thing to say, but I'll keep choosing to stand beside you and love you through it all.", color: "peach" },
  { month: "October", season: "autumn", flower: "chrysanthemum", title: "I'm so proud of you", message: "Baby, I see how hard you try, even on the days when you might not notice how far you've come. I'm proud of your accomplishments, but I'm just as proud of you for continuing when things are difficult. I hope you remember that I love you not because of what you achieve, but simply because you're you.", color: "butter" },
  { month: "November", season: "autumn", flower: "aster", title: "Look how far we've come", message: "As the year comes to a close, Baby, I keep thinking about how lucky I am that you became part of my story. From that unexpected closeness in January to becoming us, so much has changed, and I'm grateful for every step that brought us here. I can't wait to make even more memories with you.", color: "rose" },
  { month: "December", season: "winter", flower: "camellia", title: "We made it official, Baby", message: "Baby, I never expected to meet your family this year, but I'm so grateful I got to meet them and share that special moment with you. It makes my heart so happy that we're official with your family now, hehe. Thank you for welcoming me into your life and letting me be part of this chapter. Out of everything that happened this year, meeting them is one of the moments I'll remember most. I love you so much, and I'm excited for every chapter still ahead of us. You're still my favorite plot twist of 2026.", color: "berry" },
  { month: "A little secret", season: "secret", flower: "rose", title: "One more thing, Baby", message: "Baby, this is my little secret note just for you. If you made it here, I hope you know how deeply loved you are—not just for the big moments, but for all the ordinary days in between. You made this year feel warmer, sweeter, and more like home. Through all our ups and downs, you've always been there for us—showing up, holding on, and reminding me that we can get through things together. Thank you for your patience, your understanding, and the love you keep giving me, especially on the days that aren't easy. I never take any of it for granted, and I hope I can be there for you with the same steady love you've given us. No matter what life brings, I'm grateful that we're facing it side by side. Thank you for being my favorite person and for letting me be part of your story. Whatever the next year brings, I want to keep choosing you, laughing with you, and making memories side by side. I love you more than this little letter could ever fit. Here's to us, always. ♡", color: "pink", secret: true }
];

function flowerIllustration(flower) {
  const petals = (count, radiusX, radiusY, top) =>
    Array.from({ length: count }, (_, index) =>
      `<ellipse class="flower-petal" cx="40" cy="${top}" rx="${radiusX}" ry="${radiusY}" transform="rotate(${index * 360 / count} 40 34)"></ellipse>`
    ).join("");

  const flowers = {
    snowdrop: `<path class="flower-stem" d="M40 43c0 8 0 15-1 24"></path><path class="flower-leaf" d="M39 55c-9-8-16-5-17 2 7 4 12 4 17-2zm1 7c7-8 13-7 16-2-5 5-10 6-16 2z"></path><path class="flower-petal" d="M40 10c-7 4-10 11-8 19 1 7 5 11 8 13 4-3 8-7 9-13 2-8-2-15-9-19z"></path><path class="flower-petal-inner" d="M35 21c2 2 3 5 2 9m8-9c-2 2-3 5-2 9"></path><path class="flower-center" d="M37 34h6l-3 5z"></path>`,
    hellebore: `<path class="flower-stem" d="M40 43v25"></path><path class="flower-leaf" d="M40 57c-9-8-16-5-17 2 7 4 12 4 17-2zm0 6c8-8 14-6 17-1-6 5-11 5-17 1z"></path>${petals(5, 7.5, 14, 20)}<circle class="flower-center" cx="40" cy="34" r="6"></circle><circle class="flower-seed" cx="37" cy="32" r="1"></circle><circle class="flower-seed" cx="43" cy="32" r="1"></circle><circle class="flower-seed" cx="40" cy="37" r="1"></circle>`,
    crocus: `<path class="flower-stem" d="M40 38v30"></path><path class="flower-leaf" d="M39 66c-4-17-10-24-14-27 1 12 5 21 14 27zm3 1c2-17 7-25 12-30 1 14-3 24-12 30z"></path><path class="flower-petal" d="M40 39C26 37 25 24 31 12c6 2 9 8 9 16 1-8 5-14 10-16 8 12 5 26-7 27z"></path><path class="flower-petal-inner" d="M40 37c-2-8-1-15 0-21m-5 5c4 4 5 9 5 15m5-15c-4 4-5 9-5 15"></path>`,
    tulip: `<path class="flower-stem" d="M40 37v31"></path><path class="flower-leaf" d="M40 55c-10-10-18-6-18 1 8 5 13 5 18-1zm0 7c8-9 15-7 17-1-6 5-11 6-17 1z"></path><path class="flower-petal" d="M40 10c-6-8-14-4-13 5-8-3-13 5-7 12-4 7 2 13 10 10 5 7 14 7 19 0 8 3 14-3 10-10 6-7 1-15-7-12-1-9-9-13-12-5z"></path><path class="flower-petal-inner" d="M40 12v23m-9-16 8 18m10-18-8 18"></path>`,
    "lily-of-the-valley": `<path class="flower-stem" d="M40 67c2-20 1-34-10-45m10 30c2-13 10-22 20-26"></path><path class="flower-leaf" d="M34 64C20 51 18 42 21 36c13 7 18 16 13 28zm8 4c7-13 15-18 21-16-3 11-9 16-21 16z"></path><path class="flower-petal" d="M26 25c-5 4-5 9-1 13 4 3 9 0 9-5v-6c-2 1-5 1-8-2zm15 10c-4 4-3 9 1 11 5 2 9-2 8-7l-1-7c-2 2-5 3-8 3zm12-8c-5 3-6 8-2 11 4 4 9 1 10-4l1-6c-3 2-6 2-9-1z"></path><circle class="flower-center" cx="30" cy="34" r="1.5"></circle><circle class="flower-center" cx="45" cy="41" r="1.5"></circle><circle class="flower-center" cx="57" cy="34" r="1.5"></circle>`,
    rose: `<path class="flower-stem" d="M40 42v27"></path><path class="flower-leaf" d="M40 57c-10-8-16-4-16 2 7 4 12 3 16-2zm0 6c7-8 13-6 16-1-5 5-10 5-16 1z"></path><path class="flower-petal" d="M40 12c-5-7-13-2-11 5-8-2-12 6-6 11-4 7 3 12 9 8 4 8 13 8 17 0 7 4 13-1 9-8 6-5 2-13-6-11 2-7-6-12-12-5z"></path><path class="flower-petal-inner" d="M40 17c-7 2-9 9-3 13-7 2-5 10 2 9 1 7 9 6 8 0 7-2 5-9-1-10 5-5 0-12-6-12z"></path><circle class="flower-center" cx="40" cy="34" r="4"></circle>`,
    sunflower: `<path class="flower-stem" d="M40 41v27"></path><path class="flower-leaf" d="M40 54c-10-9-17-5-17 2 8 4 13 4 17-2zm0 7c8-8 14-6 17 0-6 5-11 5-17 0z"></path>${petals(12, 4.5, 12, 20)}<circle class="flower-center" cx="40" cy="34" r="11"></circle><circle class="flower-seed" cx="36" cy="31" r="1.2"></circle><circle class="flower-seed" cx="44" cy="33" r="1.2"></circle><circle class="flower-seed" cx="39" cy="38" r="1.2"></circle>`,
    lavender: `<path class="flower-stem" d="M40 68c1-18 0-30-2-42m2 28c6-11 11-17 15-20m-16 12c-6-8-10-12-14-14"></path><path class="flower-leaf" d="M39 57c-9-8-14-5-15 0 6 4 11 4 15 0zm2 7c8-8 13-6 15-1-5 5-10 5-15 1z"></path><g class="lavender-buds"><ellipse cx="38" cy="19" rx="3.5" ry="5"></ellipse><ellipse cx="43" cy="24" rx="3.5" ry="5"></ellipse><ellipse cx="36" cy="28" rx="3.5" ry="5"></ellipse><ellipse cx="51" cy="26" rx="3.5" ry="5" transform="rotate(35 51 26)"></ellipse><ellipse cx="55" cy="32" rx="3.5" ry="5" transform="rotate(35 55 32)"></ellipse><ellipse cx="27" cy="34" rx="3.5" ry="5" transform="rotate(-35 27 34)"></ellipse><ellipse cx="31" cy="28" rx="3.5" ry="5" transform="rotate(-35 31 28)"></ellipse></g>`,
    dahlia: `<path class="flower-stem" d="M40 42v26"></path><path class="flower-leaf" d="M40 55c-9-9-16-5-17 2 7 4 12 4 17-2zm0 7c8-8 14-6 17 0-6 5-11 5-17 0z"></path>${petals(14, 4, 13, 21)}${petals(10, 3, 8, 24)}<circle class="flower-center" cx="40" cy="34" r="7"></circle>`,
    chrysanthemum: `<path class="flower-stem" d="M40 42v26"></path><path class="flower-leaf" d="M40 55c-10-9-17-5-17 2 8 4 13 4 17-2zm0 7c8-8 14-6 17 0-6 5-11 5-17 0z"></path>${petals(16, 3.2, 13, 21)}${petals(12, 2.4, 9, 24)}<circle class="flower-center" cx="40" cy="34" r="7"></circle>`,
    aster: `<path class="flower-stem" d="M40 42v26"></path><path class="flower-leaf" d="M40 55c-10-9-17-5-17 2 8 4 13 4 17-2zm0 7c8-8 14-6 17 0-6 5-11 5-17 0z"></path>${petals(12, 3.5, 13, 21)}<circle class="flower-center" cx="40" cy="34" r="8"></circle>`,
    camellia: `<path class="flower-stem" d="M40 43v25"></path><path class="flower-leaf" d="M40 56c-10-9-17-5-17 2 8 4 13 4 17-2zm0 7c8-8 14-6 17 0-6 5-11 5-17 0z"></path>${petals(9, 6, 13, 21)}${petals(7, 4, 9, 23)}<circle class="flower-center" cx="40" cy="34" r="5"></circle>`
  };
  const type = Object.prototype.hasOwnProperty.call(flowers, flower) ? flower : "rose";
  return `<svg class="flower-icon flower-${type}" viewBox="0 0 80 80" aria-hidden="true" focusable="false">${flowers[type]}</svg>`;
}

const $ = (selector) => document.querySelector(selector);
const grid = $("#galleryGrid");
const dialog = $("#noteDialog");
const favoritesKey = "little-love-letters-favorites";
let favorites = loadFavorites();
let activeFilter = document.body.dataset.season || "all";
let currentIndex = 0;
let letterUnlocked = false;
let showingFavorites = false;
let toastTimer;

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(favoritesKey) || "[]");
    return Array.isArray(saved) ? saved.filter((month) => notes.some((note) => note.month === month)) : [];
  } catch (error) {
    console.warn("Saved notes could not be loaded.", error);
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(favoritesKey, JSON.stringify(favorites));
  } catch (error) {
    console.warn("Saved notes could not be stored.", error);
    showToast("Couldn't save that keepsake on this device.");
  }
  updateFavoriteCount();
}

function updateFavoriteCount() {
  $("#favoriteCount").textContent = favorites.length;
}

function getVisibleNotes() {
  return notes.filter((note) => {
    const matchesSeason = activeFilter === "all" || note.season === activeFilter;
    const matchesFavorites = !showingFavorites || favorites.includes(note.month);
    return matchesSeason && matchesFavorites;
  });
}

function renderGallery() {
  const visible = getVisibleNotes();
  grid.replaceChildren();
  $("#visibleCount").textContent = visible.length;
  $("#emptyState").hidden = visible.length > 0;

  visible.forEach((note) => {
    const index = notes.indexOf(note);
    const card = document.createElement("article");
    card.className = `note-card ${note.color} season-${note.season}${note.secret ? " secret-card" : ""}`;
    card.setAttribute("aria-label", `${note.month}: ${note.title}`);

    const art = document.createElement("button");
    art.className = "card-art";
    art.type = "button";
    art.setAttribute("aria-label", `Open ${note.month}'s note`);
    art.innerHTML = `<span class="art-sun"></span><span class="art-cloud cloud-left"></span><span class="art-cloud cloud-right"></span><span class="art-sprig sprig-one">✿</span><span class="art-sprig sprig-two">✿</span><span class="art-particle particle-one" aria-hidden="true"></span><span class="art-particle particle-two" aria-hidden="true"></span><span class="art-particle particle-three" aria-hidden="true"></span><span class="art-particle particle-four" aria-hidden="true"></span><span class="art-emoji" aria-hidden="true">${flowerIllustration(note.flower)}</span>${note.secret ? '<span class="secret-badge">password protected</span>' : ""}<span class="art-ground"></span>`;
    art.addEventListener("click", () => openNote(index));

    const body = document.createElement("div");
    body.className = "card-body";
    const kicker = document.createElement("p");
    kicker.className = "card-month";
    kicker.textContent = note.month;
    const title = document.createElement("h3");
    title.textContent = note.title;
    const excerpt = document.createElement("p");
    excerpt.className = "card-excerpt";
    excerpt.textContent = note.secret ? "A private little letter, waiting for the right password." : note.message;
    const actions = document.createElement("div");
    actions.className = "card-actions";
    const readButton = document.createElement("button");
    readButton.className = "read-button";
    readButton.type = "button";
    readButton.textContent = "Read your note";
    readButton.addEventListener("click", () => openNote(index));
    const favorite = document.createElement("button");
    favorite.className = `heart-button${favorites.includes(note.month) ? " saved" : ""}`;
    favorite.type = "button";
    favorite.setAttribute("aria-label", favorites.includes(note.month) ? `Remove ${note.month} from keepsakes` : `Save ${note.month} to keepsakes`);
    favorite.setAttribute("aria-pressed", String(favorites.includes(note.month)));
    favorite.textContent = favorites.includes(note.month) ? "♥" : "♡";
    favorite.addEventListener("click", () => toggleFavorite(note.month));
    actions.append(readButton, favorite);
    body.append(kicker, title, excerpt, actions);
    card.append(art, body);
    grid.append(card);
  });
}

function toggleFavorite(month) {
  const isSaved = favorites.includes(month);
  favorites = isSaved ? favorites.filter((item) => item !== month) : [...favorites, month];
  saveFavorites();
  renderGallery();
  if (showingFavorites && !getVisibleNotes().some((note) => note.month === month) && dialog.open) {
    dialog.close();
  }
  showToast(isSaved ? "Removed from your keepsakes" : `${month}'s note tucked away ♡`);
  if (dialog.open && notes[currentIndex].month === month) updateSaveButton();
}

function updateSaveButton() {
  const saved = favorites.includes(notes[currentIndex].month);
  $("#saveNote").classList.toggle("saved", saved);
  $("#saveNote").querySelector("span:first-child").textContent = saved ? "♥" : "♡";
  $("#saveNote").querySelector("span:last-child").textContent = saved ? "Saved to keepsakes" : "Keep this note";
}

function openNote(index) {
  currentIndex = index;
  letterUnlocked = !notes[index].secret;
  renderDialog();
  dialog.showModal();
  if (!letterUnlocked) $("#letterPassword").focus();
}

function renderDialog() {
  const note = notes[currentIndex];
  const needsPassword = note.secret && !letterUnlocked;
  if (!needsPassword) $("#letterError").hidden = true;
  $("#letterLockTitle").textContent = note.month;
  $("#letterLock").hidden = !needsPassword;
  $("#letterContent").hidden = needsPassword;
  $("#dialogNav").hidden = needsPassword;
  dialog.setAttribute("aria-label", needsPassword ? "Unlock the secret love letter" : `${note.month} love letter`);
  $("#dialogMonth").textContent = note.month;
  $("#dialogKicker").textContent = note.title;
  $("#dialogMessage").textContent = note.message;
  $("#dialogArt").className = `dialog-art ${note.color} season-${note.season}`;
  $("#dialogArt").innerHTML = `<span class="art-sun"></span><span class="art-cloud cloud-left"></span><span class="art-cloud cloud-right"></span><span class="art-sprig sprig-one" aria-hidden="true">✿</span><span class="art-sprig sprig-two" aria-hidden="true">✿</span><span class="art-particle particle-one" aria-hidden="true"></span><span class="art-particle particle-two" aria-hidden="true"></span><span class="art-particle particle-three" aria-hidden="true"></span><span class="art-particle particle-four" aria-hidden="true"></span><span class="art-emoji" aria-hidden="true">${flowerIllustration(note.flower)}</span><span class="art-ground"></span>`;
  $("#dialogPosition").textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${notes.length}`;
  updateSaveButton();
}

$("#letterAccessForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#letterPassword");
  const error = $("#letterError");
  if (input.value === accessPassword) {
    letterUnlocked = true;
    error.hidden = true;
    input.value = "";
    renderDialog();
    return;
  }

  error.hidden = false;
  input.value = "";
  input.focus();
  $("#letterLock").classList.remove("shake");
  void $("#letterLock").offsetWidth;
  $("#letterLock").classList.add("shake");
});

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function toggleSeason(button) {
  activeFilter = button.dataset.filter;
  window.setSeasonAmbience(activeFilter);
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const selected = chip === button;
    chip.classList.toggle("active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderGallery();
}

document.querySelectorAll(".filter-chip").forEach((button) => {
  const selected = button.dataset.filter === activeFilter;
  button.classList.toggle("active", selected);
  button.setAttribute("aria-pressed", String(selected));
  button.addEventListener("click", () => {
    showingFavorites = false;
    $("#favoritesToggle").classList.remove("active");
    $("#favoritesToggle").setAttribute("aria-pressed", "false");
    toggleSeason(button);
  });
});

$("#favoritesToggle").addEventListener("click", (event) => {
  showingFavorites = !showingFavorites;
  const button = event.currentTarget;
  button.classList.toggle("active", showingFavorites);
  button.setAttribute("aria-pressed", String(showingFavorites));
  $("#favoriteButtonText").textContent = showingFavorites ? "All notes" : "Keepsakes";
  renderGallery();
});

$("#surpriseButton").addEventListener("click", () => {
  const visible = getVisibleNotes();
  if (!visible.length) {
    showingFavorites = false;
    activeFilter = "all";
    window.setSeasonAmbience(activeFilter);
    $("#favoritesToggle").classList.remove("active");
    $("#favoritesToggle").setAttribute("aria-pressed", "false");
    $("#favoriteButtonText").textContent = "Keepsakes";
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const selected = chip.dataset.filter === "all";
      chip.classList.toggle("active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    renderGallery();
  }
  const options = getVisibleNotes();
  const note = options[Math.floor(Math.random() * options.length)];
  openNote(notes.indexOf(note));
});

$("#saveNote").addEventListener("click", () => toggleFavorite(notes[currentIndex].month));
$("#closeDialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
$("#previousNote").addEventListener("click", () => {
  currentIndex = (currentIndex + notes.length - 1) % notes.length;
  letterUnlocked = !notes[currentIndex].secret;
  renderDialog();
  if (!letterUnlocked) $("#letterPassword").focus();
});
$("#nextNote").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % notes.length;
  letterUnlocked = !notes[currentIndex].secret;
  renderDialog();
  if (!letterUnlocked) $("#letterPassword").focus();
});
dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") $("#nextNote").click();
  if (event.key === "ArrowLeft") $("#previousNote").click();
});

updateFavoriteCount();
renderGallery();

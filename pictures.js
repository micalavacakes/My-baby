const pictureViewer = document.querySelector("#pictureViewer");
const viewerScene = document.querySelector("#viewerScene");
const memories = [
  { path: "our-little-adventure.png", caption: "Our little adventure" },
  { file: "2026-10-31.png", caption: "Our Jonas Brothers moment" },
  { file: "as.png", caption: "Tiny bird buddies" },
  { file: "asd.png", caption: "Golden hour together" },
  { file: "asda.png", caption: "A little game-day style" },
  { file: "dadada.png", caption: "Our playful side" },
  { file: "dasd.png", caption: "Beneath a rainbow" },
  { file: "dsad.png", caption: "Little bird, big attitude" },
  { file: "dsf.png", caption: "City lights & silly friends" },
  { file: "image.png", caption: "Our Stardew wedding" },
  { file: "saf.png", caption: "Keeping our feathered friends" },
  { file: "Screenshot_293.png", caption: "Cozy beachside hangout" },
  { file: "Screenshot_310.png", caption: "Our little game lobby" },
  { file: "sda.png", caption: "A winter wedding in Stardew" },
  { file: "wqeq.png", caption: "A field full of daydreams" }
];
const memoryGrid = document.querySelector("#memoryGrid");

memories.forEach((memory) => {
  const card = document.createElement("article");
  card.className = "memory-card";
  const picture = document.createElement("button");
  picture.className = "memory-image memory-photo scene-berry";
  picture.type = "button";
  picture.dataset.image = memory.path || `images/${memory.file}`;
  picture.dataset.caption = memory.caption;
  picture.setAttribute("aria-label", `View ${memory.caption}`);

  const image = document.createElement("img");
  image.src = picture.dataset.image;
  image.alt = memory.caption;
  image.loading = "lazy";

  const heart = document.createElement("span");
  heart.className = "photo-heart";
  heart.setAttribute("aria-hidden", "true");
  heart.textContent = "♡";
  picture.append(image, heart);

  card.append(picture);
  memoryGrid.append(card);
});

memoryGrid.querySelectorAll(".memory-image").forEach((picture) => {
  picture.addEventListener("click", () => {
    const sceneClass = [...picture.classList].find((className) => className.startsWith("scene-"));
    viewerScene.className = `viewer-scene ${sceneClass}`;
    const viewerPhoto = document.querySelector("#viewerPhoto");
    const isPhoto = Boolean(picture.dataset.image);
    viewerPhoto.hidden = !isPhoto;
    document.querySelector("#viewerEmoji").hidden = isPhoto;
    document.querySelector("#viewerExtra").hidden = isPhoto;
    if (isPhoto) {
      viewerPhoto.src = picture.dataset.image;
      viewerPhoto.alt = picture.dataset.caption;
    } else {
      viewerPhoto.removeAttribute("src");
      document.querySelector("#viewerEmoji").textContent = picture.dataset.emoji;
      document.querySelector("#viewerExtra").textContent = picture.dataset.extra;
    }
    pictureViewer.showModal();
  });
});

document.querySelector("#closePicture").addEventListener("click", () => pictureViewer.close());
pictureViewer.addEventListener("click", (event) => {
  if (event.target === pictureViewer) pictureViewer.close();
});

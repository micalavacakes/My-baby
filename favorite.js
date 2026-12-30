const favoriteViewer = document.querySelector("#favoriteViewer");
const favoriteViewerImage = document.querySelector("#favoriteViewerImage");

document.querySelectorAll(".favorite-photo").forEach((photo) => {
  photo.addEventListener("click", () => {
    favoriteViewerImage.src = photo.dataset.src;
    favoriteViewerImage.alt = photo.dataset.alt;
    favoriteViewer.showModal();
  });
});

document.querySelector("#closeFavoriteViewer").addEventListener("click", () => favoriteViewer.close());
favoriteViewer.addEventListener("click", (event) => {
  if (event.target === favoriteViewer) favoriteViewer.close();
});

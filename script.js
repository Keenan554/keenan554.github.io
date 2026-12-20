// Each project gallery starts with one sample graphic. Add your own image paths
// to the matching array below to create a simple previous/next carousel.
const galleries = [
  ["assets/NACA1.png", "assets/NACA2.png"],
  ["assets/turret1.png"],
  ["assets/waves1.png"],
  ["assets/paint1.png"]
];

document.querySelectorAll("[data-gallery]").forEach((gallery, index) => {
  const images = galleries[index] || [];
  const image = gallery.querySelector("img");
  const count = gallery.querySelector(".count");
  let current = 0;

  function render() {
    image.src = images[current];
    count.textContent = `${current + 1} / ${images.length}`;
  }

  gallery.querySelector(".prev").addEventListener("click", () => {
    current = (current - 1 + images.length) % images.length;
    render();
  });
  gallery.querySelector(".next").addEventListener("click", () => {
    current = (current + 1) % images.length;
    render();
  });
  render();
});

document.querySelector("#updated").textContent = new Date().getFullYear();

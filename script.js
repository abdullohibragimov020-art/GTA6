
const profiles = {
  jason: {
    name: "JASON",
    text: "A new face in a city full of possibilities."
  },
  lucia: {
    name: "LUCIA",
    text: "Strong-minded and ready to shape her future."
  },
  custom: {
    name: "YOUR STORY",
    text: "Create your own adventure in Vice City."
  }
};

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(item => item.classList.remove("active"));
    card.classList.add("active");

    const profile = profiles[card.dataset.character];

    document.getElementById("profileName").textContent =
      profile.name;

    document.getElementById("profileText").textContent =
      profile.text;
  });
});

const modal = document.getElementById("modal");

function openModal() {
  modal.classList.add("show");
}

function closeModal() {
  modal.classList.remove("show");
}

document.getElementById("exploreBtn")
  .addEventListener("click", openModal);

document.getElementById("storyBtn")
  .addEventListener("click", openModal);

document.getElementById("closeModal")
  .addEventListener("click", closeModal);

document.getElementById("okModal")
  .addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("menuBtn")
  .addEventListener("click", () => {
    document.querySelector("nav").classList.toggle("open");
  });

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector("nav").classList.remove("open");
  });
});

console.log("VICE CITY VI website loaded!");


const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const serviceDetails = document.querySelectorAll(".service-card");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const mobileLayout = window.matchMedia("(max-width: 720px)");
function adaptServiceCards() {
  serviceDetails.forEach((item) => {
    item.open = !mobileLayout.matches;
  });
}

adaptServiceCards();
mobileLayout.addEventListener("change", adaptServiceCards);

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const revealElements = document.querySelectorAll(".reveal");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (motionPreference.matches || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

const credentialsBand = document.querySelector(".credentials-band");
if (credentialsBand) {
  const credentialsList = credentialsBand.querySelector(".credentials-list");
  const scrollToggle = credentialsBand.querySelector(".credentials-toggle");
  const repeatedList = credentialsList.cloneNode(true);
  repeatedList.setAttribute("aria-hidden", "true");
  credentialsList.after(repeatedList);

  const scrollLabels = {
    playing: "Mettre en pause",
    paused: "Reprendre le défilement",
    static: "Lancer le défilement",
  };

  function setScrollState(state) {
    credentialsBand.dataset.scrollState = state;
    scrollToggle.textContent = scrollLabels[state];
  }

  function applyMotionPreference() {
    setScrollState(motionPreference.matches ? "static" : "playing");
  }

  scrollToggle.addEventListener("click", () => {
    const isPlaying = credentialsBand.dataset.scrollState === "playing";
    setScrollState(isPlaying ? "paused" : "playing");
  });
  motionPreference.addEventListener("change", applyMotionPreference);
  applyMotionPreference();
  scrollToggle.hidden = false;
}

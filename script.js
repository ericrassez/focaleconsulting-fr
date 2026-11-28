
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
  const credentialsViewport = credentialsBand.querySelector(".credentials-viewport");
  const credentialsTrack = credentialsBand.querySelector(".credentials-track");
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

  let swipe;

  credentialsViewport.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0 ||
        credentialsBand.dataset.scrollState === "static") return;

    swipe = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    credentialsViewport.setPointerCapture(event.pointerId);
  });

  credentialsViewport.addEventListener("pointermove", (event) => {
    if (swipe?.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - swipe.x;

    if (!swipe.animation) {
      const deltaY = event.clientY - swipe.y;
      if (Math.abs(deltaX) < 8 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

      const [animation] = credentialsTrack.getAnimations();
      if (!animation) return;

      swipe.animation = animation;
      swipe.startTime = animation.currentTime ?? 0;
      swipe.duration = animation.effect.getTiming().duration;
      swipe.cycleWidth = credentialsList.getBoundingClientRect().width;
      credentialsBand.setAttribute("data-swiping", "");
    }

    const position = swipe.startTime - deltaX * swipe.duration / swipe.cycleWidth;
    swipe.animation.currentTime = ((position % swipe.duration) + swipe.duration) % swipe.duration;
  });

  function finishSwipe(event) {
    if (swipe?.pointerId !== event.pointerId) return;
    swipe = undefined;
    credentialsBand.removeAttribute("data-swiping");
  }

  credentialsViewport.addEventListener("pointerup", finishSwipe);
  credentialsViewport.addEventListener("pointercancel", finishSwipe);
  credentialsViewport.addEventListener("lostpointercapture", finishSwipe);
}

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const year = document.querySelector("#current-year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (hero && heroImage && !reduceMotion.matches) {
  let animationFrame = null;

  const updateParallax = () => {
    const scrollDistance = Math.max(0, window.scrollY - hero.offsetTop);
    const maxOffset = window.matchMedia("(max-width: 650px)").matches ? 80 : 112;
    const offset = Math.min(scrollDistance * 0.32, maxOffset);
    heroImage.style.setProperty("--hero-parallax-y", `${offset.toFixed(2)}px`);
    animationFrame = null;
  };

  const requestParallaxUpdate = () => {
    if (animationFrame === null) {
      animationFrame = window.requestAnimationFrame(updateParallax);
    }
  };

  window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
  window.addEventListener("resize", requestParallaxUpdate);
  updateParallax();
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "開啟選單" : "關閉選單");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "開啟選單");
      navigation.classList.remove("is-open");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

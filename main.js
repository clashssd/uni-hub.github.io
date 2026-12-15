/* ═══ Uni-Hub site — motion choreography ═══
   IntersectionObserver scroll reveals, fluid-island nav,
   magnetic button hover, gentle parallax on the hero shot. */

// ── Scroll reveal (IntersectionObserver, GPU-safe transform+opacity) ──
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const ro = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        // small stagger for elements that enter together
        setTimeout(() => e.target.classList.add("in"), (i % 4) * 90);
        ro.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  revealEls.forEach((el) => ro.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// ── Nav: scroll state + mobile burger morph ──
const nav = document.querySelector(".nav");
const burger = document.getElementById("navBurger");
const overlay = document.getElementById("navOverlay");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

function closeMenu() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}
if (burger) {
  burger.addEventListener("click", () => {
    const open = overlay.classList.toggle("open");
    overlay.setAttribute("aria-hidden", String(!open));
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  overlay.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
}

// ── Magnetic hover (translate toward cursor, springy reset) ──
document.querySelectorAll("[data-magnetic]").forEach((el) => {
  const core = el.querySelector(".card-core") || el;
  let raf = 0;
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      core.style.transform =
        `translate(${x * 0.04}px, ${y * 0.04 - 6}px) rotateX(${-y * 0.02}deg) rotateY(${x * 0.02}deg)`;
      core.style.transition = "transform 120ms var(--ease)";
    });
  });
  el.addEventListener("mouseleave", () => {
    cancelAnimationFrame(raf);
    core.style.transition = "transform 640ms var(--spring)";
    core.style.transform = "translate(0,0)";
  });
});

// ── Gentle parallax on the hero screenshot (transform only, rAF-throttled) ──
const shot = document.querySelector(".hero-shot .shot-shell");
if (shot) {
  let pRaf = 0;
  window.addEventListener("scroll", () => {
    cancelAnimationFrame(pRaf);
    pRaf = requestAnimationFrame(() => {
      const y = window.scrollY;
      shot.style.transform = `translateY(${Math.min(y * 0.06, 60)}px)`;
    });
  }, { passive: true });
}

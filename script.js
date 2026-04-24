/* ===========================
   AZIZ KAMMOUN — script.js
=========================== */

// ─── Cursor ───────────────────────────────────────
const cursor = document.getElementById("cursor");
const trail = document.getElementById("cursorTrail");
let mouseX = 0,
  mouseY = 0;
let trailX = 0,
  trailY = 0;

const isMobile = () => window.innerWidth <= 480;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  }
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  if (trail) {
    trail.style.left = trailX + "px";
    trail.style.top = trailY + "px";
  }
  requestAnimationFrame(animateTrail);
}
animateTrail();

// Hover effect on interactive elements
const interactives = document.querySelectorAll(
  "a, button, .project-img-wrap, .social-card, .skill-category, .pill",
);
interactives.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor?.classList.add("hover");
    trail?.classList.add("hover");
  });
  el.addEventListener("mouseleave", () => {
    cursor?.classList.remove("hover");
    trail?.classList.remove("hover");
  });
});

// ─── Navbar scroll effect ─────────────────────────
const nav = document.getElementById("nav");
window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 20) {
      nav?.classList.add("scrolled");
    } else {
      nav?.classList.remove("scrolled");
    }
  },
  { passive: true },
);

// ─── Hamburger / Mobile Menu ──────────────────────
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = document.querySelectorAll(".mobile-link");

hamburger?.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu?.classList.toggle("open");
  document.body.classList.toggle("menu-open");
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger?.classList.remove("active");
    mobileMenu?.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

// ─── Typing animation ─────────────────────────────
const texts = [
  "Full Stack Developer",
  "Security Enthusiast",
  "Server Administrator",
  "Problem Solver",
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById("typedText");

function typeLoop() {
  if (!typedEl) return;
  const current = texts[textIndex];

  if (isDeleting) {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 40);
  } else {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 2200);
      return;
    }
    setTimeout(typeLoop, 80);
  }
}

typeLoop();

// ─── Scroll fade-in animation ─────────────────────
const fadeEls = document.querySelectorAll(
  ".section-label, .section-title, .about-p, .about-stats, .about-terminal, " +
    ".skill-category, .project-card, .social-card, .contact-title, .contact-desc",
);

fadeEls.forEach((el) => el.classList.add("fade-in"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(
          () => {
            entry.target.classList.add("visible");
          },
          60 * (i % 4),
        );
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

fadeEls.forEach((el) => observer.observe(el));

// ─── Active nav link on scroll ────────────────────
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.style.color =
            link.getAttribute("href") === `#${id}` ? "var(--accent)" : "";
        });
      }
    });
  },
  { rootMargin: "-50% 0px -50% 0px" },
);

sections.forEach((s) => sectionObserver.observe(s));

// ─── Smooth scroll for anchor links ──────────────
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ─── Terminal typing effect ───────────────────────
const terminalLines = document.querySelectorAll(".terminal-body .t-line");
let lineDelay = 300;

terminalLines.forEach((line, i) => {
  line.style.opacity = "0";
  setTimeout(
    () => {
      line.style.transition = "opacity 0.3s";
      line.style.opacity = "1";
      // Also reveal the output right after
      const nextOutput = line.nextElementSibling;
      if (nextOutput && nextOutput.classList.contains("t-output")) {
        nextOutput.style.opacity = "0";
        setTimeout(() => {
          nextOutput.style.transition = "opacity 0.3s";
          nextOutput.style.opacity = "1";
        }, 200);
      }
    },
    lineDelay * (i + 1),
  );
});

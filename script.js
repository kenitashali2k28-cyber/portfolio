/* ================= CUSTOM CURSOR ================= */

const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

let mouseX = 0;
let mouseY = 0;

let followerX = 0;
let followerY = 0;

document.addEventListener("mousemove", (e) => {

  mouseX = e.clientX;
  mouseY = e.clientY;

  cursor.style.left = mouseX + "px";
  cursor.style.top = mouseY + "px";

});


function animateFollower() {

  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;

  follower.style.left = followerX + "px";
  follower.style.top = followerY + "px";

  requestAnimationFrame(animateFollower);
}

animateFollower();


/* ================= HOVER EFFECT ================= */

const interactiveElements = document.querySelectorAll(
  "a, button, .card, .project-card, .stat-card, .experience-card, .achievement"
);

interactiveElements.forEach((element) => {

  element.addEventListener("mouseenter", () => {
    follower.classList.add("cursor-active");
  });

  element.addEventListener("mouseleave", () => {
    follower.classList.remove("cursor-active");
  });

});


/* ================= 3D TILT ================= */

const tiltCards = document.querySelectorAll(".tilt");

tiltCards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX =
      ((y - centerY) / centerY) * -4;

    const rotateY =
      ((x - centerX) / centerX) * 4;

    card.style.transform =
      `perspective(800px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)
       translateY(-6px)`;

  });


  card.addEventListener("mouseleave", () => {

    card.style.transform =
      "perspective(800px) rotateX(0) rotateY(0) translateY(0)";

  });

});


/* ================= MAGNETIC BUTTONS ================= */

const magneticButtons =
  document.querySelectorAll(".magnetic");

magneticButtons.forEach((button) => {

  button.addEventListener("mousemove", (e) => {

    const rect = button.getBoundingClientRect();

    const x =
      e.clientX - rect.left - rect.width / 2;

    const y =
      e.clientY - rect.top - rect.height / 2;

    button.style.transform =
      `translate(${x * 0.12}px, ${y * 0.12}px)`;

  });


  button.addEventListener("mouseleave", () => {

    button.style.transform =
      "translate(0,0)";

  });

});


/* ================= SCROLL REVEAL ================= */

const revealElements =
  document.querySelectorAll(
    ".section, .project-card, .card, .stat-card, .timeline-item"
  );

const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

      }

    });

  },
  {
    threshold: 0.12
  }
);

revealElements.forEach((element) => {

  element.classList.add("reveal");

  observer.observe(element);

});


/* ================= CURSOR CLICK RIPPLE ================= */

document.addEventListener("click", (e) => {

  const ripple = document.createElement("span");

  ripple.style.position = "fixed";
  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";

  ripple.style.width = "10px";
  ripple.style.height = "10px";

  ripple.style.border =
    "2px solid rgba(8,120,209,0.5)";

  ripple.style.borderRadius = "50%";

  ripple.style.pointerEvents = "none";

  ripple.style.zIndex = "9997";

  ripple.style.transform =
    "translate(-50%, -50%)";

  ripple.style.transition =
    "all 0.5s ease";

  document.body.appendChild(ripple);

  requestAnimationFrame(() => {

    ripple.style.width = "70px";
    ripple.style.height = "70px";
    ripple.style.opacity = "0";

  });

  setTimeout(() => {

    ripple.remove();

  }, 500);

});


/* ================= MOBILE CHECK ================= */

if ("ontouchstart" in window) {

  document.querySelector(".cursor")?.remove();
  document.querySelector(".cursor-follower")?.remove();

}
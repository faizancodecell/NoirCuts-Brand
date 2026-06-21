document.addEventListener("DOMContentLoaded", () => {
  // Manu Part
  document.querySelector(".cross-svg").style.display = "none";

  document.querySelectorAll(".manu").forEach(manu => {

    manu.addEventListener("click", () => {

      document.querySelector(".nav-right").classList.toggle("nav-manu");

      if (document.querySelector(".nav-right").classList.contains("nav-manu")) {
        document.querySelector(".cross-svg").style.display = "none";
        setTimeout(() => {
          document.querySelector(".hamburger-svg").style.display = "inline";
        }, 400);
      }
      else {
        document.querySelector(".hamburger-svg").style.display = "none";
        setTimeout(() => {
          document.querySelector(".cross-svg").style.display = "inline";
        }, 400);
      }

    });

  });

});


// number Animation

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
  const target = +counter.getAttribute('data-target');
  const suffix = counter.getAttribute('data-suffix') || '';
  let count = 0;

  const speed = 50; // smaller = faster

  const updateCounter = () => {
    const increment = target / speed;

    if (count < target) {
      count += increment;

      counter.innerText = Math.ceil(count) + suffix;
      requestAnimationFrame(updateCounter);
    } else {
      counter.innerText = target + suffix;
    }
  };

  updateCounter();
});

// smooth scrolling

document.querySelectorAll('.scroll-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();

    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});


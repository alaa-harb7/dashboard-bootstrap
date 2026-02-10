// Counter Numbers
let nums = document.querySelectorAll(".tickets .ticket-boxes span");
let section = document.querySelector(".tickets");
let started = false;

window.onscroll = function () {
  if (window.scrollY >= section.offsetTop - 450) {
    if (!started) {
      nums.forEach((e) => startCount(e));
    }
    started = true;
  }
};

function startCount(el) {
  let goal = parseInt(el.dataset.goal);
  let start = 0;
  let duration = 2000;
  let inteval = 20;
  let increment = Math.ceil((goal - start) / (duration / inteval));
  let currentValue = start;
  let count = setInterval(() => {
    currentValue += increment;
    if (currentValue >= goal) {
      currentValue = goal;
      clearInterval(count);
    }
    el.textContent = currentValue;
  }, inteval);
}

// Start Loading Progress Yearly Targets

let bars = document.querySelectorAll(
  ".yearly-target .target-row .progress-bar"
);
let sectionBar = document.querySelector(".yearly-target");

window.addEventListener("scroll", () => {
  if (window.scrollY >= sectionBar.offsetTop - 450) {
    bars.forEach((e) => {
      e.style.width = e.dataset.width;
    });
  }
});

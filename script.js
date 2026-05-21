const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

const routeButtons = document.querySelectorAll(".route-list button");

routeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    routeButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
  });
});

function searchWebsite() {
  const input = document.querySelector(".search input").value.toLowerCase();

  if (input.includes("route")) {
    location.href = "#routes";
  } else if (input.includes("event")) {
    location.href = "#events";
  } else {
    location.href = "#hidden-gems";
  }
}
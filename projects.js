const projectList = document.querySelector(".project-list");
const projectControls = document.querySelector(".project-controls");
const [previousProject, nextProject] = projectControls.querySelectorAll("button");

function updateProjectControls() {
  const scrollEnd = projectList.scrollWidth - projectList.clientWidth;
  const canScroll = scrollEnd > 1;

  projectControls.hidden = !canScroll;
  projectList.tabIndex = canScroll ? 0 : -1;
  previousProject.setAttribute("aria-disabled", projectList.scrollLeft <= 1);
  nextProject.setAttribute("aria-disabled", projectList.scrollLeft >= scrollEnd - 1);
}

function scrollProjects(event, direction) {
  if (event.currentTarget.getAttribute("aria-disabled") === "true") return;

  const [firstCard, secondCard] = projectList.children;
  const cardStep = secondCard.offsetLeft - firstCard.offsetLeft;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  projectList.scrollBy({ left: direction * cardStep, behavior: reduceMotion ? "auto" : "smooth" });
}

previousProject.addEventListener("click", (event) => scrollProjects(event, -1));
nextProject.addEventListener("click", (event) => scrollProjects(event, 1));
projectList.addEventListener("scroll", updateProjectControls, { passive: true });
new ResizeObserver(updateProjectControls).observe(projectList);
updateProjectControls();

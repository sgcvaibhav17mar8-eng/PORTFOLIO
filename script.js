const projects = [
  { title: "Sweet Gift Box", source: "4.png", position: "5% 61%" },
  { title: "Travel Vlog", source: "4.png", position: "36% 61%" },
  { title: "Deviram Diwali Design", source: "4.png", position: "66% 61%" },
  { title: "Deviram Diwali Greeting", source: "4.png", position: "97% 61%" },
  { title: "Special Diwali Offers", source: "5.png", position: "5% 61%" },
  { title: "More Design 2", source: "5.png", position: "36% 61%" },
  { title: "More Design 3", source: "5.png", position: "66% 61%" },
  { title: "More Design 4", source: "5.png", position: "97% 61%" },
];

const dialog = document.querySelector(".project-dialog");
const preview = document.querySelector(".project-preview");
const title = document.querySelector("#project-title");
const closeButtons = dialog.querySelectorAll(".dialog-close, .dialog-done");

document.querySelectorAll(".project-link").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[Number(button.dataset.project)];
    if (!project) return;

    title.textContent = project.title;
    preview.style.backgroundImage = `url("${project.source}")`;
    preview.style.backgroundPosition = project.position;
    preview.style.backgroundSize = "488% 274%";
    dialog.showModal();
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => dialog.close());
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

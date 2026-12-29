// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Greeting button
const messages = [
  "Hello from AWS Amplify!",
  "Your site is running in the cloud.",
  "Nice work. Deployment complete.",
  "Edit script.js, push to GitHub, and refresh."
];
let i = 0;
document.getElementById("greetBtn").addEventListener("click", () => {
  document.getElementById("greeting").textContent = messages[i % messages.length];
  i++;
});

// Checklist progress
const boxes = document.querySelectorAll("#checklist-list input");
const progress = document.getElementById("progress");

function updateProgress() {
  let done = 0;
  boxes.forEach((box) => {
    box.closest("li").classList.toggle("done", box.checked);
    if (box.checked) done++;
  });
  progress.textContent = done === boxes.length
    ? "All steps done. Your site is live!"
    : done + " of " + boxes.length + " steps done";
}

boxes.forEach((box) => box.addEventListener("change", updateProgress));

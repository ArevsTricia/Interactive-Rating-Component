const buttons = document.querySelectorAll(".ratings li");
const submit = document.querySelector("#submit");
const number = document.querySelector("#number");
const oneDisplay = document.querySelector(".container1");
const twoDisplay = document.querySelector(".container2");

let selectedNumber = null;

buttons.forEach(button => {
  button.addEventListener("click", () => {
    // Remove 'active' class from all buttons
    buttons.forEach(btn => btn.classList.remove("active"));

    // Add 'active' class to clicked one
    button.classList.add("active");

    // Store the selected number
    selectedNumber = button.textContent;
  });
});

submit.addEventListener("click", () => {
  if (selectedNumber) {
    number.textContent = selectedNumber;
    oneDisplay.style.display = "none";
    twoDisplay.style.display = "flex";
  }
});

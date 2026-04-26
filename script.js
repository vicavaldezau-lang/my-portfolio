// Button message
function showMessage() {
  document.getElementById("message").textContent = "Hello! You clicked the button 🎉";
}

// Dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// Live clock
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);

// Form validation
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (name === "" || email === "") {
    document.getElementById("formMessage").textContent = "Please fill all fields!";
    return false;
  }

  document.getElementById("formMessage").textContent = "Form submitted!";
  return false;
}

// Gallery click interaction
document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("click", () => {
    alert("Nice image!");
  });
});
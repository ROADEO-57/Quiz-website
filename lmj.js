function toggleProfile() {
  const panel = document.getElementById("profilePanel");
  panel.classList.toggle("show");
}

// Close if clicked outside
document.addEventListener("click", function (e) {
  const panel = document.getElementById("profilePanel");
  const icon = document.querySelector(".profile-icon");

  if (
    !panel.contains(e.target) &&
    !icon.contains(e.target) &&
    panel.classList.contains("show")
  ) {
    panel.classList.remove("show");
  }
});

function logout() {
  alert("Logged out successfully!");

  // Reset the points circle to 0
  const pointsCircle = document.getElementById("points-circle");
  if (pointsCircle) {
    pointsCircle.textContent = "+0";
  }

  // Redirect to the login/signup page
  window.location.href = "lmj.html";
}

function toggleSettings() {
  const editSection = document.getElementById("edit-section");
  editSection.style.display =
    editSection.style.display === "none" ? "block" : "none";
}

function saveUsername() {
  const newName = document.getElementById("username-input").value;
  const usernameDisplay = document.getElementById("username-display");

  if (newName.trim() !== "") {
    // Save username to localStorage
    localStorage.setItem("username", newName);

    // Get score from localStorage
    const finalScore = localStorage.getItem("finalScore") || 0;

    // Show username and score together
    usernameDisplay.innerHTML = `Hi, <b>${newName}</b>! Your Score: <b>${finalScore}</b>`;
    document.getElementById("edit-section").style.display = "none";
    document.getElementById("username-input").value = "";
  }
}

function startQuiz() {
  window.location.href = "quiz.html";
}

// Retrieve the score from localStorage
const finalScore = localStorage.getItem("finalScore");
const pointsCircle = document.getElementById("points-circle");

if (finalScore && pointsCircle) {
  pointsCircle.textContent = `+${finalScore}`;
} else if (pointsCircle) {
  pointsCircle.textContent = "+0"; // Default to 0 if no score is found
}

// Animation for the score
const style = document.createElement("style");
style.innerHTML = `
  @keyframes popIn {
    0% {
      transform: scale(0);
    }
    50% {
      transform: scale(1.2);
    }
    100% {
      transform: scale(1);
    }
  }
`;
document.head.appendChild(style);




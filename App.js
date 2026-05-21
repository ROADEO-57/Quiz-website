function toggleModal() {
    document.getElementById("loginModal").style.display = "block";
}

function closeModal() {
    document.getElementById("loginModal").style.display = "none";
}

function toggleForm() {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (loginForm.style.display === "none") {
        loginForm.style.display = "block";
        signupForm.style.display = "none";
    } else {
        loginForm.style.display = "none";
        signupForm.style.display = "block";
    }
}

async function handleLogin() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) return;

    // Send login data to backend
    const res = await fetch("/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    if (res.ok) {
        closeModal();
        window.location.href = "dashboard.html";
    }
}

async function handleSignup() {
    const username = document.getElementById("signupUsername").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    if (!username || !email || !password) return;

    // Send signup data to backend
    const res = await fetch("/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
    });

    if (res.ok) {
        closeModal();
        window.location.href = "dashboard.html";
    }
}


// Carousel
let slideIndex = 0;
const carousel = document.getElementById("carousel");
const slides = carousel.getElementsByClassName("slide");

function showSlide(index) {
  for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }
  slides[index].style.display = "block";
}

function nextSlide() {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
}

function prevSlide() {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlide(slideIndex);
}

// Auto slide every 4 seconds
setInterval(nextSlide, 4000);

// Initial display
showSlide(slideIndex);

// Show more cards
function showMore() {
  const hiddenCards = document.querySelectorAll(".card.hidden");
  hiddenCards.forEach(card => card.classList.remove("hidden"));
  document.querySelector(".show-more-btn").style.display = "none";
}

function toggleReadMore(btn) {
  const card = btn.closest(".card");
  const paragraph = card.querySelector("p");
  const quizBtn = card.querySelector(".attend-quiz-btn");

  if (paragraph.style.maxHeight === "150px" || !paragraph.style.maxHeight) {
      paragraph.style.maxHeight = "150px"; // or 'none' for full expand
      paragraph.style.overflowY = "auto";
      btn.textContent = "Read Less";
      quizBtn.classList.remove("hidden");
  } else {
      paragraph.style.maxHeight = "150px";
      paragraph.style.overflowY = "hidden";
      btn.textContent = "Read More";
      quizBtn.classList.add("hidden");
  }
}

// Outside click to close modal
window.onclick = function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}


window.onclick = function(event) {
  const modal = document.getElementById('loginModal');
  if (event.target === modal) {
      modal.style.display = 'none';
  }
}

// Register button for quiz
function register() {
  toggleModal(); // Open login/signup modal
}


document.addEventListener("DOMContentLoaded", function() {
    const feedbackForm = document.getElementById("feedbackForm");
    if (feedbackForm) {
        feedbackForm.addEventListener("submit", async function(e) {
            e.preventDefault();
            const email = document.getElementById("email").value;
            const message = document.getElementById("feedback").value;

            await fetch("/api/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, message })
            });

            feedbackForm.reset();
            // Optionally show a thank you message here
        });
    }
});

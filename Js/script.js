// Navbar
var menuToggle = document.getElementById("menuToggle");
var navContent = document.getElementById("navContent");
var navLinks = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", function () {
  navContent.classList.toggle("open");
});

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    navContent.classList.remove("open");
  });
}

// Modal and Button Actions
var actionModal = document.getElementById("actionModal");
var modalTitle = document.getElementById("modalTitle");
var modalMessage = document.getElementById("modalMessage");
var closeModalBtn = document.getElementById("closeModalBtn");
var modalConfirmBtn = document.getElementById("modalConfirmBtn");

function openModal(title, message) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  actionModal.classList.add("active");
}

function closeModal() {
  actionModal.classList.remove("active");
}

closeModalBtn.addEventListener("click", closeModal);
modalConfirmBtn.addEventListener("click", closeModal);

actionModal.addEventListener("click", function (event) {
  if (event.target === actionModal) {
    closeModal();
  }
});

document.getElementById("loginBtn").addEventListener("click", function () {
  openModal("Log In", "Welcome back to ChessArena. Please enter your account details to continue.");
});

document.getElementById("signupBtn").addEventListener("click", function () {
  openModal("Sign Up", "Create your free ChessArena account to play online and track your rating.");
});

document.getElementById("heroPlayBtn").addEventListener("click", function () {
  openModal("Play Now", "Finding an online opponent for a 10-minute Rapid match.");
});

document.getElementById("heroBotsBtn").addEventListener("click", function () {
  openModal("Play vs Bots", "Choose a computer opponent from beginner to grandmaster level.");
});

document.getElementById("ctaSignupBtn").addEventListener("click", function () {
  openModal("Create Free Account", "Sign up in seconds and start solving daily puzzles and playing matches.");
});

document.getElementById("ctaPlayBtn").addEventListener("click", function () {
  openModal("Play as Guest", "Starting a quick guest match. Have a great game.");
});

var featureBtns = document.querySelectorAll(".feature-btn");
for (var k = 0; k < featureBtns.length; k++) {
  featureBtns[k].addEventListener("click", function () {
    var featureName = this.getAttribute("data-feature");
    openModal(featureName, "You selected " + featureName + ". Loading this mode for you.");
  });
}

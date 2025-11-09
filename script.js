// Challenge flags - replace with your real flags
const FLAGS = {
  web: "CSCC{HTMLCantStopYou}",
};

// Challenge hints
const HINTS = {
  web: "🔍 Web Challenge Hint: Try inspecting the page source! Right-click and select 'View Page Source' or press F12 to open developer tools. Look for hidden elements or comments in the HTML.",
};

// Challenge type selection
document.querySelectorAll(".challenge-type").forEach((type) => {
  type.addEventListener("click", function () {
    const challengeType = this.dataset.type;
    showChallenge(challengeType);
  });
});

function showTypeSelection() {
  document.querySelectorAll(".challenge-content").forEach((content) => {
    content.classList.remove("active");
  });
  document.querySelectorAll(".challenge-type").forEach((type) => {
    type.classList.remove("selected");
  });
}

function showChallenge(type) {
  // Hide all challenge contents
  document.querySelectorAll(".challenge-content").forEach((content) => {
    content.classList.remove("active");
  });

  // Remove selection from all types
  document.querySelectorAll(".challenge-type").forEach((typeEl) => {
    typeEl.classList.remove("selected");
  });

  // Show selected challenge
  document.getElementById(`${type}-challenge`).classList.add("active");
  document.querySelector(`[data-type="${type}"]`).classList.add("selected");
}

// Form handlers for each challenge type
function setupFormHandler(formId, inputId, statusId, flag) {
  const form = document.getElementById(formId);
  const input = document.getElementById(inputId);
  const statusEl = document.getElementById(statusId);

  function setStatus(message, ok) {
    statusEl.textContent = message;
    statusEl.className = ok ? "status ok" : "status bad";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const submitted = (input.value || "").trim();

    if (!submitted) {
      setStatus("Please enter a flag.", false);
      input.focus();
      return;
    }

    if (submitted === flag) {
      setStatus("Correct flag! ✅", true);
    } else {
      setStatus("Incorrect flag. Try again.", false);
    }
  });

  // Optional: enforce prefix to guide users
  input.addEventListener("blur", function () {
    const v = input.value.trim();
    if (v && !v.startsWith("CSCC{")) {
      setStatus("Hint: Flags usually look like CSCC{...}", false);
    }
  });
}

// Setup all form handlers
setupFormHandler("web-flag-form", "web-flag-input", "web-status", FLAGS.web);

// Hint functionality
let currentChallengeType = null;

// Track which challenge is currently selected
document.querySelectorAll(".challenge-type").forEach((type) => {
  type.addEventListener("click", function () {
    currentChallengeType = this.dataset.type;
  });
});

// Hint button functionality
const hintBtn = document.getElementById("hint-btn");
const hintDisplay = document.getElementById("hint-display");
const hintText = document.getElementById("hint-text");
const closeHintBtn = document.getElementById("close-hint");

hintBtn.addEventListener("click", function () {
  if (currentChallengeType && HINTS[currentChallengeType]) {
    hintText.textContent = HINTS[currentChallengeType];
    hintDisplay.style.display = "block";
    hintBtn.textContent = "💡 Hide Hint";
  } else {
    hintText.textContent =
      "Please select a challenge type first to see the hint!";
    hintDisplay.style.display = "block";
    hintBtn.textContent = "💡 Hide Hint";
  }
});

// Close hint functionality
closeHintBtn.addEventListener("click", function () {
  hintDisplay.style.display = "none";
  hintBtn.textContent = "💡 Show Hint";
});

// Update hint button text when challenge type changes
function updateHintButton() {
  if (currentChallengeType) {
    hintBtn.textContent = "💡 Show Hint";
    hintBtn.style.display = "inline-block";
  } else {
    hintBtn.style.display = "none";
  }
}

// Initialize hint button as hidden
document.addEventListener("DOMContentLoaded", function () {
  const hintBtn = document.getElementById("hint-btn");
  if (hintBtn) {
    hintBtn.style.display = "none";
  }
});

// Override the showChallenge function to update hint button
const originalShowChallenge = showChallenge;
showChallenge = function (type) {
  originalShowChallenge(type);
  currentChallengeType = type;
  updateHintButton();
};

// Override the showTypeSelection function to hide hint button
const originalShowTypeSelection = showTypeSelection;
showTypeSelection = function () {
  originalShowTypeSelection();
  currentChallengeType = null;
  updateHintButton();
  hintDisplay.style.display = "none";
};

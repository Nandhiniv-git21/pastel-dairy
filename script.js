// Show today's date
const dateElement = document.getElementById("date");
const today = new Date();
dateElement.textContent = today.toDateString();

// Save diary entry
function saveEntry() {
  const entry = document.getElementById("entry").value;
  localStorage.setItem("diaryEntry", entry);
  alert("Diary saved 💖");
}

// Clear diary entry
function clearEntry() {
  document.getElementById("entry").value = "";
  localStorage.removeItem("diaryEntry");
}

// Load saved entry when page opens
window.onload = function () {
  const savedEntry = localStorage.getItem("diaryEntry");
  if (savedEntry) {
    document.getElementById("entry").value = savedEntry;
  }
};

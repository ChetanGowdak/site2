const treatmentBtn = document.getElementById("treatmentBtn");
const questionBox = document.getElementById("quizBox");
const options = document.querySelectorAll(".options button");
const nextBtn = document.getElementById("nextBtn");
const finalScreen = document.getElementById("finalScreen");
const resetBtn = document.getElementById("resetBtn");

function giveTreatment() {
  treatmentBtn.classList.add("hidden");
  questionBox.classList.remove("hidden");
}

function checkAnswer(button, choice) {
  const correctChoice = 'c';

  if (choice === correctChoice) {
    button.classList.add('correct');
    disableAllButtons();
    showPopup('correctPopup');
    nextBtn.style.display = 'inline-block';
  } else {
    button.classList.add('incorrect');
    button.disabled = true;
    showPopup('wrongPopup');
  }
}

function showPopup(popupId) {
  document.getElementById('overlay').style.display = 'block';
  document.getElementById(popupId).style.display = 'block';
}

function closePopup(popupId) {
  document.getElementById('overlay').style.display = 'none';
  document.getElementById(popupId).style.display = 'none';
}

function disableAllButtons() {
  options.forEach(btn => btn.disabled = true);
}

nextBtn.onclick = () => {
  questionBox.classList.add("hidden");
  finalScreen.classList.remove("hidden");
};

resetBtn.onclick = () => {
  finalScreen.classList.add("hidden");
  treatmentBtn.classList.remove("hidden");
  document.getElementById('overlay').style.display = 'none';
  document.getElementById('correctPopup').style.display = 'none';
  document.getElementById('wrongPopup').style.display = 'none';
  options.forEach(b => {
    b.classList.remove("correct", "incorrect");
    b.disabled = false;
  });
  nextBtn.style.display = 'none';
};

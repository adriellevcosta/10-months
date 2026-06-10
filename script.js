function openLetter() {
  document.querySelector(".envelope").classList.toggle("open");
}

function showTimeline(event) {
  event.stopPropagation();

  document
    .getElementById("envelopePage")
    .classList.add("slide-left");

  document
    .getElementById("timelinePage")
    .classList.add("slide-in");
}

function showFinalMessage() {
  document
    .getElementById("finalMessage")
    .classList.add("show");
}

function showFlowerPage() {
  document
    .getElementById("timelinePage")
    .classList.add("slide-left");

  document
    .getElementById("flowerPage")
    .classList.add("slide-in");
}

function showCenterMessage() {

  if (petalsRemoved < 6) {
    return;
  }

  document
    .getElementById("centerMessage")
    .classList.add("show");
  
  document
    .getElementById("futureArrow")
    .classList.add("show");
}

let petalsRemoved = 0;

function pluckPetal(petal) {

  if (petal.classList.contains("fallen")) return;

  petal.classList.add("fallen");

  const message =
    petal.parentElement.querySelector(".message");

  message.classList.add("show-message");

  petalsRemoved++;

  if (petalsRemoved === 6) {
    document.querySelectorAll(".center").forEach(center => {
      center.style.background = "#ff6b81";
    });
  }
}

function nextQuestion(number) {

  const next =
    document.getElementById("q" + (number + 1));

  if (next) {

    next.classList.add("show");

    next.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

function finishQuiz() {

  document
    .getElementById("quizEnding")
    .classList.add("show");

  document
    .getElementById("quizEnding")
    .scrollIntoView({
      behavior: "smooth"
    });
}

function showQuizPage() {

  document
    .getElementById("flowerPage")
    .classList.add("slide-left");

  document
    .getElementById("quizPage")
    .classList.add("slide-in");
}
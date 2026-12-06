// Shared interactive components for lessons. Include with:
//   <script src="../assets/quiz.js" defer></script>
//
// 1. Multiple-choice quiz. Options are shuffled on load so position gives no clue.
//    <div class="quiz">
//      <p class="question">...</p>
//      <ul class="options">
//        <li><button class="option" data-correct>Answer</button><div class="explain">Why.</div></li>
//        <li><button class="option">Distractor</button><div class="explain">Why not.</div></li>
//      </ul>
//    </div>
//    A score line appears in any <p class="quiz-score"></p> on the page.
//
// 2. Recall box: the learner writes an answer first, then sees the model answer.
//    <div class="recall">
//      <p class="prompt">...</p>
//      <textarea></textarea>
//      <button>Vergelijk met modelantwoord</button>
//      <div class="model" hidden>...</div>
//    </div>

(function () {
  function shuffle(list) {
    for (let i = list.children.length; i > 1; i--) {
      list.appendChild(list.children[Math.floor(Math.random() * i)]);
    }
  }

  const quizzes = document.querySelectorAll(".quiz");
  const firstTry = new Map();

  function updateScore() {
    const right = [...firstTry.values()].filter(Boolean).length;
    document.querySelectorAll(".quiz-score").forEach((el) => {
      el.textContent = `Eerste poging goed: ${right} / ${quizzes.length}`;
    });
  }

  quizzes.forEach((quiz) => {
    const options = quiz.querySelector(".options");
    shuffle(options);
    quiz.querySelectorAll("button.option").forEach((button) => {
      button.addEventListener("click", () => {
        const correct = button.hasAttribute("data-correct");
        if (!firstTry.has(quiz)) {
          firstTry.set(quiz, correct);
          updateScore();
        }
        button.classList.add(correct ? "correct" : "wrong");
        button.nextElementSibling.classList.add("shown");
      });
    });
  });

  document.querySelectorAll(".recall").forEach((box) => {
    const button = box.querySelector("button");
    const text = box.querySelector("textarea");
    const model = box.querySelector(".model");
    const hint = document.createElement("p");
    hint.className = "hint";
    button.addEventListener("click", () => {
      if (text.value.trim().length < 20) {
        hint.textContent = "Schrijf eerst zelf een antwoord: juist het ophalen uit je geheugen zorgt dat het blijft hangen.";
        button.after(hint);
        return;
      }
      hint.remove();
      model.hidden = false;
      button.disabled = true;
    });
  });
})();

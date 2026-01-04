const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const counterEl = document.getElementById("counter");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");
const categoryEl = document.getElementById("category");

let questions = [];
let index = 0;
let score = 0;
const TOTAL = 10;

function getQuestions(category) {
  fetch(`https://opentdb.com/api.php?amount=${TOTAL}&category=${category}&type=multiple`)
    .then(res => res.json())
    .then(data => {
      questions = data.results;
      index = 0;
      score = 0;
      scoreEl.innerText = "Score: 0";
      renderQuestion();
    });
}

function renderQuestion() {
  const q = questions[index];
  questionEl.innerHTML = q.question;

  counterEl.innerText = `${index + 1} / ${TOTAL}`;
  progressEl.style.width = `${((index + 1) / TOTAL) * 100}%`;

  const answers = [...q.incorrect_answers, q.correct_answer]
    .sort(() => Math.random() - 0.5);

  answersEl.innerHTML = answers.map(ans => `
    <button class="btn btn-outline-primary w-100 mb-2"
      onclick="checkAnswer('${ans.replace(/'/g, "\\'")}')">
      ${ans}
    </button>
  `).join("");
}

function checkAnswer(answer) {
  if (answer === questions[index].correct_answer) {
    score++;
    scoreEl.innerText = `Score: ${score}`;
  }

  index++;

  if (index < TOTAL) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionEl.innerHTML = "Quiz Finished 🎉";
  answersEl.innerHTML = `
    <div class="alert alert-success text-center">
      <h4>Your Score</h4>
      <p>${score} / ${TOTAL}</p>
      <button class="btn btn-primary mt-2" onclick="getQuestions(categoryEl.value)">
        Restart
      </button>
    </div>
  `;
}

categoryEl.addEventListener("change", () => {
  getQuestions(categoryEl.value);
});

// Init
getQuestions(categoryEl.value);

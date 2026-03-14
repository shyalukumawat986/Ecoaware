(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const main = document.querySelector('main[data-page="quiz"]');
    if (!main) return;
    initQuiz();
  });

  async function initQuiz() {
    const container = document.querySelector("[data-quiz-app]");
    if (!container || !window.EcoAwareApp) return;

    try {
      const questions = await window.EcoAwareApp.getQuiz();
      if (!questions.length) {
        container.innerHTML =
          '<div class="card card--placeholder"><p class="error-text">Quiz data is unavailable right now.</p></div>';
        return;
      }
      buildQuizUI(container, questions);
    } catch (error) {
      container.innerHTML =
        '<div class="card card--placeholder"><p class="error-text">Unable to load the quiz. Please refresh and try again.</p></div>';
    }
  }

  function buildQuizUI(container, questions) {
    const state = {
      questions,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null)
    };

    container.innerHTML = `
      <div class="quiz-card" data-quiz-card>
        <div class="quiz-card__progress">
          <div class="quiz-progress">
            <div class="quiz-progress__bar" data-progress-bar></div>
          </div>
          <span class="quiz-progress__label" data-progress-label></span>
        </div>
        <div class="quiz-card__body">
          <h2 class="quiz-question" data-question-text></h2>
          <div class="quiz-options" data-options></div>
          <div class="quiz-explanation" data-explanation hidden>
            <h3>Explanation</h3>
            <p data-explanation-text></p>
          </div>
        </div>
        <footer class="quiz-card__footer">
          <button class="btn btn--secondary" type="button" data-quiz-prev>Previous</button>
          <button class="btn btn--primary" type="button" data-quiz-next disabled>Next</button>
        </footer>
      </div>
      <div class="quiz-results card" data-quiz-results hidden>
        <div class="quiz-results__summary">
          <span class="badge">Quiz complete</span>
          <h2><span data-results-score>0</span>/<span data-results-total>0</span></h2>
          <p data-results-message></p>
        </div>
        <div class="quiz-results__actions">
          <button class="btn btn--primary" type="button" data-quiz-retry>Retry Quiz</button>
          <a class="btn btn--secondary" href="poster.html" data-print-poster>Share Poster</a>
          <button class="btn btn--ghost" type="button" data-quiz-save>Save attempt</button>
        </div>
        <div class="quiz-results__table">
          <table class="table">
            <thead>
              <tr>
                <th scope="col">Question</th>
                <th scope="col">Your answer</th>
                <th scope="col">Correct answer</th>
                <th scope="col">Explanation</th>
              </tr>
            </thead>
            <tbody data-results-table></tbody>
          </table>
        </div>
      </div>
    `;

    const ui = {
      card: container.querySelector("[data-quiz-card]"),
      results: container.querySelector("[data-quiz-results]"),
      progressBar: container.querySelector("[data-progress-bar]"),
      progressLabel: container.querySelector("[data-progress-label]"),
      questionText: container.querySelector("[data-question-text]"),
      optionsContainer: container.querySelector("[data-options]"),
      explanationSection: container.querySelector("[data-explanation]"),
      explanationText: container.querySelector("[data-explanation-text]"),
      prevButton: container.querySelector("[data-quiz-prev]"),
      nextButton: container.querySelector("[data-quiz-next]"),
      resultsScore: container.querySelector("[data-results-score]"),
      resultsTotal: container.querySelector("[data-results-total]"),
      resultsMessage: container.querySelector("[data-results-message]"),
      resultsTable: container.querySelector("[data-results-table]"),
      retryButton: container.querySelector("[data-quiz-retry]"),
      saveButton: container.querySelector("[data-quiz-save]")
    };

    ui.prevButton.addEventListener("click", () => {
      if (state.currentIndex === 0) return;
      state.currentIndex -= 1;
      renderQuestion(state, ui);
    });

    ui.nextButton.addEventListener("click", () => {
      if (state.currentIndex === state.questions.length - 1) {
        renderResults(state, ui);
        return;
      }
      state.currentIndex += 1;
      renderQuestion(state, ui);
    });

    ui.retryButton.addEventListener("click", () => {
      state.currentIndex = 0;
      state.answers = new Array(state.questions.length).fill(null);
      ui.results.hidden = true;
      ui.card.hidden = false;
      renderQuestion(state, ui);
    });

    ui.saveButton.addEventListener("click", () => {
      saveQuizAttempt(state);
    });

    renderQuestion(state, ui);
  }

  function renderQuestion(state, ui) {
    const { questions, currentIndex, answers } = state;
    const question = questions[currentIndex];
    const total = questions.length;

    ui.card.hidden = false;
    ui.results.hidden = true;
    ui.explanationSection.hidden = true;
    ui.nextButton.disabled = true;
    ui.nextButton.textContent = currentIndex === total - 1 ? "View Results" : "Next";
    ui.prevButton.disabled = currentIndex === 0;

    ui.progressLabel.textContent = `Question ${currentIndex + 1} of ${total}`;
    ui.progressBar.style.width = `${(currentIndex / total) * 100}%`;

    ui.questionText.textContent = question.question;
    ui.optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.type = "button";
      button.setAttribute("data-option-index", String(index));
      button.textContent = option;
      button.addEventListener("click", () => handleOptionSelect(state, ui, index));
      ui.optionsContainer.appendChild(button);
    });

    const selectedAnswer = answers[currentIndex];
    if (selectedAnswer) {
      applyAnswerState(ui, question, selectedAnswer);
      ui.progressBar.style.width = `${((currentIndex + 1) / total) * 100}%`;
    }
  }

  function handleOptionSelect(state, ui, selectedIndex) {
    const { currentIndex, questions, answers } = state;
    const question = questions[currentIndex];
    const isCorrect = selectedIndex === question.correctIndex;
    const answer = {
      selectedIndex,
      correctIndex: question.correctIndex,
      explanation: question.explanation,
      isCorrect
    };

    answers[currentIndex] = answer;
    applyAnswerState(ui, question, answer);
    ui.nextButton.disabled = false;
    ui.progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  }

  function applyAnswerState(ui, question, answer) {
    const optionButtons = Array.from(ui.optionsContainer.querySelectorAll(".quiz-option"));
    optionButtons.forEach((button) => {
      button.disabled = true;
      button.classList.remove("is-selected", "is-correct", "is-incorrect");
    });

    optionButtons.forEach((button) => {
      const optionIndex = Number(button.getAttribute("data-option-index"));
      if (optionIndex === question.correctIndex) {
        button.classList.add("is-correct");
      }
      if (optionIndex === answer.selectedIndex && !answer.isCorrect) {
        button.classList.add("is-incorrect");
      }
      if (optionIndex === answer.selectedIndex) {
        button.classList.add("is-selected");
      }
    });

    ui.explanationSection.hidden = false;
    ui.explanationText.textContent = answer.explanation;
    ui.nextButton.disabled = false;
  }

  function renderResults(state, ui) {
    const { questions, answers } = state;
    const total = questions.length;
    const score = answers.filter((answer) => answer?.isCorrect).length;

    ui.resultsScore.textContent = String(score);
    ui.resultsTotal.textContent = String(total);
    ui.resultsMessage.textContent = generateResultsMessage(score, total);

    ui.resultsTable.innerHTML = "";
    questions.forEach((question, index) => {
      const row = document.createElement("tr");
      const userAnswer = answers[index];
      const yourAnswerText =
        userAnswer && typeof userAnswer.selectedIndex === "number"
          ? question.options[userAnswer.selectedIndex]
          : "Not answered";

      row.innerHTML = `
        <td>${escapeHTML(question.question)}</td>
        <td>${escapeHTML(yourAnswerText)}</td>
        <td>${escapeHTML(question.options[question.correctIndex])}</td>
        <td>${escapeHTML(question.explanation)}</td>
      `;

      if (userAnswer?.isCorrect) {
        row.classList.add("is-correct");
      } else {
        row.classList.add("is-incorrect");
      }

      ui.resultsTable.appendChild(row);
    });

    ui.card.hidden = true;
    ui.results.hidden = false;
  }

  function generateResultsMessage(score, total) {
    const ratio = score / total;
    if (ratio === 1) {
      return "Outstanding! You’re a waste warrior in the making.";
    }
    if (ratio >= 0.75) {
      return "Great job! Keep sharing these habits with your community.";
    }
    if (ratio >= 0.5) {
      return "Good start! Revisit the guides to boost your impact.";
    }
    return "Let’s review the guides together and try again.";
  }

  function saveQuizAttempt(state) {
    if (!window.EcoAwareStorage) {
      window.EcoAwareApp.showToast("Storage module not ready.", { role: "alert" });
      return;
    }

    const score = state.answers.filter((answer) => answer?.isCorrect).length;
    const attempt = {
      score,
      total: state.questions.length,
      answers: state.answers,
      completedAt: new Date().toISOString()
    };

    window.EcoAwareStorage.saveQuizAttempt(attempt);
    window.EcoAwareApp.showToast("Quiz attempt saved locally.");
  }

  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => {
      switch (char) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        case "'":
          return "&#039;";
        default:
          return char;
      }
    });
  }
})();


const questions = [
    {
        question: "Столица Франции?",
        answers: ["Берлин", "Мадрид", "Париж", "Рим"],
        correct: 2
    },
    {
        question: "Сколько дней в високосном году?",
        answers: ["365", "366", "364", "367"],
        correct: 1
    },
    {
        question: "Кто написал роман 'Война и мир'?",
        answers: [
            "Фёдор Достоевский",
            "Лев Толстой",
            "Антон Чехов",
            "Иван Тургенев"
        ],
        correct: 1
    },
    {
        question: "Какое самое высокое животное на Земле?",
        answers: ["Слон", "Жираф", "Страус", "Бегемот"],
        correct: 1
    },
    {
        question: "Какое расширение имеют файлы JavaScript?",
        answers: [".html", ".css", ".js", ".java"],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false;

const questionElement = document.getElementById('question');
const answerButtons = document.querySelectorAll('.answer-btn');
const nextButton = document.getElementById('nextBtn');
const scoreElement = document.getElementById('score');

function showQuestion() {
    isAnswered = false;
    
    const currentQuestion = questions[currentQuestionIndex];
    
    questionElement.textContent = currentQuestion.question;
    
    answerButtons.forEach((button, index) => {
        button.textContent = currentQuestion.answers[index];
        button.disabled = false;
        button.classList.remove('correct', 'wrong');
        button.style.opacity = '1';
    });
    
    nextButton.style.display = 'none';
}

function handleAnswer(selectedIndex) {
    if (isAnswered) return;
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = (selectedIndex === currentQuestion.correct);
    
    answerButtons.forEach(button => {
        button.disabled = true;
    });
    
    answerButtons.forEach((button, index) => {
        if (index === currentQuestion.correct) {
            button.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            button.classList.add('wrong');
        }
    });
    
    if (isCorrect) {
        score += 10;
        scoreElement.textContent = score;
    }
    
    isAnswered = true;
    
    nextButton.style.display = 'block';
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const quizContent = document.getElementById('quiz-content');
    
    let message = '';
    const maxScore = questions.length * 10;
    const percentage = (score / maxScore) * 100;
    
    if (percentage === 100) {
        message = '🏆 Отлично! Вы набрали максимальный балл! 🏆';
    } else if (percentage >= 80) {
        message = '🌟 Хороший результат! Вы хорошо знаете тему! 🌟';
    } else if (percentage >= 60) {
        message = '👍 Неплохо! Но есть куда расти! 👍';
    } else if (percentage >= 40) {
        message = '📚 Нужно подучить материал! Попробуйте ещё раз! 📚';
    } else {
        message = '💪 Не расстраивайтесь! Попробуйте пройти квиз ещё раз! 💪';
    }
    
    quizContent.innerHTML = `
        <div class="result">
            <h2>🎉 Квиз завершён! 🎉</h2>
            <p>Ваш результат: ${score} из ${maxScore} баллов</p>
            <p>${message}</p>
        </div>
    `;
}

function initGame() {
    answerButtons.forEach(button => {
        button.addEventListener('click', () => {
            const index = parseInt(button.getAttribute('data-index'));
            handleAnswer(index);
        });
    });
    
    nextButton.addEventListener('click', nextQuestion);
    
    showQuestion();
}

initGame();
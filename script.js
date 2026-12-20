
const questions = [
    {
        question: "1. Which language is used to create web pages?",
        options: ["Python", "HTML", "Java", "C"],
        answer: 1
    },
    {
        question: "2. Which language is used for styling web pages?",
        options: ["CSS", "Java", "C++", "Python"],
        answer: 0
    },
    {
        question: "3. Which language adds interactivity to websites?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },
    {
        question: "4. What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing Unit"
        ],
        answer: 0
    },
    {
        question: "5. Which is an input device?",
        options: ["Monitor", "Printer", "Keyboard", "Speaker"],
        answer: 2
    },
    {
        question: "6. Which company developed Java?",
        options: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
        answer: 1
    },
    {
        question: "7. Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "**", "<!--"],
        answer: 0
    },
    {
        question: "8. What does RAM stand for?",
        options: [
            "Read Access Memory",
            "Random Access Memory",
            "Run Access Module",
            "Read Active Memory"
        ],
        answer: 1
    },
    {
        question: "9. Which tag creates a hyperlink in HTML?",
        options: ["<p>", "<h1>", "<a>", "<img>"],
        answer: 2
    },
    {
        question: "10. Which of these is a web browser?",
        options: ["Chrome", "Python", "Java", "MySQL"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    answered = false;

    document.getElementById("questionNumber").textContent =
        "Question " + (currentQuestion + 1) + " of 10";

    document.getElementById("question").textContent =
        questions[currentQuestion].question;

    document.getElementById("feedback").textContent = "";

    document.getElementById("nextBtn").disabled = true;

    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    questions[currentQuestion].options.forEach(function(option, index) {

        let button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.onclick = function() {
            checkAnswer(index, button);
        };

        optionsDiv.appendChild(button);
    });
}

function checkAnswer(selected, button) {
    if (answered) return;

    answered = true;

    let correct = questions[currentQuestion].answer;
    let buttons = document.querySelectorAll(".option");

    if (selected === correct) {
        score++;
        document.getElementById("feedback").textContent =
            "Correct Answer!";
        button.classList.add("correct");
    } else {
        document.getElementById("feedback").textContent =
            "Wrong Answer! Correct answer: " +
            questions[currentQuestion].options[correct];

        button.classList.add("wrong");
        buttons[correct].classList.add("correct");
    }

    buttons.forEach(function(btn) {
        btn.disabled = true;
    });

    document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("score").textContent =
        "Your Score: " + score + " / 10";

    let message;

    if (score >= 8) {
        message = "Excellent! Great job!";
    } else if (score >= 5) {
        message = "Good effort! Keep practising!";
    } else {
        message = "Keep learning and try again!";
    }

    document.getElementById("message").textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("result").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");

    loadQuestion();
}

loadQuestion();

//DOM Elemments
const startscreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const  restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

//Quiz questions
const quizQuestion = [
    {
        question: "what is the chemical formula for hydrochloric acid?",
        answers: [
            { text: "HNO3", correct: false },
            { text: "NaCL", correct: false },
            { text: "H2So4", correct: false },
            { text: "Hcl", corect: true },
        ],
    },
    {
       question: "what is the 20th  and 9th element in chemistry?",
        answers: [
            { text: "hydogen and heluim", correct: false },
            { text: "calcuim and florine", correct: true },
            { text: "bromine and oxygen", correct: false },
            { text: "magnessuim and soduim", corect: false },
        ], 
    },
    {
        question: "what is the chemical defintion of kinetic energy?",
        answers: [
            { text: "K = 1/2mv`2", correct: true },
            { text: "K = f*d", correct: false },
            { text: "K = w/t", correct: false },
            { text: "K = d/t", corect: false },
        ],
    },
    {
        question: "whish of this is a formula for velocity?",
        answers: [
            { text: "v = mgh", correct: false },
            { text: "v = u + at", correct: true },
            { text: "v = m/v", correct: false },
            { text: "v = f * s", corect: false },
        ],
    },
    {
        question: "which of these is not a form energy?",
        answers: [
            { text: "mechanical", correct: false },
            { text: "heat", correct: false },
            { text: "magical", correct: true },
            { text: "magnetic", corect: false },
        ],
    },
];



//QUIZ STATE VARS
let currentQUestionINdex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestion.length;
maxScoreSpan.textContent = quizQuestion.length;

//event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    //reset vars
    //console.log("quiz started");
    currentQUestionINdex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startscreen.classList.remove("active");
    quizScreen.classList.add("active");
    
    showQuestion()
}

function showQuestion() {
    //reset state
    answersDisabled = false

    const currentQuestion = quizQuestion[currentQUestionINdex]

    currentQuestionSpan.textContent = currentQUestionINdex + 1
    
    const progressPercent = (currentQUestionINdex / quizQuestion.length) * 100;
    progressBar.style.width = progressPercent +"%";

    questionText.textContent = currentQuestion.question;

    
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
       const button = document.createElement("button")
       button.textContent = answer.text
       button.classList.add("answer-btn")

       //what is dataset? its a property of the button element that allows you to store custom data
       button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    if(answersDisabled) return

    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if(button === selectedButton) {
            button.classList.add("incorrect");
        }
    });

    if(isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQUestionINdex++;
        
        if(currentQUestionINdex < quizQuestion.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1000);
}
function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active"); 
    
    finalScoreSpan.textContent = score;
    
    const percentage = (score / quizQuestion.length) * 100;
    if(percentage === 100) {
        resultMessage.textContent = "Perfect score! Excellent work!";
    } else if(percentage >= 80) {
        resultMessage.textContent = "Great job! You have a good understanding of the material.";
    } else if(percentage >= 60) {
        resultMessage.textContent = "Not bad! Keep practicing to improve your understanding.";
    } else if(percentage >= 40) {
        resultMessage.textContent = "ebdgenrfhynf6e";
    } else {
        resultMessage.textContent = "Don't worry! Review the material and try again.";
    }
}
function restartQuiz() {
    resultScreen.classList.remove("active");
    
    startQuiz();
}

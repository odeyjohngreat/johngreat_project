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
        question: "what is the chemical formula of kinetic energy?",
        answers: [
            { text: "K = 1/2mv`2", correct: true },
            { text: "K = f*d", correct: false },
            { text: "K = w/t", correct: false },
            { text: "K = d/t", corect: false },
        ],
    },
    {
        question: "which of this is a formula for velocity?",
        answers: [
            { text: "v = mgh", correct: false },
            { text: "v = u + at", correct: true },
            { text: "v = m/v", correct: false },
            { text: "v = f * s", corect: false },
        ],
    },
    {
        question: "which of these is not a form of energy?",
        answers: [
            { text: "mechanical", correct: false },
            { text: "heat", correct: false },
            { text: "magical", correct: true },
            { text: "magnetic", corect: false },
        ],
    },
     {
    question: "What is the capital of France?",
    answers: [
      { text: "Berlin", correct: false },
      { text: "Madrid", correct: false },
      { text: "Paris", correct: true },
      { text: "Rome", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Mercury", correct: false }
    ]
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic", correct: false },
      { text: "Indian", correct: false },
      { text: "Pacific", correct: true },
      { text: "Arctic", correct: false }
    ]
  },
  {
    question: "Who wrote Romeo and Juliet?",
    answers: [
      { text: "William Shakespeare", correct: true },
      { text: "Charles Dickens", correct: false },
      { text: "Mark Twain", correct: false },
      { text: "Jane Austen", correct: false }
    ]
  },
  {
    question: "What is 15 × 4?",
    answers: [
      { text: "45", correct: false },
      { text: "60", correct: true },
      { text: "75", correct: false },
      { text: "80", correct: false }
    ]
  },
  {
    question: "Which animal is known as the King of the Jungle?",
    answers: [
      { text: "Tiger", correct: false },
      { text: "Lion", correct: true },
      { text: "Elephant", correct: false },
      { text: "Leopard", correct: false }
    ]
  },
  {
    question: "What is the chemical symbol for water?",
    answers: [
      { text: "CO2", correct: false },
      { text: "O2", correct: false },
      { text: "H2O", correct: true },
      { text: "NaCl", correct: false }
    ]
  },
  {
    question: "How many continents are there?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false }
    ]
  },
  {
    question: "Which country is famous for the pyramids?",
    answers: [
      { text: "Egypt", correct: true },
      { text: "Mexico", correct: false },
      { text: "India", correct: false },
      { text: "China", correct: false }
    ]
  },
  {
    question: "What is the square root of 144?",
    answers: [
      { text: "10", correct: false },
      { text: "11", correct: false },
      { text: "12", correct: true },
      { text: "13", correct: false }
    ]
  },
  {
    question: "Which planet is closest to the Sun?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mercury", correct: true },
      { text: "Earth", correct: false },
      { text: "Mars", correct: false }
    ]
  },
  {
    question: "Who painted the Mona Lisa?",
    answers: [
      { text: "Van Gogh", correct: false },
      { text: "Picasso", correct: false },
      { text: "Leonardo da Vinci", correct: true },
      { text: "Michelangelo", correct: false }
    ]
  },
  {
    question: "How many days are in a leap year?",
    answers: [
      { text: "364", correct: false },
      { text: "365", correct: false },
      { text: "366", correct: true },
      { text: "367", correct: false }
    ]
  },
  {
    question: "Which gas do plants absorb?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Carbon Dioxide", correct: true },
      { text: "Hydrogen", correct: false },
      { text: "Nitrogen", correct: false }
    ]
  },
  {
    question: "What is the capital of Japan?",
    answers: [
      { text: "Kyoto", correct: false },
      { text: "Osaka", correct: false },
      { text: "Tokyo", correct: true },
      { text: "Nagoya", correct: false }
    ]
  },
  {
    question: "Which instrument has 88 keys?",
    answers: [
      { text: "Guitar", correct: false },
      { text: "Violin", correct: false },
      { text: "Piano", correct: true },
      { text: "Drum", correct: false }
    ]
  },
  {
    question: "How many sides does a hexagon have?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: true },
      { text: "7", correct: false },
      { text: "8", correct: false }
    ]
  },
  {
    question: "Which is the fastest land animal?",
    answers: [
      { text: "Lion", correct: false },
      { text: "Horse", correct: false },
      { text: "Cheetah", correct: true },
      { text: "Leopard", correct: false }
    ]
  },
  {
    question: "What is 100 ÷ 4?",
    answers: [
      { text: "20", correct: false },
      { text: "25", correct: true },
      { text: "30", correct: false },
      { text: "35", correct: false }
    ]
  },
  {
    question: "Which language is primarily spoken in Brazil?",
    answers: [
      { text: "Spanish", correct: false },
      { text: "Portuguese", correct: true },
      { text: "French", correct: false },
      { text: "English", correct: false }
    ]
  },
  {
    question: "What is the capital of Canada?",
    answers: [
      { text: "Toronto", correct: false },
      { text: "Vancouver", correct: false },
      { text: "Ottawa", correct: true },
      { text: "Montreal", correct: false }
    ]
  },
  {
    question: "How many hours are in a day?",
    answers: [
      { text: "12", correct: false },
      { text: "18", correct: false },
      { text: "24", correct: true },
      { text: "30", correct: false }
    ]
  },
  {
    question: "Which bird cannot fly?",
    answers: [
      { text: "Eagle", correct: false },
      { text: "Parrot", correct: false },
      { text: "Penguin", correct: true },
      { text: "Sparrow", correct: false }
    ]
  },
  {
    question: "What is the hardest natural substance?",
    answers: [
      { text: "Gold", correct: false },
      { text: "Iron", correct: false },
      { text: "Diamond", correct: true },
      { text: "Silver", correct: false }
    ]
  },
  {
    question: "Which planet has rings?",
    answers: [
      { text: "Mars", correct: false },
      { text: "Saturn", correct: true },
      { text: "Venus", correct: false },
      { text: "Mercury", correct: false }
    ]
  },
  {
    question: "What is 9 × 9?",
    answers: [
      { text: "72", correct: false },
      { text: "81", correct: true },
      { text: "90", correct: false },
      { text: "99", correct: false }
    ]
  },
  {
    question: "Who invented the telephone?",
    answers: [
      { text: "Thomas Edison", correct: false },
      { text: "Alexander Graham Bell", correct: true },
      { text: "Nikola Tesla", correct: false },
      { text: "Albert Einstein", correct: false }
    ]
  },
  {
    question: "Which continent is the Sahara Desert located in?",
    answers: [
      { text: "Asia", correct: false },
      { text: "Africa", correct: true },
      { text: "Australia", correct: false },
      { text: "Europe", correct: false }
    ]
  },
  {
    question: "How many letters are in the English alphabet?",
    answers: [
      { text: "24", correct: false },
      { text: "25", correct: false },
      { text: "26", correct: true },
      { text: "27", correct: false }
    ]
  },
  {
    question: "What is the capital of Australia?",
    answers: [
      { text: "Sydney", correct: false },
      { text: "Melbourne", correct: false },
      { text: "Canberra", correct: true },
      { text: "Perth", correct: false }
    ]
  },
  {
    question: "Which organ pumps blood through the body?",
    answers: [
      { text: "Brain", correct: false },
      { text: "Liver", correct: false },
      { text: "Heart", correct: true },
      { text: "Kidney", correct: false }
    ]
  },
  {
    question: "What is 50 + 25?",
    answers: [
      { text: "65", correct: false },
      { text: "70", correct: false },
      { text: "75", correct: true },
      { text: "80", correct: false }
    ]
  },
  {
    question: "Which is the smallest planet in the solar system?",
    answers: [
      { text: "Mars", correct: false },
      { text: "Mercury", correct: true },
      { text: "Venus", correct: false },
      { text: "Earth", correct: false }
    ]
  },
  {
    question: "What color do you get when you mix blue and yellow?",
    answers: [
      { text: "Purple", correct: false },
      { text: "Green", correct: true },
      { text: "Orange", correct: false },
      { text: "Brown", correct: false }
    ]
  },
  {
    question: "Which country gifted the Statue of Liberty to the USA?",
    answers: [
      { text: "Germany", correct: false },
      { text: "France", correct: true },
      { text: "Italy", correct: false },
      { text: "Spain", correct: false }
    ]
  },
  {
    question: "How many months are in a year?",
    answers: [
      { text: "10", correct: false },
      { text: "11", correct: false },
      { text: "12", correct: true },
      { text: "13", correct: false }
    ]
  },
  {
    question: "What is the capital of Italy?",
    answers: [
      { text: "Venice", correct: false },
      { text: "Milan", correct: false },
      { text: "Rome", correct: true },
      { text: "Naples", correct: false }
    ]
  },
  {
    question: "Which animal is known for carrying its house on its back?",
    answers: [
      { text: "Rabbit", correct: false },
      { text: "Snail", correct: true },
      { text: "Frog", correct: false },
      { text: "Lizard", correct: false }
    ]
  },
  {
    question: "What is 7 × 8?",
    answers: [
      { text: "54", correct: false },
      { text: "56", correct: true },
      { text: "58", correct: false },
      { text: "64", correct: false }
    ]
  },
  {
    question: "Which planet do humans live on?",
    answers: [
      { text: "Mars", correct: false },
      { text: "Earth", correct: true },
      { text: "Venus", correct: false },
      { text: "Jupiter", correct: false }
    ]
  },
  {
    question: "Who was the first man on the Moon?",
    answers: [
      { text: "Buzz Aldrin", correct: false },
      { text: "Neil Armstrong", correct: true },
      { text: "Yuri Gagarin", correct: false },
      { text: "John Glenn", correct: false }
    ]
  },
  {
    question: "Which is the longest river in the world?",
    answers: [
      { text: "Amazon", correct: false },
      { text: "Nile", correct: true },
      { text: "Mississippi", correct: false },
      { text: "Yangtze", correct: false }
    ]
  },
  {
    question: "How many legs does a spider have?",
    answers: [
      { text: "6", correct: false },
      { text: "8", correct: true },
      { text: "10", correct: false },
      { text: "12", correct: false }
    ]
  },
  {
    question: "What is the capital of Nigeria?",
    answers: [
      { text: "Lagos", correct: false },
      { text: "Kano", correct: false },
      { text: "Abuja", correct: true },
      { text: "Port Harcourt", correct: false }
    ]
  },
  {
    question: "Which metal is liquid at room temperature?",
    answers: [
      { text: "Iron", correct: false },
      { text: "Mercury", correct: true },
      { text: "Gold", correct: false },
      { text: "Copper", correct: false }
    ]
  },
  {
    question: "What is 20% of 200?",
    answers: [
      { text: "20", correct: false },
      { text: "30", correct: false },
      { text: "40", correct: true },
      { text: "50", correct: false }
    ]
  },
  {
    question: "Which planet is called the Blue Planet?",
    answers: [
      { text: "Earth", correct: true },
      { text: "Neptune", correct: false },
      { text: "Uranus", correct: false },
      { text: "Mars", correct: false }
    ]
  },
  {
    question: "What is the freezing point of water?",
    answers: [
      { text: "0°C", correct: true },
      { text: "10°C", correct: false },
      { text: "32°C", correct: false },
      { text: "100°C", correct: false }
    ]
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    answers: [
      { text: "China", correct: false },
      { text: "Japan", correct: true },
      { text: "Thailand", correct: false },
      { text: "South Korea", correct: false }
    ]
  },
  {
    question: "How many players are on a soccer team on the field?",
    answers: [
      { text: "9", correct: false },
      { text: "10", correct: false },
      { text: "11", correct: true },
      { text: "12", correct: false }
    ]
  }
];



//QUIZ STATE VARS
let currentQUestionINdex = 0;
let score = 0;
let answersDisabled = false;
let timeElement = document.querySelector('.time');
let time = 30;
let timerId;
if (timeElement) timeElement.innerHTML = time;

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
    time = 30;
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

    setTimeout((timerId = 0) => {
        currentQUestionINdex++;
        
        if(currentQUestionINdex < quizQuestion.length) {
            showQuestion();
        } else {
            showResult();
        }
        if(time === 0) {
            clearInterval(timerId);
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
function startTimer() {
    timerId = setInterval(function() {
        time--;
        if (timeElement) timeElement.innerHTML = time;
        if (time === 0) {
            clearInterval(timerId);
            document.querySelectorAll('start-btn').forEach(button => {
                if (!button.classList.contains('start-btn')) {
                    button.disabled = true;
                }
            });
           
        }
    }, 60000);
}

startTimer();
function restartQuiz() {
    resultScreen.classList.remove("active");

    time = 30;
    
    startQuiz();
}
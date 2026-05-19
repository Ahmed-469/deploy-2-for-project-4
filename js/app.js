const questionEl= document.getElementById("questions");
const answerButtons= document.querySelectorAll(".answer-btn");
const messageEl= document.getElementById("message");
const nextBtn= document.getElementById("next-btn");

let score = 0;
let currentQuestionIndex = 0;

const questions = [
{
    question: "What does CSS stand for?",
    answers: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
    correctIndex: 0
},
{
    question: "Which HTML tag is used to create a heading on a webpage?",
    answers: ["<p>", "<img>", "<h1>", "<a>"],
    correctIndex: 2
},
{
    question: "What attribute is used to specify the source of an image in HTML?",
    answers: ["href", "rel", "lang", "src"],
    correctIndex: 3
},
{
    question: "Which of these HTML tags is used to create a list?",
    answers: ["<ul>", "<li>", "<p>", "<div>"],
    correctIndex: 1
},
{
    question: "What is the first thing you should put in an HTML document",
    answers: ["<html>", "<body>", "<head>", "<!DOCTYPE html>"],
    correctIndex: 3
}
];
    
function renderQuestion() {
    const currentQuestion= questions[currentQuestionIndex];
    questionEl.textContent= currentQuestion.question;

    answerButtons.forEach((button, index) =>{
        button.textContent= currentQuestion.answers[index];
        button.disabled= false;
    });
    messageEl.textContent= "";
    nextBtn.style.display= "none";
}

function checkAnswer(event) {
    const selectedButton= event.target;
    let selectedIndex = -1;
    
for (let i = 0; i < answerButtons.length; i++) {
        if (answerButtons[i] === selectedButton) {
            selectedIndex = i;
            break;
        }
    }
    if (selectedIndex === questions[currentQuestionIndex].correctIndex) {
        messageEl.textContent= "✅ Correct!";
        score++;
    }
    else{
        messageEl.textContent= "❌ Wrong!";
    }
    nextBtn.style.display = "block";

    for (let i = 0; i < answerButtons.length; i++) {
        answerButtons[i].disabled = true;
    }
}


function nextQuestion () {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        renderQuestion();
    }
    else {
        showFinalScore();
    }
}

function showFinalScore() {
    questionEl.textContent= "Quiz Completed";
    messageEl.textContent= `Your Score: ${score} / ${questions.length}`;

    document.querySelector(".answers-grid").style.display= "none";
    nextBtn.style.display= "none";
}

answerButtons.forEach(button => {
    button.addEventListener("click", checkAnswer);
});

nextBtn.addEventListener("click", nextQuestion);

renderQuestion();
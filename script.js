import { questions } from './questions.js';

// DOM Elements
const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const nextBtn = document.getElementById('next-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackContainer = document.getElementById('feedback');
const feedbackStatus = document.getElementById('feedback-status');
const feedbackExplanation = document.getElementById('feedback-explanation');

const currentQuestionNum = document.getElementById('current-question-num');
const scoreDisplay = document.getElementById('score-display');
const progressBar = document.getElementById('progress-bar');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');

// State
let currentIndex = 0;
let score = 0;
let isAnswered = false;
let randomizedQuestions = [];

// Helper: Shuffle Array (Fisher-Yates)
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Initialize
function init() {
    currentIndex = 0;
    score = 0;
    randomizedQuestions = [];
    showScreen(homeScreen);
    updateScoreDisplay();
}

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function startQuiz() {
    // Shuffle the 15 questions at the start
    randomizedQuestions = shuffleArray(questions);
    showScreen(quizScreen);
    loadQuestion();
}

function loadQuestion() {
    isAnswered = false;
    const q = randomizedQuestions[currentIndex];
    
    // UI Updates
    currentQuestionNum.innerText = currentIndex + 1;
    questionText.innerText = q.question;
    progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
    
    // Clear previous state
    optionsContainer.innerHTML = '';
    feedbackContainer.style.display = 'none';
    
    // Shuffle options for this question
    const shuffledOptions = shuffleArray(q.options);
    
    // Generate Options
    shuffledOptions.forEach(option => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = option;
        btn.addEventListener('click', () => selectOption(btn, option));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(btn, selectedValue) {
    if (isAnswered) return;
    isAnswered = true;
    
    const q = randomizedQuestions[currentIndex];
    const isCorrect = selectedValue === q.answer;
    
    if (isCorrect) {
        score++;
        btn.classList.add('correct');
        feedbackStatus.innerText = 'CERTO! BOA!';
        feedbackStatus.style.color = '#a3e635';
    } else {
        btn.classList.add('wrong');
        feedbackStatus.innerText = 'ERROU!';
        feedbackStatus.style.color = '#ff5c5c';
        
        // Highlight correct answer
        Array.from(optionsContainer.children).forEach(child => {
            if (child.innerText === q.answer) {
                child.classList.add('correct');
            }
        });
    }
    
    updateScoreDisplay();
    
    // Show Feedback with explanation
    feedbackExplanation.innerText = q.explanation;
    feedbackContainer.style.display = 'block';
    
    // Scroll feedback into view if needed
    feedbackContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

function updateScoreDisplay() {
    scoreDisplay.innerText = `ACERTOS: ${score}`;
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < randomizedQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    showScreen(resultScreen);
    finalScore.innerText = `${score}/${questions.length}`;
    
    if (score === questions.length) {
        resultMessage.innerText = 'PERFEITO! VOCÊ É UM MESTRE!';
    } else if (score >= questions.length * 0.7) {
        resultMessage.innerText = 'MUITO BEM! QUASE LÁ!';
    } else if (score >= questions.length * 0.5) {
        resultMessage.innerText = 'BOM TRABALHO, MAS DÁ PARA MELHORAR!';
    } else {
        resultMessage.innerText = 'PRECISAMOS ESTUDAR MAIS UM POUCO...';
    }
}

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', init);
nextBtn.addEventListener('click', nextQuestion);

// Kick off
init();

import { questions, resultThresholds, resultDescriptions } from './data.js';
import { renderStartScreen, renderQuestionScreen, renderResultScreen } from './components.js';

const appContainer = document.getElementById('app');

let currentQuestionIndex = 0;
let totalScore = 0;
let quizStarted = false;
let isAnimating = false; // To prevent rapid clicks/transitions during animation


const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function getQuizResult(score) {
    const thresholds = resultThresholds(questions.length * 3); // Max score for all questions
    if (score >= thresholds.high) {
        return {
            title: resultDescriptions.high.title,
            description: resultDescriptions.high.description,
            advice: resultDescriptions.high.advice
        };
    } else if (score >= thresholds.mid) {
        return {
            title: resultDescriptions.mid.title,
            description: resultDescriptions.mid.description,
            advice: resultDescriptions.mid.advice
        };
    } else {
        return {
            title: resultDescriptions.low.title,
            description: resultDescriptions.low.description,
            advice: resultDescriptions.low.advice
        };
    }
}

async function transitionScreen(newScreenElement) {
    if (isAnimating) return;
    isAnimating = true;

    const currentScreen = appContainer.querySelector('div');
    if (currentScreen) {
        currentScreen.classList.remove('fade-in-element');
        currentScreen.classList.add('animate-slide-out'); // Assuming an exit animation if more complex
        currentScreen.style.opacity = '0';
        currentScreen.style.transform = 'translateY(-20px)';
        await sleep(300); // Allow time for exit animation
        appContainer.removeChild(currentScreen);
    }

    appContainer.appendChild(newScreenElement);

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
    await sleep(500); // Allow time for fade-in animation
    isAnimating = false;
}

async function startQuiz() {
    quizStarted = true;
    currentQuestionIndex = 0;
    totalScore = 0;
    renderQuestion();
}

async function renderQuestion() {
    if (currentQuestionIndex < questions.length) {
        const question = questions[currentQuestionIndex];
        const questionScreen = renderQuestionScreen(
            question,
            currentQuestionIndex,
            questions.length,
            handleOptionClick
        );
        await transitionScreen(questionScreen);
    } else {
        renderResult();
    }
}

async function handleOptionClick(score) {
    if (isAnimating) return; // Prevent multiple clicks during transition
    totalScore += score;
    currentQuestionIndex++;
    await sleep(200); // Small delay to show option selection
    renderQuestion();
}

async function renderResult() {
    const result = getQuizResult(totalScore);
    const resultScreen = renderResultScreen(
        totalScore,
        result.title,
        result.description,
        result.advice,
        resetQuiz
    );
    await transitionScreen(resultScreen);
}

async function resetQuiz() {
    quizStarted = false;
    currentQuestionIndex = 0;
    totalScore = 0;
    renderStart();
}

async function renderStart() {
    const startScreen = renderStartScreen(
        "你是否已经逃出原生家庭的阴影？",
        "测测你的心理独立程度",
        startQuiz
    );
    await transitionScreen(startScreen);
}


document.addEventListener('DOMContentLoaded', renderStart);

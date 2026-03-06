export function renderStartScreen(title, subtitle, startTestCallback) {
    const startScreen = document.createElement('div');
    startScreen.id = 'start-screen';
    startScreen.className = 'absolute inset-0 flex flex-col items-center justify-center p-6 bg-white frosted-glass rounded-3xl fade-in-element max-w-full max-h-full transition-all duration-500 ease-out';
    startScreen.innerHTML = `
        <h1 class="text-3xl sm:text-4xl font-bold text-blue-700 mb-4 tracking-tight leading-tight">
            ${title}
        </h1>
        <p class="text-lg sm:text-xl text-gray-600 mb-8 font-light max-w-xs sm:max-w-sm">
            ${subtitle}
        </p>
        <button id="start-button" class="px-8 py-4 bg-blue-500 text-white font-semibold rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300 ease-out hover-grow focus:outline-none focus:ring-4 focus:ring-blue-300 transform active:scale-98">
            <span class="flex items-center gap-2">
                开始测试 <i data-lucide="play-circle" class="w-5 h-5"></i>
            </span>
        </button>
    `;

    const startButton = startScreen.querySelector('#start-button');
    if (startButton) {
        startButton.addEventListener('click', () => {
            startTestCallback();
            startButton.setAttribute('disabled', 'true'); // Prevent multiple clicks
        });
    }
    return startScreen;
}

export function renderQuestionScreen(question, currentQuestionIndex, totalQuestions, selectOptionCallback) {
    const questionScreen = document.createElement('div');
    questionScreen.id = 'question-screen';
    questionScreen.className = 'absolute inset-0 flex flex-col items-center justify-center p-6 bg-white frosted-glass rounded-3xl fade-in-element transition-all duration-500 ease-out';
    

    const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    const questionNumberDisplay = document.createElement('p');
    questionNumberDisplay.className = 'text-sm text-gray-500 font-medium mb-4';
    questionNumberDisplay.textContent = `第 ${currentQuestionIndex + 1} 题 / 共 ${totalQuestions} 题`;

    const progressBarContainer = document.createElement('div');
    progressBarContainer.className = 'progress-bar-container w-full max-w-sm mb-6';
    progressBarContainer.innerHTML = `<div class="progress-bar" style="width: ${progressPercentage}%;"></div>`;
    

    const storyElement = document.createElement('p');
    storyElement.className = 'text-xl sm:text-2xl font-semibold text-gray-700 mb-8 px-4 leading-relaxed';
    storyElement.textContent = question.story;


    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'w-full flex flex-col gap-4 max-w-xs sm:max-w-sm';

    question.options.forEach((option, index) => {
        const optionButton = document.createElement('button');
        optionButton.className = 'option-button w-full py-3 px-4 bg-white text-gray-700 rounded-xl shadow-md border border-gray-100 ' +
                                 'hover:border-blue-300 hover:text-blue-700 hover:shadow-lg ' +
                                 'transition-all duration-200 ease-out hover-grow focus:outline-none focus:ring-2 focus:ring-blue-200 ' +
                                 'disabled:opacity-60 disabled:cursor-not-allowed';
        optionButton.innerHTML = `<span class="flex items-start text-left">${String.fromCharCode(65 + index)}. ${option.text}</span>`;
        
        optionButton.addEventListener('click', () => {
            const allOptionButtons = questionScreen.querySelectorAll('.option-button');
            allOptionButtons.forEach(btn => btn.setAttribute('disabled', 'true')); // Disable all options
            allOptionButtons.forEach(btn => btn.classList.remove('hover:border-blue-300', 'hover:text-blue-700', 'hover:shadow-lg', 'hover-grow'));
            
            optionButton.classList.add('bg-blue-100', 'border-blue-400', 'text-blue-800', 'shadow-blue-200', 'scale-101'); // Highlight selected
            
            setTimeout(() => { // Small delay for visual feedback before transition
                selectOptionCallback(option.score);
            }, 300);
        });
        optionsContainer.appendChild(optionButton);
    });

    questionScreen.appendChild(questionNumberDisplay);
    questionScreen.appendChild(progressBarContainer);
    questionScreen.appendChild(storyElement);
    questionScreen.appendChild(optionsContainer);
    
    return questionScreen;
}

export function renderResultScreen(totalScore, resultTitle, resultDescription, resultAdvice, retakeTestCallback) {
    const resultScreen = document.createElement('div');
    resultScreen.id = 'result-screen';
    resultScreen.className = 'absolute inset-0 flex flex-col items-center justify-center p-6 bg-white frosted-glass rounded-3xl fade-in-element max-w-full max-h-full transition-all duration-500 ease-out overflow-y-auto custom-scrollbar';
    
    resultScreen.innerHTML = `
        <i data-lucide="award" class="text-blue-500 w-12 h-12 sm:w-16 sm:h-16 mb-4"></i>
        <h2 class="text-2xl sm:text-3xl font-bold text-blue-700 mb-3 tracking-tight leading-tight">
            ${resultTitle}
        </h2>
        <p class="text-base sm:text-lg text-gray-700 mb-6 px-4 max-w-md">
            你的总分：<span class="font-bold text-blue-600 text-xl sm:text-2xl">${totalScore}</span> 分
        </p>
        <div class="bg-blue-50 p-5 rounded-xl border border-blue-200 shadow-inner mb-6 max-w-md">
            <p class="text-base sm:text-lg text-gray-700 leading-relaxed text-left">
                ${resultDescription}
            </p>
        </div>
        <div class="bg-gradient-to-r from-blue-100 to-gray-100 p-5 rounded-xl border border-blue-200 shadow-md mb-8 max-w-md">
            <h3 class="text-lg font-semibold text-blue-600 mb-3 text-left flex items-center gap-2">
                <i data-lucide="lightbulb" class="w-5 h-5"></i> 给你的建议：
            </h3>
            <p class="text-sm sm:text-base text-gray-700 leading-relaxed text-left">
                ${resultAdvice}
            </p>
        </div>
        <button id="retake-button" class="px-8 py-4 bg-gray-200 text-gray-700 font-semibold rounded-full shadow-md hover:bg-gray-300 transition-all duration-300 ease-out hover-grow focus:outline-none focus:ring-4 focus:ring-gray-300 transform active:scale-98">
            <span class="flex items-center gap-2">
                重新测试 <i data-lucide="rotate-ccw" class="w-5 h-5"></i>
            </span>
        </button>
    `;

    const retakeButton = resultScreen.querySelector('#retake-button');
    if (retakeButton) {
        retakeButton.addEventListener('click', () => {
            retakeTestCallback();
            retakeButton.setAttribute('disabled', 'true');
        });
    }
    return resultScreen;
}

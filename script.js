// Active Core State Controllers
let activeTestSet = [];
let examTimerInstance = null;
let finalSecondsRemaining = 3 * 60 * 60; // 3 Hours Limit Window Bounds
let assessmentLocked = false;
let flaggedQuestionsSet = new Set(); 
let candidateGenderSelected = "Male"; // Tracks selected string state internally

// Attach tracking loops when runtime asset packages finish reading
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("login-form").addEventListener("submit", handleLogin);
    document.getElementById("submit-btn").addEventListener("click", () => triggerExamSubmission(true));
    document.getElementById("bottom-submit-btn").addEventListener("click", () => triggerExamSubmission(true));
    document.getElementById("close-modal-btn").addEventListener("click", dismissModal);
});

/**
 * 1. Gateway Security Router Logic
 */
function handleLogin(event) {
    event.preventDefault();
    
    const studentNameValue = document.getElementById('candidate-name').value.trim();
    const passwordEntered = document.getElementById('portal-password').value;
    
    // Capture user profile gender assignment path
    const genderInputs = document.getElementsByName('candidate-gender');
    for (let i = 0; i < genderInputs.length; i++) {
        if (genderInputs[i].checked) {
            candidateGenderSelected = genderInputs[i].value;
            break;
        }
    }

    if (passwordEntered === "ECE" && studentNameValue !== "") {
        document.getElementById('login-screen').classList.add('hidden-section');
        document.getElementById('quiz-screen').classList.remove('hidden-section');
        
        document.getElementById('display-student-name').innerText = studentNameValue;
        document.getElementById('result-student-name').innerText = studentNameValue;
        
        initializeQuizWorkflow();
    } else {
        const errBox = document.getElementById('login-error');
        errBox.classList.remove('hidden-section');
    }
}

/**
 * 2. Fisher-Yates Array Randomizer Allocation Engine
 */
function initializeQuizWorkflow() {
    const questionPool = (typeof masterQuestionBank !== 'undefined') ? masterQuestionBank : [];
    
    if (questionPool.length === 0) {
        document.getElementById('questions-container').innerHTML = `
            <div style="background-color: #fef2f2; color: #dc2626; padding: 1.25rem; border-radius: 0.5rem; text-align: center; border: 1px solid #fee2e2; font-weight: 600;">
                ⚠️ System Fault: masterQuestionBank array inside 'questions.js' is empty or missing. Check your file syntax bounds.
            </div>`;
        return;
    }

    let clonedPool = JSON.parse(JSON.stringify(questionPool));
    
    for (let index = clonedPool.length - 1; index > 0; index--) {
        const pivot = Math.floor(Math.random() * (index + 1));
        [clonedPool[index], clonedPool[pivot]] = [clonedPool[pivot], clonedPool[index]];
    }

    activeTestSet = clonedPool.slice(0, Math.min(100, clonedPool.length));
    
    renderQuizElements();
    launchTimerEngine();
}

/**
 * 3. Dynamic Node Interface Mapping Architecture
 */
function renderQuizElements() {
    const container = document.getElementById('questions-container');
    container.innerHTML = ""; 

    activeTestSet.forEach((item, itemIdx) => {
        const questionCard = document.createElement('div');
        questionCard.className = "quiz-card";
        questionCard.id = `question-card-${itemIdx}`;

        let optionsHTML = "";
        item.options.forEach((opt, optIdx) => {
            optionsHTML += `
                <label id="lbl-${itemIdx}-${optIdx}" class="choice-row">
                    <input type="radio" name="exam-item-${itemIdx}" value="${optIdx}">
                    <span class="choice-text">${opt}</span>
                </label>
            `;
        });

        questionCard.innerHTML = `
            <div class="card-meta-row">
                <span class="card-index">Question ${itemIdx + 1} of 100</span>
                <button type="button" class="flag-trigger-btn" onclick="toggleQuestionFlag(${itemIdx})">
                    <span id="flag-icon-${itemIdx}">🚩</span> <span id="flag-text-${itemIdx}">Flag Question</span>
                </button>
            </div>
            <h3>${item.question}</h3>
            <div id="options-group-${itemIdx}">${optionsHTML}</div>
            <div id="feedback-tray-${itemIdx}" class="hidden-section feedback-box"></div>
        `;
        container.appendChild(questionCard);
    });
}

/**
 * 4. Interactive Flagging Controller Module
 */
function toggleQuestionFlag(index) {
    if (assessmentLocked) return;

    const cardElement = document.getElementById(`question-card-${index}`);
    const flagText = document.getElementById(`flag-text-${index}`);
    const displayIndex = index + 1;

    if (flaggedQuestionsSet.has(displayIndex)) {
        flaggedQuestionsSet.delete(displayIndex);
        cardElement.classList.remove('card-flagged-active');
        flagText.innerText = "Flag Question";
    } else {
        flaggedQuestionsSet.add(displayIndex);
        cardElement.classList.add('card-flagged-active');
        flagText.innerText = "Flagged for Review";
    }

    maintainFlaggedNotificationBanner();
}

function maintainFlaggedNotificationBanner() {
    const reminderBanner = document.getElementById('review-reminder-banner');
    const indicesSpan = document.getElementById('flagged-indices-list');

    if (flaggedQuestionsSet.size > 0) {
        const sortedIndices = Array.from(flaggedQuestionsSet).sort((a, b) => a - b);
        indicesSpan.innerText = sortedIndices.map(num => `Q#${num}`).join(", ");
        reminderBanner.classList.remove('hidden-section');
    } else {
        reminderBanner.classList.add('hidden-section');
    }
}

/**
 * 5. Submission Interception Logic Gate
 */
function triggerExamSubmission(wasUserTriggered) {
    if (assessmentLocked) return;

    if (wasUserTriggered && flaggedQuestionsSet.size > 0) {
        const sortedFlags = Array.from(flaggedQuestionsSet).sort((a, b) => a - b).map(n => `#${n}`).join(", ");
        const bypassFlags = confirm(`Heads Up! You still have question(s) flagged for review: (${sortedFlags}).\n\nDo you want to ignore your flags and proceed with grading anyway?`);
        if (!bypassFlags) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
    } else if (wasUserTriggered) {
        const finalCheck = confirm("Are you completely finished with your answers and ready to compile your grading sheet?");
        if (!finalCheck) return;
    }

    executeExamEvaluation();
}

/**
 * 6. Instant Test Correction Sheet Generation Engine (Grading Module)
 */
function executeExamEvaluation() {
    clearInterval(examTimerInstance);
    assessmentLocked = true;
    
    document.getElementById('review-reminder-banner').classList.add('hidden-section');
    let netCorrectTallies = 0;

    activeTestSet.forEach((item, itemIdx) => {
        const inputSelectors = document.getElementsByName(`exam-item-${itemIdx}`);
        let chosenAnswerIdx = -1;

        const cardElement = document.getElementById(`question-card-${itemIdx}`);
        cardElement.classList.remove('card-flagged-active');
        
        const flagBtn = cardElement.querySelector('.flag-trigger-btn');
        if (flagBtn) {
            flagBtn.disabled = true;
            flagBtn.style.cursor = "not-allowed";
            flagBtn.style.opacity = "0.4";
        }

        for (let i = 0; i < inputSelectors.length; i++) {
            inputSelectors[i].disabled = true;
            if (inputSelectors[i].checked) {
                chosenAnswerIdx = parseInt(inputSelectors[i].value);
            }
        }

        const feedbackTray = document.getElementById(`feedback-tray-${itemIdx}`);
        feedbackTray.classList.remove('hidden-section');

        // Extract text values for explicit correct answers reveal
        const correctAnswerStringText = item.options[item.correct];

        // Apply Color Corrections Design Profiles
        item.options.forEach((_, optIdx) => {
            const rowElement = document.getElementById(`lbl-${itemIdx}-${optIdx}`);
            if (optIdx === item.correct) {
                // Verified Right Answer Layout -> Force Green 
                rowElement.style.backgroundColor = "#d1fae5"; 
                rowElement.style.borderColor = "#10b981";     
                rowElement.style.color = "#065f46";           
                rowElement.style.fontWeight = "600";
            } else if (optIdx === chosenAnswerIdx) {
                // Incorrect User Submittal -> Force Red
                rowElement.style.backgroundColor = "#fee2e2"; 
                rowElement.style.borderColor = "#ef4444";     
                rowElement.style.color = "#991b1b";           
            }
        });

        if (chosenAnswerIdx === item.correct) {
            netCorrectTallies++;
            feedbackTray.innerHTML = `
                <span style="color: #10b981; font-weight:700;">✓ Correct Choice Selected</span>
                <span style="color: #475569; font-weight:500; font-size:0.85rem; margin-top:0.25rem;">The correct answer is: <strong style="color:#065f46;">${correctAnswerStringText}</strong></span>`;
        } else {
            feedbackTray.innerHTML = `
                <span style="color: #dc2626; font-weight:700;">✗ Incorrect Entry</span>
                <span style="color: #475569; font-weight:500; font-size:0.85rem; margin-top:0.25rem;">The correct answer is: <strong style="color:#065f46;">${correctAnswerStringText}</strong></span>`;
        }
    });

    const standardFinalScore = Math.round((netCorrectTallies / activeTestSet.length) * 100);
    document.getElementById('calculated-score').innerText = standardFinalScore;

    // Standard English Commentary
    const commentaryElement = document.getElementById('performance-commentary');
    if (standardFinalScore >= 85) commentaryElement.innerText = "Exceptional metric! Deep mastery verified across all core layers.";
    else if (standardFinalScore >= 70) commentaryElement.innerText = "Highly competitive marks. Well prepared for target national metrics.";
    else if (standardFinalScore >= 50) commentaryElement.innerText = "Passing evaluation bounds met.";
    else commentaryElement.innerText = "Review Recommended. Go over your corrections sheet layouts.";

    // Advanced Conditional Amharic Text Selection Routing Loop (Corrected Logic Bounds)
    const amharicTrayElement = document.getElementById('amharic-feedback-tray');
    
    if (candidateGenderSelected === "Male") {
        if (standardFinalScore >= 0 && standardFinalScore <= 59) {
            amharicTrayElement.innerText = "አባቱ አንገትህን ደፍተህ አንብብ";
            amharicTrayElement.style.color = "#dc2626"; // Red reminder highlight
        } else if (standardFinalScore > 59 && standardFinalScore <= 100) {
            amharicTrayElement.innerText = "ችለህ ነው በያ!";
            amharicTrayElement.style.color = "#10b981"; // Green success highlight
        }
    } else if (candidateGenderSelected === "Female") {
        if (standardFinalScore >= 0 && standardFinalScore <= 59) {
            amharicTrayElement.innerText = "እናቱ አንገትሽን ደፍተሽ አንብቢ";
            amharicTrayElement.style.color = "#dc2626"; // Red reminder highlight
        } else if (standardFinalScore > 59 && standardFinalScore <= 100) {
            amharicTrayElement.innerText = "አሪፍ ነው ማማ!";
            amharicTrayElement.style.color = "#10b981"; // Green success highlight
        }
    }

    document.getElementById('result-modal').classList.remove('hidden-section');
    
    const subBtn = document.getElementById('submit-btn');
    subBtn.disabled = true;
    subBtn.innerText = "Assessment Finalized";
    subBtn.className = "btn";
    subBtn.style.backgroundColor = "#cbd5e1";
    subBtn.style.color = "#64748b";
    subBtn.style.cursor = "not-allowed";
    
    document.getElementById('bottom-submit-btn').classList.add('hidden-section');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * 7. 3-Hour Countdown Processing Timer Loop
 */
function launchTimerEngine() {
    examTimerInstance = setInterval(() => {
        if (finalSecondsRemaining <= 0) {
            clearInterval(examTimerInstance);
            triggerExamSubmission(false); 
        } else {
            finalSecondsRemaining--;
            
            const calcHours = Math.floor(finalSecondsRemaining / 3600);
            const calcMinutes = Math.floor((finalSecondsRemaining % 3600) / 60);
            const calcSeconds = finalSecondsRemaining % 60;

            document.getElementById('timer-clock').innerText = 
                `${String(calcHours).padStart(2, '0')}:${String(calcMinutes).padStart(2, '0')}:${String(calcSeconds).padStart(2, '0')}`;
        }
    }, 1000);
}

function dismissModal() {
    document.getElementById('result-modal').classList.add('hidden-section');
}
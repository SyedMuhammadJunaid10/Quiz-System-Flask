
let currentQuestionIndex = 1;
let totalQuestions = 0;
let questions = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set current date
    updateCurrentDate();
    
    // Set active navigation based on current page
    highlightCurrentPage();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize MCQ modal if exists on page
    initializeMCQModal();
});

// Update current date in topbar
function updateCurrentDate() {
    const currentDateElement = document.getElementById('currentDate');
    if (currentDateElement) {
        const now = new Date();
        currentDateElement.textContent = now.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }
}

// Highlight current page in navigation
function highlightCurrentPage() {
    // Get current page from URL
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Remove active class from all links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to current page link
    const pageMap = {
        'index.html': 'dashboard',
        'teacher/createQuiz.html': 'create-quiz',
        'createView.html': 'my-quizzes',
        'subscription.html': 'subscription',
        'teacher/results.html': 'results',
        'profile.html': 'profile'
    };
    
    const currentPageId = pageMap[currentPage];
    if (currentPageId) {
        const activeLink = document.querySelector(`.nav-link[data-page="${currentPageId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
}

// Set up event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 992 && 
                !sidebar.contains(e.target) && 
                !mobileMenuBtn.contains(e.target) &&
                sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });
    }
    
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter quizzes (simulated)
            const filter = this.getAttribute('data-filter');
            console.log(`Filtering quizzes by: ${filter}`);
            // In a real app, this would filter the quiz list
        });
    });
    
    // Logout button
    // const logoutBtn = document.getElementById('logoutBtn');
    // if (logoutBtn) {
    //     logoutBtn.addEventListener('click', function(e) {
    //         e.preventDefault();
    //         handleLogout();
    //     });
    // }
    
    // Quiz form submission
    const quizForm = document.getElementById('quizForm');
    if (quizForm) {
        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (questions.length === 0) {
                alert('Please add at least one question to the quiz');
                return;
            }
            
            // Get form data
            const quizData = {
                title: document.getElementById('quizTitle').value,
                description: document.getElementById('quizDescription').value,
                category: document.getElementById('quizCategory').value,
                timeLimit: document.getElementById('timeLimit').value,
                passingScore: document.getElementById('passingScore').value,
                totalQuestions: questions.length,
                questions: questions
            };
            
            fetch('/teacher/add_quiz', {
    method: 'POST',
       headers: {
        'Content-Type': 'application/json'
    },

    body: JSON.stringify(quizData)
})
.then(response => response.json())
.then(data => {
    if (data.status === 'success') {
        alert(`Quiz created! Share this URL with students:\n${data.quiz_url}`);
        window.location.href = '/teacher/viewQuiz';
    } else {
        alert('Error saving quiz');
    }
})
.catch(err => {
    console.error(err);
    alert('Server error');
});

        });
    }
    
    // Save draft button
    const saveDraftBtn = document.getElementById('saveDraftBtn');
    if (saveDraftBtn) {
        saveDraftBtn.addEventListener('click', function() {
            alert('Quiz saved as draft');
        });
    }
    
    // Profile form submission
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Profile updated successfully!');
        });
    }
    
    // Create new quiz button
    const createNewQuizBtn = document.getElementById('createNewQuizBtn');
    if (createNewQuizBtn) {
        createNewQuizBtn.addEventListener('click', function() {
            window.location.href = 'teacher/createQuiz.html';
        });
    }
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992 && sidebar) {
            sidebar.classList.remove('active');
        }
    });
}

// Initialize MCQ modal functionality
function initializeMCQModal() {
    const mcqModal = document.getElementById('mcqModal');
    const addQuestionsBtn = document.getElementById('addQuestionsBtn');
    const totalQuestionsInput = document.getElementById('totalQuestions');
    
    if (!addQuestionsBtn || !mcqModal) return;
    
    // Add Questions button
    addQuestionsBtn.addEventListener('click', function() {
        const total = parseInt(totalQuestionsInput.value);
        if (!total || total < 1) {
            alert('Please enter a valid number of questions');
            return;
        }
        
        totalQuestions = total;
        currentQuestionIndex = 1;
        questions = [];
        
        // Update modal
        updateQuestionCounter();
        clearQuestionForm();
        updateQuestionsPreview();
        
        // Show modal
        mcqModal.classList.add('active');
    });
    
    // Setup modal event listeners
    setupModalListeners();
}

// Setup modal event listeners
function setupModalListeners() {
    const mcqModal = document.getElementById('mcqModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const prevQuestionBtn = document.getElementById('prevQuestionBtn');
    const nextQuestionBtn = document.getElementById('nextQuestionBtn');
    const saveQuestionBtn = document.getElementById('saveQuestionBtn');
    const addOptionBtn = document.getElementById('addOptionBtn');
    
    if (!mcqModal) return;
    
    // Close modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            mcqModal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    mcqModal.addEventListener('click', function(e) {
        if (e.target === mcqModal) {
            mcqModal.classList.remove('active');
        }
    });
    
    // Add option button
    if (addOptionBtn) {
        addOptionBtn.addEventListener('click', function() {
            addOption();
        });
    }
    
    // Previous question button
    if (prevQuestionBtn) {
        prevQuestionBtn.addEventListener('click', function() {
            if (currentQuestionIndex > 1) {
                currentQuestionIndex--;
                updateQuestionCounter();
                loadQuestion(currentQuestionIndex);
            }
        });
    }
    
    // Next question button
    if (nextQuestionBtn) {
        nextQuestionBtn.addEventListener('click', function() {
            if (validateQuestionForm()) {
                saveCurrentQuestion();
                
                if (currentQuestionIndex < totalQuestions) {
                    currentQuestionIndex++;
                    updateQuestionCounter();
                    clearQuestionForm();
                    
                    // Load question if it exists
                    if (questions[currentQuestionIndex - 1]) {
                        loadQuestion(currentQuestionIndex);
                    }
                } else {
                    // All questions added
                    alert('All questions have been added!');
                    updateQuestionsList();
                    mcqModal.classList.remove('active');
                }
            }
        });
    }
    
    // Save question button
    if (saveQuestionBtn) {
        saveQuestionBtn.addEventListener('click', function() {
            if (validateQuestionForm()) {
                saveCurrentQuestion();
                updateQuestionsPreview();
                alert('Question saved successfully!');
            }
        });
    }
}

// Update question counter in modal
function updateQuestionCounter() {
    const questionCounter = document.getElementById('questionCounter');
    const totalQuestionsCount = document.getElementById('totalQuestionsCount');
    const prevQuestionBtn = document.getElementById('prevQuestionBtn');
    const nextQuestionBtn = document.getElementById('nextQuestionBtn');
    
    if (questionCounter) {
        questionCounter.textContent = `Question ${currentQuestionIndex} of ${totalQuestions}`;
    }
    
    if (totalQuestionsCount) {
        totalQuestionsCount.textContent = totalQuestions;
    }
    
    // Update button states
    if (prevQuestionBtn) {
        prevQuestionBtn.disabled = currentQuestionIndex <= 1;
    }
    
    if (nextQuestionBtn) {
        if (currentQuestionIndex === totalQuestions) {
            nextQuestionBtn.innerHTML = 'Finish <i class="fas fa-check"></i>';
        } else {
            nextQuestionBtn.innerHTML = 'Next Question <i class="fas fa-chevron-right"></i>';
        }
    }
}

// Add a new option to the question
function addOption() {
    const optionsContainer = document.getElementById('optionsContainer');
    if (!optionsContainer) return;
    
    const optionCount = optionsContainer.children.length + 1;
    
    const optionItem = document.createElement('div');
    optionItem.className = 'option-item';
    
    optionItem.innerHTML = `
        <input type="radio" name="correctOption" value="${optionCount}">
        <input type="text" class="form-control option-input" placeholder="Option ${optionCount}">
    `;
    
    optionsContainer.appendChild(optionItem);
}

// Clear the question form
function clearQuestionForm() {
    const questionText = document.getElementById('questionText');
    const explanation = document.getElementById('explanation');
    const optionsContainer = document.getElementById('optionsContainer');
    
    if (questionText) questionText.value = '';
    if (explanation) explanation.value = '';
    
    if (optionsContainer) {
        // Reset options to 4
        while (optionsContainer.children.length > 4) {
            optionsContainer.removeChild(optionsContainer.lastChild);
        }
        
        // Clear option inputs
        const optionInputs = document.querySelectorAll('.option-input');
        optionInputs.forEach((input, index) => {
            input.value = '';
            input.placeholder = `Option ${index + 1}`;
        });
        
        // Set first option as correct
        const firstRadio = document.querySelector('input[name="correctOption"]');
        if (firstRadio) firstRadio.checked = true;
    }
}

// Load a question into the form
function loadQuestion(index) {
    const question = questions[index - 1];
    if (!question) return;
    
    const questionText = document.getElementById('questionText');
    const explanation = document.getElementById('explanation');
    const optionsContainer = document.getElementById('optionsContainer');
    
    if (questionText) questionText.value = question.text;
    if (explanation) explanation.value = question.explanation || '';
    
    if (optionsContainer) {
        // Clear options container
        optionsContainer.innerHTML = '';
        
        // Add options
        question.options.forEach((option, i) => {
            const optionItem = document.createElement('div');
            optionItem.className = 'option-item';
            
            optionItem.innerHTML = `
                <input type="radio" name="correctOption" value="${i + 1}" ${question.correctAnswer === i ? 'checked' : ''}>
                <input type="text" class="form-control option-input" placeholder="Option ${i + 1}" value="${option}">
            `;
            
            optionsContainer.appendChild(optionItem);
        });
    }
}

// Validate the question form
function validateQuestionForm() {
    const questionText = document.getElementById('questionText');
    if (!questionText || questionText.value.trim() === '') {
        alert('Please enter a question');
        return false;
    }
    
    const optionInputs = document.querySelectorAll('.option-input');
    let filledOptions = 0;
    
    optionInputs.forEach(input => {
        if (input.value.trim() !== '') {
            filledOptions++;
        }
    });
    
    if (filledOptions < 2) {
        alert('Please provide at least 2 options');
        return false;
    }
    
    return true;
}

// Save the current question
function saveCurrentQuestion() {
    const questionText = document.getElementById('questionText');
    const explanation = document.getElementById('explanation');
    
    if (!questionText) return;
    
    // Get options
    const optionInputs = document.querySelectorAll('.option-input');
    const options = [];
    
    optionInputs.forEach(input => {
        if (input.value.trim() !== '') {
            options.push(input.value.trim());
        }
    });
    
    // Get correct answer
    const correctOption = document.querySelector('input[name="correctOption"]:checked');
    const correctAnswer = correctOption ? parseInt(correctOption.value) - 1 : 0;
    
    // Create question object
    const question = {
        id: currentQuestionIndex,
        text: questionText.value.trim(),
        options: options,
        correctAnswer: correctAnswer,
        explanation: explanation ? explanation.value.trim() : ''
    };
    
    // Save to questions array
    questions[currentQuestionIndex - 1] = question;
}

// Update the questions preview in modal
function updateQuestionsPreview() {
    const questionsPreview = document.getElementById('questionsPreview');
    if (!questionsPreview) return;
    
    questionsPreview.innerHTML = '';
    
    if (questions.length === 0) {
        questionsPreview.innerHTML = '<p class="text-muted">No questions added yet.</p>';
        return;
    }
    
    questions.forEach((question, index) => {
        const preview = document.createElement('div');
        preview.className = 'question-preview';
        
        preview.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                    <strong>Q${index + 1}:</strong> ${question.text.substring(0, 50)}${question.text.length > 50 ? '...' : ''}
                </div>
                <div>
                    <button class="btn btn-outline btn-sm edit-question-btn" data-index="${index}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger btn-sm delete-question-btn" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        
        questionsPreview.appendChild(preview);
    });
    
    // Add event listeners to edit and delete buttons
    document.querySelectorAll('.edit-question-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            currentQuestionIndex = index + 1;
            updateQuestionCounter();
            loadQuestion(currentQuestionIndex);
        });
    });
    
    document.querySelectorAll('.delete-question-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            if (confirm('Are you sure you want to delete this question?')) {
                questions.splice(index, 1);
                updateQuestionsPreview();
                
                // Update total questions count
                totalQuestions = Math.max(questions.length, totalQuestions);
                const totalQuestionsCount = document.getElementById('totalQuestionsCount');
                if (totalQuestionsCount) totalQuestionsCount.textContent = totalQuestions;
                
                // If we deleted the current question, go to previous one
                if (currentQuestionIndex > questions.length) {
                    currentQuestionIndex = Math.max(1, questions.length);
                    updateQuestionCounter();
                    if (questions.length > 0) {
                        loadQuestion(currentQuestionIndex);
                    } else {
                        clearQuestionForm();
                    }
                }
            }
        });
    });
}

// Update the questions list on the create quiz page
function updateQuestionsList() {
    const questionsList = document.getElementById('questionsList');
    if (!questionsList) return;
    
    if (questions.length === 0) {
        questionsList.innerHTML = '<p class="text-muted">No questions added yet. Click "Add Questions" to start.</p>';
        return;
    }
    
    let html = '<h4>Added Questions (' + questions.length + ')</h4>';
    
    questions.forEach((question, index) => {
        html += `
            <div class="question-preview">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <div>
                        <strong>Q${index + 1}:</strong> ${question.text}
                    </div>
                    <div>
                        <span class="badge">${question.options.length} options</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    questionsList.innerHTML = html;
}

// Handle logout
// function handleLogout() {
//     if (confirm('Are you sure you want to logout?')) {
//         alert('Logged out successfully!');
//         // In a real app, this would redirect to login page
//         // window.location.href = 'login.html';
//     }
// }
// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Exercise Tab Functionality
const tabBtns = document.querySelectorAll('.tab-btn');
const exercisePanels = document.querySelectorAll('.exercise-panel');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all tabs and panels
        tabBtns.forEach(tab => tab.classList.remove('active'));
        exercisePanels.forEach(panel => panel.classList.remove('active'));
        
        // Add active class to clicked tab
        btn.classList.add('active');
        
        // Show corresponding panel
        const targetPanel = document.getElementById(btn.dataset.tab);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }
    });
});

// Exercise Check Functionality
function checkAnswers() {
    const checkBtns = document.querySelectorAll('.check-btn');
    
    checkBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const exerciseItem = btn.closest('.exercise-item');
            const result = exerciseItem.querySelector('.result');
            const answerInput = exerciseItem.querySelector('.answer-input');
            const radioInputs = exerciseItem.querySelectorAll('input[type="radio"]');
            
            let isCorrect = false;
            let userAnswer = '';
            let correctAnswer = '';
            
            if (answerInput) {
                // Fill in the blanks exercise
                userAnswer = answerInput.value.toLowerCase().trim();
                correctAnswer = answerInput.dataset.answer.toLowerCase();
                isCorrect = userAnswer === correctAnswer;
            } else if (radioInputs.length > 0) {
                // Multiple choice exercise
                const selectedRadio = exerciseItem.querySelector('input[type="radio"]:checked');
                if (selectedRadio) {
                    userAnswer = selectedRadio.value;
                    correctAnswer = selectedRadio.closest('.exercise-item').dataset.correctAnswer;
                    isCorrect = userAnswer === correctAnswer;
                }
            }
            
            // Display result
            if (isCorrect) {
                result.textContent = '¡Correcto! ✓';
                result.className = 'result correct';
                exerciseItem.style.background = '#d4edda';
            } else {
                result.textContent = `Incorrecto. La respuesta correcta es: ${correctAnswer}`;
                result.className = 'result incorrect';
                exerciseItem.style.background = '#f8d7da';
            }
        });
    });
}

// Initialize exercise checking
checkAnswers();

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.content-card, .example-category, .tip-card, .scenario-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add hover effects to cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.content-card, .example-category, .tip-card, .scenario-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.08)';
        });
    });
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }
});

// Add progress indicator for exercises
function addProgressIndicator() {
    const exercisePanels = document.querySelectorAll('.exercise-panel');
    
    exercisePanels.forEach(panel => {
        const exerciseItems = panel.querySelectorAll('.exercise-item');
        const progressContainer = document.createElement('div');
        progressContainer.className = 'progress-container';
        progressContainer.innerHTML = `
            <div class="progress-bar">
                <div class="progress-fill"></div>
            </div>
            <span class="progress-text">0/${exerciseItems.length} completados</span>
        `;
        
        panel.insertBefore(progressContainer, panel.firstChild);
        
        // Update progress when answers are checked
        const checkBtns = panel.querySelectorAll('.check-btn');
        let completedCount = 0;
        
        checkBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (!btn.dataset.checked) {
                    btn.dataset.checked = 'true';
                    completedCount++;
                    
                    const progressFill = progressContainer.querySelector('.progress-fill');
                    const progressText = progressContainer.querySelector('.progress-text');
                    const percentage = (completedCount / exerciseItems.length) * 100;
                    
                    progressFill.style.width = `${percentage}%`;
                    progressText.textContent = `${completedCount}/${exerciseItems.length} completados`;
                    
                    if (completedCount === exerciseItems.length) {
                        progressContainer.innerHTML += '<div class="completion-message">¡Excelente! Has completado todos los ejercicios.</div>';
                    }
                }
            });
        });
    });
}

// Initialize progress indicators
document.addEventListener('DOMContentLoaded', addProgressIndicator);

// Add CSS for progress indicators
const progressStyles = `
    .progress-container {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 10px;
        margin-bottom: 30px;
        text-align: center;
    }
    
    .progress-bar {
        width: 100%;
        height: 8px;
        background: #e9ecef;
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: 10px;
    }
    
    .progress-fill {
        height: 100%;
        background: linear-gradient(135deg, #667eea, #764ba2);
        width: 0%;
        transition: width 0.3s ease;
    }
    
    .progress-text {
        font-weight: 600;
        color: #667eea;
    }
    
    .completion-message {
        background: #d4edda;
        color: #155724;
        padding: 10px;
        border-radius: 5px;
        margin-top: 10px;
        font-weight: 600;
    }
`;

// Inject progress styles
const styleSheet = document.createElement('style');
styleSheet.textContent = progressStyles;
document.head.appendChild(styleSheet);

// Add keyboard navigation for exercises
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.classList.contains('answer-input')) {
        const checkBtn = e.target.closest('.exercise-item').querySelector('.check-btn');
        if (checkBtn) {
            checkBtn.click();
        }
    }
});

// Add tooltip functionality
function addTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = e.target.dataset.tooltip;
            document.body.appendChild(tooltip);
            
            const rect = e.target.getBoundingClientRect();
            tooltip.style.position = 'absolute';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.background = '#333';
            tooltip.style.color = 'white';
            tooltip.style.padding = '8px 12px';
            tooltip.style.borderRadius = '4px';
            tooltip.style.fontSize = '14px';
            tooltip.style.zIndex = '1000';
            tooltip.style.pointerEvents = 'none';
        });
        
        element.addEventListener('mouseleave', () => {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// Initialize tooltips
document.addEventListener('DOMContentLoaded', addTooltips);

// Add print functionality
function addPrintButton() {
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fas fa-print"></i> Imprimir Guía';
    printBtn.className = 'print-btn';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #667eea;
        color: white;
        border: none;
        padding: 15px 20px;
        border-radius: 50px;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        font-weight: 600;
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    printBtn.addEventListener('mouseenter', () => {
        printBtn.style.transform = 'translateY(-2px)';
        printBtn.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
    });
    
    printBtn.addEventListener('mouseleave', () => {
        printBtn.style.transform = 'translateY(0)';
        printBtn.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
    });
    
    document.body.appendChild(printBtn);
}

// Initialize print button
document.addEventListener('DOMContentLoaded', addPrintButton);

// Add dark mode toggle (bonus feature)
function addDarkModeToggle() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #333;
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        darkModeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('darkMode', isDark);
    });
    
    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    document.body.appendChild(darkModeToggle);
}

// Initialize dark mode toggle
document.addEventListener('DOMContentLoaded', addDarkModeToggle);

// Vocabulary Tab Functionality
function initVocabularyTabs() {
    const vocabTabBtns = document.querySelectorAll('.vocab-tab-btn');
    const vocabPanels = document.querySelectorAll('.vocab-panel');
    
    vocabTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all tabs and panels
            vocabTabBtns.forEach(tab => tab.classList.remove('active'));
            vocabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked tab
            btn.classList.add('active');
            
            // Show corresponding panel
            const targetPanel = document.getElementById(btn.dataset.vocabTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// Flashcard Functionality
function initFlashcards() {
    const flashcards = document.querySelectorAll('.flashcard');
    const flipBtn = document.getElementById('flip-card');
    const prevBtn = document.getElementById('prev-card');
    const nextBtn = document.getElementById('next-card');
    let currentCard = 0;
    
    flashcards.forEach((card, index) => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
    
    if (flipBtn) {
        flipBtn.addEventListener('click', () => {
            flashcards[currentCard].classList.toggle('flipped');
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            flashcards[currentCard].classList.remove('flipped');
            currentCard = currentCard > 0 ? currentCard - 1 : flashcards.length - 1;
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            flashcards[currentCard].classList.remove('flipped');
            currentCard = currentCard < flashcards.length - 1 ? currentCard + 1 : 0;
        });
    }
}

// Grammar Rules Tab Functionality
function initGrammarRulesTabs() {
    const ruleTabBtns = document.querySelectorAll('.rule-tab-btn');
    const rulePanels = document.querySelectorAll('.rule-panel');
    
    ruleTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all tabs and panels
            ruleTabBtns.forEach(tab => tab.classList.remove('active'));
            rulePanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked tab
            btn.classList.add('active');
            
            // Show corresponding panel
            const targetPanel = document.getElementById(btn.dataset.ruleTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// Audio Pronunciation (Text-to-Speech)
function initAudioFeatures() {
    const audioBtns = document.querySelectorAll('.audio-btn, .pronounce-btn');
    
    audioBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const word = btn.dataset.word;
            if (word && 'speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(word);
                utterance.lang = 'en-US';
                utterance.rate = 0.8;
                utterance.pitch = 1;
                speechSynthesis.speak(utterance);
                
                // Visual feedback
                btn.style.transform = 'scale(1.2)';
                btn.style.background = '#5a6fd8';
                setTimeout(() => {
                    btn.style.transform = 'scale(1)';
                    btn.style.background = '#667eea';
                }, 200);
            }
        });
    });
}

// Study Planner Functionality
function initStudyPlanner() {
    const checkboxes = document.querySelectorAll('.task-item input[type="checkbox"]');
    const completedTasksEl = document.getElementById('completed-tasks');
    const studyStreakEl = document.getElementById('study-streak');
    const accuracyRateEl = document.getElementById('accuracy-rate');
    
    let completedTasks = parseInt(localStorage.getItem('completedTasks')) || 0;
    let studyStreak = parseInt(localStorage.getItem('studyStreak')) || 0;
    let totalExercises = parseInt(localStorage.getItem('totalExercises')) || 0;
    let correctAnswers = parseInt(localStorage.getItem('correctAnswers')) || 0;
    
    // Update display
    if (completedTasksEl) completedTasksEl.textContent = completedTasks;
    if (studyStreakEl) studyStreakEl.textContent = studyStreak;
    if (accuracyRateEl) {
        const accuracy = totalExercises > 0 ? Math.round((correctAnswers / totalExercises) * 100) : 0;
        accuracyRateEl.textContent = accuracy + '%';
    }
    
    // Handle checkbox changes
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                completedTasks++;
                localStorage.setItem('completedTasks', completedTasks);
                if (completedTasksEl) completedTasksEl.textContent = completedTasks;
                
                // Check for achievements
                checkAchievements();
            }
        });
    });
    
    // Update study streak
    const lastStudyDate = localStorage.getItem('lastStudyDate');
    const today = new Date().toDateString();
    
    if (lastStudyDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastStudyDate === yesterday.toDateString()) {
            studyStreak++;
        } else if (lastStudyDate !== today) {
            studyStreak = 1;
        }
        
        localStorage.setItem('studyStreak', studyStreak);
        localStorage.setItem('lastStudyDate', today);
        if (studyStreakEl) studyStreakEl.textContent = studyStreak;
    }
}

// Achievement System
function checkAchievements() {
    const completedTasks = parseInt(localStorage.getItem('completedTasks')) || 0;
    const studyStreak = parseInt(localStorage.getItem('studyStreak')) || 0;
    const totalExercises = parseInt(localStorage.getItem('totalExercises')) || 0;
    
    const achievements = document.querySelectorAll('.achievement-item');
    
    // First Step Achievement
    if (completedTasks >= 1 && !achievements[0].classList.contains('unlocked')) {
        achievements[0].classList.add('unlocked');
        showAchievementNotification('¡Primer Paso! Has completado tu primera lección.');
    }
    
    // Dedicated Student Achievement
    if (studyStreak >= 7 && !achievements[1].classList.contains('unlocked')) {
        achievements[1].classList.add('unlocked');
        showAchievementNotification('¡Estudiante Dedicado! Has estudiado 7 días consecutivos.');
    }
    
    // Master of Tenses Achievement
    if (totalExercises >= 50 && !achievements[2].classList.contains('unlocked')) {
        achievements[2].classList.add('unlocked');
        showAchievementNotification('¡Maestro de Tiempos! Has completado todos los ejercicios.');
    }
}

// Achievement Notification
function showAchievementNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-trophy"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Enhanced Exercise Tracking
function trackExerciseProgress() {
    const checkBtns = document.querySelectorAll('.check-btn, .quiz-check-btn');
    
    checkBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const totalExercises = parseInt(localStorage.getItem('totalExercises')) || 0;
            const correctAnswers = parseInt(localStorage.getItem('correctAnswers')) || 0;
            
            localStorage.setItem('totalExercises', totalExercises + 1);
            
            // Check if answer is correct (simplified logic)
            const exerciseItem = btn.closest('.exercise-item, .quiz-question');
            const result = exerciseItem.querySelector('.result, .quiz-result');
            
            if (result && result.textContent.includes('Correcto')) {
                localStorage.setItem('correctAnswers', correctAnswers + 1);
            }
            
            // Update accuracy display
            const accuracyRateEl = document.getElementById('accuracy-rate');
            if (accuracyRateEl) {
                const newTotal = totalExercises + 1;
                const newCorrect = result && result.textContent.includes('Correcto') ? correctAnswers + 1 : correctAnswers;
                const accuracy = Math.round((newCorrect / newTotal) * 100);
                accuracyRateEl.textContent = accuracy + '%';
            }
        });
    });
}

// Mobile-Specific Features
function initMobileFeatures() {
    // Touch-friendly interactions
    const touchElements = document.querySelectorAll('.flashcard, .vocab-card, .pronunciation-item');
    
    touchElements.forEach(element => {
        element.addEventListener('touchstart', (e) => {
            element.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('touchend', (e) => {
            element.style.transform = 'scale(1)';
        });
    });

    // Swipe gestures for flashcards
    let startX = 0;
    let startY = 0;
    const flashcards = document.querySelectorAll('.flashcard');
    
    flashcards.forEach(card => {
        card.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });
        
        card.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Horizontal swipe
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    // Swipe left - next card
                    const nextBtn = document.getElementById('next-card');
                    if (nextBtn) nextBtn.click();
                } else {
                    // Swipe right - previous card
                    const prevBtn = document.getElementById('prev-card');
                    if (prevBtn) prevBtn.click();
                }
            }
            
            // Vertical swipe
            if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > 50) {
                if (diffY > 0) {
                    // Swipe up - flip card
                    const flipBtn = document.getElementById('flip-card');
                    if (flipBtn) flipBtn.click();
                }
            }
        });
    });

    // Mobile menu improvements
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    // Close menu when clicking outside
    document.addEventListener('touchstart', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    // Prevent body scroll when menu is open
    hamburger.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
}

// Mobile Performance Optimizations
function optimizeForMobile() {
    // Reduce animations on mobile for better performance
    if (window.innerWidth <= 768) {
        // Disable some heavy animations
        const style = document.createElement('style');
        style.textContent = `
            .floating-cards .card {
                animation: none !important;
            }
            
            .hero-image {
                display: none !important;
            }
            
            * {
                transition-duration: 0.2s !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Lazy load images and heavy content
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '50px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for lazy loading
    const lazyElements = document.querySelectorAll('.content-card, .example-category, .tip-card, .scenario-card, .vocab-card, .pronunciation-card, .rule-card, .mistake-category, .planner-card');
    
    lazyElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        observer.observe(el);
    });
}

// Mobile-specific audio handling
function initMobileAudio() {
    const audioBtns = document.querySelectorAll('.audio-btn, .pronounce-btn');
    
    audioBtns.forEach(btn => {
        btn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const word = btn.dataset.word;
            if (word && 'speechSynthesis' in window) {
                // Stop any current speech
                speechSynthesis.cancel();
                
                const utterance = new SpeechSynthesisUtterance(word);
                utterance.lang = 'en-US';
                utterance.rate = 0.8;
                utterance.pitch = 1;
                utterance.volume = 0.8;
                
                speechSynthesis.speak(utterance);
                
                // Visual feedback for mobile
                btn.style.transform = 'scale(1.3)';
                btn.style.background = '#5a6fd8';
                btn.style.boxShadow = '0 4px 15px rgba(90, 111, 216, 0.4)';
                
                setTimeout(() => {
                    btn.style.transform = 'scale(1)';
                    btn.style.background = '#667eea';
                    btn.style.boxShadow = 'none';
                }, 300);
            }
        });
    });
}

// Mobile keyboard handling
function initMobileKeyboard() {
    // Improve input experience on mobile
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"]');
    
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            // Scroll to input on mobile
            setTimeout(() => {
                input.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        });
    });

    // Handle virtual keyboard
    let initialViewportHeight = window.innerHeight;
    
    window.addEventListener('resize', () => {
        const currentHeight = window.innerHeight;
        const heightDifference = initialViewportHeight - currentHeight;
        
        // If height decreased significantly, virtual keyboard is open
        if (heightDifference > 150) {
            document.body.classList.add('keyboard-open');
        } else {
            document.body.classList.remove('keyboard-open');
        }
    });
}

// Mobile-specific CSS
function addMobileCSS() {
    const mobileCSS = `
        .keyboard-open {
            padding-bottom: 0 !important;
        }
        
        .keyboard-open .navbar {
            position: relative !important;
        }
        
        @media (max-width: 768px) {
            .mobile-touch {
                -webkit-tap-highlight-color: transparent;
                -webkit-touch-callout: none;
                -webkit-user-select: none;
                -khtml-user-select: none;
                -moz-user-select: none;
                -ms-user-select: none;
                user-select: none;
            }
            
            .mobile-touch:active {
                transform: scale(0.98);
            }
            
            .mobile-scroll {
                -webkit-overflow-scrolling: touch;
            }
            
            .mobile-safe-area {
                padding-top: env(safe-area-inset-top);
                padding-bottom: env(safe-area-inset-bottom);
                padding-left: env(safe-area-inset-left);
                padding-right: env(safe-area-inset-right);
            }
        }
        
        @media (max-width: 480px) {
            .mobile-compact {
                padding: 10px !important;
                margin: 5px !important;
            }
            
            .mobile-text {
                font-size: 0.9rem !important;
                line-height: 1.4 !important;
            }
            
            .mobile-button {
                min-height: 44px !important;
                min-width: 44px !important;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = mobileCSS;
    document.head.appendChild(styleSheet);
}

// Initialize all new features
document.addEventListener('DOMContentLoaded', () => {
    initVocabularyTabs();
    initFlashcards();
    initGrammarRulesTabs();
    initAudioFeatures();
    initStudyPlanner();
    trackExerciseProgress();
    initMobileFeatures();
    optimizeForMobile();
    initMobileAudio();
    initMobileKeyboard();
    addMobileCSS();
});

// Add CSS for new animations
const newAnimations = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .achievement-notification {
        animation: slideInRight 0.5s ease;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-content i {
        font-size: 1.5rem;
        color: #ffd700;
    }
`;

// Inject new animations
const animationStyleSheet = document.createElement('style');
animationStyleSheet.textContent = newAnimations;
document.head.appendChild(animationStyleSheet);

// Add dark mode styles
const darkModeStyles = `
    .dark-mode {
        background: #1a1a1a !important;
        color: #e0e0e0 !important;
    }
    
    .dark-mode .navbar {
        background: rgba(26, 26, 26, 0.95) !important;
    }
    
    .dark-mode .content-card,
    .dark-mode .example-category,
    .dark-mode .scenario-card,
    .dark-mode .vocab-card,
    .dark-mode .pronunciation-card,
    .dark-mode .rule-card,
    .dark-mode .exception-card,
    .dark-mode .advanced-card,
    .dark-mode .mistake-category,
    .dark-mode .planner-card,
    .dark-mode .resource-item {
        background: #2d2d2d !important;
        color: #e0e0e0 !important;
    }
    
    .dark-mode .tense-section,
    .dark-mode .exercises-section,
    .dark-mode .pronunciation-section,
    .dark-mode .common-mistakes-section {
        background: #1a1a1a !important;
    }
    
    .dark-mode .vocabulary-section,
    .dark-mode .grammar-rules-section,
    .dark-mode .study-planner-section {
        background: #2d2d2d !important;
    }
    
    .dark-mode .comparison-section {
        background: #2d2d2d !important;
    }
    
    .dark-mode .exercise-item {
        background: #2d2d2d !important;
        color: #e0e0e0 !important;
    }
    
    .dark-mode .answer-input {
        background: #3d3d3d !important;
        color: #e0e0e0 !important;
        border-color: #555 !important;
    }
    
    .dark-mode .task-item label {
        color: #e0e0e0 !important;
    }
    
    .dark-mode .day-plan {
        background: #3d3d3d !important;
    }
    
    .dark-mode .progress-chart {
        background: #3d3d3d !important;
    }
`;

// Inject dark mode styles
const darkModeStyleSheet = document.createElement('style');
darkModeStyleSheet.textContent = darkModeStyles;
document.head.appendChild(darkModeStyleSheet);

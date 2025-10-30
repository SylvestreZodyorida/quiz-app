let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

// Éléments DOM
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const reviewModal = document.getElementById('reviewModal');

// Fonction pour démarrer le quiz
function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    showQuestion();
}

// Afficher une question
function showQuestion() {
    const question = questions[currentQuestionIndex];
    
    // Mettre à jour la barre de progression
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Mettre à jour le compteur
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = questions.length;
    
    // Afficher la question
    document.getElementById('questionText').textContent = question.question;
    
    // Afficher les réponses
    const answersContainer = document.getElementById('answers');
    answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => selectAnswer(index);
        answersContainer.appendChild(button);
    });
    
    // Cacher le bouton suivant
    document.getElementById('nextBtn').classList.add('hidden');
}

// Sélectionner une réponse
function selectAnswer(answerIndex) {
    const question = questions[currentQuestionIndex];
    const answerButtons = document.querySelectorAll('.answer-btn');
    const selectedButton = answerButtons[answerIndex];
    const correctIndex = question.correct;
    
    // Sauvegarder la réponse de l'utilisateur
    userAnswers.push({
        questionIndex: currentQuestionIndex,
        userAnswer: answerIndex,
        correctAnswer: correctIndex
    });
    
    // Désactiver tous les boutons
    answerButtons.forEach(btn => btn.classList.add('disabled'));
    
    // Afficher la bonne réponse en vert
    answerButtons[correctIndex].classList.add('correct');
    
    // Si l'utilisateur a choisi la mauvaise réponse, l'afficher en rouge
    if (answerIndex !== correctIndex) {
        selectedButton.classList.add('incorrect');
    } else {
        score++;
    }
    
    // Afficher le bouton suivant ou terminer le quiz
    setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
            document.getElementById('nextBtn').classList.remove('hidden');
        } else {
            showResults();
        }
    }, 1000);
}

// Question suivante
function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

// Quitter le quiz
function quitQuiz() {
    if (confirm('Voulez-vous vraiment quitter le quiz ?')) {
        startScreen.classList.remove('hidden');
        quizScreen.classList.add('hidden');
    }
}

// Afficher les résultats
function showResults() {
    quizScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');
    
    const percentage = Math.round((score / questions.length) * 100);
    
    // Mettre à jour le score
    document.getElementById('scorePercentage').textContent = percentage;
    document.getElementById('correctAnswers').textContent = score;
    document.getElementById('incorrectAnswers').textContent = questions.length - score;
    document.getElementById('totalAnswers').textContent = questions.length;
    
    // Déterminer le message et la classe CSS
    const scoreCircle = document.getElementById('scoreCircle');
    const scoreText = document.getElementById('scoreText');
    
    if (percentage >= 90) {
        scoreCircle.className = 'score-circle excellent';
        scoreText.textContent = 'Excellent ! Tu es un vrai génie !';
    } else if (percentage >= 70) {
        scoreCircle.className = 'score-circle good';
        scoreText.textContent = 'Bien joué ! Tu as de bonnes connaissances !';
    } else if (percentage >= 50) {
        scoreCircle.className = 'score-circle average';
        scoreText.textContent = 'Pas mal ! Continue comme ça !';
    } else {
        scoreCircle.className = 'score-circle poor';
        scoreText.textContent = 'Tu peux mieux faire ! Rejoue pour t\'améliorer !';
    }
}

// Rejouer
function restartQuiz() {
    resultsScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

// Réviser les réponses
function reviewAnswers() {
    reviewModal.classList.remove('hidden');
    
    const reviewContent = document.getElementById('reviewContent');
    reviewContent.innerHTML = '';
    
    questions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const userCorrect = userAnswer.userAnswer === userAnswer.correctAnswer;
        
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        
        reviewItem.innerHTML = `
            <div class="review-question">${index + 1}. ${question.question}</div>
            <div class="review-answer correct-answer">
                <strong>Bonne réponse:</strong> ${question.answers[question.correct]}
            </div>
            <div class="review-answer ${userCorrect ? 'user-answer' : 'user-incorrect'}">
                <strong>Ta réponse:</strong> ${question.answers[userAnswer.userAnswer]}
            </div>
        `;
        
        reviewContent.appendChild(reviewItem);
    });
}

// Fermer la modal de révision
function closeReview() {
    reviewModal.classList.add('hidden');
}


document.addEventListener('DOMContentLoaded', () => {
    
    const questions = [
        {
            question: "Which animal is a reptile?",
            answers: ["Frog", "Snake", "Goldfish", "Dog"],
            correct: "Snake"
        },
        {
            question: "An elephant is a…",
            answers: ["Amphibian", "Land animal", "Water animal", "Bird"],
            correct: "Land animal"
        },
        {
            question: "A dolphin is a…",
            answers: ["Water animal", "Reptile", "Amphibian", "Bird"],
            correct: "Water animal"
        },
        {
            question: "What does a hornbill mostly eat?",
            answers: ["Fruits", "Fish", "Grass", "Meat"],
            correct: "Fruits"
        },
        {
            question: "Which animal gives birth to babies (not eggs)?",
            answers: ["Goldfish", "Snake", "Cat", "Chicken"],
            correct: "Cat"
        },
        {
            question: "Which animal can live both on land and in water?",
            answers: ["Frog", "Bird", "Crab", "Squirrel"],
            correct: "Frog"
        },
        {
            question: "Which animal has no legs?",
            answers: ["Snake", "Lizard", "Frog", "Mouse"],
            correct: "Snake"
        },
        {
            question: "Which animal is a plant-eater (herbivore)?",
            answers: ["Cow", "Tiger", "Bear", "Wolf"],
            correct: "Cow"
        },
        {
            question: "Which animal has fur on its body?",
            answers: ["Shark", "Frog", "Bear", "Snake"],
            correct: "Bear"
        },
        {
            question: "Which animal has wings but cannot fly?",
            answers: ["Sparrow", "Chicken", "Eagle", "Bat"],
            correct: "Chicken"
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let lives = 3;

    const questionTextElement = document.querySelector('.question-text');
    const answersGridElement = document.querySelector('.answers-grid');
    const livesContainer = document.querySelector('.lives-container');
    const quizContainer = document.querySelector('.quiz-container');
    const quizTitleElement = document.querySelector('.quiz-title');
    const mascot = document.querySelector('.mascot');

    let mouseMoveListenerAttached = false;

    function showQuestion() {
        if (currentQuestionIndex >= questions.length || lives <= 0) {
            endGame();
            return;
        }

        const q = questions[currentQuestionIndex];
        
        quizTitleElement.textContent = `Quiz: Animals (Question ${currentQuestionIndex + 1}/${questions.length})`;

        questionTextElement.textContent = q.question;
        answersGridElement.innerHTML = ''; 

        q.answers.forEach(answer => {
            const button = document.createElement('button');
            button.classList.add('answer-btn');
            button.textContent = answer;
            button.addEventListener('click', (event) => checkAnswer(answer, button));
            answersGridElement.appendChild(button);
        });
        
        setupMascotHover(); 
    }

    function checkAnswer(selectedAnswer, button) {
        const q = questions[currentQuestionIndex];
        
        document.querySelectorAll('.answer-btn').forEach(btn => btn.disabled = true);

        if (selectedAnswer === q.correct) {
            score++;
            button.style.backgroundColor = '#6DCF9A';
            // หัวใจไม่ลด
        } else {
            lives--; // หัวใจลดลงเมื่อตอบผิดเท่านั้น
            button.style.backgroundColor = '#FF6B6B';
            
            document.querySelectorAll('.answer-btn').forEach(btn => {
                if (btn.textContent === q.correct) {
                    btn.style.backgroundColor = '#6DCF9A';
                }
            });
        }

        updateLives();

        setTimeout(() => {
            currentQuestionIndex++;
            showQuestion();
        }, 1000);
    }

    function updateLives() {
        livesContainer.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const heart = document.createElement('span');
            heart.classList.add('heart');
            heart.textContent = '❤️';
            if (i >= lives) {
                heart.style.opacity = '0.3';
            }
            livesContainer.appendChild(heart);
        }
    }

    function endGame() {
        let message = (lives > 0) 
            ? `🎉 You Win! Score: ${score}/${questions.length}` 
            : `😔 Game Over! Score: ${score}/${questions.length}`;

        quizContainer.innerHTML = `
            <div class="end-screen">
                <h2 class="quiz-title">${message}</h2>
                <button class="answer-btn" onclick="window.location.reload()">Play Again</button>
                <a href="index.html" class="answer-btn" style="background-color: #79BBE7; color: #FFFFFF; margin-top: 10px; text-decoration: none;">Go Home</a>
            </div>
        `;
        quizContainer.style.textAlign = 'center';
        
        if(mascot) mascot.style.opacity = '0';
        
        if (mouseMoveListenerAttached) {
            document.removeEventListener('mousemove', followMouse);
            mouseMoveListenerAttached = false;
        }
    }

    const offset_X = 10; 
    const offset_Y = 10;
    
    function followMouse(event) {
        if (mascot) {
            const newX = event.clientX + offset_X; 
            const newY = event.clientY + offset_Y;
            mascot.style.transform = `translate(${newX}px, ${newY}px)`;
        }
    }

    function setupMascotHover() {
        document.querySelectorAll('.answer-btn').forEach(button => {
            button.removeEventListener('mouseenter', handleMouseEnter);
            button.removeEventListener('mouseleave', handleMouseLeave);
        });
        
        document.querySelectorAll('.answer-btn').forEach(button => {
            button.addEventListener('mouseenter', handleMouseEnter);
            button.addEventListener('mouseleave', handleMouseLeave);
        });
    }

    function handleMouseEnter() {
        if (mascot) {
            if (!mouseMoveListenerAttached) {
                document.addEventListener('mousemove', followMouse);
                mouseMoveListenerAttached = true;
            }
            mascot.style.opacity = '1';
        }
    }

    function handleMouseLeave(event) {
        if (mascot) {
            setTimeout(() => {
                const isHoveringButton = Array.from(document.querySelectorAll('.answer-btn')).some(btn => btn.matches(':hover'));
                
                if (!isHoveringButton) {
                    mascot.style.opacity = '0';
                    document.removeEventListener('mousemove', followMouse);
                    mouseMoveListenerAttached = false;
                }
            }, 50); 
        }
    }

    updateLives();
    showQuestion();
});
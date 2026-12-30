let currentQuestion = 0;
let score = 0;
let timeLeft = 360;
let timer;
let playerName = "";
let gameEnded = false;
let answered = false;

// Start the game
function startGame() {
    playerName = document.getElementById("player-name").value.trim();

    if (playerName === "") {
        alert("Please enter your nickname!");
        return;
    }

    document.getElementById("welcome-screen").hidden = true;
    document.getElementById("quiz-screen").hidden = false;

    document.getElementById("welcome-message").textContent =
        "Welcome, " + playerName + "! 👑";

    showQuestion();
    startTimer();
}

// Display the current question
function showQuestion() {
    answered = false;
    const q = questions[currentQuestion];
    speak(q.question + ". Your choices are: " + q.options.join(", "));
    document.getElementById("question").textContent = q.question;

    document.getElementById("progress").textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    document.getElementById("feedback").textContent = "";
    document.getElementById("next-button").disabled = true;

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach(function(option) {
        const button = document.createElement("button");

        button.textContent = option;

        button.onclick = function() {
            checkAnswer(option, button);
        };

        options.appendChild(button);
    });
}

// Check the selected answer
function checkAnswer(selectedAnswer, button) {
    if (answered || gameEnded) {
        return;
    }

    answered = true;
    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score += 10;
        celebrate();
        speak("Amazing job! You got it right!");

        button.style.background = "#90EE90";

        document.getElementById("feedback").textContent =
            "🎉 Amazing! Correct answer!";
    } else {
    speak("Good try! The correct answer is " + correctAnswer);

    button.style.background = "#FFB6C1";

    document.getElementById("feedback").textContent =
        "💖 Good try! The answer is " + correctAnswer;
}

    document.getElementById("score").textContent =
        "⭐ Score: " + score;

    document.querySelectorAll("#options button").forEach(function(btn) {
        btn.disabled = true;
    });

    document.getElementById("next-button").disabled = false;
}

// Move to the next question
function nextQuestion() {
    if (!answered || gameEnded) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        endGame();
    }
}

// Six-minute countdown
function startTimer() {
    const deadline = Date.now() + 360000;

    timer = setInterval(function() {
        timeLeft = Math.max(
            0, Math.ceil((deadline - Date.now()) / 1000)
        );

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        document.getElementById("timer").textContent =
            "⏳ Time: " + minutes + ":" +
            String(seconds).padStart(2, "0");

        if (timeLeft <= 0) {
            endGame();
        }
    }, 250);
}

// Display the final result
function endGame() {
    if (gameEnded) {
        return;
    }

    gameEnded = true;
    clearInterval(timer);

    document.getElementById("quiz-screen").hidden = true;
    document.getElementById("result-screen").hidden = false;
    document.getElementById("certificate-name").textContent =
    playerName;

celebrate();

    document.getElementById("final-score").textContent =
        "Amazing work, " + playerName + "! You earned " +
        score + " out of " + (questions.length * 10) + " points! ⭐";
    speak("Congratulations, " + playerName +
      "! You are a magical quiz champion. Time for a screen break!");
}
function speak(text) {
    if (!("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(text);

    const voices = window.speechSynthesis.getVoices();

    const femaleVoice = voices.find(v =>
        v.name === "Microsoft Zira - English (United States)"
    ) || voices.find(v =>
        v.name === "Google UK English Female"
    );

    if (femaleVoice) {
        voice.voice = femaleVoice;
        voice.lang = femaleVoice.lang;
    } else {
        voice.lang = "en-US";
    }

    voice.rate = 0.85;
    voice.pitch = 1.3;

    window.speechSynthesis.speak(voice);
}

window.speechSynthesis.getVoices();
function celebrate() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement("span");

        confetti.textContent = ["⭐", "🌸", "🎉", "💖", "✨"][i % 5];
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDelay = Math.random() * 0.5 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 2500);
    }
}
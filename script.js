
let gameResult = document.getElementById("gameResult");
let userInput = document.getElementById("userInput");
let mathrandom = Math.floor(Math.random() * 100) + 1; // 1–100 inclusive
console.log("Random number:", mathrandom);
let showAnswerelement = document.getElementById("showAnswer");
let attempts = 10; // limit attempts
let spookySound = new Audio("https://www.soundjay.com/human/sounds/evil-laugh-1.mp3");

//  check guess function
function checkGuess() {
    let guess = parseInt(userInput.value);

    if (guess >= 1 && guess <= 100) {
        attempts--;

        if (guess === mathrandom) {
            const winMessages = [
                "🎉 Yay! You nailed it!",
                "🔥 Correct! You're on fire!",
                "💯 Spot on, genius!",
                "👏 Super guess! That’s right!"
            ];
            gameResult.textContent =
                winMessages[Math.floor(Math.random() * winMessages.length)];
            
            document.body.style.backgroundColor = "green"; // ✅ turn bg green
            confettiEffect(); // 🎊 confetti
            setTimeout(() => location.reload(), 4000);
        } else {
            const loseMessages = [
                "😅 Nope, try again!",
                "🙃 Wrong guess, keep going!",
                "🚫 Not this one, guess again!",
                "🤔 Hmm… not quite right!"
            ];
            gameResult.textContent =
                loseMessages[Math.floor(Math.random() * loseMessages.length)] +
                ` (Attempts left: ${attempts})`;

            flashRed();  // 🔴 flash background
            shakeInput(); // 👊 shake input

            if (attempts === 0) {
                gameResult.textContent = `💀 Game Over! The number was ${mathrandom}`;
                spookySound.play();
                document.body.style.backgroundColor = "black";
                setTimeout(() => location.reload(), 5000);
            }
        }
    } else {
        const errorMessages = [
            "⚠️ Please enter a number between 1 and 100.",
            "🤷 Oops! That’s out of range.",
            "😵 Enter only numbers from 1 to 100.",
            "🚦 Whoa! Stay within 1–100."
        ];
        gameResult.textContent =
            errorMessages[Math.floor(Math.random() * errorMessages.length)];
        shakeInput();
    }
}

// show the hidden answer
function showAnswer() {
    showAnswerelement.textContent = "The number was: " + mathrandom;
    showAnswerelement.style.color ="#121212"
    setTimeout(() => location.reload(), 10000);
}

// 🔴 Flash background red
function flashRed() {
    document.body.style.transition = "background 0.2s";
    document.body.style.backgroundColor = "red";
    setTimeout(() => {
        document.body.style.backgroundColor = "#246db6"; // reset
    }, 300);
}

// 👊 Shake effect on input
function shakeInput() {
    userInput.classList.add("shake");
    setTimeout(() => userInput.classList.remove("shake"), 500);
}

// 🎊 Confetti effect
function confettiEffect() {
    const duration = 2 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}


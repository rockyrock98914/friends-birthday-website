// -----------------------------
// PAGE NAVIGATION
// -----------------------------

function showPage(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach((page) => {
        page.classList.remove("active");
    });

    const targetPage = document.getElementById(pageId);

    if (targetPage) {
        targetPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// -----------------------------
// PAGE 2 - YES / NO GAME
// -----------------------------

let noClicks = 0;

const noMessages = [
    "Achha?! Soch le ek baar 😭",
    "NO chhota kyu ho raha hai? 😂",
    "Ab bhi NO?! Ye cheating hai 😒",
    "Last warning madam ji 👀",
    "Bas! NO ka quota khatam 😂"
];

function tryNo() {
    const noBtn = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");
    const reaction = document.getElementById("noReaction");

    noClicks++;

    reaction.textContent =
        noMessages[Math.min(noClicks - 1, noMessages.length - 1)];

    const noScale = Math.max(0.18, 1 - noClicks * 0.16);
    const yesScale = 1 + noClicks * 0.16;

    noBtn.style.transform = `scale(${noScale})`;
    yesBtn.style.transform = `scale(${yesScale})`;

    if (noClicks >= 5) {
        noBtn.style.display = "none";

        reaction.textContent =
            "NO option hi uda diya 😌 Ab batao 😂";

        yesBtn.textContent =
            "YES, TU ACHHA BHAI HAI 😂💗";
    }
}

function acceptYes() {
    createConfetti(80);

    setTimeout(() => {
        showPage("page3");
    }, 650);
}


// -----------------------------
// PAGE 5 - QUIZ
// -----------------------------

const quizQuestions = [
    {
        question: "Hum dono mein zyada samajhdaar kaun hai? 🤔",
        options: [
            "Prachi 😌",
            "Main 😎",
            "Obviously Prachi 😂"
        ],
        reactions: [
            "Correct... ye maanna padega 😂",
            "Confidence toh dekho bhai ka 💀",
            "Bilkul accurate answer 😂💗"
        ]
    },

    {
        question: "Bhai ka main kaam kya hota hai? 😂",
        options: [
            "Pareshan karna",
            "Help karna",
            "Dono 😭"
        ],
        reactions: [
            "Part-time profession 😂",
            "Kabhi kabhi ye bhi kar leta hoon 😌",
            "PERFECT ANSWER! 😂"
        ]
    },

    {
        question: "Birthday ki party ka kya scene hai madam? 👀🎉",
        options: [
            "Khud party dungi 😌🍕",
            "Bhai ko 10 baar zid karni padegi 😂",
            "Party + Shopping dono 😎🛍️"
        ],
        reactions: [
            "YE HUI NA BAAT! 😂🎉 Bhai ne screenshot le liya hai 📸",
            "Mujhe pata hi tha... bina zid ke kuch nahi milne wala 😭😂",
            "OHHH! Party bhi aur shopping bhi?! 😭🔥 Ab ye answer badal nahi sakti 😂"
        ]
    },

    {
        question: "Aur birthday gift ka kya karna hai? 🎁😂",
        options: [
            "Bhai mere liye gift layega 😌",
            "Pehle party, phir gift ki baat 😂",
            "Gift rehne de, bas achha bhai ban 😭"
        ],
        reactions: [
            "Achha ji 😭 Matlab website ke baad bhi kharcha baaki hai 😂",
            "Businesswoman Prachi 📈😂 Ek ek deal alag se hogi!",
            "Ye toh unexpectedly wholesome ho gaya 🥹💗"
        ]
    }
];

let quizIndex = 0;
let quizAnswered = false;

function loadQuizQuestion() {
    quizAnswered = false;

    const question =
        document.getElementById("quizQuestion");

    const options =
        document.getElementById("quizOptions");

    const result =
        document.getElementById("quizResult");

    const nextBtn =
        document.getElementById("quizNextBtn");

    const finishBtn =
        document.getElementById("quizFinishBtn");

    question.textContent =
        quizQuestions[quizIndex].question;

    options.innerHTML = "";
    result.textContent = "";

    nextBtn.classList.add("hidden");
    finishBtn.classList.add("hidden");

    quizQuestions[quizIndex].options.forEach(
        (option, optionIndex) => {

            const button =
                document.createElement("button");

            button.textContent = option;

            button.addEventListener("click", () => {
                answerQuiz(optionIndex);
            });

            options.appendChild(button);
        }
    );
}

function answerQuiz(optionIndex) {
    if (quizAnswered) {
        return;
    }

    quizAnswered = true;

    const result =
        document.getElementById("quizResult");

    result.textContent =
        quizQuestions[quizIndex].reactions[optionIndex];

    const optionButtons =
        document.querySelectorAll("#quizOptions button");

    optionButtons.forEach((button) => {
        button.disabled = true;
        button.style.opacity = "0.65";
    });

    if (quizIndex < quizQuestions.length - 1) {
        document
            .getElementById("quizNextBtn")
            .classList.remove("hidden");
    } else {
        document
            .getElementById("quizFinishBtn")
            .classList.remove("hidden");

        createConfetti(50);
    }
}

function nextQuizQuestion() {
    if (quizIndex < quizQuestions.length - 1) {
        quizIndex++;
        loadQuizQuestion();
    }
}


// -----------------------------
// PAGE 6 - COMPLIMENT MACHINE
// -----------------------------

const compliments = [
    "Certified Samajhdaar Behen 🧠✨",
    "Family ki problem solver 😌",
    "Kabhi strict, par dil ki achhi 😂💗",
    "Bhai ko line par rakhne wali madam 👀",
    "10/10 Sister Rating ⭐",
    "Officially Awesome Behen 👑"
];

let complimentClicks = 0;

function newCompliment() {
    const box =
        document.getElementById("complimentBox");

    const counter =
        document.getElementById("complimentCount");

    const punishmentBtn =
        document.getElementById("punishmentBtn");

    const text =
        compliments[
            complimentClicks % compliments.length
        ];

    box.textContent = text;

    complimentClicks++;

    if (complimentClicks < 4) {
        counter.textContent =
            `${complimentClicks}/4 compliments unlocked`;
    } else {
        counter.textContent =
            "Achievement unlocked! 🏆";

        punishmentBtn.classList.remove("hidden");

        createConfetti(35);
    }
}


// -----------------------------
// PAGE 7 - PUNISHMENTS
// -----------------------------

function openPunishment(type) {
    showPage(type);
}


// -----------------------------
// FINAL PAGE
// -----------------------------

function finalSurprise() {
    showPage("page8");

    setTimeout(() => {
        createConfetti(150);
    }, 300);
}

function celebrateAgain() {
    createConfetti(180);
}


// -----------------------------
// CONFETTI
// -----------------------------

function createConfetti(amount) {
    const container =
        document.getElementById("confetti");

    const colors = [
        "#ff5c9f",
        "#ffd166",
        "#9b5de5",
        "#00bbf9",
        "#ff85b3",
        "#7bdff2"
    ];

    for (let i = 0; i < amount; i++) {

        const piece =
            document.createElement("span");

        piece.className = "confetti-piece";

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[
                Math.floor(Math.random() * colors.length)
            ];

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            (Math.random() * 0.8) + "s";

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 6000);
    }
}


// -----------------------------
// FLOATING BACKGROUND
// -----------------------------

const floatingSymbols = [
    "💗",
    "✨",
    "🎀",
    "⭐",
    "💖",
    "🎈"
];

function createFloatingSymbol() {
    const container =
        document.getElementById("floatingBg");

    const item =
        document.createElement("span");

    item.className = "float-item";

    item.textContent =
        floatingSymbols[
            Math.floor(
                Math.random() * floatingSymbols.length
            )
        ];

    item.style.left =
        Math.random() * 95 + "%";

    item.style.fontSize =
        (18 + Math.random() * 18) + "px";

    item.style.animationDuration =
        (7 + Math.random() * 6) + "s";

    container.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 14000);
}

setInterval(createFloatingSymbol, 800);


// -----------------------------
// INITIAL LOAD
// -----------------------------

document.addEventListener("DOMContentLoaded", () => {
    loadQuizQuestion();

    for (let i = 0; i < 8; i++) {
        setTimeout(createFloatingSymbol, i * 250);
    }
});
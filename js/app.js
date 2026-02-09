let currentLayer = 0;
const totalLayers = 6;

function nextLayer() {
    const current = document.getElementById(`layer-${currentLayer}`);
    current.classList.remove("active");

    currentLayer++;

    if (currentLayer < totalLayers) {
        const next = document.getElementById(`layer-${currentLayer}`);
        next.classList.add("active");
    
        if (currentLayer === 5) {
            startCelebration();
        }
    }
    
}


const suspenseQuestions = [
    "Do you believe moments matter more than words? 🌙",
    "What if I tell you this made me nervous to create? 🤍",
    "Are you feeling a little curious right now? 👀",
    "Just one more question… ready? ✨"
];

let suspenseIndex = 0;


function nextSuspense() {
    const questionEl = document.getElementById("suspense-question");

    if (suspenseIndex < suspenseQuestions.length) {
        questionEl.innerText = suspenseQuestions[suspenseIndex];
        suspenseIndex++;
    } else {
        nextLayer();
    }
}


document.addEventListener("DOMContentLoaded", () => {
    const questionEl = document.getElementById("suspense-question");
    if (questionEl) {
        questionEl.innerText = suspenseQuestions[0];
        suspenseIndex = 1;
    }
});




const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const valentineMessage = document.getElementById("valentine-message");

const noTexts = [
    "Take your time 🙂",
    "मिलने की ख्वाहिश कभी-कभी,\nख़ामोशी में भी होती है 😌",
    "Some moments are better felt slowly 😌",
    "मुस्कुरा देना ही,\nकई जवाबों से बेहतर है 🤍",
    "A little smile is already an answer 🤍",
    "कोई जल्दबाज़ी नहीं,\nकुछ पल अपने आप अच्छे लगते हैं 🌸",
    "No rush, just a simple moment 🌸",
    "Alright… one more look 😄"
];


let noClickCount = 0;

if (noBtn) {
    noBtn.addEventListener("click", () => {
        const x = Math.random() * 200 - 100;
        const y = Math.random() * 100 - 50;

        noBtn.style.transform = `translate(${x}px, ${y}px)`;
        noBtn.innerText = noTexts[noClickCount % noTexts.length];
        noClickCount++;
    });
}

if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        valentineMessage.innerText =
            "She said YES 🥹❤️\nYou just made me the happiest guy alive 😌";
        yesBtn.style.display = "none";
        noBtn.style.display = "none";

        setTimeout(() => {
            nextLayer();
        }, 2000);
    });
}


function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 16 + Math.random() * 20 + "px";

    document.getElementById("hearts-container").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

function startCelebration() {
    for (let i = 0; i < 40; i++) {
        setTimeout(createHeart, i * 150);
    }
}

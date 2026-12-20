const start = document.getElementById("start");

const intro = document.getElementById("intro");
const garden = document.getElementById("garden");
const letter = document.getElementById("letter");

const flowers = document.getElementById("flowers");

const letterButton = document.getElementById("letterButton");
const backButton = document.getElementById("backButton");

// YOUR SPECIAL DATE
const startDate = new Date(2026, 8, 6, 0, 0, 0);

let started = false;

// FLOWER TYPES
const flowerTypes = [
    "❤️",
    "🩷",
    "💗",
    "🧡",
    "💛",
    "🌸",
    "🌺",
    "🌷"
];


// START GIFT
start.addEventListener("click", () => {

    if (started) return;

    started = true;

    intro.classList.add("hidden");

    garden.classList.remove("hidden");

    createHeartTree();

    updateTimer();

    setInterval(updateTimer, 1000);

    setInterval(createPetal, 500);

});


// CREATE HEART-SHAPED TREE CANOPY
function createHeartTree() {

    const total = 450;

    for (let i = 0; i < total; i++) {

        let x, y;

        do {

            x = Math.random() * 2.6 - 1.3;
            y = Math.random() * 2.6 - 1.3;

        } while (
            Math.pow(x * x + y * y - 1, 3)
            - x * x * y * y * y > 0
        );

        const flower = document.createElement("span");

        flower.className = "flower";

        flower.textContent =
            flowerTypes[
                Math.floor(Math.random() * flowerTypes.length)
            ];

        flower.style.left =
            (50 + x * 38) + "%";

        flower.style.top =
            (48 - y * 38) + "%";

        flower.style.fontSize =
            (10 + Math.random() * 10) + "px";

        flower.style.animationDelay =
            (Math.random() * 4) + "s";

        flowers.appendChild(flower);

    }

}


// LIVE RELATIONSHIP COUNTER
function updateTimer() {

    const now = new Date();

    let difference = now - startDate;

    if (difference < 0) difference = 0;

    const days = Math.floor(difference / 86400000);

    const hours = Math.floor(difference / 3600000) % 24;

    const minutes = Math.floor(difference / 60000) % 60;

    const seconds = Math.floor(difference / 1000) % 60;

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;

    document.getElementById("minutes").textContent = minutes;

    document.getElementById("seconds").textContent = seconds;

}


// OPEN LETTER
letterButton.addEventListener("click", () => {

    garden.classList.add("hidden");

    letter.classList.remove("hidden");

});


// BACK TO GARDEN
backButton.addEventListener("click", () => {

    letter.classList.add("hidden");

    garden.classList.remove("hidden");

});


// FALLING PETALS
function createPetal() {

    if (garden.classList.contains("hidden")) return;

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.textContent =
        flowerTypes[
            Math.floor(Math.random() * flowerTypes.length)
        ];

    petal.style.left = Math.random() * 100 + "%";

    petal.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    petal.style.fontSize =
        (10 + Math.random() * 12) + "px";

    garden.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 10000);

}
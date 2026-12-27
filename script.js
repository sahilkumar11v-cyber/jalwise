
"use strict";

/* =================================
   JALWISE INTERACTIVE ENGINE
================================= */

const modal = document.getElementById("feature-modal");
const modalTitle = document.getElementById("modal-title");
const content = document.getElementById("modal-content");
const closeModal = document.getElementById("close-modal");

const STORAGE_KEY = "jalwise_savings_v1";

let savings = 0;

try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (Number.isFinite(saved) && saved >= 0) {
        savings = saved;
    }
} catch (error) {
    console.warn("Local storage unavailable.");
}

/* MODAL ENGINE */

function openFeature(feature) {

    const features = {
        calculator: renderCalculator,
        quiz: renderQuiz,
        tracker: renderTracker,
        solutions: renderSolutions,
        cycle: renderCycle
    };

    if (!features[feature]) return;

    features[feature]();

    if (!modal.open) {
        modal.showModal();
    }

    document.body.style.overflow = "hidden";
}

document.querySelectorAll("[data-feature]")
    .forEach(card => {

        card.addEventListener("click", () => {
            openFeature(card.dataset.feature);
        });

    });

closeModal.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", event => {

    if (event.target !== modal) return;

    const rect = modal.getBoundingClientRect();

    if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
    ) {
        modal.close();
    }

});

modal.addEventListener("close", () => {
    document.body.style.overflow = "";
    content.innerHTML = "";
});

/* =================================
   FEATURE 1: WATER CALCULATOR
================================= */

function renderCalculator() {

    modalTitle.textContent = "Water Calculator";

    content.innerHTML = `
        <div class="tool-panel">

            <p>Estimate your personal daily water usage.</p>

            <label for="shower">
                Shower duration:
                <strong id="shower-value">10 min</strong>
            </label>

            <input id="shower" type="range"
                   min="0" max="30" value="10">

            <label for="brushing">
                Brushing water:
                <strong id="brush-value">5 L</strong>
            </label>

            <input id="brushing" type="range"
                   min="0" max="30" value="5">

            <label for="flush">
                Toilet flushes per day:
                <strong id="flush-value">4</strong>
            </label>

            <input id="flush" type="range"
                   min="0" max="15" value="4">

            <label for="other">
                Other daily water usage:
                <strong id="other-value">30 L</strong>
            </label>

            <input id="other" type="range"
                   min="0" max="150" value="30">

            <div class="result-box"
                 aria-live="polite">

                <p>Estimated daily consumption</p>
                <strong id="water-result">0 L</strong>
                <p id="yearly-result"></p>

            </div>

            <small>
                Assumptions: shower 9 L/min,
                toilet 6 L/flush. Actual usage varies.
            </small>

            <button class="secondary-btn"
                    id="reset-calculator">
                Reset Calculator
            </button>

        </div>
    `;

    const shower = document.getElementById("shower");
    const brush = document.getElementById("brushing");
    const flush = document.getElementById("flush");
    const other = document.getElementById("other");

    function calculate() {

        const total =
            Number(shower.value) * 9 +
            Number(brush.value) +
            Number(flush.value) * 6 +
            Number(other.value);

        document.getElementById("shower-value")
            .textContent = shower.value + " min";

        document.getElementById("brush-value")
            .textContent = brush.value + " L";

        document.getElementById("flush-value")
            .textContent = flush.value;

        document.getElementById("other-value")
            .textContent = other.value + " L";

        document.getElementById("water-result")
            .textContent = total + " L";

        document.getElementById("yearly-result")
            .textContent =
                (total * 365).toLocaleString("en-IN") +
                " litres per year";
    }

    [shower, brush, flush, other].forEach(input => {
        input.addEventListener("input", calculate);
    });

    document.getElementById("reset-calculator")
        .addEventListener("click", () => {

            shower.value = 10;
            brush.value = 5;
            flush.value = 4;
            other.value = 30;

            calculate();
        });

    calculate();
}

/* =================================
   FEATURE 2: KNOWLEDGE QUIZ
================================= */

const questions = [

    {
        question: "Approximately how much of Earth's water is freshwater?",
        options: ["25%", "2.5%", "50%", "75%"],
        answer: 1,
        explanation: "Only about 2.5% of Earth's water is freshwater."
    },

    {
        question: "Which action helps conserve water?",
        options: [
            "Leaving taps running",
            "Ignoring leaks",
            "Rainwater harvesting",
            "Overwatering plants"
        ],
        answer: 2,
        explanation: "Rainwater harvesting collects water for later use."
    },

    {
        question: "Which irrigation method delivers water directly near plant roots?",
        options: [
            "Flood irrigation",
            "Drip irrigation",
            "Canal overflow",
            "None of these"
        ],
        answer: 1,
        explanation: "Drip irrigation can reduce unnecessary water loss."
    },

    {
        question: "What converts liquid water into water vapour?",
        options: [
            "Condensation",
            "Freezing",
            "Precipitation",
            "Evaporation"
        ],
        answer: 3,
        explanation: "Evaporation converts liquid water into vapour."
    },

    {
        question: "Which is a sustainable household practice?",
        options: [
            "Repairing leaking taps",
            "Washing roads daily",
            "Keeping showers running",
            "Wasting drinking water"
        ],
        answer: 0,
        explanation: "Repairing leaks prevents avoidable water wastage."
    }

];


/* EXTENDED QUIZ QUESTION BANK */

questions.push(

    {
        question: "When is World Water Day celebrated?",
        options: [
            "5 June",
            "22 March",
            "22 April",
            "16 September"
        ],
        answer: 1,
        explanation: "World Water Day is celebrated on 22 March every year."
    },

    {
        question: "Which practice reduces evaporation from garden soil?",
        options: [
            "Removing vegetation",
            "Frequent digging",
            "Mulching",
            "Removing organic matter"
        ],
        answer: 2,
        explanation: "Mulching covers the soil and reduces moisture loss through evaporation."
    },

    {
        question: "What is water stored beneath Earth's surface called?",
        options: [
            "Groundwater",
            "Surface runoff",
            "Seawater",
            "Atmospheric water"
        ],
        answer: 0,
        explanation: "Groundwater is water stored beneath Earth's surface in soil and rock formations."
    },

    {
        question: "Which practice saves water while washing clothes?",
        options: [
            "Running empty cycles",
            "Using extra rinse cycles unnecessarily",
            "Washing every item separately",
            "Running the machine with a full load"
        ],
        answer: 3,
        explanation: "Washing full loads generally reduces water consumption per item."
    },

    {
        question: "A leaking tap wastes 2 litres every hour. How much water is wasted in one day?",
        options: [
            "24 litres",
            "48 litres",
            "36 litres",
            "12 litres"
        ],
        answer: 1,
        explanation: "2 litres per hour multiplied by 24 hours equals 48 litres per day."
    }

);

function renderQuiz() {

    modalTitle.textContent = "Knowledge Quiz";

    let index = 0;
    let score = 0;

    function showQuestion() {

        if (index >= questions.length) {

            content.innerHTML = `
                <div class="tool-panel">

                    <div class="result-box">
                        <p>Quiz Completed!</p>
                        <strong>${score}/${questions.length}</strong>
                        <p>${Math.round(score / questions.length * 100)}% Accuracy</p>
                    </div>

                    <button class="action-btn"
                            id="restart-quiz">
                        Play Again
                    </button>

                </div>
            `;

            document.getElementById("restart-quiz")
                .addEventListener("click", renderQuiz);

            return;
        }

        const q = questions[index];

        content.innerHTML = `
            <div class="tool-panel">

                <p class="eyebrow">
                    QUESTION ${index + 1} OF ${questions.length}
                </p>

                <progress
                    value="${index}"
                    max="${questions.length}"
                    style="width:100%;accent-color:#FFD60A">
                </progress>

                <h3>${q.question}</h3>

                ${q.options.map((option, i) => `
                    <button class="quiz-option"
                            data-answer="${i}">
                        ${option}
                    </button>
                `).join("")}

                <p id="quiz-feedback"
                   aria-live="polite"></p>

                <button class="action-btn"
                        id="next-question"
                        hidden>
                    Continue →
                </button>

            </div>
        `;

        const buttons =
            content.querySelectorAll("[data-answer]");

        buttons.forEach(button => {

            button.addEventListener("click", () => {

                const selected = Number(button.dataset.answer);

                buttons.forEach(btn => {
                    btn.disabled = true;
                });

                buttons[q.answer].style.borderColor = "#65E6A5";

                if (selected === q.answer) {

                    score++;
                    button.style.background = "#17634F";

                } else {

                    button.style.background = "#843B3B";
                }

                document.getElementById("quiz-feedback")
                    .textContent =
                        (selected === q.answer
                            ? "Correct! "
                            : "Incorrect. ") +
                        q.explanation;

                document.getElementById("next-question")
                    .hidden = false;

            });

        });

        document.getElementById("next-question")
            .addEventListener("click", () => {
                index++;
                showQuestion();
            });
    }

    showQuestion();
}

/* =================================
   FEATURE 3: WATER SAVING TRACKER
================================= */

function updateSavings() {

    document.getElementById("saved-water")
        .textContent =
            savings.toLocaleString("en-IN") + " L";
}

function saveSavings() {

    updateSavings();

    try {

        localStorage.setItem(
            STORAGE_KEY,
            String(savings)
        );

        return true;

    } catch (error) {

        return false;
    }
}

function renderTracker() {

    modalTitle.textContent = "Water Saving Tracker";

    content.innerHTML = `
        <div class="tool-panel">

            <div class="result-box">
                <p>Total recorded savings</p>
                <strong id="tracker-total">
                    ${savings.toLocaleString("en-IN")} L
                </strong>
            </div>

            <form id="saving-form"
                  class="tool-panel">

                <label for="saving-amount">
                    Water saved today (litres)
                </label>

                <input id="saving-amount"
                       type="number"
                       min="1"
                       max="100000"
                       step="1"
                       required
                       placeholder="Example: 20">

                <button class="action-btn"
                        type="submit">
                    Record Savings
                </button>

            </form>

            <p id="saving-message"
               aria-live="polite"></p>

            <button class="secondary-btn"
                    id="reset-savings">
                Reset Records
            </button>

            <small>
                Records are stored in this browser.
                Values are manually reported estimates.
            </small>

        </div>
    `;

    document.getElementById("saving-form")
        .addEventListener("submit", event => {

            event.preventDefault();

            const input =
                document.getElementById("saving-amount");

            const amount = Number(input.value);

            if (
                !Number.isInteger(amount) ||
                amount < 1 ||
                amount > 100000
            ) return;

            if (!Number.isSafeInteger(savings + amount)) {
                return;
            }

            savings += amount;

            const persisted = saveSavings();

            document.getElementById("tracker-total")
                .textContent =
                    savings.toLocaleString("en-IN") + " L";

            document.getElementById("saving-message")
                .textContent = persisted
                    ? "Savings recorded successfully!"
                    : "Recorded for this session only.";

            input.value = "";
        });

    document.getElementById("reset-savings")
        .addEventListener("click", () => {

            if (!confirm("Reset all water-saving records?")) {
                return;
            }

            savings = 0;
            saveSavings();
            renderTracker();

        });
}

/* =================================
   FEATURE 4: INTERACTIVE SLIDES
================================= */

const solutions = [

    {
        icon: "🌧️",
        title: "Rainwater Harvesting",
        text: "Collect rooftop rainwater in tanks for suitable non-drinking uses, or use properly designed recharge systems.",
        action: "Install a rainwater collection system."
    },

    {
        icon: "🌱",
        title: "Drip Irrigation",
        text: "Deliver controlled amounts of water near plant roots instead of flooding the entire field.",
        action: "Use efficient irrigation methods."
    },

    {
        icon: "🚰",
        title: "Fix Water Leaks",
        text: "Inspect taps, pipes and tanks regularly to prevent unnecessary water loss.",
        action: "Check household taps today."
    },

    {
        icon: "♻️",
        title: "Reuse Water",
        text: "Safely reuse suitable household water for approved non-drinking purposes.",
        action: "Identify safe water reuse opportunities."
    },

    {
        icon: "🌳",
        title: "Protect Watersheds",
        text: "Protect vegetation and natural water bodies to support groundwater recharge and reduce erosion.",
        action: "Participate in local conservation."
    }

];

function renderSolutions() {

    modalTitle.textContent = "Explore Solutions";

    renderSlides(solutions);
}

function renderSlides(slides) {

    let current = 0;

    content.innerHTML = `
        <div class="slide-panel"
             id="slide-panel"
             aria-live="polite"></div>

        <div class="slide-controls">

            <button class="secondary-btn"
                    id="prev-slide">
                ← Prev
            </button>

            <span id="slide-count"></span>

            <button class="action-btn"
                    id="next-slide">
                Next →
            </button>

        </div>

        <p style="text-align:center;
                  margin-top:15px;
                  color:var(--muted);
                  font-size:.8rem">
            Swipe or use arrow keys to explore.
        </p>
    `;

    const panel = document.getElementById("slide-panel");

    function display() {

        const slide = slides[current];

        panel.innerHTML = `
            <div style="font-size:55px">
                ${slide.icon}
            </div>

            <h3 style="margin:10px 0">
                ${slide.title}
            </h3>

            <p style="color:var(--muted)">
                ${slide.text}
            </p>

            <p style="color:var(--yellow);
                      margin-top:18px">
                ${slide.action}
            </p>
        `;

        document.getElementById("slide-count")
            .textContent =
                (current + 1) + " / " + slides.length;

        document.getElementById("prev-slide")
            .disabled = current === 0;

        document.getElementById("next-slide")
            .disabled = current === slides.length - 1;
    }

    function move(direction) {

        current = Math.max(
            0,
            Math.min(slides.length - 1, current + direction)
        );

        display();
    }

    document.getElementById("prev-slide")
        .addEventListener("click", () => move(-1));

    document.getElementById("next-slide")
        .addEventListener("click", () => move(1));

    content.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {
            move(1);
        }

        if (event.key === "ArrowLeft") {
            move(-1);
        }

    }, { signal: getSlideSignal() });

    let startX = 0;
    let startY = 0;

    panel.addEventListener("touchstart", event => {

        startX = event.changedTouches[0].clientX;
        startY = event.changedTouches[0].clientY;

    }, { passive: true });

    panel.addEventListener("touchend", event => {

        const dx =
            event.changedTouches[0].clientX - startX;

        const dy =
            event.changedTouches[0].clientY - startY;

        if (Math.abs(dx) > 50 &&
            Math.abs(dx) > Math.abs(dy)) {

            move(dx < 0 ? 1 : -1);
        }

    }, { passive: true });

    display();
}

let slideController;

function getSlideSignal() {

    if (slideController) {
        slideController.abort();
    }

    slideController = new AbortController();

    return slideController.signal;
}

modal.addEventListener("close", () => {

    if (slideController) {
        slideController.abort();
    }

});

/* =================================
   FEATURE 5: WATER CYCLE
================================= */

function renderCycle() {

    modalTitle.textContent = "Interactive Water Cycle";

    const stages = [

        {
            title: "Evaporation",
            description: "Solar energy converts liquid water into water vapour."
        },

        {
            title: "Condensation",
            description: "Water vapour cools and forms tiny droplets in clouds."
        },

        {
            title: "Precipitation",
            description: "Water returns to Earth as rain, snow or hail."
        },

        {
            title: "Collection",
            description: "Water collects in rivers, lakes, oceans and underground."
        }

    ];

    content.innerHTML = `
        <div class="tool-panel">

            <svg viewBox="0 0 360 240"
                 width="100%"
                 role="img"
                 aria-label="Water cycle diagram"
                 style="background:#062E35;
                        border-radius:20px">

                <circle cx="285" cy="45"
                        r="25" fill="#FFD60A"/>

                <path d="M0 180 L100 75
                         L200 180 L270 110
                         L360 180 V240 H0Z"
                      fill="#22756D"/>

                <path d="M0 190 Q90 165 180 195
                         T360 190 V240 H0Z"
                      fill="#1596B5"/>

                <g fill="#D5EEEC">
                    <circle cx="125" cy="50" r="22"/>
                    <circle cx="150" cy="40" r="28"/>
                    <circle cx="178" cy="52" r="22"/>
                    <rect x="120" y="50"
                          width="65" height="20"
                          rx="10"/>
                </g>

                <g id="cycle-0"
                   stroke="#FFD60A"
                   stroke-width="4"
                   stroke-dasharray="7 6"
                   fill="none">

                    <path d="M285 180 Q325 110 200 60"/>

                </g>

                <g id="cycle-1"
                   stroke="#FFD60A"
                   stroke-width="4"
                   fill="none">

                    <ellipse cx="150" cy="50"
                             rx="52" ry="35"/>

                </g>

                <g id="cycle-2"
                   stroke="#FFD60A"
                   stroke-width="4"
                   stroke-dasharray="7 6">

                    <path d="M115 85 L95 145"/>
                    <path d="M150 85 L130 145"/>
       

                    <path d="M185 85 L165 145"/>

                </g>

                <g id="cycle-3"
                   stroke="#FFD60A"
                   stroke-width="4"
                   fill="none">

                    <path d="M30 210 Q90 190 150 210
                             T330 210"/>

                </g>

            </svg>

            <div id="cycle-description"
                 class="result-box"
                 aria-live="polite"></div>

            <div class="slide-controls">
                <button class="secondary-btn"
                        id="cycle-prev">
                    ← Prev
                </button>

                <span id="cycle-count"></span>

                <button class="action-btn"
                        id="cycle-next">
                    Next →
                </button>
            </div>

        </div>
    `;

    let stage = 0;

    function showStage() {

        stages.forEach((item, index) => {

            document.getElementById("cycle-" + index)
                .style.opacity =
                    index === stage ? "1" : ".12";

        });

        document.getElementById("cycle-description")
            .innerHTML = `
                <h3 style="color:var(--yellow)">
                    ${stages[stage].title}
                </h3>

                <p>${stages[stage].description}</p>
            `;

        document.getElementById("cycle-count")
            .textContent = (stage + 1) + " / 4";
    }

    document.getElementById("cycle-next")
        .addEventListener("click", () => {

            stage = (stage + 1) % stages.length;
            showStage();

        });

    document.getElementById("cycle-prev")
        .addEventListener("click", () => {

            stage =
                (stage - 1 + stages.length) % stages.length;

            showStage();

        });

    showStage();
}

/* INITIALIZATION */

updateSavings();

console.info("JalWise interactive engine initialized.");


/* =================================
   FEATURE 6: FEEDBACK SYSTEM
================================= */

(function initializeFeedback() {

    const form = document.getElementById("feedback-form");

    if (!form) return;

    const stars = form.querySelectorAll("[data-rating]");
    const ratingLabel = document.getElementById("rating-label");
    const nameInput = document.getElementById("feedback-name");
    const category = document.getElementById("feedback-category");
    const message = document.getElementById("feedback-message");
    const counter = document.getElementById("feedback-counter");
    const status = document.getElementById("feedback-status");

    const feedbackKey = "jalwise_feedback_v1";

    let rating = 0;

    const labels = [
        "Select your rating",
        "Poor",
        "Fair",
        "Good",
        "Very Good",
        "Excellent"
    ];

    function updateRating(value) {

        rating = value;

        stars.forEach(star => {

            const number = Number(star.dataset.rating);

            star.classList.toggle(
                "active",
                number <= rating
            );

            star.setAttribute(
                "aria-pressed",
                String(number === rating)
            );

        });

        ratingLabel.textContent = labels[rating];
    }

    stars.forEach(star => {

        star.addEventListener("click", () => {

            updateRating(Number(star.dataset.rating));

            status.textContent = "";

        });

    });

    message.addEventListener("input", () => {

        counter.textContent =
            message.value.length + " / 1000 characters";

    });

    form.addEventListener("submit", event => {

        event.preventDefault();

        const feedback = message.value.trim();

        if (rating < 1 || rating > 5) {

            status.textContent =
                "Please select a star rating.";

            stars[0].focus();

            return;
        }

        if (!feedback || feedback.length > 1000) {

            status.textContent =
                "Please enter valid feedback.";

            message.focus();

            return;
        }

        const record = {

            name: nameInput.value.trim().slice(0, 80)
                || "Anonymous",

            rating: rating,

            category: category.value,

            message: feedback,

            submittedAt: new Date().toISOString()

        };

        try {

            const stored = JSON.parse(
                localStorage.getItem(feedbackKey) || "[]"
            );

            const records =
                Array.isArray(stored) ? stored : [];

            records.push(record);

            localStorage.setItem(
                feedbackKey,
                JSON.stringify(records.slice(-100))
            );

            form.reset();

            updateRating(0);

            counter.textContent = "0 / 1000 characters";

            status.textContent =
                "Thank you! Your feedback has been saved on this device.";

        } catch (error) {

            status.textContent =
                "Unable to save feedback. Please try again.";

        }

    });

    console.info("JalWise feedback system initialized.");

})();


/* =================================
   AQUABOT SMART WATER GUARDIAN
================================= */

(function initializeAquaBot() {

    if (document.getElementById("aquabot")) return;

    const tips = [

        "Good habits begin at home! Close the tap whenever you are brushing your teeth.",

        "Keep your showers short to reduce daily water consumption.",

        "A dripping tap wastes water continuously. Check and repair household leaks.",

        "Wash your vehicle using a bucket instead of leaving a hose running.",

        "Collect rainwater for suitable non-drinking purposes such as gardening.",

        "Run your washing machine with a full load or select the correct water level.",

        "Water your plants early in the morning or in the evening to reduce evaporation.",

        "Sweep outdoor areas instead of cleaning them with a running hose.",

        "Use drip irrigation to deliver water directly near plant roots.",

        "Keep drinking water in a covered container instead of running the tap until it becomes cool.",

        "Check overhead water tanks regularly and prevent unnecessary overflow.",

        "Encourage your friends and family to adopt one new water-saving habit today."

    ];

    const answers = {

        home: "At home, reduce shower duration, repair leaks, close unused taps and wash clothes in full loads.",

        school: "At school or college, report leaking taps, close taps properly and encourage students to avoid wasting drinking water.",

        farming: "Farmers can reduce water wastage through drip irrigation, mulching and suitable irrigation schedules.",

        rain: "Collect rooftop rainwater in a covered storage system for appropriate non-drinking uses.",

        waste: "Avoid overflowing tanks, unnecessary flushing, unattended taps and washing roads with running water."

    };

    const bot = document.createElement("aside");

    bot.id = "aquabot";

    bot.setAttribute(
        "aria-label",
        "AquaBot water conservation assistant"
    );

    bot.innerHTML = `

        <div id="aquabot-panel" hidden>

            <div class="bot-header">

                <span class="bot-avatar">🤖</span>

                <div>
                    <h3>AquaBot</h3>
                    <span class="bot-online">
                        ● Your Water Guardian
                    </span>
                </div>

                <button id="bot-close"
                        aria-label="Minimize AquaBot">
                    ✕
                </button>

            </div>

            <div id="bot-message"
                 aria-live="polite">
                Hello! I am AquaBot.
                Together, we can save water
                and protect our planet.
            </div>

            <div class="bot-options">

                <button data-topic="home">
                    🏠 At Home
                </button>

                <button data-topic="school">
                    🎓 At College
                </button>

                <button data-topic="farming">
                    🌱 Farming
                </button>

                <button data-topic="rain">
                    🌧️ Rainwater
                </button>

                <button data-topic="waste">
                    🚰 Avoid Wastage
                </button>

            </div>

            <button id="bot-next"
                    class="action-btn">
                Next Smart Tip →
            </button>

            <button id="bot-auto"
                    aria-pressed="true">
                Pause automatic tips
            </button>

            <a class="bot-source"
               href="https://www.epa.gov/watersense/start-saving"
               target="_blank"
               rel="noopener noreferrer">
                Water conservation resources
            </a>

        </div>

        <button id="aquabot-launcher"
                aria-label="Open AquaBot"
                aria-controls="aquabot-panel"
                aria-expanded="false">
            🤖
        </button>

    `;

    document.body.appendChild(bot);

    const panel =
        document.getElementById("aquabot-panel");

    const launcher =
        document.getElementById("aquabot-launcher");

    const message =
        document.getElementById("bot-message");

    const autoButton =
        document.getElementById("bot-auto");

    let tipIndex = 0;
    let automatic = true;
    let dismissed = false;
    let lastInteraction = 0;

    function openBot() {

        panel.hidden = false;

        launcher.setAttribute(
            "aria-expanded", "true"
        );
    }

    function closeBot() {

        panel.hidden = true;

        launcher.setAttribute(
            "aria-expanded", "false"
        );

        dismissed = true;
    }

    function showTip() {

        message.textContent =
            "💡 " + tips[tipIndex];

        tipIndex =
            (tipIndex + 1) % tips.length;
    }

    launcher.addEventListener("click", () => {

        if (panel.hidden) {

            dismissed = false;
            openBot();

        } else {

            closeBot();

        }

        lastInteraction = Date.now();
    });

    document.getElementById("bot-close")
        .addEventListener("click", closeBot);

    document.getElementById("bot-next")
        .addEventListener("click", () => {

            showTip();

            lastInteraction = Date.now();

        });

    bot.querySelectorAll("[data-topic]")
        .forEach(button => {

            button.addEventListener("click", () => {

                message.textContent =
                    answers[button.dataset.topic];

                lastInteraction = Date.now();

            });

        });

    autoButton.addEventListener("click", () => {

        automatic = !automatic;

        autoButton.textContent = automatic
            ? "Pause automatic tips"
            : "Resume automatic tips";

        autoButton.setAttribute(
            "aria-pressed",
            String(automatic)
        );

    });

    bot.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeBot();
            launcher.focus();

        }

    });

    function canShowAutomatically() {

        return automatic &&
            !dismissed &&
            !document.hidden &&
            !document.querySelector("dialog[open]") &&
            !document.activeElement?.closest(
                "form, #aquabot"
            ) &&
            Date.now() - lastInteraction > 30000;

    }

    /* AUTOMATIC WELCOME */

    setTimeout(() => {

        if (canShowAutomatically()) {

            openBot();

        }

    }, 5000);

    /* AUTOMATIC WATER-SAVING TIPS */

    setInterval(() => {

        if (canShowAutomatically()) {

            showTip();
            openBot();

        }

    }, 30000);

    console.info("AquaBot initialized successfully.");

})();


/* AQUABOT MOBILE AUTO-MINIMIZE */

(function () {

    const panel =
        document.getElementById("aquabot-panel");

    const launcher =
        document.getElementById("aquabot-launcher");

    if (!panel || !launcher) return;

    let timer;

    function scheduleMinimize() {

        clearTimeout(timer);

        if (window.innerWidth > 600 || panel.hidden)
            return;

        timer = setTimeout(() => {

            if (panel.contains(document.activeElement))
                return;

            panel.hidden = true;

            launcher.setAttribute(
                "aria-expanded", "false"
            );

        }, 7000);
    }

    const observer = new MutationObserver(
        scheduleMinimize
    );

    observer.observe(panel, {
        attributes: true,
        attributeFilter: ["hidden"]
    });

    panel.addEventListener("pointerdown", () => {
        clearTimeout(timer);
    });

})();


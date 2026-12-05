// HAMDEX TYPING PRO

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(page).classList.add("active");
}

// TYPING TEST
const paragraphs = [
    "Learning to type faster requires patience and regular practice.",
    "Technology makes communication easier and helps people learn new skills.",
    "Practice every day to improve your typing speed and accuracy.",
    "A good typist focuses on accuracy before trying to type faster."
];

let timer;
let timeLeft = 30;
let startTime;
let testRunning = false;

function startTest() {
    clearInterval(timer);

    timeLeft = Number(document.getElementById("duration").value);
    document.getElementById("timer").textContent = "Time: " + timeLeft;
    document.getElementById("testText").textContent =
        paragraphs[Math.floor(Math.random() * paragraphs.length)];

    const input = document.getElementById("typingInput");
    input.value = "";
    input.disabled = false;
    input.focus();

    testRunning = true;
    startTime = Date.now();

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = "Time: " + timeLeft;

        updateStats();

        if (timeLeft <= 0) finishTest();
    }, 1000);

    document.getElementById("result").textContent = "";
}

function updateStats() {
    if (!testRunning) return;

    const typed = document.getElementById("typingInput").value;
    const elapsed = Math.max(1, (Date.now() - startTime) / 60000);
    const words = typed.trim() ? typed.trim().split(/\s+/).length : 0;
    const wpm = Math.round(words / elapsed);

    const target = document.getElementById("testText").textContent;
    let correct = 0;

    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === target[i]) correct++;
    }

    const accuracy = typed.length
        ? Math.round(correct / typed.length * 100)
        : 100;

    document.getElementById("wpm").textContent = wpm;
    document.getElementById("accuracy").textContent = accuracy + "%";
}

document.getElementById("typingInput").addEventListener("input", updateStats);

function finishTest() {
    clearInterval(timer);
    testRunning = false;

    const input = document.getElementById("typingInput");
    input.disabled = true;

    const wpm = Number(document.getElementById("wpm").textContent);
    let best = Number(localStorage.getItem("hamdexBest") || 0);

    if (wpm > best) {
        best = wpm;
        localStorage.setItem("hamdexBest", best);
    }

    document.getElementById("bestWpm").textContent = best;
    document.getElementById("result").textContent =
        "Test finished! Your speed: " + wpm + " WPM";
}

function resetTest() {
    clearInterval(timer);
    testRunning = false;
    document.getElementById("typingInput").value = "";
    document.getElementById("typingInput").disabled = true;
    document.getElementById("wpm").textContent = "0";
    document.getElementById("accuracy").textContent = "100%";
    document.getElementById("timer").textContent =
        "Time: " + document.getElementById("duration").value;
    document.getElementById("result").textContent = "";
}

// TYPING LESSONS
const lessons = [
    { title: "Lesson 1: Home Row", text: "asdf jkl; asdf jkl;" },
    { title: "Lesson 2: Left Hand", text: "asdf asdf fdsa fdsa" },
    { title: "Lesson 3: Right Hand", text: "jkl; jkl; ;lkj ;lkj" },
    { title: "Lesson 4: Upper Row", text: "qwer uiop qwer uiop" },
    { title: "Lesson 5: Bottom Row", text: "zxcv nm,. zxcv nm,." },
    { title: "Lesson 6: Simple Words", text: "cat dog sun book tree" },
    { title: "Lesson 7: Sentences", text: "I practice typing every day." },
    { title: "Lesson 8: Numbers", text: "12345 67890 12345" },
    { title: "Lesson 9: Capital Letters", text: "HELLO WORLD GOOD DAY" },
    { title: "Lesson 10: Final Practice", text: "Practice makes typing easier and faster." }
];

let currentLesson = 0;
let completed = JSON.parse(localStorage.getItem("hamdexLessons") || "[]");

function loadLessons() {
    const list = document.getElementById("lessonList");
    list.innerHTML = "";

    lessons.forEach((lesson, index) => {
        const button = document.createElement("button");
        button.textContent = lesson.title + (completed.includes(index) ? " ✓" : "");
        button.onclick = () => selectLesson(index);
        list.appendChild(button);
    });

    document.getElementById("completedLessons").textContent = completed.length;
}

function selectLesson(index) {
    currentLesson = index;
    document.getElementById("lessonTitle").textContent = lessons[index].title;
    document.getElementById("lessonDescription").textContent =
        "Type the following text accurately:";
    document.getElementById("lessonTarget").textContent = lessons[index].text;
    document.getElementById("lessonInput").value = "";
    document.getElementById("lessonResult").textContent = "";
}

function checkLesson() {
    const typed = document.getElementById("lessonInput").value.trim();
    const target = lessons[currentLesson].text;

    if (typed === target) {
        if (!completed.includes(currentLesson)) {
            completed.push(currentLesson);
            localStorage.setItem("hamdexLessons", JSON.stringify(completed));
        }

        document.getElementById("lessonResult").textContent =
            "Excellent! Lesson completed!";
        loadLessons();
    } else {
        document.getElementById("lessonResult").textContent =
            "Keep practising. Check your typing and try again!";
    }
}

// PRACTICE
const exercises = {
    easy: [
        "I like to learn new things.",
        "The sun is bright today.",
        "I practice typing every day."
    ],
    medium: [
        "Learning new skills requires patience and regular practice.",
        "Typing accurately is more important than typing quickly.",
        "Technology helps students discover useful information."
    ],
    hard: [
        "Consistent practice improves accuracy, confidence, and typing speed.",
        "Successful learners develop good habits through daily dedication."
    ]
};

function newPractice() {
    const level = document.getElementById("practiceLevel").value;
    const options = exercises[level];
    const text = options[Math.floor(Math.random() * options.length)];

    document.getElementById("practiceText").textContent = text;
    document.getElementById("practiceInput").value = "";
    document.getElementById("practiceResult").textContent = "";
}

document.getElementById("practiceInput").addEventListener("input", function () {
    const target = document.getElementById("practiceText").textContent;
    const typed = this.value;

    if (typed === target) {
        document.getElementById("practiceResult").textContent =
            "Perfect! Exercise completed!";
    } else {
        document.getElementById("practiceResult").textContent =
            "Keep going!";
    }
});

// LOAD SAVED PROGRESS
document.getElementById("bestWpm").textContent =
    localStorage.getItem("hamdexBest") || 0;

loadLessons();
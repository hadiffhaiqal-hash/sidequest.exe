
let clicks = 0;
let braincells = 2;

function randomiseVibe() {
    const vibes = [
        "💀 cooked",
        "🗿 locked in",
        "🤡 delusional",
        "🛌 eepy",
        "🔥 redemption arc",
        "😭 it's so over",
        "😎 we're so back",
        "🧠 clinically online",
        "📉 washed"
    ];

    const randomIndex = Math.floor(Math.random() * vibes.length);

    document.getElementById("status").textContent = vibes[randomIndex];
    unlockAchievement("vibe_change");
}

function doNotClick() {
    clicks++;
    unlockAchievement("forbidden_button");

    if (clicks >= 5) {
        unlockAchievement("five_clicks");
    }
    braincells = Math.max(0, braincells - 1);

    const messages = [
        "bro.",
        "i literally said do not click.",
        "unemployment final boss.",
        "achievement unlocked: unable to follow instructions.",
        "please consider employment.",
        "bro is farming negative aura."
    ];

    const index = Math.min(clicks - 1, messages.length - 1);

    document.getElementById("message").textContent = messages[index];

    document.getElementById("braincells").textContent =
        braincells + " remaining";
}

function cursedMode() {
    document.body.classList.toggle("cursed");

    unlockAchievement("cursed_mode");
}

// FAKE SYSTEM BOOT

const bootMessages = [
    "sidequest.exe BIOS v0.0.7",
    "initialising questionable decisions...",
    "checking brain cells... FAILED",
    "detecting employment... NOT FOUND",
    "loading brainrot modules... OK",
    "checking aura levels... NEGATIVE",
    "main quest status... ABANDONED",
    "SYSTEM READY."
];

function bootSystem() {
    const bootText = document.getElementById("boot-text");
    const bootScreen = document.getElementById("boot-screen");

    let index = 0;

    const interval = setInterval(() => {

        bootText.textContent += bootMessages[index] + "\n";

        index++;

        if (index === bootMessages.length) {
            clearInterval(interval);

            setTimeout(() => {
                bootScreen.classList.add("hidden");
            }, 500);
        }

    }, 350);
}

bootSystem();

// ACHIEVEMENT SYSTEM

const achievements = [
    {
        id: "first_visit",
        name: "unfortunately alive",
        description: "Opened sidequest.exe."
    },
    {
        id: "forbidden_button",
        name: "unable to follow instructions",
        description: "Clicked the forbidden button."
    },
    {
        id: "five_clicks",
        name: "unemployment final boss",
        description: "Clicked the forbidden button 5 times."
    },
    {
        id: "cursed_mode",
        name: "embrace the chaos",
        description: "Activated cursed mode."
    },
    {
        id: "vibe_change",
        name: "identity crisis",
        description: "Randomised your vibe."
    },
    {
        id: "aura_farmer",
        name: "professional aura farmer",
        description: "Reached 1,000 aura points."
    },
    {
        id: "aura_debt",
        name: "aura bankruptcy",
        description: "Reached -1,000 aura points."
    },
    {
        id: "classified_access",
        name: "you know too much",
        description: "Reached 5,000 aura points."
    },
    {
        id: "first_sound",
        name: "auditory brainrot",
        description: "Played your first meme sound."
    },
    {
        id: "noise_pollution",
        name: "public nuisance",
        description: "Played 20 meme sounds in one session."
    },
    { id: "quest_first", name: "side quest enjoyer", description: "Completed your first daily quest." },
    { id: "quest_streak_3", name: "unexpected character development", description: "Completed quests three days in a row." },
    { id: "quest_total_10", name: "professional side quester", description: "Completed ten daily quests." }
];

let unlockedAchievements = JSON.parse(
    localStorage.getItem("sidequestAchievements") || "[]"
);

let toastTimeout;

function unlockAchievement(id) {

    if (unlockedAchievements.includes(id)) {
        return;
    }

    const achievement = achievements.find(a => a.id === id);

    if (!achievement) {
        return;
    }

    unlockedAchievements.push(id);

    localStorage.setItem(
        "sidequestAchievements",
        JSON.stringify(unlockedAchievements)
    );

    showAchievement(achievement);
    renderAchievements();
}

function showAchievement(achievement) {

    const toast = document.getElementById("achievement-toast");

    toast.innerHTML = `
        <small>ACHIEVEMENT UNLOCKED</small>
        <p>🏆 ${achievement.name}</p>
    `;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 4000);
}

function renderAchievements() {

    const list = document.getElementById("achievement-list");

    list.innerHTML = "";

    achievements.forEach(achievement => {

        const unlocked = unlockedAchievements.includes(
            achievement.id
        );

        const card = document.createElement("div");

        card.className = unlocked
            ? "achievement-card unlocked"
            : "achievement-card locked";

        card.innerHTML = unlocked
            ? `
                <strong>🏆 ${achievement.name}</strong>
                <p>${achievement.description}</p>
              `
            : `
                <strong>🔒 ?????</strong>
                <p>classified information.</p>
              `;

        list.appendChild(card);
    });

    document.getElementById("achievement-count").textContent =
        unlockedAchievements.length + " / " + achievements.length;
}

renderAchievements();

setTimeout(() => {
    unlockAchievement("first_visit");
}, 4000);

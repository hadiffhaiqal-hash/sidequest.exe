
// NOISE DEPARTMENT

const soundNames = [
    "sound1",
    "sound2",
    "sound3",
    "sound4",
    "sound5",
    "sound6",
    "sound7",
    "sound8",
    "sound9"
];

let activeSounds = [];
let soundClicks = 0;
let soundVolume = 0.1;

async function playSound(name) {

    const audio = new Audio(`sounds/${name}.mp3`);

    audio.volume = soundVolume;

    activeSounds.push(audio);

    audio.addEventListener("ended", () => {
        activeSounds = activeSounds.filter(a => a !== audio);
    });

    try {
        await audio.play();

        soundClicks++;

const reactions = [
    "bro was not ready.",
    "you brought this upon yourself.",
    "another victim.",
    "what did you expect?",
    "trust issues unlocked.",
    "absolute cinema.",
    "never let bro cook again.",
    "peak brainrot.",
    "certified hood classic."
];

document.getElementById("sound-message").textContent =
    reactions[Math.floor(Math.random() * reactions.length)];

        unlockAchievement("first_sound");

        if (soundClicks >= 20) {
            unlockAchievement("noise_pollution");
        }

    } catch (error) {

        activeSounds = activeSounds.filter(a => a !== audio);

        document.getElementById("sound-message").textContent =
            "404 sound not found. skill issue.";

    }
}

function randomSound() {

    const index = Math.floor(
        Math.random() * soundNames.length
    );

    playSound(soundNames[index]);
}

function stopSounds() {

    activeSounds.forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });

    activeSounds = [];

    document.getElementById("sound-message").textContent =
        "peace has temporarily been restored.";
}

function updateVolume() {

    soundVolume =
        (document.getElementById("sound-volume").value / 100) * 0.2;

    activeSounds.forEach(audio => {
        audio.volume = soundVolume;
    });
}
function generateMysterySounds() {

    const shuffled = [...soundNames];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    const grid = document.getElementById("mystery-sounds");

    grid.innerHTML = "";

    shuffled.forEach((sound, index) => {

        const button = document.createElement("button");

        button.innerHTML = `
            <span>?</span>
            FILE_${String(index + 1).padStart(3, "0")}
        `;

        button.onclick = () => playSound(sound);

        grid.appendChild(button);
    });
}

generateMysterySounds();

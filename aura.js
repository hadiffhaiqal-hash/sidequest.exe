
// AURA MANAGEMENT SYSTEM

let aura = Number(
    localStorage.getItem("sidequestAura") || 0
);

function changeAura(amount, reason) {

    aura += amount;

    localStorage.setItem("sidequestAura", aura);

    const sign = amount > 0 ? "+" : "";

    document.getElementById("aura-message").textContent =
        `${reason} — ${sign}${amount} aura`;

    updateAura();
    checkAuraAchievements();
}

function getAuraRank() {

    if (aura >= 10000) {
        return "the final boss of aura";
    } else if (aura >= 5000) {
        return "mythical aura farmer";
    } else if (aura >= 1000) {
        return "certified aura farmer";
    } else if (aura >= 500) {
        return "lowkey iconic";
    } else if (aura > 0) {
        return "redemption arc";
    } else if (aura === 0) {
        return "default NPC";
    } else if (aura >= -500) {
        return "cooked";
    } else {
        return "generational aura debt";
    }
}

function updateAura() {

    const points = document.getElementById("aura-points");

    points.textContent = aura.toLocaleString();

    points.style.color =
        aura < 0 ? "#ff6b6b" : "var(--accent)";

    document.getElementById("aura-rank").textContent =
        getAuraRank();

    const progress = Math.max(
        0,
        Math.min(100, (aura / 5000) * 100)
    );

    document.getElementById("aura-progress-bar").style.width =
        progress + "%";

    document.getElementById("classified-status").textContent =
        aura >= 5000
            ? "🔓 classified access granted"
            : "🔒 classified access denied";
}

function checkAuraAchievements() {

    if (aura >= 1000) {
        unlockAchievement("aura_farmer");
    }

    if (aura <= -1000) {
        unlockAchievement("aura_debt");
    }

    if (aura >= 5000) {
        unlockAchievement("classified_access");
    }
}

updateAura();

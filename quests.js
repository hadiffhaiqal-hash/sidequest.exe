// DAILY SIDE QUESTS — one reward per local calendar day
const questPool = [
    {title:'touch grass', description:'Go outside for ten minutes.', reward:250},
    {title:'academic comeback', description:'Study or learn something for 30 minutes.', reward:500},
    {title:'NPC interaction', description:'Say hello to another human.', reward:300},
    {title:'redemption arc', description:'Do a workout or take a short walk.', reward:500},
    {title:'digital detox', description:'Spend 30 minutes without doomscrolling.', reward:400},
    {title:'hydration patch', description:'Drink a glass of water.', reward:100},
    {title:'inventory management', description:'Clear five unnecessary files from your desktop.', reward:200},
    {title:'absolute cinema', description:'Find a meme worthy of the archives.', reward:200},
    {title:'domestic DLC', description:'Tidy one small area of your room.', reward:300},
    {title:'lore expansion', description:'Write down one random idea for sidequest.exe.', reward:250},
    {title:'main character moment', description:'Listen to a favourite song without multitasking.', reward:150},
    {title:'bug hunter', description:'Fix one tiny annoyance in your day.', reward:350}
];
const questKey = 'sidequestDailyQuest';
const questEl = id => document.getElementById(id);
function questDay(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
function previousQuestDay() {
    const date = new Date();
    date.setDate(date.getDate()-1);
    return questDay(date);
}
function loadQuest() {
    try { return JSON.parse(localStorage.getItem(questKey)) || {}; }
    catch { return {}; }
}
function saveQuest(state) { localStorage.setItem(questKey, JSON.stringify(state)); }
function getDailyQuest() {
    let state = loadQuest();
    if (state.day !== questDay()) {
        state = {...state, day:questDay(), index:Math.floor(Math.random()*questPool.length), rerolled:false, claimed:false};
        saveQuest(state);
    }
    return state;
}
function renderQuest(message) {
    const state = getDailyQuest();
    const quest = questPool[state.index];
    questEl('quest-date').textContent = state.day + ' // MISSION';
    questEl('quest-title').textContent = quest.title;
    questEl('quest-description').textContent = quest.description;
    questEl('quest-reward').textContent = '+' + quest.reward + ' AURA';
    questEl('quest-state').textContent = state.claimed ? '● COMPLETED' : '● ACTIVE';
    questEl('quest-claim').disabled = state.claimed;
    questEl('quest-claim').textContent = state.claimed ? '✓ completed' : 'claim reward';
    questEl('quest-reroll').disabled = state.claimed || state.rerolled;
    questEl('quest-streak').textContent = '🔥 streak: ' + ([questDay(),previousQuestDay()].includes(state.lastCompleted) ? state.streak || 0 : 0);
    questEl('quest-total').textContent = 'completed: ' + (state.total || 0);
    questEl('quest-message').textContent = message || (state.claimed ? 'character development detected.' : state.rerolled ? 'reroll used. no escaping this one.' : 'one reroll. one reward. daily.');
}
function rerollQuest() {
    const state = getDailyQuest();
    if (state.claimed || state.rerolled) return renderQuest();
    state.index = (state.index + 1 + Math.floor(Math.random()*(questPool.length-1))) % questPool.length;
    state.rerolled = true;
    saveQuest(state);
    renderQuest('new mission acquired.');
}
function claimQuest() {
    const state = getDailyQuest();
    if (state.claimed) return renderQuest();
    state.claimed = true;
    state.streak = state.lastCompleted === previousQuestDay() ? (state.streak || 0)+1 : 1;
    state.total = (state.total || 0)+1;
    state.lastCompleted = state.day;
    saveQuest(state);
    // Sync balance in case another tab changed it.
    aura = Number(localStorage.getItem('sidequestAura') || 0);
    changeAura(questPool[state.index].reward, 'daily quest completed');
    if (state.total >= 1) unlockAchievement('quest_first');
    if (state.streak >= 3) unlockAchievement('quest_streak_3');
    if (state.total >= 10) unlockAchievement('quest_total_10');
    renderQuest('reward acquired. see you tomorrow.');
}
renderQuest();
setInterval(() => { if (loadQuest().day !== questDay()) renderQuest(); }, 15000);
window.addEventListener('storage', event => { if (event.key === questKey) renderQuest(); });

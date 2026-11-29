// Random encounters — optional, local-only effects.
(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const toggle = document.querySelector('#sq-toggle');
    const buddyToggle = document.querySelector('#sq-buddy-toggle');
    const hero = document.querySelector('.hero h1');
    const boot = document.querySelector('#boot-screen');
    const enabled = () => toggle.getAttribute('aria-pressed') === 'true';
    const ready = () => enabled() && !document.hidden && boot.classList.contains('hidden');
    const pick = items => items[Math.floor(Math.random() * items.length)];
    const definitions = [
        {id:'npc_encounter',name:'social interaction (rare)',description:'Talked to a wandering NPC.'},
        {id:'secret_command',name:'bro knows the cheat codes',description:'Discovered a hidden keyboard command.'},
        {id:'legendary_npc',name:'the chosen one',description:'Met the legendary visitor.'}
    ];
    definitions.forEach(a => { if (!achievements.some(b => b.id === a.id)) achievements.push(a); });
    renderAchievements();
    let buddyOn = localStorage.getItem('sidequestBuddy') === 'on';
    let timer, noticeTimer, gravityTimer, glitchTimer, npcTimer;
    let npc = null, notice = null, lastReward = 0, typed = '', lastKey = 0;
    const buddy = document.createElement('span');
    buddy.className = 'sq-buddy'; buddy.textContent = '👾'; buddy.hidden = true;
    buddy.setAttribute('aria-hidden','true'); document.body.append(buddy);
    function syncBuddy() {
        buddyToggle.textContent = `companion: ${buddyOn ? 'on' : 'off'}`;
        buddyToggle.setAttribute('aria-pressed', String(buddyOn));
        buddy.hidden = true;
    }
    buddyToggle.addEventListener('click', () => {
        buddyOn = !buddyOn; localStorage.setItem('sidequestBuddy', buddyOn ? 'on' : 'off'); syncBuddy();
    });
    syncBuddy();
    document.addEventListener('pointermove', e => {
        if (!ready() || !buddyOn || reduced.matches || e.pointerType !== 'mouse') return;
        buddy.hidden = false;
        buddy.style.left = Math.max(0, Math.min(innerWidth-35,e.clientX+22))+'px';
        buddy.style.top = Math.max(0, Math.min(innerHeight-35,e.clientY+24))+'px';
    }, {passive:true});
    document.documentElement.addEventListener('pointerleave', () => buddy.hidden = true);
    function say(text) {
        if (!ready()) return;
        if (!notice) { notice = document.createElement('div'); notice.className='sq-event-notice'; notice.setAttribute('role','status'); document.body.append(notice); }
        notice.textContent = text; notice.hidden = false;
        clearTimeout(noticeTimer); noticeTimer=setTimeout(()=>notice.hidden=true,4500);
    }
    function clearNPC() { clearTimeout(npcTimer); if(npc) npc.remove(); npc=null; }
    function spawn(kind='normal') {
        if (!ready() || npc) return;
        const legendary=kind==='legendary', reward=kind==='reward';
        const lines=['bro really opened this website instead of studying 💀','touch grass. respectfully.','negative aura detected.','this website has a budget of RM0.','main quest? never heard of it.','absolute cinema.'];
        npc=document.createElement('button'); npc.type='button'; npc.className='sq-npc'+(reduced.matches?' sq-npc-static':'');
        const face=document.createElement('span'); face.className='sq-npc-face'; face.textContent=legendary?'🛸':reward?'🧙':pick(['🗿','🐈','🤖','🐸','👽']);
        const bubble=document.createElement('span'); bubble.className='sq-npc-bubble'; bubble.textContent=legendary?'the universe has selected you.':reward?'psst. free aura. click me.':pick(lines);
        npc.append(face,bubble); document.body.append(npc);
        const current=npc;
        npc.addEventListener('click',()=>{
            if(!ready() || current.dataset.talked) return;
            current.dataset.talked='1';
            unlockAchievement('npc_encounter');
            if(legendary){unlockAchievement('legendary_npc'); bubble.textContent='you are officially the lore.';}
            else if(reward && Date.now()-lastReward>=60000){lastReward=Date.now();changeAura(777,'wandering NPC');bubble.textContent='+777 aura. spend it irresponsibly.';}
            else bubble.textContent=pick(['bro, personal space.','we are not besties.','dialogue tree exhausted.']);
        });
        npcTimer=setTimeout(clearNPC,12500);
    }
    function glitch() {
        if(!ready() || reduced.matches) return;
        clearTimeout(glitchTimer); hero.classList.add('sq-event-glitch');
        glitchTimer=setTimeout(()=>hero.classList.remove('sq-event-glitch'),850);
    }
    function gravity() {
        if(!ready() || reduced.matches) return;
        clearTimeout(gravityTimer); document.body.classList.add('sq-gravity');
        say('gravity.exe has stopped cooperating.');
        gravityTimer=setTimeout(()=>document.body.classList.remove('sq-gravity'),1900);
    }
    function event() {
        if(!ready()) return;
        const r=Math.random();
        if(r<.50) spawn();
        else if(r<.68) say(pick(['unskippable cutscene: existing.','plot twist: nothing happened.','certified hood classic.']));
        else if(r<.80) {glitch();say('reality.exe is buffering.');}
        else if(r<.90) {if(!buddyOn){buddyOn=true;localStorage.setItem('sidequestBuddy','on');syncBuddy();say('a creature has adopted your cursor.');}else spawn();}
        else if(r<.95) spawn('reward');
        else if(r<.99) gravity();
        else spawn('legendary');
    }
    function schedule(first=false) {clearTimeout(timer);timer=setTimeout(()=>{event();schedule();},first?15000:35000+Math.random()*40000);}
    function clearEffects(){clearNPC();buddy.hidden=true;if(notice)notice.hidden=true;hero.classList.remove('sq-event-glitch');document.body.classList.remove('sq-gravity');}
    toggle.addEventListener('click',()=>{if(!enabled())clearEffects();else schedule(true);});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)clearEffects();else schedule(true);});
    document.addEventListener('keydown', e=>{
        if(!ready() || e.ctrlKey || e.altKey || e.metaKey || e.repeat || e.target.closest('input,textarea,select,[contenteditable]'))return;
        if(e.key==='Escape'){clearEffects();return;}
        if(e.key.length!==1)return;
        if(Date.now()-lastKey>1800)typed='';lastKey=Date.now();typed=(typed+e.key.toLowerCase()).slice(-24);
        const commands={'touchgrass':()=>spawn(),'brainrot':()=>{glitch();say('brainrot levels critical.');},'gravity':gravity,'npc':()=>spawn('normal')};
        for(const [word,action] of Object.entries(commands))if(typed.endsWith(word)){typed='';action();unlockAchievement('secret_command');break;}
    });
    schedule(true);
})();

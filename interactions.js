// sidequest.exe — optional interaction effects
(() => {
    const toggle = document.querySelector('#sq-toggle');
    const forbidden = document.querySelector('#sq-forbidden');
    const eyes = [...document.querySelectorAll('.sq-eye')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = matchMedia('(hover: hover) and (pointer: fine)');
    const title = document.title.trim();
    const boot = document.querySelector('#boot-screen');
    let enabled = localStorage.getItem('sidequestChaos') !== 'off';
    let lastTrail = 0, lastActivity = Date.now(), idleShown = false;
    let dodges = 0, dodgeTimer, noticeTimer, lastRage = 0;
    let recentClicks = [];
    const ready = () => enabled && (!boot || boot.classList.contains('hidden'));
    const animated = () => ready() && !reduced.matches;
    const toast = document.createElement('div');
    toast.className = 'sq-toast'; toast.hidden = true;
    toast.setAttribute('role','status'); document.body.append(toast);
    function notice(message) {
        if (!ready()) return;
        toast.textContent = message; toast.hidden = false;
        clearTimeout(noticeTimer);
        noticeTimer = setTimeout(() => toast.hidden = true, 3200);
    }
    function resetButton() { forbidden.style.left = ''; forbidden.style.top = ''; }
    function updateToggle() {
        toggle.textContent = `chaos: ${enabled ? 'on' : 'off'}`;
        toggle.setAttribute('aria-pressed', String(enabled));
        if (!enabled) {
            resetButton(); clearTimeout(dodgeTimer); toast.hidden = true;
            eyes.forEach(e => e.firstElementChild.style.transform = '');
            document.querySelectorAll('.sq-particle,.sq-trail,.sq-confetti').forEach(e => e.remove());
            document.title = title;
        }
    }
    toggle.addEventListener('click', () => {
        enabled = !enabled; localStorage.setItem('sidequestChaos', enabled ? 'on' : 'off');
        updateToggle();
    });
    updateToggle();
    function particle(x,y,text,kind='sq-particle') {
        if (!animated()) return;
        const el = document.createElement('span'); el.className = kind;
        el.setAttribute('aria-hidden','true'); el.textContent = text;
        el.style.left = x+'px'; el.style.top = y+'px';
        if(kind === 'sq-confetti') {
            el.style.setProperty('--dx', (Math.random()*180-90)+'px');
            el.style.setProperty('--dy', (Math.random()*150-110)+'px');
        }
        document.body.append(el); setTimeout(() => el.remove(), 950);
    }
    function activity() { lastActivity = Date.now(); idleShown = false; }
    document.addEventListener('pointermove', e => {
        activity();
        if (!animated() || e.pointerType !== 'mouse') return;
        eyes.forEach(eye => {
            const r = eye.getBoundingClientRect();
            const dx = e.clientX-r.left-r.width/2, dy = e.clientY-r.top-r.height/2;
            const scale = Math.min(1, 8/(Math.hypot(dx,dy)||1));
            eye.firstElementChild.style.transform = `translate(${dx*scale}px,${dy*scale}px)`;
        });
        if (performance.now()-lastTrail > 65) {
            lastTrail = performance.now(); particle(e.clientX,e.clientY,'','sq-trail');
        }
    }, {passive:true});
    forbidden.addEventListener('pointerenter', e => {
        if (!animated() || !mouse.matches || e.pointerType !== 'mouse' || dodges >= 2) return;
        // Only two dodges per visit; keyboard and touch remain usable.
        dodges++;
        const r = forbidden.getBoundingClientRect();
        const shift = Math.max(0, Math.min(70, innerHeight-r.bottom-8));
        forbidden.style.top = shift >= 35 ? shift+'px' : '-35px';
        forbidden.style.left = Math.min(20, Math.max(0,innerWidth-r.right-8))+'px';
        clearTimeout(dodgeTimer); dodgeTimer = setTimeout(resetButton, 900);
        notice(dodges===1?'bro has commitment issues.':'fine. click it then.');
    });
    forbidden.addEventListener('click', resetButton);
    forbidden.addEventListener('blur', resetButton);
    document.addEventListener('click', e => {
        activity(); if (!ready()) return;
        const button = e.target.closest('.aura-actions button');
        if (button) {
            const amount = button.querySelector('span');
            if (amount) particle(e.clientX,e.clientY,amount.textContent.trim());
        }
        if (e.target.closest('button,input,a')) return;
        const now = Date.now(); recentClicks = recentClicks.filter(t=>now-t<1300); recentClicks.push(now);
        if(recentClicks.length>=6 && now-lastRage>5000) {lastRage=now; notice('bro. the screen did nothing to you.');}
    });
    document.addEventListener('keydown', activity);
    document.addEventListener('scroll', activity, {passive:true});
    setInterval(() => {
        if (ready() && !document.hidden && !idleShown && Date.now()-lastActivity>60000) {
            idleShown=true; notice('afk arc? bro still alive?');
        }
    }, 5000);
    document.addEventListener('visibilitychange', () => {
        document.title = enabled && document.hidden ? 'bro left me 💀' : title;
        if (!document.hidden) activity();
    });
    const achievementToast = document.querySelector('#achievement-toast');
    if (achievementToast) new MutationObserver(() => {
        if (!animated() || !achievementToast.classList.contains('show')) return;
        const r = achievementToast.getBoundingClientRect();
        for (let i=0;i<12;i++) particle(r.left+r.width/2,r.top+10,['✦','★','✧'][i%3],'sq-confetti');
    }).observe(achievementToast,{childList:true,attributes:true,attributeFilter:['class']});
})();

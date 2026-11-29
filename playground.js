// Independent interaction experiments. Existing storage keys remain untouched.
(() => {
    const $ = s => document.querySelector(s);
    const toggle = $('#sq-toggle'), panel = $('.sq-playground');
    const run = $('#sq-run'), zone = $('#sq-run-zone'), magnet = $('#sq-magnet');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const enabled = () => toggle.getAttribute('aria-pressed') === 'true';
    const motion = () => enabled() && !reduced.matches;
    const pick = a => a[Math.floor(Math.random()*a.length)];
    let attempts=0, cursor=0, scrambleTimer, originalTitle;
    const modes=['normal','cross','help','grab'];
    const defs=[{id:'caught_runner',name:'commitment achieved',description:'Caught the escaping button.'},{id:'cursed_context',name:'right click enjoyer',description:'Used the cursed menu.'}];
    defs.forEach(a=>{if(!achievements.some(b=>b.id===a.id)) achievements.push(a);});
    renderAchievements();
    run.addEventListener('pointerenter',e=>{
        if(!motion() || e.pointerType!=='mouse' || attempts>=6)return;
        attempts++;
        const maxX=Math.max(0,zone.clientWidth-run.offsetWidth),maxY=Math.max(0,zone.clientHeight-run.offsetHeight);
        run.style.translate='0 0';run.style.left=(Math.random()*maxX)+'px';run.style.top=(Math.random()*maxY)+'px';
        $('#sq-run-msg').textContent=attempts===6?'fine. you win.':'attempt '+attempts+' / 6. bro is fast.';
    });
    run.addEventListener('click',()=>{if(!enabled())return;unlockAchievement('caught_runner');$('#sq-run-msg').textContent='HOW?? commitment achieved.';run.textContent='caught 💀';});
    $('#sq-magnet-zone').addEventListener('pointermove',e=>{
        if(!motion()||e.pointerType!=='mouse')return;
        const r=e.currentTarget.getBoundingClientRect();
        const dx=Math.max(-25,Math.min(25,(e.clientX-r.left-r.width/2)*.3));
        const dy=Math.max(-18,Math.min(18,(e.clientY-r.top-r.height/2)*.3));
        magnet.style.translate=`calc(-50% + ${dx}px) calc(-50% + ${dy}px)`;
    });
    $('#sq-magnet-zone').addEventListener('pointerleave',()=>magnet.style.translate='');
    magnet.addEventListener('click',()=>{if(enabled())magnet.textContent=pick(['too close bro','personal space??','magnetic rizz']);});
    function setCursor(n){modes.slice(1).forEach(m=>document.body.classList.remove('sq-cursor-'+m));cursor=n; if(n)document.body.classList.add('sq-cursor-'+modes[n]);$('#sq-cursor').textContent='cursor: '+modes[n];}
    $('#sq-cursor').addEventListener('click',()=>{if(enabled())setCursor((cursor+1)%modes.length);});
    function burst(x,y){if(!motion())return;for(let i=0;i<12;i++){const p=document.createElement('span');p.className='sq-play-particle';p.textContent=pick(['💀','🗿','✨','😭','👾']);p.style.left=x+'px';p.style.top=y+'px';p.style.setProperty('--x',(Math.random()*160-80)+'px');p.style.setProperty('--y',(Math.random()*120-90)+'px');p.setAttribute('aria-hidden','true');document.body.append(p);setTimeout(()=>p.remove(),750);}}
    $('#sq-burst').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();burst(r.left+r.width/2,r.top);});
    const menu=document.createElement('div');menu.className='sq-play-menu';menu.hidden=true;menu.setAttribute('aria-label','Cursed menu');document.body.append(menu);
    function closeMenu(){menu.hidden=true;}
    [['report skill issue',()=>{$('#message').textContent='report rejected: skill issue.';}],['touch grass',()=>{$('#message').textContent='grass.exe is not installed.';}],['emergency brainrot',()=>randomSound()],['close menu',()=>{}]].forEach(([label,fn])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{if(enabled()){unlockAchievement('cursed_context');fn();}closeMenu();};menu.append(b);});
    function openMenu(x,y){if(!enabled())return;menu.hidden=false;menu.style.left=Math.max(8,Math.min(x,innerWidth-menu.offsetWidth-8))+'px';menu.style.top=Math.max(8,Math.min(y,innerHeight-menu.offsetHeight-8))+'px';menu.firstElementChild.focus();}
    panel.addEventListener('contextmenu',e=>{if(!enabled()||e.shiftKey)return;e.preventDefault();openMenu(e.clientX,e.clientY);});
    $('#sq-menu-open').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();openMenu(r.left,r.bottom);});
    document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target))closeMenu();});
    const heading=$('.sq-playground h2');originalTitle=heading.textContent;
    function restoreTitle(){clearInterval(scrambleTimer);heading.textContent=originalTitle;heading.classList.remove('sq-scramble');}
    heading.addEventListener('pointerenter',()=>{if(!motion())return;restoreTitle();let frame=0;heading.classList.add('sq-scramble');scrambleTimer=setInterval(()=>{frame++;heading.textContent=Array.from(originalTitle,(c,i)=>i<frame*3||c===' '?c:pick('#?!01')).join('');if(frame*3>=originalTitle.length)restoreTitle();},45);});
    heading.addEventListener('pointerleave',restoreTitle);
    function reset(){closeMenu();setCursor(0);restoreTitle();run.style.left='';run.style.top='';run.style.translate='';magnet.style.translate='';document.querySelectorAll('.sq-play-particle').forEach(p=>p.remove());}
    toggle.addEventListener('click',()=>{if(!enabled())reset();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')reset();});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
})();

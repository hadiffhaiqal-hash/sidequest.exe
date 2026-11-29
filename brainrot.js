// BRAINROT ARCHIVES — local IndexedDB storage
const gallery = document.getElementById('archive-gallery');
const statusLine = document.getElementById('archive-status');
const upload = document.getElementById('archive-upload');
let db, memes = [], favouritesOnly = false, randomId = null;
let urls = [];
function openArchive() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('sidequestBrainrot', 1);
        request.onupgradeneeded = () => request.result.createObjectStore('memes', { keyPath: 'id', autoIncrement: true });
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}
function transact(mode, action) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction('memes', mode);
        const req = action(tx.objectStore('memes'));
        tx.oncomplete = () => resolve(req.result);
        tx.onabort = tx.onerror = () => reject(tx.error || req.error);
    });
}
function visibleMemes() { return memes.filter(m => !favouritesOnly || m.favourite); }
function button(label, handler) {
    const b = document.createElement('button'); b.textContent = label; b.onclick = handler; return b;
}
function render() {
    urls.forEach(URL.revokeObjectURL); urls = []; gallery.replaceChildren();
    const visible = visibleMemes().filter(m => randomId === null || m.id === randomId);
    document.getElementById('archive-count').textContent = `${memes.length} specimens`;
    document.getElementById('archive-empty').hidden = visible.length !== 0;
    for (const meme of visible) {
        const card = document.createElement('article'); card.className = 'archive-card';
        const img = document.createElement('img'); img.alt = meme.caption || 'Archived meme'; img.loading = 'lazy';
        const url = URL.createObjectURL(meme.blob); urls.push(url); img.src = url;
        const caption = document.createElement('input'); caption.className = 'archive-caption'; caption.value = meme.caption; caption.placeholder = 'add a cursed caption'; caption.setAttribute('aria-label','Meme caption');
        const save = button('save caption', async () => {
            try { await transact('readwrite', s => s.put({...meme, caption: caption.value})); await reload(); statusLine.textContent = 'caption secured.'; } catch(e) { report(e); }
        });
        const fav = button(meme.favourite ? '★ favourited' : '☆ favourite', async () => {
            try { await transact('readwrite', s => s.put({...meme, favourite: !meme.favourite})); await reload(); } catch(e) { report(e); }
        });
        const del = button('delete', async () => {
            if (!confirm('erase this specimen from existence?')) return;
            try { await transact('readwrite', s => s.delete(meme.id)); randomId = null; await reload(); statusLine.textContent = 'evidence destroyed.'; } catch(e) { report(e); }
        });
        card.append(img, caption, save, fav, del); gallery.append(card);
    }
}
function report(e) { statusLine.textContent = 'archive error: ' + (e.message || String(e)); }
async function reload() { memes = await transact('readonly', s => s.getAll()); memes.reverse(); render(); }
upload.onchange = async () => {
    if (!db) return;
    const files = [...upload.files]; upload.disabled = true;
    let added = 0, skipped = 0;
    try {
        for (const file of files) {
            if (!file.type.startsWith('image/')) { skipped++; continue; }
            await transact('readwrite', s => s.add({blob:file, caption:'', favourite:false})); added++;
        }
        randomId = null; favouritesOnly = false; syncFilter(); await reload(); statusLine.textContent = `${added} specimen(s) acquired. ${skipped ? skipped + ' unsupported file(s) skipped.' : 'society is finished.'}`;
    } catch(e) { await reload().catch(()=>{}); report(e); }
    finally { upload.value = ''; upload.disabled = false; }
};
function syncFilter() { const b = document.getElementById('archive-filter'); b.setAttribute('aria-pressed', String(favouritesOnly)); b.textContent = favouritesOnly ? '★ show all' : '☆ favourites only'; }
document.getElementById('archive-filter').onclick = () => { favouritesOnly = !favouritesOnly; randomId = null; syncFilter(); render(); };
document.getElementById('archive-random').onclick = () => {
    const pool = visibleMemes();
    if (!pool.length) { statusLine.textContent = 'no specimens to randomise.'; return; }
    randomId = pool[Math.floor(Math.random()*pool.length)].id; render(); statusLine.textContent = 'random specimen selected. use show gallery to return.';
};
const all = button('show gallery', () => { randomId = null; render(); statusLine.textContent = 'gallery restored.'; });
document.querySelector('.archive-tools').append(all);
(async () => { try { db = await openArchive(); await reload(); statusLine.textContent = 'archive operational.'; } catch(e) { report(e); upload.disabled = true; } })();

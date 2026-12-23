(() => {
const current = "2026.12.23.3";
const badge = document.createElement('button');
badge.textContent = 'Version ' + current;
badge.style.cssText = 'position:fixed;bottom:4px;right:4px;z-index:9999;font:11px sans-serif;padding:4px 7px;background:#fff;color:#0c2149;border:1px solid #aaa;border-radius:5px';
document.body.appendChild(badge);
let available = false;
async function check() {
 try {
 const r = await fetch(new URL('version.json?t='+Date.now(), location.href), {cache:'no-store'});
 if (!r.ok) return;
 const data = await r.json();
 available = data.version !== current;
 badge.textContent = available ? 'Update available — tap to refresh' : 'Version '+current;
 } catch (_) {}
}
badge.onclick = async () => { await check(); if (available) { const u = new URL(location.href); u.searchParams.set('refresh',Date.now()); location.replace(u); } };
check(); setInterval(check,60000); window.addEventListener('focus',check);
})();

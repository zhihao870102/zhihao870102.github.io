// 使用次數統計（GoatCounter，不用 cookie）。入口頁和六個工具共用這一份。
// 只送出「哪個頁面被打開」和「哪個功能用了一次」，不送檔案、檔名、地號、股票或任何輸入內容。
// 自己的裝置不想計入：開 https://zhihao870102.github.io/?me=1；恢復計入：?me=0（同一個瀏覽器裡全部網站一起生效）
(() => {
  const SITE = 'https://zhihao-tools.goatcounter.com', KEY = 'no-count';
  window.countUse = () => {};
  if (location.hostname !== 'zhihao870102.github.io') return;   // 本機測試、Claude 裡的版本都不計
  const me = new URLSearchParams(location.search).get('me');
  let off = navigator.webdriver === true;                        // 自動化瀏覽器不計
  try {
    if (me === '1') localStorage.setItem(KEY, '1');
    if (me === '0') localStorage.removeItem(KEY);
    off ||= localStorage.getItem(KEY) === '1';
  } catch {}
  const send = (p, title, event) => {
    if (off) return;
    const q = new URLSearchParams({ p, t: title, rnd: Math.random().toString(36).slice(2) });
    if (event) q.set('e', 'true');
    try { navigator.sendBeacon(`${SITE}/count?${q}`); } catch {}
  };
  window.countUse = name => send(name, name, true);
  window.countOff = off;
  const open = () => send(location.pathname.replace(/index\.html$/, ''), document.title);
  document.visibilityState === 'hidden'
    ? document.addEventListener('visibilitychange', open, { once: true })
    : open();
})();

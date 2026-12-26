const strings=[...document.querySelectorAll('[data-jp]')].map(el=>({el,en:el.innerHTML,jp:el.dataset.jp}));
function language(lang){
  const japanese=lang==='ja';
  document.documentElement.lang=lang;
  strings.forEach(({el,en,jp})=>{if(japanese && el.tagName==='H1')el.innerHTML='レフ・<br>チスノコフ<span>.</span>';else if(japanese)el.textContent=jp;else el.innerHTML=en});
  const resume = document.getElementById('resume-download');
  if (resume) {
    const file = japanese ? 'Lev-Chesnokov-Rirekisho-JP.pdf' : 'Lev-Chesnokov-CV.pdf';
    resume.setAttribute('href', '' + file);
    resume.setAttribute('download', file);
  }
  document.getElementById('en').setAttribute('aria-pressed',String(!japanese));
  document.getElementById('jp').setAttribute('aria-pressed',String(japanese));
  try{localStorage.setItem('portfolio-lang',lang)}catch{}
}
document.getElementById('en').addEventListener('click',()=>language('en'));
document.getElementById('jp').addEventListener('click',()=>language('ja'));
try{if(localStorage.getItem('portfolio-lang')==='ja')language('ja')}catch{}

// The trailer is silent and loops without interaction. The small button is
// available on hover or keyboard focus for visitors who prefer to stop motion.
const trailer = document.getElementById('hero-trailer');
const trailerPause = document.getElementById('trailer-pause');
if (trailer && trailerPause) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pausedByVisitor = false;
  const refreshToggle = () => {
    const paused = trailer.paused;
    const label = document.documentElement.lang === 'ja'
      ? (paused ? '動画を再生' : '動画を一時停止')
      : (paused ? 'Play trailer' : 'Pause trailer');
    trailerPause.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
    trailerPause.setAttribute('aria-label', label);
    trailerPause.title = label;
    trailerPause.classList.toggle('paused', paused);
  };
  const playTrailer = () => {
    trailer.muted = true;
    trailer.play().catch(refreshToggle);
  };
  trailerPause.hidden = false;
  if (reducedMotion.matches) {
    trailer.autoplay = false;
    trailer.pause();
  } else {
    playTrailer();
  }
  trailerPause.addEventListener('click', () => {
    if (trailer.paused) { pausedByVisitor = false; playTrailer(); }
    else { pausedByVisitor = true; trailer.pause(); }
  });
  trailer.addEventListener('play', refreshToggle);
  trailer.addEventListener('pause', refreshToggle);
  trailer.addEventListener('canplay', refreshToggle);
  trailer.addEventListener('error', () => { trailerPause.hidden = true; });
  reducedMotion.addEventListener('change', (e) => {
    if (e.matches) { trailer.autoplay = false; trailer.pause(); }
    else if (!pausedByVisitor) { trailer.autoplay = true; playTrailer(); }
  });
  document.getElementById('en').addEventListener('click', refreshToggle);
  document.getElementById('jp').addEventListener('click', refreshToggle);
  refreshToggle();
}

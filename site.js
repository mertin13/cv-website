const preferences={get(key){try{return localStorage.getItem(key)}catch{return null}},set(key,value){try{localStorage.setItem(key,value)}catch{}}};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function toggleDark(){const dark=document.body.classList.toggle('dark');document.querySelector('#theme-toggle').setAttribute('aria-pressed',String(dark));preferences.set('cv-theme',dark?'dark':'light')}
const savedTheme=preferences.get('cv-theme');const dark=savedTheme?savedTheme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
document.body.classList.toggle('dark',dark);document.querySelector('#theme-toggle').setAttribute('aria-pressed',String(dark));
if ('IntersectionObserver' in window) {
  // Observe the stationary container so translating a card cannot retrigger it.
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.firstElementChild.classList.toggle('pending', !entry.isIntersecting);
    }
  });
  document.querySelectorAll('.section-slot').forEach(slot => {
    slot.firstElementChild.classList.add('pending');
    observer.observe(slot);
  });
}
const topButton=document.querySelector('#back-top');let scheduled=false;
function updateScroll(){const distance=document.documentElement.scrollHeight-innerHeight;document.querySelector('.scroll-progress').style.transform='scaleX('+(distance>0?Math.min(1,Math.max(0,scrollY/distance)):0)+')';topButton.hidden=scrollY<400;scheduled=false}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}},{passive:true});addEventListener('resize',updateScroll);addEventListener('load',updateScroll);updateScroll();topButton.addEventListener('click',()=>{scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});document.querySelector('#theme-toggle').focus({preventScroll:true})});

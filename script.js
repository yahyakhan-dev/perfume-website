
const slider = document.getElementById('slider');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dotsWrap = document.getElementById('dots');

let cards = Array.from(document.querySelectorAll('.card'));
let cardWidth = cards[0].offsetWidth + 20; // includes margin
let pos = 0; // current scroll position (px)

// create dots based on groups (we will group by visible count)
function visibleCount(){
  const w = window.innerWidth;
  if(w < 480) return 1;
  if(w < 700) return 1;
  if(w < 1000) return 2;
  return 3;
}

function groupsCount(){
  const v = visibleCount();
  return Math.max(1, Math.ceil(cards.length / v));
}

// build dots
function buildDots(){
  dotsWrap.innerHTML = '';
  const groups = groupsCount();
  for(let i=0;i<groups;i++){
    const b = document.createElement('button');
    b.addEventListener('click', ()=> {
      scrollToIndex(i * visibleCount());
      setActiveDot(i);
    });
    dotsWrap.appendChild(b);
  }
  setActiveDot(0);
}

function setActiveDot(i){
  Array.from(dotsWrap.children).forEach((b, idx)=> b.classList.toggle('active', idx===i));
}

function scrollToIndex(index){
  const left = index * (cardWidth);
  slider.scrollTo({ left, behavior:'smooth'});
}

function next(){
  const v = visibleCount();
  const maxIndex = cards.length - v;
  const currentIndex = Math.round(slider.scrollLeft / cardWidth);
  const nextIndex = Math.min(maxIndex, currentIndex + v);
  scrollToIndex(nextIndex);
  setActiveDot(Math.floor(nextIndex / v));
}

function prev(){
  const v = visibleCount();
  const currentIndex = Math.round(slider.scrollLeft / cardWidth);
  const nextIndex = Math.max(0, currentIndex - v);
  scrollToIndex(nextIndex);
  setActiveDot(Math.floor(nextIndex / v));
}

// update cardWidth on resize
window.addEventListener('resize', ()=>{
  cards = Array.from(document.querySelectorAll('.card'));
  cardWidth = cards[0].offsetWidth + 20;
  buildDots();
});

// init
buildDots();
nextBtn.addEventListener('click', next);
prevBtn.addEventListener('click', prev);

// optional: autoplay
let autoplay = true;
let timer = setInterval(()=> { if(autoplay) next(); }, 4000);
slider.addEventListener('mouseenter', ()=> autoplay = false);
slider.addEventListener('mouseleave', ()=> autoplay = true);

// handle Add to Cart (localStorage simple demo)
document.querySelectorAll('.btn.add').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    const card = e.target.closest('.card');
    const title = card.querySelector('h3').innerText;
    alert(title + ' added to cart (demo)');
  });
});

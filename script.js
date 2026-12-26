const CONFIG = {
  name: "Abii",
  sender: "From your the one and only, Jc",
  month: "May"
};

const flowers = [
  {i:"🌹", n:"Roses", t:"Roses are a classic for a reason. They say what words sometimes can’t."},
  {i:"🪻", n:"Delphiniums", t:"Delphiniums match your bright, unforgettable energy. Just a little reminder of how much you mean to me."},
  {i:"🌷", n:"Tulips", t:"Tulips are for perfect love, and for a smile that makes my whole day better."}
];

const letter = [
  "I wanted to ask you something. Would you let me court you?",
  "I know naman na we are still young, but I want to take things one step at a time with you. I want to be the one who makes you smile, the one who makes you laugh, the one who makes you feel loved, the one who makes you feel safe, and the only one who gets to ragebait you.",
  "I want to be the one who's there for you through the good times and the bad. I want to be the one who supports you, encourages you, and helps you grow. I want to be the one who makes you feel special, cherished, and adored. I want to be the one who makes your heart skip a beat and your soul sing with joy. I want to be the one who helps make your dreams come true and makes your life a little more beautiful.",
  "I want to be the one who loves you unconditionally and wholeheartedly. I want to be your last and only love.",
  "So, will you let me court you? Will you be mine and let me be yours? I promise to love you, cherish you, and do my best to make you happy.",
  "Hinding-hindi kita itatanggi kahit kanino pa man, at lalong hinding-hindi kita lolokohin kailanman. I promise you that I will give you the assurance and trust you need to feel safe around me. I want you to feel that you can always be yourself when you're with me, without having to worry about anything.",
  "I love you, Abii."
];

function $(s) {
  return document.querySelector(s);
}
const screens = document.querySelectorAll('.screen');
function go(id){
  screens.forEach(s => s.classList.toggle('on', s.id === id));
  if (id === 'choice'){
    noCount = 0;
    $('#yes').style.transform = 'scale(1)';
    $('#no').textContent = 'NO..';
    $('#no').style.transform = 'translate(0, 0)';
  }
  window.scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go]');
  if (t) {
    go(t.dataset.go);
    if (t.dataset.go === 'flowers') showFlower(0);
  }
});

let fi = 0;
function showFlower(n){
  fi = n;
  $('#fIcon').textContent = flowers[n].i;
  $('#fName').textContent = flowers[n].n;
  $('#fText').textContent = flowers[n].t;
}
$('#fNext').onclick = () => fi + 1 < flowers.length ? showFlower(fi + 1) : go('menu');

$('#env').onclick = () => {
  const body = $('#letterBody');
  body.innerHTML = '<p>Dear ' + CONFIG.name + ',</p>' + letter.map(p => '<p>' + p + '</p>').join('') +
                   '<p class="sign">' + CONFIG.sender + '</p>';
  body.hidden = false;
  $('#letterNext').hidden = false;
  $('#env').hidden = true;
  $('#envHint').hidden = true;
};
$('#letterNext').onclick = () => {
  go('q1');
  setTimeout(() => { go('q2'); }, 2200);
  setTimeout(() => { go('q3'); }, 4200);
  setTimeout(() => { go('choice'); }, 6400);
};
$('#when').textContent = CONFIG.month;

const noLabels = ["NO..", "Are you sure?", "Think again…", "Pretty please?", "Last chance!"];
let noCount = 0;
$('#no').addEventListener('click', () => {
  noCount++;
  const no = $('#no'), yes = $('#yes');
  no.textContent = noLabels[Math.min(noCount, noLabels.length - 1)];
  yes.style.transform = 'scale(' + (1 + noCount * 0.18) + ')';
  const row = $('#row').getBoundingClientRect();
  const x = (Math.random() - 0.5) * Math.max(0, row.width - 160);
  const y = (Math.random() - 0.5) * 140;
  no.style.transform = 'translate(' + x + 'px,' + y + 'px)';
});

function hearts(){
  for (let i = 0; i < 40; i++){
    const h = document.createElement('span');
    h.className = 'heart';
    h.textContent = ['💖','🧸','🌸','💗'][i % 4];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = (1 + Math.random() * 1.6) + 'rem';
    h.style.animationDuration = (3 + Math.random() * 3) + 's';
    h.style.animationDelay = (Math.random() * 1.5) + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 8000);
  }
}
$('#yes').onclick = () => {
  $('#yayText').textContent = CONFIG.name + ", you just made my whole day. I can’t wait to take this one step at a time with you.";
  go('yay');
  hearts();
};
$('#or').onclick = () => $('#yes').click();
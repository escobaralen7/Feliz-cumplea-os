const body = document.body;
const heart = document.querySelector('.heart');
const title1 = document.querySelector('.title1');
const title2 = document.querySelector('.title2');
const title3 = document.querySelector('.title3');
const catchMessage = document.getElementById("catchMessage");
const birthdayMessage = document.getElementById("birthdayMessage");
const spider = document.getElementById('spider'); 
const web = document.getElementById('web');

let spiderClicks = 0;
const maxClicks = 3;
let spiderMoveInterval;
let spiderGameTimeout;

// Mensaje victoria
const winMsg = document.createElement("h2");
winMsg.textContent = "¡Has atrapado a la araña, me atrapaste a mi!";
winMsg.style.position = "fixed";
winMsg.style.top = "50%";
winMsg.style.left = "50%";
winMsg.style.transform = "translate(-50%, -50%)";
winMsg.style.color = "#000";
winMsg.style.fontSize = "2rem";
winMsg.style.opacity = "0";
winMsg.style.textAlign = "center";
winMsg.style.transition = "opacity 0.5s ease";
document.body.appendChild(winMsg);

// Corazón clic
heart.addEventListener('click', () => {
  heart.classList.add("expand");
  body.classList.add("rose");
  title1.classList.add("fade-out");

  // Mostrar títulos y mensaje
  setTimeout(() => {
    title2.classList.add("show");
    title3.classList.add("show");
    catchMessage.style.opacity = "1";
  }, 1500);

  // Ocultar títulos y mensaje antes de juego
  setTimeout(() => {
    title2.style.opacity = 0;
    title3.style.opacity = 0;
    catchMessage.style.opacity = 0;
  }, 6500);

  // Iniciar juego
  setTimeout(() => {
    spider.classList.add("show");
    startSpiderGame();
  }, 7000);
});

// Mini juego araña
function startSpiderGame(){
  spiderClicks = 0;

  spiderMoveInterval = setInterval(() => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    spider.style.left = x + "px";
    spider.style.top = y + "px";
  }, 1000);

  spiderGameTimeout = setTimeout(() => {
    if(spiderClicks < maxClicks) loseGame();
  }, 10000);
}

spider.addEventListener('click', () => {
  spiderClicks++;
  spider.style.transform = "scale(0.8)";
  setTimeout(() => spider.style.transform = "scale(1)", 200);

  if(spiderClicks >= maxClicks) winGame();
});

// Ganar
function winGame(){
  clearInterval(spiderMoveInterval);
  clearTimeout(spiderGameTimeout);

  spider.classList.add("hidden");
  web.classList.add("hidden");

  title2.style.display = "none";
  title3.style.display = "none";
  catchMessage.style.display = "none";

  winMsg.style.opacity = "1";

  birthdayMessage.style.display = "block";
  setTimeout(()=> birthdayMessage.style.opacity = "1",50);
}

// Perder
function loseGame(){
  clearInterval(spiderMoveInterval);

  web.classList.add("expand");
  setTimeout(()=> web.classList.add("fade-out"),2800);

  setTimeout(()=>{
    body.classList.add("blackout");
    spider.classList.add("hidden");
  },3500);

  setTimeout(()=> web.classList.add("hidden"),5000);
}


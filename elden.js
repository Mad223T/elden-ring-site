/* ===================================================== */
/* =============== 1. EFFET LUMIÈRE BOUTONS ============ */
/* ===================================================== */
/* Animation dorée dynamique sur :
   - .elden-btn
   - boutons boss
   - liens navbar
--------------------------------------------------------*/

// Sélection des boutons concernés
const buttons = document.querySelectorAll(
  ".elden-btn, .boss-buttons a, .navbar a"
);

// Applique le style de base doré
function applyGoldenStyle(btn){
  btn.style.position = "relative";
  btn.style.overflow = "hidden";
  btn.style.transition = "0.3s";
  btn.style.backgroundImage =
    "linear-gradient(120deg,#1a1a1a,#1a1a1a)";
}

// Lance l’animation lumineuse
function startLight(btn){
  let pos = -100;

  btn.lightInterval = setInterval(()=>{
    pos += 4;

    btn.style.backgroundImage =
      `linear-gradient(120deg,
      #1a1a1a 0%,
      #1a1a1a ${pos}%,
      rgba(255,215,120,0.8) ${pos+10}%,
      #1a1a1a ${pos+20}%)`;

    if(pos > 200){
      pos = -100;
    }

  },16); // ~60fps
}

// Stop animation
function stopLight(btn){
  clearInterval(btn.lightInterval);
  btn.style.backgroundImage =
    "linear-gradient(120deg,#1a1a1a,#1a1a1a)";
}

// Activation sur chaque bouton
buttons.forEach(btn=>{
  applyGoldenStyle(btn);

  btn.addEventListener("mouseenter",()=>{
    btn.style.transform = "translateY(-3px) scale(1.05)";
    btn.style.boxShadow = "0 0 25px rgba(255,215,120,0.6)";
    startLight(btn);
  });

  btn.addEventListener("mouseleave",()=>{
    btn.style.transform = "";
    btn.style.boxShadow = "";
    stopLight(btn);
  });
});



/* ===================================================== */
/* =============== 2. FOND PARTICULES OR (CANVAS) ====== */
/* ===================================================== */
/* Effet ambiance mystique dorée en arrière-plan
--------------------------------------------------------*/

const canvas = document.getElementById("gold-bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.zIndex = "0";

// Création des particules
const particles = [];

for(let i=0;i<40;i++){
  particles.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    size: Math.random()*3+1,
    speed: Math.random()*0.5+0.2
  });
}

// Animation boucle infinie
function animateGold(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  particles.forEach(p=>{
    ctx.fillStyle = "rgba(255,215,120,0.6)";
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
    ctx.fill();

    p.y -= p.speed;

    if(p.y < 0){
      p.y = canvas.height;
      p.x = Math.random()*canvas.width;
    }
  });

  requestAnimationFrame(animateGold);
}

animateGold();



/* ===================================================== */
/* =============== 3. POPUP FIN (structure prête) ====== */
/* ===================================================== */
/* Création dynamique d’un popup custom
   (structure créée mais déclenchement ailleurs)
--------------------------------------------------------*/

const choixBtns = document.querySelectorAll("#decision .elden-btn");

const popup = document.createElement("div");
/* Styles popup */
popup.style.position = "fixed";
popup.style.top = "50%";
popup.style.left = "50%";
popup.style.transform = "translate(-50%,-50%) scale(0)";
popup.style.background = "#14141c";
popup.style.border = "1px solid #d4af37";
popup.style.padding = "40px";
popup.style.borderRadius = "15px";
popup.style.color = "#e6d3a3";
popup.style.textAlign = "center";
popup.style.zIndex = "9999";
popup.style.transition = "0.4s";
popup.style.maxWidth = "500px";

document.body.appendChild(popup);



/* ===================================================== */
/* =============== 4. COOKIE BANNER SIMPLE ============== */
/* ===================================================== */

if(!localStorage.getItem("cookieAccepted")){
  // création bannière simple
}



/* ===================================================== */
/* =============== 5. COOKIE BANNER STYLE ELDEN ======== */
/* ===================================================== */
/* Version immersive avec animation d’apparition
--------------------------------------------------------*/

document.addEventListener("DOMContentLoaded", ()=>{
  if(!localStorage.getItem("eldenCookie")){
    // création + animation + bouton accepter
  }
});



/* ===================================================== */
/* =============== 6. MENU HAMBURGER ==================== */
/* ===================================================== */
/* Gestion ouverture / fermeture mobile
--------------------------------------------------------*/

const toggleBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");
const navbar = document.querySelector(".navbar");

if(toggleBtn){
  toggleBtn.addEventListener("click", ()=>{
    toggleBtn.classList.toggle("active");
    navMenu.classList.toggle("active");
    navbar.classList.toggle("open");
  });
}

// Fermeture auto si on clique un lien
document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click",()=>{
    navMenu.classList.remove("active");
    toggleBtn.classList.remove("active");
    navbar.classList.remove("open");
  });
});



/* ===================================================== */
/* =============== 7. ANIMATION SCROLL CARDS ============ */
/* ===================================================== */
/* Apparition progressive au scroll
--------------------------------------------------------*/

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    }
  });
});

const elements = document.querySelectorAll(".card-lore, .boss");

elements.forEach(el => {
  observer.observe(el);
});



/* ===================================================== */
/* =============== 8. NAVBAR EFFET SCROLL =============== */
/* ===================================================== */
/* Ajoute .nav-scroll quand on descend
--------------------------------------------------------*/

window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  nav.classList.toggle('nav-scroll', window.scrollY > 50);
});
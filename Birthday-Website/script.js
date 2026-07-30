/* ==========================================================
   HAPPY BIRTHDAY MUMAL ❤️
   Version 2.0
   Part 1
==========================================================*/

/* ==========================================
   AOS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 1000,
            once: true

        });

    }

});

/* ==========================================
   LOADER & AUTOPLAY
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("loader-hide");

        setTimeout(() => {

            loader.style.display = "none";
            
            // Attempt to autoplay music after loading
            const bgMusic = document.getElementById("bgMusic");
            const mBtn = document.getElementById("musicBtn");
            
            if (bgMusic && mBtn) {
                bgMusic.play().then(() => {
                    // We need to update the global isPlaying variable defined later
                    window.isPlaying = true;
                    
                    const mIcon = mBtn.querySelector(".music-icon");
                    if (mIcon) mIcon.innerHTML = "⏸️";
                    
                    mBtn.classList.add("playing");
                }).catch((err) => {
                    console.warn("Autoplay prevented by browser policy. Prompting user.", err);
                    // Add a class to draw attention to the play button
                    mBtn.classList.add("shake-animation");
                });
            }

        },1000);

    },2500);

});

/* ==========================================
   CURSOR GLOW
========================================== */

const cursorGlow = document.getElementById("cursorGlow");

document.addEventListener("mousemove",(e)=>{

    cursorGlow.style.left = e.clientX + "px";

    cursorGlow.style.top = e.clientY + "px";

});

/* ==========================================
   FLOATING HEARTS
========================================== */

const heartContainer = document.getElementById("floatingHearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.classList.add("heart");

    heart.style.position = "absolute";

    heart.style.left = Math.random()*100 + "%";

    heart.style.bottom = "-50px";

    heart.style.fontSize = (18 + Math.random()*18)+"px";

    heart.style.opacity = ".7";

    heart.style.transition = "linear";

    heartContainer.appendChild(heart);

    let y = -50;

    const speed = 1 + Math.random()*2;

    const move = setInterval(()=>{

        y += speed;

        heart.style.bottom = y + "px";

        heart.style.left =
        (parseFloat(heart.style.left)+
        Math.sin(y/40)*0.15)+"%";

        if(y > window.innerHeight + 100){

            clearInterval(move);

            heart.remove();

        }

    },20);

}

setInterval(createHeart,700);

/* ==========================================
   CANVAS STARS
========================================== */

const canvas = document.getElementById("starsCanvas");

const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas(){

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);

function createStars(){

    stars=[];

    for(let i=0;i<180;i++){

        stars.push({

            x:Math.random()*canvas.width,

            y:Math.random()*canvas.height,

            r:Math.random()*2,

            a:Math.random(),

            speed:Math.random()*0.02

        });

    }

}

createStars();

function animateStars(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    stars.forEach(star=>{

        ctx.beginPath();

        ctx.globalAlpha=star.a;

        ctx.fillStyle="white";

        ctx.arc(star.x,star.y,star.r,0,Math.PI*2);

        ctx.fill();

        star.a += star.speed;

        if(star.a>1 || star.a<0.2){

            star.speed *= -1;

        }

    });

    requestAnimationFrame(animateStars);

}

animateStars();

/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* ==========================================
   COUNTDOWN
========================================== */

const birthday = new Date("August 6, 2026 00:00:00").getTime();

function updateCountdown(){

    const now = new Date().getTime();

    const distance = birthday - now;

    if(distance < 0){

        document.getElementById("days").textContent="🎉";

        document.getElementById("hours").textContent="00";

        document.getElementById("minutes").textContent="00";

        document.getElementById("seconds").textContent="00";

        return;

    }

    const days = Math.floor(distance/(1000*60*60*24));

    const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    const minutes = Math.floor((distance%(1000*60*60))/(1000*60));

    const seconds = Math.floor((distance%(1000*60))/1000);

    document.getElementById("days").textContent=days;

    document.getElementById("hours").textContent=hours;

    document.getElementById("minutes").textContent=minutes;

    document.getElementById("seconds").textContent=seconds;

}

updateCountdown();

setInterval(updateCountdown,1000);

console.log("❤️ Birthday Website Loaded Successfully ❤️");
/* ==========================================================
   MUSIC PLAYER
========================================================== */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

window.isPlaying = false;

function disableMusicButton(reason) {

    if (!musicBtn) return;

    musicBtn.disabled = true;

    musicBtn.title = reason;

    musicBtn.innerHTML = "🔇";

    musicBtn.classList.remove("playing");

    musicBtn.style.cursor = "not-allowed";

}

if (music) {

    music.addEventListener("error", () => {

        disableMusicButton("Audio unavailable");

    });

    music.addEventListener("abort", () => {

        disableMusicButton("Audio unavailable");

    });

}

if (musicBtn && music) {

    musicBtn.addEventListener("click", async () => {

        try {

            // Remove attention-grabbing shake animation if user interacts
            musicBtn.classList.remove("shake-animation");
            
            const musicIcon = musicBtn.querySelector(".music-icon");

            if (!window.isPlaying) {

                await music.play();

                window.isPlaying = true;

                if (musicIcon) musicIcon.innerHTML = "⏸️";

                musicBtn.classList.add("playing");

            } else {

                music.pause();

                window.isPlaying = false;

                if (musicIcon) musicIcon.innerHTML = "🎵";

                musicBtn.classList.remove("playing");

            }

        } catch (err) {

            console.log("Music playback blocked:", err);

            disableMusicButton("Audio unavailable");

        }

    });

}

/* ==========================================================
   LETTER TYPING EFFECT
========================================================== */

const letterMessage = `Dear Mumal ❤️,

Happy Birthday!!

I honestly don't know where to begin...

Thank you for all the laughs,
all the random conversations,
and every memory we've created together.

You are one of the most special people in my life.

I know you're working incredibly hard for NEET.

Whenever things become difficult,
remember this...

Every page you study,
every late-night revision,
every test you solve,

is taking you one step closer
to becoming the amazing doctor
you're dreaming of becoming.

I believe in you.

Always keep smiling.

Always keep shining.

Happy Birthday once again ❤️

— Amit`;

const typingElement = document.getElementById("typingText");

let letterStarted = false;

function typeLetter(text, element, speed = 35) {

    let i = 0;

    function typing() {

        if (i < text.length) {

            element.textContent += text.charAt(i);

            i++;

            setTimeout(typing, speed);

        }

    }

    typing();

}

if (typingElement) {

    const letterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting && !letterStarted) {

                letterStarted = true;

                typeLetter(letterMessage, typingElement);

            }

        });

    }, {

        threshold: 0.4

    });

    letterObserver.observe(typingElement);

}

/* ==========================================================
   GALLERY LIGHTBOX
========================================================== */

const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.createElement("div");
lightbox.id = "lightbox";

const lightboxClose = document.createElement("span");
lightboxClose.className = "lightbox-close";
lightboxClose.innerHTML = "&times;";

const lightboxCounter = document.createElement("span");
lightboxCounter.className = "lightbox-counter";

const lightboxPrev = document.createElement("button");
lightboxPrev.className = "lightbox-nav lightbox-prev";
lightboxPrev.innerHTML = "&#10094;";

const lightboxNext = document.createElement("button");
lightboxNext.className = "lightbox-nav lightbox-next";
lightboxNext.innerHTML = "&#10095;";

const lightboxImage = document.createElement("img");

lightbox.appendChild(lightboxClose);
lightbox.appendChild(lightboxCounter);
lightbox.appendChild(lightboxPrev);
lightbox.appendChild(lightboxImage);
lightbox.appendChild(lightboxNext);

document.body.appendChild(lightbox);

let currentImageIndex = 0;

function updateLightbox(index) {
    if (index < 0) index = galleryImages.length - 1;
    if (index >= galleryImages.length) index = 0;
    currentImageIndex = index;
    
    const img = galleryImages[currentImageIndex];
    lightboxImage.src = img.src;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
}

lightboxPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    updateLightbox(currentImageIndex - 1);
});

lightboxNext.addEventListener("click", (e) => {
    e.stopPropagation();
    updateLightbox(currentImageIndex + 1);
});

function createImageFallbackSrc(label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="280"><rect width="100%" height="100%" fill="#1a1a1a"/><text x="50%" y="50%" fill="#ffffff" font-family="Poppins, sans-serif" font-size="22" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

galleryImages.forEach((image, index) => {
    image.addEventListener("error", () => {
        if (image.dataset.fallbackDone) return;
        image.dataset.fallbackDone = "true";
        image.alt = "Image unavailable";
        image.style.objectFit = "contain";
        image.style.background = "rgba(255,255,255,.06)";
        image.style.padding = "24px";
        image.src = createImageFallbackSrc("Image unavailable");
    });

    image.addEventListener("click", () => {
        lightbox.classList.add("active");
        updateLightbox(index);
    });
});

lightbox.addEventListener("click", (e) => {
    // Only close if clicking outside the image and arrows
    if (e.target !== lightboxImage && !e.target.classList.contains("lightbox-nav")) {
        lightbox.classList.remove("active");
    }
});

/* ==========================================================
   SCROLL REVEAL
========================================================== */

const sections = document.querySelectorAll(

"#story,#gallery,#letter,#doctor"

);

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(60px)";

    section.style.transition = "1s";

    revealObserver.observe(section);

});

/* ==========================================================
   SHOOTING STAR
========================================================== */

function createShootingStar() {

    const star = document.createElement("div");

    star.style.position = "fixed";

    star.style.width = "3px";

    star.style.height = "120px";

    star.style.background =
        "linear-gradient(white, transparent)";

    star.style.left =
        Math.random() * window.innerWidth + "px";

    star.style.top = "-150px";

    star.style.transform = "rotate(30deg)";

    star.style.opacity = ".8";

    star.style.pointerEvents = "none";

    star.style.zIndex = "-1";

    document.body.appendChild(star);

    let y = -150;

    let x = parseFloat(star.style.left);

    const animation = setInterval(() => {

        y += 18;

        x += 8;

        star.style.top = y + "px";

        star.style.left = x + "px";

        if (y > window.innerHeight + 150) {

            clearInterval(animation);

            star.remove();

        }

    }, 16);

}

setInterval(createShootingStar, 7000);

/* ==========================================================
   MUSIC BUTTON HOVER
========================================================== */

musicBtn.addEventListener("mouseenter", () => {

    musicBtn.style.transform = "scale(1.15)";

});

musicBtn.addEventListener("mouseleave", () => {

    musicBtn.style.transform = "scale(1)";

});

console.log("✅ Script Part 2 Loaded");
/* ==========================================================
   SCRIPT PART 3A
   Cake Animation + Scroll Button
==========================================================*/

/* ==========================================================
   BIRTHDAY CAKE
==========================================================*/

const cake = document.getElementById("birthdayCake");

let cakeClicked = false;

if(cake){

cake.addEventListener("mouseenter",()=>{

cake.style.transform="scale(1.08) rotate(-3deg)";

});

cake.addEventListener("mouseleave",()=>{

if(!cakeClicked){

cake.style.transform="scale(1)";

}

});

cake.addEventListener("click",()=>{

if(cakeClicked) return;

cakeClicked=true;

cake.style.transition="1s";

cake.style.transform="scale(1.15)";

cake.classList.add("cake-celebrate");

/* Blow Candle */

const flames=document.querySelectorAll(".flame");

flames.forEach(flame=>{

flame.style.opacity="0";

});

/* Hearts */

heartExplosion();

/* Fireworks */

if(typeof startFireworks==="function"){

startFireworks();

}

/* Confetti */

if(typeof startConfetti==="function"){

startConfetti();

}

/* Final Message */

setTimeout(()=>{

const final=document.getElementById("finalMessage");

if(final){

final.scrollIntoView({

behavior:"smooth"

});

}

},2500);

});

}

/* ==========================================================
   HEART EXPLOSION
==========================================================*/

function heartExplosion(){

for(let i=0;i<35;i++){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=(window.innerWidth/2)+"px";

heart.style.top=(window.innerHeight/2)+"px";

heart.style.fontSize=(18+Math.random()*18)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="99999";

document.body.appendChild(heart);

const angle=Math.random()*Math.PI*2;

const distance=120+Math.random()*180;

const x=Math.cos(angle)*distance;

const y=Math.sin(angle)*distance;

heart.animate([

{

transform:"translate(0,0) scale(1)",

opacity:1

},

{

transform:`translate(${x}px,${y}px) scale(.2)`,

opacity:0

}

],{

duration:1400,

easing:"ease-out"

});

setTimeout(()=>{

heart.remove();

},1400);

}

}

/* ==========================================================
   BACK TO TOP BUTTON
==========================================================*/

const topButton=document.getElementById("topBtn");

if(topButton){

window.addEventListener("scroll",()=>{

if(window.scrollY>600){

topButton.style.display="flex";

}

else{

topButton.style.display="none";

}

});

topButton.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}

/* ==========================================================
   HERO BUTTON PULSE
==========================================================*/

const heroBtn=document.querySelector(".btn");

if(heroBtn){

setInterval(()=>{

heroBtn.animate([

{

transform:"scale(1)"

},

{

transform:"scale(1.06)"

},

{

transform:"scale(1)"

}

],{

duration:1400

});

},3500);

}

/* ==========================================================
   ACTIVE NAVBAR
==========================================================*/

const allSections=document.querySelectorAll("section");

const navItems=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

allSections.forEach(section=>{

const top=section.offsetTop-150;

if(window.scrollY>=top){

current=section.id;

}

});

navItems.forEach(item=>{

item.classList.remove("active");

if(item.getAttribute("href")==="#"+current){

item.classList.add("active");

}

});

});

/* ==========================================================
   FINAL MESSAGE FADE
==========================================================*/

const finalMessage=document.querySelector(".final-box");

if(finalMessage){

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(50px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:1200,

fill:"forwards"

});

}

});

});

observer.observe(finalMessage);

}

console.log("✅ Script Part 3A Loaded");
/* ==========================================================
   SCRIPT PART 3B-1
   FIREWORK ENGINE
========================================================== */

const fireworksCanvas = document.getElementById("fireworksCanvas");

const fwCtx = fireworksCanvas.getContext("2d");

function resizeFireworksCanvas(){

    fireworksCanvas.width = window.innerWidth;

    fireworksCanvas.height = window.innerHeight;

}

resizeFireworksCanvas();

window.addEventListener("resize", resizeFireworksCanvas);

/* ==========================================================
   FIREWORK PARTICLE
========================================================== */

class FireworkParticle{

    constructor(x,y,color){

        this.x = x;

        this.y = y;

        this.color = color;

        this.radius = 2 + Math.random()*2;

        this.speed = 2 + Math.random()*6;

        this.angle = Math.random()*Math.PI*2;

        this.life = 100;

        this.alpha = 1;

        this.gravity = 0.05;

        this.vx = Math.cos(this.angle)*this.speed;

        this.vy = Math.sin(this.angle)*this.speed;

    }

    update(){

        this.x += this.vx;

        this.y += this.vy;

        this.vy += this.gravity;

        this.life--;

        this.alpha = this.life / 100;

    }

    draw(){

        fwCtx.save();

        fwCtx.globalAlpha = this.alpha;

        fwCtx.beginPath();

        fwCtx.arc(

            this.x,

            this.y,

            this.radius,

            0,

            Math.PI*2

        );

        fwCtx.fillStyle = this.color;

        fwCtx.fill();

        fwCtx.restore();

    }

}

/* ==========================================================
   STORAGE
========================================================== */

const fireworks = [];

/* ==========================================================
   CREATE FIREWORK
========================================================== */

function createFirework(x,y){

    const colors=[

        "#ff4f87",

        "#ffd166",

        "#8b5cf6",

        "#00e5ff",

        "#ffffff",

        "#7CFC00",

        "#ff9933"

    ];

    const color =

    colors[Math.floor(Math.random()*colors.length)];

    for(let i=0;i<90;i++){

        fireworks.push(

            new FireworkParticle(

                x,

                y,

                color

            )

        );

    }

}

/* ==========================================================
   DRAW LOOP
========================================================== */

function animateFireworks(){

    fwCtx.clearRect(

        0,

        0,

        fireworksCanvas.width,

        fireworksCanvas.height

    );

    for(let i=fireworks.length-1;i>=0;i--){

        const particle = fireworks[i];

        particle.update();

        particle.draw();

        if(particle.life<=0){

            fireworks.splice(i,1);

        }

    }

    requestAnimationFrame(

        animateFireworks

    );

}

animateFireworks();

console.log("✅ Firework Engine Ready");
/* ==========================================================
   SCRIPT PART 3B-2
   FIREWORK LAUNCHER
==========================================================*/

/* ==========================================================
   START FIREWORKS
==========================================================*/

let fireworksRunning = false;

function startFireworks(){

    if(fireworksRunning) return;

    fireworksRunning = true;

    let count = 0;

    const show = setInterval(()=>{

        const x =
        100 + Math.random() *
        (window.innerWidth - 200);

        const y =
        80 + Math.random() *
        (window.innerHeight / 2);

        createFirework(x,y);

        count++;

        if(count >= 20){

            clearInterval(show);

            fireworksRunning = false;

        }

    },350);

}

/* ==========================================================
   GRAND FINALE
==========================================================*/

function grandFinale(){

    for(let i=0;i<12;i++){

        setTimeout(()=>{

            createFirework(

                Math.random()*window.innerWidth,

                60 + Math.random()*250

            );

        },i*180);

    }

}

/* ==========================================================
   RANDOM SKY FIREWORKS
==========================================================*/

let skyFireworks = false;

function startSkyFireworks(){

    if(skyFireworks) return;

    skyFireworks = true;

    setInterval(()=>{

        if(!skyFireworks) return;

        createFirework(

            Math.random()*window.innerWidth,

            60 + Math.random()*250

        );

    },5000);

}

/* ==========================================================
   STOP RANDOM FIREWORKS
==========================================================*/

function stopSkyFireworks(){

    skyFireworks = false;

}

/* ==========================================================
   AUTO ON BIRTHDAY
==========================================================*/

const today = new Date();

if(

today.getDate() === 6 &&

today.getMonth() === 7

){

    setTimeout(()=>{

        startFireworks();

    },3000);

}

/* ==========================================================
   END
==========================================================*/

console.log("🎆 Fireworks Ready!");
/* ==========================================================
   SCRIPT PART 3C
   CONFETTI + BALLOONS + CELEBRATION
==========================================================*/

/* ==========================================================
   CONFETTI
==========================================================*/

let confettiRunning = false;

function startConfetti(){

    if(confettiRunning) return;

    confettiRunning = true;

    const colors = [

        "#ff4f87",
        "#8b5cf6",
        "#ffd166",
        "#00e5ff",
        "#ffffff",
        "#7CFC00"

    ];

    for(let i=0;i<180;i++){

        const piece = document.createElement("div");

        piece.style.position = "fixed";

        piece.style.width = "8px";

        piece.style.height = "15px";

        piece.style.left = Math.random()*window.innerWidth+"px";

        piece.style.top = "-20px";

        piece.style.background =
        colors[Math.floor(Math.random()*colors.length)];

        piece.style.borderRadius = "3px";

        piece.style.pointerEvents = "none";

        piece.style.zIndex = "99999";

        document.body.appendChild(piece);

        let x = parseFloat(piece.style.left);

        let y = -20;

        let rotate = Math.random()*360;

        const speed = 3 + Math.random()*4;

        const drift = -2 + Math.random()*4;

        const fall = setInterval(()=>{

            y += speed;

            x += drift;

            rotate += 8;

            piece.style.top = y+"px";

            piece.style.left = x+"px";

            piece.style.transform =
            `rotate(${rotate}deg)`;

            if(y > window.innerHeight + 50){

                clearInterval(fall);

                piece.remove();

            }

        },16);

    }

    setTimeout(()=>{

        confettiRunning = false;

    },5000);

}

/* ==========================================================
   BALLOONS
==========================================================*/

function createBalloon(){

    const balloon = document.createElement("div");

    balloon.innerHTML = "🎈";

    balloon.style.position = "fixed";

    balloon.style.bottom = "-80px";

    balloon.style.left =
    Math.random()*window.innerWidth+"px";

    balloon.style.fontSize =
    (28+Math.random()*25)+"px";

    balloon.style.pointerEvents = "none";

    balloon.style.zIndex = "9999";

    document.body.appendChild(balloon);

    let y = -80;

    const float = setInterval(()=>{

        y += 2;

        balloon.style.bottom = y+"px";

        balloon.style.left =
        (parseFloat(balloon.style.left)+
        Math.sin(y/40))*1+"px";

        if(y > window.innerHeight+100){

            clearInterval(float);

            balloon.remove();

        }

    },20);

}

function launchBalloons(){

    for(let i=0;i<18;i++){

        setTimeout(()=>{

            createBalloon();

        },i*180);

    }

}

/* ==========================================================
   FINAL MESSAGE
==========================================================*/

function showFinalMessage(){

    const box = document.querySelector(".final-box");

    if(!box) return;

    box.animate([

        {

            opacity:0,

            transform:"translateY(60px)"

        },

        {

            opacity:1,

            transform:"translateY(0)"

        }

    ],{

        duration:1200,

        fill:"forwards"

    });

}

/* ==========================================================
   COMPLETE CELEBRATION
==========================================================*/

const cakeButton = document.getElementById("birthdayCake");

if(cakeButton){

    cakeButton.addEventListener("click",()=>{

        startConfetti();

        launchBalloons();

        setTimeout(()=>{

            showFinalMessage();

        },1200);

    });

}

/* ==========================================================
   SECRET KEYBOARD MESSAGE
==========================================================*/

let typed = "";

document.addEventListener("keydown",(e)=>{

    typed += e.key.toLowerCase();

    if(typed.length > 20){

        typed = typed.slice(-20);

    }

    if(typed.includes("mumal")){

        alert(

`❤️ Secret Message ❤️

Happy Birthday Mumal!

May all your dreams come true.

Keep smiling.

- Amit`

        );

        typed = "";

    }

});

console.log("🎉 Celebration Module Loaded");
/* ==========================================================
   SCRIPT PART 4
   PREMIUM EFFECTS
==========================================================*/

/* ==========================================================
   HERO PARALLAX
==========================================================*/

const hero = document.querySelector("#home");

window.addEventListener("mousemove",(e)=>{

    if(!hero) return;

    const x = (window.innerWidth/2 - e.clientX)/40;

    const y = (window.innerHeight/2 - e.clientY)/40;

    hero.style.backgroundPosition = `${x}px ${y}px`;

});

/* ==========================================================
   FLOATING LOGO
==========================================================*/

const logo = document.querySelector(".logo");

if(logo){

setInterval(()=>{

logo.animate([

{

transform:"translateY(0px)"

},

{

transform:"translateY(-6px)"

},

{

transform:"translateY(0px)"

}

],{

duration:2200

});

},2200);

}

/* ==========================================================
   RANDOM LOVE QUOTES
==========================================================*/

const quotes=[

"You make ordinary moments unforgettable ❤️",

"Never stop smiling 😊",

"Future Doctor in Progress 👩‍⚕️",

"Every memory with you is special ✨",

"You deserve all the happiness in the world ❤️",

"Keep believing in yourself 🌸"

];

const heroText=document.querySelector(".hero-text");

if(heroText){

setInterval(()=>{

heroText.animate([

{

opacity:0

},

{

opacity:1

}

],{

duration:800,

fill:"forwards"

});

heroText.innerHTML=quotes[Math.floor(Math.random()*quotes.length)];

},12000);

}

/* ==========================================================
   IMAGE TILT EFFECT
==========================================================*/

document.querySelectorAll(".gallery img").forEach(img=>{

img.addEventListener("mousemove",(e)=>{

const rect=img.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x/rect.width)-0.5)*18;

const rotateX=((y/rect.height)-0.5)*-18;

img.style.transform=

`perspective(900px)
 rotateX(${rotateX}deg)
 rotateY(${rotateY}deg)
 scale(1.05)`;

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});

/* ==========================================================
   SPARKLE CURSOR
==========================================================*/

document.addEventListener("mousemove",(e)=>{

const sparkle=document.createElement("div");

sparkle.innerHTML="✨";

sparkle.style.position="fixed";

sparkle.style.left=e.clientX+"px";

sparkle.style.top=e.clientY+"px";

sparkle.style.pointerEvents="none";

sparkle.style.zIndex="99999";

sparkle.style.fontSize="12px";

document.body.appendChild(sparkle);

sparkle.animate([

{

opacity:1,

transform:"translateY(0)"

},

{

opacity:0,

transform:"translateY(-25px)"

}

],{

duration:700

});

setTimeout(()=>{

sparkle.remove();

},700);

});

/* ==========================================================
   AUTO SCROLL INDICATOR
==========================================================*/

let lastScroll=0;

window.addEventListener("scroll",()=>{

const current=window.scrollY;

if(current>lastScroll){

document.body.style.cursor="default";

}

lastScroll=current;

});

/* ==========================================================
   FINAL GREETING
==========================================================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

console.log(

"%c❤️ Happy Birthday Mumal ❤️",

"font-size:30px;color:#ff4f87;font-weight:bold;"

);

console.log(

"%cMade with ❤️ by Amit",

"font-size:18px;color:#ffffff"

);

},4000);

});

/* ==========================================================
   SECRET DOUBLE CLICK
==========================================================*/

document.body.addEventListener("dblclick",()=>{

const secret=document.createElement("div");

secret.innerHTML="❤️ Happy Birthday Mumal ❤️";

secret.style.position="fixed";

secret.style.top="50%";

secret.style.left="50%";

secret.style.transform="translate(-50%,-50%)";

secret.style.fontSize="45px";

secret.style.fontWeight="bold";

secret.style.color="#ff4f87";

secret.style.zIndex="999999";

secret.style.textShadow="0 0 20px #ff4f87";

document.body.appendChild(secret);

secret.animate([

{

opacity:0,

transform:"translate(-50%,-40%) scale(.8)"

},

{

opacity:1,

transform:"translate(-50%,-50%) scale(1)"

},

{

opacity:0,

transform:"translate(-50%,-60%) scale(1.2)"

}

],{

duration:3000

});

setTimeout(()=>{

secret.remove();

},3000);

});

/* ==========================================================
   END OF PROJECT
==========================================================*/

console.log("🚀 Version 1.0 Complete");

/* ==========================================================
   VIDEO AUTOPLAY OBSERVER
==========================================================*/
const memoryVideo = document.querySelector(".memory-video");

if (memoryVideo) {
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Try to play the video when it comes into view
                memoryVideo.play().catch(err => {
                    console.log("Video autoplay blocked by browser policy:", err);
                });
            } else {
                // Pause the video when it goes out of view to save resources
                memoryVideo.pause();
            }
        });
    }, {
        threshold: 0.5 // Trigger when 50% of the video is visible
    });
    
    videoObserver.observe(memoryVideo);
}
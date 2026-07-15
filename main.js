// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


// ==========================
// Countdown
// ==========================

const targetDate = new Date("July 31, 2026 19:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

setInterval(()=>{

    const now = new Date().getTime();

    const distance = targetDate - now;

    if(distance <= 0){

        days.innerHTML="00";
        hours.innerHTML="00";
        minutes.innerHTML="00";
        seconds.innerHTML="00";

        return;

    }

    days.innerHTML=Math.floor(distance/(1000*60*60*24));

    hours.innerHTML=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    minutes.innerHTML=Math.floor((distance%(1000*60*60))/(1000*60));

    seconds.innerHTML=Math.floor((distance%(1000*60))/1000);

},1000);


// ==========================
// Fade Animation
// ==========================

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

document.querySelectorAll("section").forEach(sec=>{

    observer.observe(sec);

});


// ==========================
// Hero Animation
// ==========================

window.addEventListener("load",()=>{

    gsap.from(".subtitle",{

        y:40,
        opacity:0,
        duration:1

    });

    gsap.from(".hero h1",{

        y:60,
        opacity:0,
        delay:.3,
        duration:1.2

    });

    gsap.from(".date",{

        y:40,
        opacity:0,
        delay:.8,
        duration:1

    });

    gsap.from(".btn",{

        scale:.8,
        opacity:0,
        delay:1.2,
        duration:.8

    });

});


// ==========================
// Gallery Hover
// ==========================

document.querySelectorAll(".gallery img").forEach(img=>{

    img.addEventListener("mousemove",()=>{

        img.style.transform="scale(1.05)";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1)";

    });

});
const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.classList.add("active");

}

else{

navbar.classList.remove("active");

}

});
// Loader

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},1800);

});

// Back To Top

const topBtn=document.getElementById("backTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="flex";

}

else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// Music

const music=document.getElementById("music");

const musicBtn=document.getElementById("musicBtn");

let playing=false;

musicBtn.onclick=()=>{

if(!playing){

music.play();

musicBtn.style.background="#C8A96A";

musicBtn.style.color="#0B1F3A";

playing=true;

}else{

music.pause();

musicBtn.style.background="#0B1F3A";

musicBtn.style.color="#fff";

playing=false;

}

};
/* ================= LIGHTBOX ================= */

const galleryImages=document.querySelectorAll(".gallery img");

const lightbox=document.getElementById("lightbox");

const lightboxImg=document.getElementById("lightboxImg");

const closeBtn=document.querySelector(".close");

galleryImages.forEach(img=>{

    img.onclick=()=>{

        lightbox.style.display="flex";

        lightboxImg.src=img.src;

    }

});

closeBtn.onclick=()=>{

    lightbox.style.display="none";

}

lightbox.onclick=(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

}

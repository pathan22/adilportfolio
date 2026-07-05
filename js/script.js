console.log("Portfolio Loaded Successfully 🚀");



const words = [

    "Web Developer",

    "Python Developer",

    "Cyber Security Student",

    "Freelancer"

];

let wordIndex = 0;

let letterIndex = 0;

let currentWord = "";

let currentLetters = "";

const typing = document.getElementById("typing");

function type() {

    if (letterIndex < words[wordIndex].length) {

        currentLetters += words[wordIndex][letterIndex];

        typing.innerHTML = currentLetters + "|";

        letterIndex++;

        setTimeout(type,100);

    }

    else{

        setTimeout(erase,1500);

    }

}

function erase(){

    if(letterIndex>0){

        currentLetters=currentWord.slice(0,letterIndex-1);

        typing.innerHTML=currentLetters+"|";

        letterIndex--;

        setTimeout(erase,50);

    }

    else{

        wordIndex++;

        if(wordIndex>=words.length){

            wordIndex=0;

        }

        currentWord=words[wordIndex];

        currentLetters="";

        type();

    }

}

currentWord=words[wordIndex];

type();




const glow=document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(window.scrollY>40){

header.style.background="rgba(8,10,20,.92)";

}

else{

header.style.background="rgba(8,10,20,.55)";

}

});



const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    nav.classList.toggle("active");
});

document.addEventListener("click", function (e) {

    // Agar click menu ke bahar aur button ke bahar hua
    if (
        !nav.contains(e.target) &&
        !menuBtn.contains(e.target)
    ) {
        nav.classList.remove("active");
    }

});

// Link click pe bhi close
document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});
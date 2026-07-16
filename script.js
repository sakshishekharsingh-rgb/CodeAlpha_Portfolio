// typing

const text =  "Aspiring Frontend Developer";
const typingText = document.getElementById(typing);

let idx = 0;
function typeText(){
    if(idx < text.length){
        typingText.textContent += text.charAt(idx);
        idx++;
        setTimeout(typeText, 100);
    }
}
window.onload = typeText;

//scroll

document.querySelectorAll('nav a').forEach(link =>{
    link.addEventListener("click", function(e){
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior:"smooth"
        });
    });
});


//nav

const section = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", ()=>{
    let current = "";
    section.forEach(section=>{
        const sectionTop = section.offsetTop - 120;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link=>{

        link.classList.remove("active");
        if(link.getAttribute("href")=="#"+current){
            link.classList.add("active");
        }
    });
});

//animation

const revealElements = document.querySelectorAll("section");

function reveal(){

    revealElements.forEach(element=>{
        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){
            element.classList.add("show");
        }
    });
}
window.addEventListener("scroll", reveal);
reveal();


//top btn

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", ()=>{
    if(window.scrollY>300){
        topBtn.style.display="block";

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
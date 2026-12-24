const Navbar = document.getElementById("navbar");
const Hamburg = document.getElementById("hamburg");
const Navmenu = document.getElementById("navmenu")
const Navlink = document.querySelectorAll(".nav__link")

window.addEventListener('scroll', () =>{
    if(window.scrollY > 50){
        Navbar.classList.add(
            "bg-navbar/80"
        );
        Navbar.classList.remove('bg-transparent');
    }else{
       Navbar.classList.remove(
        'bg-navbar'
       )
       Navbar.classList.add('bg-transparent');
    }
})

Hamburg.addEventListener("click",()=>{
    Navmenu.classList.toggle('translate-x-full');
    Hamburg.classList.toggle("ri-menu-fold-fill");
    Hamburg.classList.toggle("ri-menu-unfold-fill");

})

Navlink.forEach(link =>{
    link.addEventListener("click",()=>{
        Navmenu.classList.add("translate-x-full")
    })
})


const typingElement = document.getElementById('typing');

const words = [
    "Network Engineering",
    'IT Support',
    'Software Development',
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentWord.substring(0, charIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        speed = 2000;
        isDeleting = true;
    } 
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 600;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

document.getElementById("year").textContent = new Date().getFullYear();
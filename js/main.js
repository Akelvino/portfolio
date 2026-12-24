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

const sr = ScrollReveal({
  origin: 'bottom',
  distance: '24px',
  duration: 3000,
  delay: 600,
  reset: true, 
});

// Reusable effect classes
sr.reveal('.header__content');
sr.reveal('.header__img', {origin:'right', distance:'100px'});
sr.reveal('.hero__icon', {delay:600, distance:'100px', interval:100});
sr.reveal('.about__cont');
sr.reveal('.card__skills',{delay:600, distance:'100px', interval:100});
sr.reveal('.exp__left',{origin:'left'});
sr.reveal('.exp__right',{origin:'right'});


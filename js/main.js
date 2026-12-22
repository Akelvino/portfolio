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
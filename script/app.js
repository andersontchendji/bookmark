function questionfaq(id, flechet){
    const reponse = document.getElementById(id);
    const fleche = flechet.querySelector('.fleche');
    if(reponse.style.display === "flex"){
        reponse.style.display = "none";
        fleche.style.transform = "rotate(0deg)";
    }
    else{
        reponse.style.display = "flex";
        fleche.style.transform = "rotate(180deg)";
    }
}
const menu1 = document.getElementById("FEATURES-body")
const menu2 = document.getElementById("FEATURES-body2")
const menu3 = document.getElementById("FEATURES-body3")
function FEATURESmenu1(id){
    if(menu1.style.display === "flex"){
        menu2.style.display = "none"
        menu3.style.display = "none"
    }
    else{
        menu1.style.display = "flex"
        menu2.style.display = "none"
        menu3.style.display = "none"
    }
}
function FEATURESmenu2(id){
     if(menu2.style.display === "flex"){
        menu1.style.display = "none"
        menu3.style.display = "none"
    }
    else{
        menu2.style.display = "flex"
        menu1.style.display = "none"
        menu3.style.display = "none"
    }
}
function FEATURESmenu3(id){
     if(menu3.style.display === "flex"){
        menu2.style.display = "none"
        menu1.style.display = "none"
    }
    else{
        menu3.style.display = "flex"
        menu2.style.display = "none"
        menu1.style.display = "none"
    }
}

//MOBILE MENU
const hamburgerBtn = document.getElementById("hamburger-btn");
const closeBtn = document.getElementById("close-btn");
const mobileNav = document.getElementById("mobile-nav");

function openMobileNav() {
    mobileNav.classList.add("open");
    mobileNav.setAttribute("aria-hidden", "false");
    document.body.classList.add("nav-open");
    const mobileHeader = document.querySelector("header.mobile");
    if (mobileHeader) mobileHeader.style.visibility = "hidden";
}

function closeMobileNav() {
    mobileNav.classList.remove("open");
    mobileNav.setAttribute("aria-hidden", "true");
    document.body.classList.remove("nav-open");
    const mobileHeader = document.querySelector("header.mobile");
    if (mobileHeader) mobileHeader.style.visibility = "visible";
}

if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", openMobileNav);
}

if (closeBtn) {
    closeBtn.addEventListener("click", closeMobileNav);
}

//Close menu when clicking a nav link
document.querySelectorAll(".mobile-nav-links a").forEach(function (link) {
    link.addEventListener("click", closeMobileNav);
});
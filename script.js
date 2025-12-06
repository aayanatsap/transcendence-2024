const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click" , () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
})

document.querySelectorAll(".nav-link").forEach(n => 
    n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}))



// ON SCROLL

const bodyE1 = document.body;
const barE1 = document.querySelector('.bar');
const updateBar = () => {
    let scrollPos = (window.scrollY /
    (bodyE1.scrollHeight - window.innerHeight)) *100;
    barE1.style.width = `${scrollPos}%`;
    requestAnimationFrame(updateBar);
};
updateBar();

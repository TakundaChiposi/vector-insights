/* =====================================
   VECTOR INSIGHTS
   MAIN JAVASCRIPT
===================================== */

/* ==========================
HERO SLIDER
========================== */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index){

slides.forEach(slide=>{
slide.classList.remove("active");
});

slides[index].classList.add("active");

}

function nextSlide(){

currentSlide++;

if(currentSlide >= slides.length){
currentSlide = 0;
}

showSlide(currentSlide);

}

/* Start slideshow */

if(slides.length > 0){

showSlide(currentSlide);

setInterval(nextSlide,5000);

}

/* ==========================
NAVBAR SCROLL EFFECT
========================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", ()=>{

if(window.scrollY > 50){

navbar.style.background = "rgba(31,47,82,.98)";
navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,.15)";

}else{

navbar.style.background = "rgba(31,47,82,.95)";
navbar.style.boxShadow = "none";

}

});
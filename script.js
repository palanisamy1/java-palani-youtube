document.querySelectorAll("a").forEach(link=>{

link.addEventListener("click",function(e){

if(this.getAttribute("href").startsWith("#")){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
});

}

});

});

document.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been received.");

this.reset();

});
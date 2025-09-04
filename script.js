const social = document.getElementById("socail");
const arrow = document.getElementById("arrow");
const options = document.getElementById("options");
const facebook = document.getElementById("facebook");
const youtube = document.getElementById("youtube");
const twitter = document.getElementById("twitter");
const linkedin = document.getElementById("linkedin");
const socialspan =document.getElementById("socialspan")


social.addEventListener("click", ()=> {
    options.classList.toggle("hide");
    arrow.classList.toggle("rotate")
})
facebook.addEventListener("click", ()=> {
    socialspan.innerhtml=facebook = "facebook";

})
console.log("start")
console.log(window.innerHeight
)
const speed = 0.1
function cuteee(){
    let r =document.querySelector(":root")
    let rstyle = getComputedStyle(r)
    let rsa = rstyle.getPropertyValue("--aaa")
    var bog = (window.scrollY/window.innerHeight)*2
    console.log(bog)
    r.style.setProperty('--aaa', bog);
    console.log("scroll")}

window.addEventListener("scroll",cuteee)
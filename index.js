let btns = document.querySelectorAll("button");
let secNone = document.querySelector(".secNone");
let secBlock = document.querySelector(".secBlock");
let h3 = document.querySelector(".secBlock h3");
let submint = document.querySelector("#sub");
let valueB ;

btns.forEach((el)=>{
    el.onclick = function(){
        btns.forEach((el) => el.style.backgroundColor = "#ffffff1c")
        el.style.backgroundColor = "hsl(25, 97%, 53%)"
        valueB = el.value
    }
})
submint.onclick = ()=>{
    if(!valueB) return;
    h3.textContent = `You selected ${valueB} out of 5 `
    secNone.classList.add("hidden");
    secBlock.classList.remove("hidden");
}

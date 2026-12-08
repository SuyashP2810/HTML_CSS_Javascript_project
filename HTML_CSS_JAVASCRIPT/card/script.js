let v = document.getElementById("d1");
let w="";
for(let i=0;i<=79;i++){
    w +=`<div class="card" id="q">
<img src="10-2-pokemon-picture.png"></div>`
}
v.innerHTML=w;

let imgs = document.querySelectorAll(".card img");
imgs.forEach(function(img) {
    img.addEventListener("click", function() {
        img.classList.toggle("selected");
    });
});
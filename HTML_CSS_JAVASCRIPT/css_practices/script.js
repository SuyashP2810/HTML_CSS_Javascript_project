let red=document.getElementById("a");
let blue=document.getElementById("s");
let green=document.getElementById("d");
let box=document.querySelector(".k");
red.addEventListener("click",function(){
 box.style.backgroundColor="red";
});

blue.addEventListener("click",function(){
 box.style.backgroundColor="blue";
});

green.addEventListener("click",function(){
 box.style.backgroundColor="green";
});


red.addEventListener("mouseleave",function(){
 box.style.backgroundColor="white";
});

blue.addEventListener("mouseleave",function(){
 box.style.backgroundColor="white";
});

green.addEventListener("mouseleave",function(){
 box.style.backgroundColor="white";
});



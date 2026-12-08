let x=document.getElementById("s");
x.addEventListener("click",function(){
    x.style.color="white";
    x.innerHTML="Niraj";
    x.style.backgroundColor="red";
})

let y=document.getElementById("p");
y.addEventListener("mouseenter",function(){
  y.style.backgroundColor="red";
  y.style.color="yellow";
})

y.addEventListener("mouseleave",function(){
  y.style.backgroundColor="white";
  y.style.color="black";
})

let z=document.getElementById("w");

z.addEventListener("mouseenter",function(){
   let s=Math.floor(Math.random()*100);
   let p=Math.floor(Math.random()*256);
   z.innerHTML=s;
   z.style.backgroundColor=`rgb(0,${p},0)`;
})


let q=document.getElementById("h");
q.addEventListener("click",function(){
   q.style.color="red";
});

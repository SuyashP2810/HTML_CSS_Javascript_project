let b=document.getElementById("submit");
let one=document.querySelector(".one");
let two=document.querySelector(".two");

function changeFontColor(){
    let p=Math.floor(Math.random()*256);
     let d=Math.floor(Math.random()*256);
      let u=Math.floor(Math.random()*256);
    one.style.backgroundColor=`rgb(${p},${d},${u})`;
    two.style.backgroundColor=`rgb(${p},${d},${u})`;
}






 
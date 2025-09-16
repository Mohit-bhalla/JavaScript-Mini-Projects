let input=document.getElementById("input");
let button=document.querySelectorAll("button");

button.forEach(element=>{           //loop and addeventlistener use hua
element.addEventListener("click",(e)=>{
    console.log(e.target.textContent);  //it give value of button which is clicked
   
    if(e.target.textContent==='c'){input.innerText="";}//c click krne par clear ho jayega

    else if(e.target.textContent==='<'){input.innerText=input.innerText.slice(0,-1);} //< one digit remove ho jayega
    
    else if(e.target.textContent=== '='){input.innerText=eval(input.innerText);} //eval function use hua jo ki string ko evaluate krta hai aur result deta hai
    
    else{input.innerText+=e.target.textContent;}//clicked button ki value print ho jayegi
    input.scrollLeft=input.scrollWidth; //left side se right side scroll ho jayega
})

})
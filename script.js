let calculatorContainer = document.querySelector(".container-calc");
let display = calculatorContainer.querySelector(".calc-area");

calculatorContainer.addEventListener("click",(e)=>{
   if (e.target.tagName ==='BUTTON'){
    switch(e.target.textContent){
        case('c'):
        clear();
        break;
        case('DEL'):
        deleteonevalue();
        break;
        case('='):
        evaluate();
        break;
        default:
            addToDisplayArea(e.target.textContent);
    }
   }
});
function clear (){
display.textContent="";
}
function addToDisplayArea(value){
    display.textContent = display.textContent + value;
}
function deleteonevalue(){
    let currentvalue=display.textContent;
    display.textContent=currentvalue.substring(0,currentvalue.length-1);
}
function evaluate(){
    try {
     let calculation=math.evaluate(display.textContent);
     display.textContent=calculation;
    }
   catch(error){
display.textContent="Error";
console.error(error);
   }
}


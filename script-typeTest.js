const testArea = document.getElementById("test-area");
const border = document.getElementsByClassName("test-area");
let text2 = document.querySelector(".text2 p");

const theTimer = document.querySelector(".timer");
let textNumber = document.querySelector(".mainNumber p");


let currentIndex = 0;



const textList= [
"There is a controversial issue regarding the impact of social media on society.",
"Social media on society.",
"Issue regarding the impact of social media.",
"There is a controversial."
]

text2.innerText=textList[0]

let mainText=text2.innerText

timerRunning = false;
var interval;

var timer = [0, 0, 0, 0]; 
function leadingZero(time) {
  if (time <= 9) {
    time = "0" + time;
  }
  return time;}

function runTimer() {
  timer[0] = Math.floor((timer[3] / 100) / 60); // minutes
  timer[1] = Math.floor((timer[3] / 100) % 60); // seconds
  timer[2] = Math.floor(timer[3] % 100);        // centiseconds

  // make a display array with padded values
  let currentTime = leadingZero(timer[0])+':'+leadingZero(timer[1]);

 theTimer.innerHTML = currentTime

  timer[3]++; // increase tick count
}




testArea.addEventListener("click", function() {
  let textEntered = testArea.value;
  let originTextMatch = mainText.substring(0,textEntered.length);
  
  if(mainText===textEntered){
  border[0].style.border="5px solid green";
  border[0].style.boxShadow="0 0px 20px  rgba(111, 255, 0, 0.5)";
   }else{ this.placeholder = ""
  border[0].style.border="5px solid #d6d3b5ff";
  border[0].style.boxShadow="0 0px 20px  #d5d6b5ff";}
});

document.addEventListener('click',function(e){
  if(e.target !== testArea){
    testArea.placeholder="متن را اینجا تایپ کنید"
    border[0].style.border="0px solid "
    border[0].style.boxShadow="none"
  } });
 
  
  testArea.addEventListener("input",function(){
  let textEntered = testArea.value;
  let originTextMatch = mainText.substring(0,textEntered.length);
  
  if(mainText===textEntered){
  border[0].style.border="5px solid green";
  border[0].style.boxShadow="0 0px 20px  rgba(111, 255, 0, 0.5)";
  clearInterval(interval);

  }else if(textEntered === originTextMatch){
       border[0].style.border="5px solid #d6d3b5ff";
       border[0].style.boxShadow="0 0px 20px  #d5d6b5ff";
      }
      else{
        border[0].style.border="5px solid red";
        border[0].style.boxShadow="0 0px 20px  rgba(255,0,0,0.5)";}
      })
      
      testArea.addEventListener("keypress", function() {
        if (testArea.innerHTML.length === 0 && timerRunning==false) {
          timerRunning = true;
          interval= setInterval(runTimer, 10);
        }
       });

//         const reset = document.querySelector(".Btn-Container");
//         reset.addEventListener("click", function() { 
//           clearInterval(interval);
//           interval = null;
//           timer = [0, 0, 0, 0];
//           timerRunning = false;
//           theTimer.innerHTML = "00:00";
//           testArea.value = "";
//           border[0].style.border="0px solid ";
//           border[0].style.boxShadow="none";
//           testArea.placeholder="متن را اینجا تایپ کنید";
//           console.log(mainText)

         
//         if (currentIndex < textList.length-1) {
//           currentIndex++;
//           text2.innerText = textList[currentIndex];
//           mainText = textList[currentIndex]}
//           textNumber.innerText = "Text Number " + (currentIndex + 1);
//  }); 

const next = document.querySelector(".btn-next");
const back = document.querySelector(".btn-back");
const reset = document.querySelector(".btn-reset");


console.log(reset)





reset.addEventListener("click", function () {
  clearInterval(interval);
  interval = null;
  timer = [0, 0, 0, 0];
  timerRunning = false;
  theTimer.innerHTML = "00:00";
  testArea.value = "";
  border[0].style.border = "0px solid";
  border[0].style.boxShadow = "none";

  testArea.placeholder = "متن را اینجا تایپ کنید";

  text2.style.transition = "opacity 300ms ease, transform 300ms ease";

  text2.style.opacity = "0";

});







next.addEventListener("click", function () {
  clearInterval(interval);
  interval = null;
  timer = [0, 0, 0, 0];
  timerRunning = false;
  theTimer.innerHTML = "00:00";
  testArea.value = "";
  border[0].style.border = "0px solid";
  border[0].style.boxShadow = "none";

  testArea.placeholder = "متن را اینجا تایپ کنید";

  // First fade out smoothly
  text2.style.transition = "opacity 300ms ease, transform 300ms ease";

  text2.style.opacity = "0";


  // Wait for fade-out, then change text and fade in
  setTimeout(() => {
    if (currentIndex < textList.length - 1) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }

    text2.innerText = textList[currentIndex];
    mainText = textList[currentIndex];
    textNumber.innerText = "Text Number " + (currentIndex + 1);

    // Fade-in
    text2.style.opacity = "1";
  
  }, 300); // matches fade-out duration
});






back.addEventListener("click", function () {
  clearInterval(interval);
  interval = null;
  timer = [0, 0, 0, 0];
  timerRunning = false;
  theTimer.innerHTML = "00:00";
  testArea.value = "";
  border[0].style.border = "0px solid";
  border[0].style.boxShadow = "none";

  testArea.placeholder = "متن را اینجا تایپ کنید";

  // First fade out smoothly
  text2.style.transition = "opacity 300ms ease, transform 300ms ease";

  text2.style.opacity = "0";


  // Wait for fade-out, then change text and fade in
  setTimeout(() => {
    if (currentIndex < textList.length - 1) {
      textNumber.innerText = "Text Number " + (currentIndex - 1);
      currentIndex--;


    }else if( currentIndex > textList.length - 1 ){

      textNumber.innerText = "Text Number " +"1";

      currentIndex = 1;

    }else {
      currentIndex = 0;
    }

    text2.innerText = textList[currentIndex];
    mainText = textList[currentIndex];
    

    // Fade-in
    text2.style.opacity = "1";
  
  }, 300); // matches fade-out duration
});

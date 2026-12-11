const startButton = document.getElementById("startSlides");
const fullscreenButton = document.getElementById("fullscreen");
const choiceButtons = document.getElementsByClassName("choiceButton");
const timeStats = document.getElementById("timeStats");
const slideImage = document.getElementById("slide");
let startTime = false;
let currentSlide = 0;
let canAdvance = true;
let slideChoice = 0;

for (let i = 0; i < choiceButtons.length; i ++){
  choiceButtons[i].onclick = function(){
    slideChoice = choiceButtons[i].id;
  }
}
startButton.onclick = function(){
  if (slideChoice != 0){
    startTime = Date.now();
    slideImage.requestFullscreen();
  }else{
    slide.alt = "what do you want me to do??? you dodn't preess which slideshow you want to see";
  }
};
fullscreenButton.onclick = function(){slideImage.requestFullscreen()};

function advanceSlide(){
  let fileName = "pictures/" + slideChoice + "/slide" + currentSlide + ".png";
  slideImage.src = fileName;

  if (currentSlide == 10){
    slideImage.alt = "the pecha kucha has finished";
  }
  
  if (currentSlide < 10){
    currentSlide ++;
  }
}

function main(){
  if (startTime){
    //10 seconds
    const slideInterval = 10;
    
    const deltaTime = Date.now() - startTime;
    const deltaSeconds = Math.floor(deltaTime / 1000);

    if (deltaSeconds % slideInterval == 0){
      if (canAdvance){
        advanceSlide();
      }
      canAdvance = false;
    }else{
      canAdvance = true;
    }

    timeStats.innerHTML = "START: " + startTime + "<br>DELTA: " + deltaTime / 1000;
  }
}

setInterval(main);

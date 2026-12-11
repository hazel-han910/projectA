
(function (){
  var stime = [];

  goBtn = document.querySelector(".card:nth-child(4) .btn.go");
  startBtn = document.querySelector(".part1 .btn.start");
  firstBtn = document.querySelector(".pop4 .btn.first");
  returnBtn = document.querySelector(".pop4 .btn.return");
  closeBtn = document.querySelector(".pop4 .btn.close")

  const sprite = document.querySelector(".part1 .sprite");
  const resultBox = document.querySelector(".part1 .resultBox");
  const introTxt = document.querySelector(".part1 .partTxt.intro");
  const endedTxt = document.querySelector(".part1 .partTxt.ended");

  const spritePlayer = createSpritePlayer(sprite, spriteEnded);
  
  startBtn.addEventListener("click", function(){
    this.parentElement.classList.add("off");
    spritePlayer.start(50);
  });

  returnBtn.addEventListener("click", function(){
    clearTimeout(stime[3]);
    this.classList.add("off");
    resultBox.classList.remove("on");
    endedTxt.classList.add("off");
    stime[3] = setTimeout(function(){
      spritePlayer.start(50);
    }, 300);
  });

  firstBtn.addEventListener("click", function(){
    document.querySelector(".part1").classList.remove("on");
    document.querySelector(".main").classList.add("on");
    document.querySelector(".main .orbit").classList.add("on");
    this.classList.add("off");
    returnBtn.classList.add("off");
    this.classList.add("off");
    resultBox.classList.remove("on");
    introTxt.classList.remove("off");
    endedTxt.classList.add("off");
    for(var i = 0; i > stime.length; i++){ clearTimeout(stime[i]); }
  });

  function spriteEnded(){
    stime[0] = setTimeout(function(){
      resultBox.classList.add("on");
        stime[1] = setTimeout(function(){
          endedTxt.classList.remove("off");
          stime[2] = setTimeout(function(){
            returnBtn.classList.remove("off");
          }, 500);
        }, 500);
    }, 300);
  }
})();



/*
// Sprite
var Sprite = document.querySelector(".part1 .aniBox .sprite");

var frame = 0;
var frameTotal = 48;
var frameWidth = 510;
var frameHeight = 510;
var targetLoops = 1;
var completedLoops = 0;
var playSprite = null;

function spriteStart(){
  frame += 1;
  frame %= frameTotal;
  Sprite.style.backgroundPosition = `${-frameWidth * (frame % 7)}px ${-frameHeight * Math.floor(frame / 7)}px`;
  if(frame === 0){
    completedLoops += 1;
    
    if(completedLoops >= targetLoops){
      clearTimeout(playSprite);
      playSprite = null;
      spriteEnded();
    }
  }
}
*/
(function (){
  curPop = document.querySelector(".pop4");
  goBtn = document.querySelector(".card:nth-child(4) .btn.go");
  startBtns = curPop.querySelectorAll(".btn.start");
  firstBtn = curPop.querySelector(".btn.first");
  returnBtn = curPop.querySelector(".btn.return");
  closeBtn = curPop.querySelector(".btn.close");
  
  var stime = [];
  const mainP = curPop.querySelector(".main");
  const part1 = curPop.querySelector(".part1");
  const part2 = curPop.querySelector(".part2");

  const pbtns = mainP.querySelectorAll(".pbtn");
  const Sprite1 = document.querySelector(".part1 .sprite");
  const resultBox = part1.querySelector(".resultBox");
  const introTxt1 = part1.querySelector(".partTxt.intro");
  const endedTxt1 = part1.querySelector(".partTxt.ended");

  const spritePlayer1 = createSpritePlayer(Sprite1, spriteEnded);

  pbtns.forEach(function(pbtn){
    pbtn.addEventListener("click", function(e){
      let $this = e.currentTarget;
      let btnData = $this.dataset.part;
      let parts = curPop.querySelectorAll(".part");
      parts.forEach(function(part){
        if(part.dataset.part === btnData){
          part.classList.add("on");
          mainP.classList.remove("on");
          mainP.querySelector(".orbit").classList.remove("on");
          firstBtn.classList.remove("off");
        }
      })

    });
  });
  goBtn.addEventListener("click", function(){
    ani[0] = setTimeout(function(){
      curPop.querySelector(".main").classList.add("on");
      curPop.querySelector(".main .aniBox .orbit").classList.add("on");
    }, 500);
  });

  startBtns.forEach(function(startBtn){
    startBtn.addEventListener("click", function(e){
      let $this = e.currentTarget;
      
      $this.parentElement.classList.add("off");
      if($this.closest(".part").classList.contains("part1")){
        spritePlayer1.start(50);
      }else if($this.closest(".part").classList.contains("part2")){

      }
    });
  });

  returnBtn.addEventListener("click", function(){
    if(part1.classList.contains("on")){
      resetPart1();
      stime[3] = setTimeout(function(){
        spritePlayer1.start(50);
      }, 300);
    }else if(part2.classList.contains("on")){

    }
  });

  firstBtn.addEventListener("click", function(){
    if(part1.classList.contains("on")){
      resetPart1();
    }else if(part2.classList.contains("on")){
      
    }
    document.querySelectorAll(".part").forEach(function(part){
      part.classList.remove("on");
    });
    document.querySelector(".main").classList.add("on");
    document.querySelector(".main .orbit").classList.add("on");
    this.classList.add("off");
    introTxt1.classList.remove("off");
  });

  function spriteEnded(){
    stime[0] = setTimeout(function(){
      resultBox.classList.add("on");
        stime[1] = setTimeout(function(){
          endedTxt1.classList.remove("off");
          stime[2] = setTimeout(function(){
            returnBtn.classList.remove("off");
          }, 500);
        }, 500);
    }, 300);
  }

  function resetPart1(){
    spritePlayer1.stop();
    for(let i = 0; i < stime.length; i++){ clearTimeout(stime[i]); }

    returnBtn.classList.add("off");
    resultBox.classList.remove("on");
    endedTxt1.classList.add("off");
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
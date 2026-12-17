var ani = [];

const popups = document.querySelectorAll(".popup");
const mainPage = document.querySelector(".mainPage");
const cardBox = document.querySelector(".cardWrap .cardBox");
const cards = document.querySelectorAll(".cardWrap .cardBox .card");
let popupReturnButton = null;

const btns = document.querySelectorAll(".wrapper .btn");
let goBtn, firstBtn, closeBtn, curPop;

/* btn func */
btns.forEach(function(button){
  button.addEventListener("click", function(e){
    let clickBtn = e.currentTarget;

    if(clickBtn.classList.contains("go")){
      let popupName = clickBtn.dataset.pop;

      popups.forEach(function(popup){
        if(popup.classList.contains(popupName)){
          const card = clickBtn.closest(".card");
          popupReturnButton = card.querySelector(".btn.desc");

          popup.classList.add("on");
          popup.inert = false;
          popup.querySelector(".btn.close").focus();
          mainPage.inert = true;
        }
      });
    } else if(clickBtn.classList.contains("desc")){
      if(clickBtn.parentElement.classList.contains("on")){
        clickBtn.parentElement.classList.remove("on");
      }else{
        clickBtn.parentElement.classList.add("on");
      }
      clickBtn.setAttribute( "aria-expanded", String(clickBtn.parentElement.classList.contains("on")) );
    } else if(clickBtn.classList.contains("close")){
      popups.forEach(function(popup){
        popup.inert = true;
        popup.classList.remove("on");
      });
      cards.forEach(function(card){
        card.classList.remove("on");
        card.querySelector(".btn.desc")?.setAttribute("aria-expanded", "false");
      });
      mainPage.inert = false;

      if(popupReturnButton) {
        popupReturnButton.focus();
        popupReturnButton = null;
      }
    }
  });
});


/* Carousel 캐러셀 */
const sldBtns = document.querySelectorAll(".cardWrap .sldBtn");
const prevBtn = document.querySelector(".cardWrap .sldBtn.prev");
const nextBtn = document.querySelector(".cardWrap .sldBtn.next");

const visibleCards = 3;

let currentIdx = 0;
let lastIdx = cards.length - visibleCards;

lastIdx < 0 ? lastIdx = 0 : '';

function updateCarousel(){
  if(currentIdx === 0){
    prevBtn.classList.add("off");
    cardBox.classList.remove("active");
  }else{
    prevBtn.classList.remove("off");
    cardBox.classList.add("active");
  }

  currentIdx === lastIdx ? nextBtn.classList.add("off") : nextBtn.classList.remove("off");

  const focusedButton = document.activeElement;

  prevBtn.disabled = currentIdx === 0;
  nextBtn.disabled = currentIdx === lastIdx;

  cards.forEach(function(card, index){
    const isVisible = index >= currentIdx && index < currentIdx + visibleCards;
    card.inert = !isVisible;
  });

  if(focusedButton === nextBtn && nextBtn.disabled && !prevBtn.disabled){
    prevBtn.focus();
  }else if(focusedButton === prevBtn && prevBtn.disabled && !nextBtn.disabled){
    nextBtn.focus();
  }
}

sldBtns.forEach(function(button){
  button.addEventListener("click", function(e){
    let clickBtn = e.currentTarget;

    if(clickBtn.classList.contains("prev")){
      if(currentIdx > 0){
        currentIdx = currentIdx - 1;
        updateCarousel();
      }
    }else if(clickBtn.classList.contains("next")){
      if(currentIdx < lastIdx){
        currentIdx = currentIdx + 1;
        updateCarousel();
      }
    }
  });
});

updateCarousel();

/* Sprite 스프라이트 */
function createSpritePlayer(sprite, onEnded){
  const frameTotal = Number(sprite.dataset.cut);
  const targetLoops = Number(sprite.dataset.loop);
  
  let frame = 0;
  let completedLoops = 0;
  let timerId = null;
  
  function start(interval = 50){
    if(timerId !== null) return;
    
    const style = getComputedStyle(sprite);
    const frameWidth = parseFloat(style.width);
    const frameHeight = parseFloat(style.height);
    const backgroundWidth = style.backgroundSize.trim().split(/\s+/)[0];
    const columns = parseFloat(backgroundWidth) / frameWidth;

    if(!backgroundWidth.endsWith("px") || !Number.isInteger(columns) || columns < 1){
      console.warn("스프라이트의 background-size와 프레임 너비를 확인해 주세요.");
      return;
    }

    frame = 0;
    completedLoops = 0;
    sprite.style.backgroundPosition = "0px 0px";

    timerId = setInterval(function(){
      frame = (frame + 1) % frameTotal;

      const column = frame % columns;
      const row = Math.floor(frame / columns);
      const x = -frameWidth * column;
      const y = -frameHeight * row;
      
      sprite.style.backgroundPosition = `${x}px ${y}px`;

      if(frame === 0){
        completedLoops += 1;

        if(completedLoops >= targetLoops){
          clearInterval(timerId);
          timerId = null;

          if (onEnded) onEnded();
        }
      }
    }, interval);
  }

  function stop(){
    clearInterval(timerId);
    timerId = null;
  }

  function reset(){
    stop();
    frame = 0;
    completedLoops = 0;
    sprite.style.backgroundPosition = "0px 0px;"
  }

  return { start, stop, reset };
}
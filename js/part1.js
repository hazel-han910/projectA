var startBtn = document.querySelector(".btn.start");
var returnBtn = document.querySelector(".btn.return");
var endedTxt = document.querySelector(".partTxt.ended");

startBtn.addEventListener("click", function(){
  this.parentElement.classList.add("off");
  endedTxt.classList.remove("off");
});
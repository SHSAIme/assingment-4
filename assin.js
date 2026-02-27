const tabs = document.querySelectorAll("[role='tab']");
const cards = document.querySelectorAll(".job-card");

tabs.forEach(tab => {
  tab.addEventListener("click", function() {

    const tabText = tab.innerText.toLowerCase();

    tabs.forEach(t => t.classList.remove("tab-active"));
    tab.classList.add("tab-active");

    cards.forEach(card => {
      if (tabText === "all") {
        card.style.display = "block";
      } 
      else if (card.dataset.status === tabText) {
        card.style.display = "block";
      } 
      else {
        card.style.display = "none";
      }
    });
  });
});




const buttons = document.querySelectorAll(".interview");

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    if (button.dataset.clicked === "true") return;
    button.dataset.clicked = "true";

    const interviewCount = document.getElementById("count-1");
    const interview = interviewCount.innerText;
    const newcountInterview = Number(interview) + 1;

    interviewCount.innerText = newcountInterview;

    
  });
});

const rejectButtons = document.querySelectorAll(".reject");

rejectButtons.forEach(function(button){
  button.addEventListener("click", function(){


    if (button.dataset.clicked === "true") return;
    button.dataset.clicked = "true";

    const rejectCount = document.getElementById("count-2");
    const reject = rejectCount.innerText;
    const newReject = Number(reject) + 1;

    rejectCount.innerText = newReject;

   
  });
});
 function showOnly(id) {
  const firstCard = document.getElementById("card-1")
  const secondCard = document.getElementById("card-2")
  const tirdCard = document.getElementById("card-3")
  const forthCard = document.getElementById("card-4")
  const fiftCard = document.getElementById("card-5")
  const sixtCard = document.getElementById("card-6")
  const seventCard = document.getElementById("card-7")
  const eightCard = document.getElementById("card-8")

  firstCard.classList.add("hidden")
  secondCard.classList.add("hidden")
  tirdCard.classList.add("hidden")
  forthCard.classList.add("hidden")
  fiftCard.classList.add("hidden")
  seventCard.classList.add("hidden")
  eightCard.classList.add("hidden")
  
  const selected = document.getElementById(id)
  selected.classList.remove("hidden")
 }
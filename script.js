
// LIVE TIME

function updateTime() {

  let now = new Date();

  let time = now.toLocaleTimeString();
  let date = now.toDateString();

  document.getElementById("current-time").innerHTML = time;
  document.getElementById("current-date").innerHTML = date;

}

setInterval(updateTime, 1000);
updateTime();


let cards = document.querySelectorAll(".card");
let closeBtns = document.querySelectorAll(".close-btn");

cards.forEach(function(card) {
  card.addEventListener("click", function() {

    let pageId = card.getAttribute("data-page");

    // show selected page
    document.getElementById(pageId).classList.add("active");

    // HIDE HOME (dashboard)
    document.body.classList.add("page-open");

  });
});


closeBtns.forEach(function(btn) {
  btn.addEventListener("click", function() {

    btn.parentElement.classList.remove("active");

    // check if any page still open
    let anyOpen = document.querySelector(".feature-page.active");

    if(!anyOpen) {
      document.body.classList.remove("page-open");
    }

  });
});


// TODO LIST

let todoForm = document.getElementById("todo-form");
let taskInput = document.getElementById("task-input");
let taskDetails = document.getElementById("task-details");
let taskList = document.getElementById("task-list");


todoForm.addEventListener("submit", function(e) {

  e.preventDefault();

  let taskText = taskInput.value.trim();
  let detailsText = taskDetails.value.trim();

  if(taskText === "") {
    return;
  }


  let task = document.createElement("div");

  task.classList.add("task");


  task.innerHTML = `

    <div class="task-top">

      <div>
        <h3>${taskText}</h3>
        <p>${detailsText}</p>
      </div>

      <div class="task-buttons">
        <button class="complete-btn">Complete</button>
        <button class="delete-btn">Delete</button>
      </div>

    </div>

  `;


  taskList.appendChild(task);


  let completeBtn = task.querySelector(".complete-btn");
  let deleteBtn = task.querySelector(".delete-btn");


  completeBtn.addEventListener("click", function() {

    task.style.opacity = "0.5";
    task.style.textDecoration = "line-through";

  });


  deleteBtn.addEventListener("click", function() {

    task.remove();

  });


  taskInput.value = "";
  taskDetails.value = "";

});


// POMODORO TIMER

let timer = document.getElementById("timer");
let startBtn = document.getElementById("start-btn");
let pauseBtn = document.getElementById("pause-btn");
let resetBtn = document.getElementById("reset-btn");

let totalSeconds = 1500;
let timerRunning = false;
let interval;


function updateTimer() {

  let minutes = Math.floor(totalSeconds / 60);
  let seconds = totalSeconds % 60;

  timer.innerHTML = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


startBtn.addEventListener("click", function() {

  if(timerRunning) {
    return;
  }


  timerRunning = true;


  interval = setInterval(function() {

    if(totalSeconds > 0) {

      totalSeconds--;
      updateTimer();

    }
    else {

      clearInterval(interval);
      timerRunning = false;

    }

  }, 1000);

});


pauseBtn.addEventListener("click", function() {

  clearInterval(interval);

  timerRunning = false;

});


resetBtn.addEventListener("click", function() {

  clearInterval(interval);

  totalSeconds = 1500;

  timerRunning = false;

  updateTimer();

});


updateTimer();


// DAILY GOALS

let goalInput = document.getElementById("goal-input");
let addGoalBtn = document.getElementById("add-goal-btn");
let goalsContainer = document.getElementById("goals-container");


addGoalBtn.addEventListener("click", function() {

  let goalText = goalInput.value.trim();

  if(goalText === "") {
    return;
  }


  let goalCard = document.createElement("div");

  goalCard.classList.add("goal-card");


  goalCard.innerHTML = `

    <h3>${goalText}</h3>

    <div class="goal-actions">
      <button class="goal-complete">Complete</button>
      <button class="goal-delete">Delete</button>
    </div>

  `;


  goalsContainer.appendChild(goalCard);


  let completeGoal = goalCard.querySelector(".goal-complete");
  let deleteGoal = goalCard.querySelector(".goal-delete");


  completeGoal.addEventListener("click", function() {

    goalCard.classList.toggle("completed-goal");

  });


  deleteGoal.addEventListener("click", function() {

    goalCard.remove();

  });


  goalInput.value = "";

});



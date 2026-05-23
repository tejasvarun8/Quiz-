let questions = [];
let index = 0;
let score = 0;
let timer;
let time = 10;

/* 🔄 SCREEN SWITCH */
function switchScreen(from, to){
  document.getElementById(from).classList.remove("active");
  document.getElementById(to).classList.add("active");
}

/* 🔀 SHUFFLE OPTIONS (fix same answer position issue) */
function shuffleOptions(question){
  let correctAnswer = question.options[question.answer];

  for (let i = question.options.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [question.options[i], question.options[j]] = [question.options[j], question.options[i]];
  }

  question.answer = question.options.indexOf(correctAnswer);

  return question;
}

/* 🚀 START QUIZ */
function startQuiz(theme){
  questions = quizData[theme];
  index = 0;
  score = 0;

  switchScreen("start", "quiz");
  loadQuestion();
}

/* 📌 LOAD QUESTION */
function loadQuestion(){
  resetTimer();

  let q = shuffleOptions({...questions[index]});

  document.getElementById("question").innerText = q.question;

  let opt = document.getElementById("options");
  opt.innerHTML = "";

  q.options.forEach((o,i)=>{
    let btn = document.createElement("button");
    btn.innerText = o;

    /* CLICK HANDLER */
    btn.onclick = ()=>check(i, q.answer);

    /* RIPPLE EFFECT */
    btn.addEventListener("click", function(){
      let ripple = document.createElement("span");
      ripple.classList.add("ripple");
      this.appendChild(ripple);
      setTimeout(()=>ripple.remove(), 300);
    });

    opt.appendChild(btn);
  });

  updateProgress();
}

/* ✅ CHECK ANSWER */
function check(i, correct){
  let buttons = document.querySelectorAll("#options button");

  buttons.forEach(btn => btn.disabled = true);

  if(i === correct){
    score++;
    buttons[i].style.background = "#4caf50";
  } else {
    buttons[i].style.background = "#ff4d4d";
    buttons[correct].style.background = "#4caf50";
  }

  setTimeout(next, 600);
}

/* ➡️ NEXT QUESTION */
function next(){
  index++;

  if(index < questions.length){
    loadQuestion();
  } else {
    finish();
  }
}

/* 🏁 FINISH */
function finish(){
  clearInterval(timer);

  document.getElementById("score").innerText = score;

  switchScreen("quiz", "result");

  saveScore(score);
  showLeaderboard();
}

/* ⏳ TIMER */
function resetTimer(){
  clearInterval(timer);
  time = 10;

  document.getElementById("timer").innerText = time;

  timer = setInterval(()=>{
    time--;
    document.getElementById("timer").innerText = time;

    if(time === 0){
      next();
    }
  },1000);
}

/* 📊 PROGRESS */
function updateProgress(){
  let percent = (index / questions.length) * 100;
  document.querySelector(".progress-bar").style.width = percent + "%";
}

/* 💾 SAVE SCORE */
function saveScore(score){
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  scores.push(score);
  localStorage.setItem("scores", JSON.stringify(scores));
}

/* 🏆 LEADERBOARD */
function showLeaderboard(){
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  scores.sort((a,b)=>b-a);

  let board = document.getElementById("leaderboard");
  board.innerHTML = "<h3>🏆 Leaderboard</h3>";

  scores.slice(0,5).forEach((s,i)=>{
    board.innerHTML += `<p>${i+1}. ${s}</p>`;
  });
}
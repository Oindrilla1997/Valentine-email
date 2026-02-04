// Customize
const personName = "Rishy";
const yourName = "Oindrilulu";

// Questions
const questions = [
  {
    q: "When did you actually propose to me? 💍",
    options: ["14 July", "15 July", "13 July", "18 July"],
    answer: 0
  },
  {
    q: "What was the first ever gift you bought for me? 🎁",
    options: ["Flower bouquet", "Ring", "Bracelet", "Red rose"],
    answer: 3
  },
  {
    q: "Guess correctly where this picture was taken 📸",
    image: "barcelona.jpeg", // put the photo in the same folder and name it this
    options: ["Madrid", "Toledo", "Seville", "Barcelona"],
    answer: 3
  },
  {
    q: "What will be our next travel destination? ✈️",
    options: ["Thailand", "Italy", "Netherlands", "Indonesia"],
    answer: null, // special: no correct answer
    onAnyPick: "Yay!! You see how well I plan it! Pick dates babe 😌📅"
  }
];

// State
let idx = 0;
let score = 0;
let locked = false;

const app = document.getElementById("app");

// Progress bar html
const bar = () => {
  const pct = Math.round((idx / questions.length) * 100);
  return `<div class="progress"><div class="bar" style="width:${pct}%"></div></div>`;
};

// Toast for system error / prompts
function showToast(message){
  const t = document.getElementById("toast");
  if(!t) return;
  t.textContent = message;
  t.className = "toast show error glitch";
  setTimeout(() => { t.className = "toast show error"; }, 500);
  setTimeout(() => { t.className = "toast"; }, 2400);
}

// Confetti
function confetti(){
  const wrap = document.getElementById("confetti");
  wrap.innerHTML = "";
  for(let i=0;i<80;i++){
    const c = document.createElement("div");
    c.className = "conf";
    c.style.left = Math.random()*100 + "vw";
    c.style.top = (-10 - Math.random()*20) + "px";
    c.style.background = `hsl(${Math.random()*360}, 90%, 70%)`;
    c.style.animationDelay = (Math.random()*0.2) + "s";
    c.style.transform = `translateY(-20px) rotate(${Math.random()*180}deg)`;
    wrap.appendChild(c);
  }
  setTimeout(()=> wrap.innerHTML="", 2200);
}

// Cute welcome screen (letter vibe)
function screenWelcome(){
  app.innerHTML = `
    <div class="letterHeader">
      <div>
        <h1>💌 Valentine Mail</h1>
        <p class="small">A tiny love-quiz. Zero cheating. Full romance.</p>
      </div>
      <div class="badge">PRIORITY LOVE</div>
    </div>

    <div class="tofrom">
      <div><b>To:</b> <span>${personName} 🫶</span></div>
      <div><b>From:</b> <span>${yourName} <span class="hand">✍️</span></span></div>
    </div>

    <div class="seal">
      <span>📍</span>
      <span class="small">Tap “Open the letter” to begin.</span>
    </div>

    <div class="row">
      <button class="btn primary" id="start">Open the letter</button>
      <button class="btn ghost" id="peek">Can I peek?</button>
    </div>
  `;

  document.getElementById("start").onclick = () => {
    idx = 0; score = 0; locked = false;
    screenQuestion();
  };

  document.getElementById("peek").onclick = () => {
    showToast("SYSTEM WARNING: No peeking 😌");
  };
}

function screenQuestion(){
  locked = false;
  const item = questions[idx];

  const imgHtml = item.image
    ? `<img class="qimg" src="${item.image}" alt="Memory photo" />`
    : "";

  app.innerHTML = `
    ${bar()}
    <h1>Question ${idx + 1} / ${questions.length}</h1>
    <p>${item.q}</p>
    ${imgHtml}
    <div id="opts"></div>

    <div class="row">
      <button class="btn ghost" id="back" ${idx===0 ? "disabled" : ""}>Back</button>
      <button class="btn" id="skip">Skip</button>
    </div>
  `;

  const opts = document.getElementById("opts");
  item.options.forEach((text, i) => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = text;
    b.onclick = () => choose(i, b);
    opts.appendChild(b);
  });

  document.getElementById("back").onclick = () => {
    if(idx>0){ idx--; screenQuestion(); }
  };
  document.getElementById("skip").onclick = () => next();
}

function choose(i, btn){
  if(locked) return;
  locked = true;

  const item = questions[idx];
  const all = [...document.querySelectorAll(".option")];
  all.forEach(b => b.disabled = true);

  // Special: no correct answer, show message no matter what
  if(item.answer === null && item.onAnyPick){
    btn.classList.add("correct");
    setTimeout(() => {
      showToast(item.onAnyPick);
      setTimeout(next, 900);
    }, 250);
    return;
  }

  // Normal marking
  if(i === item.answer){
    score++;
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    all[item.answer].classList.add("correct");
  }

  setTimeout(next, 700);
}

function next(){
  idx++;
  if(idx >= questions.length){
    screenResult();
  } else {
    screenQuestion();
  }
}

function screenResult(){
  app.innerHTML = `
    <div class="progress"><div class="bar" style="width:100%"></div></div>
    <h1>You scored ${score}/${questions.length} 😌</h1>
    <p>${score >= 3 ? "Okayyyyy lover boy." : "Still cute. Still mine."}</p>
    <div class="row">
      <button class="btn primary" id="reveal">Final question</button>
      <button class="btn" id="retry">Retry</button>
    </div>
  `;

  document.getElementById("retry").onclick = screenWelcome;
  document.getElementById("reveal").onclick = screenValentine;
}

function screenValentine(){
  // Step 1: suspense screen
  app.innerHTML = `
    <h1>Okay last question…</h1>
    <p class="small">loading romance.exe 😌💘</p>
  `;

  // Optional: put a file named "tension.mp3" in the same folder if you want music
  const audio = new Audio("tension.mp3");
  audio.volume = 0.6;
  audio.play().catch(()=>{});

  // Step 2: show the actual Valentine question after a pause
  setTimeout(() => {
    app.innerHTML = `
      <h1>Okay last question…</h1>
      <p><strong>${personName}</strong>, will you be my Valentine? 💘</p>
      <div class="row">
        <button class="btn primary" id="yes">YES</button>
        <button class="btn" id="no">No</button>
      </div>
      <p class="small">From, ${yourName} 🫶</p>
    `;

    document.getElementById("yes").onclick = () => {
      confetti();
      app.innerHTML = `
        <h1>YAYYYYY 💖</h1>
        <p>Okay now you’re officially booked.</p>
        <p class="small">Screenshot this and send it to me 😌</p>
        <div class="row">
          <button class="btn primary" id="again">Play again</button>
        </div>
      `;
      document.getElementById("again").onclick = screenWelcome;
    };

    document.getElementById("no").onclick = () => {
      showToast("⚠️ SYSTEM ERROR: You’re already my Valentine 💘");
      confetti();
    };
  }, 1600);
}

// Start
screenWelcome();

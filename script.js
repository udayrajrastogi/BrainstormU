const quizzes = [
  {id:1,title:"Everyday General Knowledge",category:"General Knowledge",level:"Easy",time:"3 min",questions:[
    {q:"Which is the largest planet in our solar system?",a:["Earth","Jupiter","Mars","Venus"],correct:1,why:"Jupiter is the largest planet in our solar system."},
    {q:"How many days are there in a leap year?",a:["364","365","366","367"],correct:2,why:"A leap year has 366 days."},
    {q:"Which ocean is the largest?",a:["Atlantic","Indian","Arctic","Pacific"],correct:3,why:"The Pacific Ocean is the largest and deepest ocean."},
    {q:"What is the capital of Japan?",a:["Seoul","Tokyo","Beijing","Bangkok"],correct:1,why:"Tokyo is the capital of Japan."},
    {q:"Which gas do plants absorb from the atmosphere?",a:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],correct:2,why:"Plants absorb carbon dioxide during photosynthesis."}]},
  {id:2,title:"Maths Basics",category:"Mathematics",level:"Easy",time:"3 min",questions:[
    {q:"What is 12 × 8?",a:["86","92","96","108"],correct:2,why:"12 multiplied by 8 equals 96."},
    {q:"What is the square of 9?",a:["18","72","81","99"],correct:2,why:"9 × 9 = 81."},
    {q:"What is 25% of 200?",a:["25","40","50","75"],correct:2,why:"One quarter of 200 is 50."},
    {q:"How many sides does a hexagon have?",a:["5","6","7","8"],correct:1,why:"A hexagon has six sides."},
    {q:"What is 144 ÷ 12?",a:["10","11","12","14"],correct:2,why:"144 divided by 12 equals 12."}]},
  {id:3,title:"Computer Fundamentals",category:"Computer Science",level:"Easy",time:"4 min",questions:[
    {q:"What does CPU stand for?",a:["Central Processing Unit","Computer Personal Unit","Central Program Utility","Core Processing User"],correct:0,why:"CPU stands for Central Processing Unit."},
    {q:"Which of these is an input device?",a:["Monitor","Printer","Keyboard","Speaker"],correct:2,why:"A keyboard is used to enter data into a computer."},
    {q:"Which number system uses only 0 and 1?",a:["Decimal","Binary","Octal","Hexadecimal"],correct:1,why:"The binary number system uses two digits: 0 and 1."},
    {q:"Which one is an operating system?",a:["Google Chrome","Windows","MS Word","HTML"],correct:1,why:"Windows is an operating system."},
    {q:"What is the full form of RAM?",a:["Read Access Memory","Random Access Memory","Run Active Memory","Rapid Action Machine"],correct:1,why:"RAM stands for Random Access Memory."}]},
  {id:4,title:"World Knowledge",category:"General Knowledge",level:"Easy",time:"3 min",questions:[
    {q:"Which country is known as the Land of the Rising Sun?",a:["China","Japan","Thailand","India"],correct:1,why:"Japan is commonly known as the Land of the Rising Sun."},
    {q:"How many continents are there?",a:["5","6","7","8"],correct:2,why:"There are seven commonly recognised continents."},
    {q:"Which is the tallest mountain above sea level?",a:["K2","Kangchenjunga","Mount Everest","Lhotse"],correct:2,why:"Mount Everest is the tallest mountain above sea level."},
    {q:"Which is the largest mammal?",a:["Elephant","Blue whale","Giraffe","Hippopotamus"],correct:1,why:"The blue whale is the largest mammal."},
    {q:"Which language is primarily spoken in Brazil?",a:["Spanish","French","Portuguese","English"],correct:2,why:"Portuguese is the official and most widely spoken language in Brazil."}]},
  {id:5,title:"Number Practice",category:"Mathematics",level:"Easy",time:"3 min",questions:[
    {q:"What is 15 + 27?",a:["32","42","43","52"],correct:1,why:"15 + 27 = 42."},
    {q:"What is 100 - 38?",a:["62","68","72","78"],correct:0,why:"100 - 38 = 62."},
    {q:"What is 7 × 7?",a:["42","48","49","56"],correct:2,why:"7 multiplied by 7 equals 49."},
    {q:"What is half of 90?",a:["35","40","45","50"],correct:2,why:"90 divided by 2 is 45."},
    {q:"Which number is even?",a:["13","17","21","24"],correct:3,why:"24 is divisible by 2 with no remainder."}]},
  {id:6,title:"Internet & Technology",category:"Computer Science",level:"Easy",time:"4 min",questions:[
    {q:"What does URL stand for?",a:["Uniform Resource Locator","Universal Reading Link","United Resource List","Uniform Record Line"],correct:0,why:"URL stands for Uniform Resource Locator."},
    {q:"Which of these is a web browser?",a:["Windows","Google Chrome","Excel","Linux"],correct:1,why:"Google Chrome is a web browser."},
    {q:"What does Wi-Fi help devices do?",a:["Print documents only","Connect wirelessly to a network","Increase screen size","Charge batteries"],correct:1,why:"Wi-Fi allows devices to connect to a network wirelessly."},
    {q:"Which is a cloud storage service?",a:["Google Drive","Calculator","Paint","Notepad"],correct:0,why:"Google Drive is a cloud storage service."},
    {q:"What does HTML help create?",a:["Web page structure","Computer hardware","Phone batteries","Internet cables"],correct:0,why:"HTML is used to structure content on web pages."}]}
];
let currentQuiz=null, questionIndex=0, score=0, selected=null, lastQuiz=null;
const pages=["home","quizzes","about","quiz","result"];
function showPage(name){pages.forEach(p=>document.getElementById(p+"Page").classList.toggle("active",p===name));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));window.scrollTo(0,0)}
function renderQuizzes(){const term=(document.getElementById("searchInput").value||"").toLowerCase();const cat=document.getElementById("categoryFilter").value;const filtered=quizzes.filter(q=>(cat==="All"||q.category===cat)&&(q.title.toLowerCase().includes(term)||q.category.toLowerCase().includes(term)));document.getElementById("quizGrid").innerHTML=filtered.map(q=>`<article class="quiz-card"><span class="tag">${q.category.toUpperCase()}</span><h3>${q.title}</h3><p>A short set of questions to help you practise and learn.</p><div class="quiz-card-bottom"><span>${q.questions.length} questions · ${q.time}</span><button data-start="${q.id}">Start quiz →</button></div></article>`).join("")||"<p>No quizzes found. Try another search.</p>";document.querySelectorAll("[data-start]").forEach(b=>b.addEventListener("click",()=>startQuiz(Number(b.dataset.start))))}
function startQuiz(id){currentQuiz=quizzes.find(q=>q.id===id);lastQuiz=id;questionIndex=0;score=0;showPage("quiz");renderQuestion()}
function renderQuestion(){const q=currentQuiz.questions[questionIndex];selected=null;document.getElementById("quizCategory").textContent=currentQuiz.category.toUpperCase();document.getElementById("questionCount").textContent=`QUESTION ${questionIndex+1} OF ${currentQuiz.questions.length}`;document.getElementById("quizProgress").style.width=((questionIndex)/currentQuiz.questions.length*100)+"%";document.getElementById("questionText").textContent=q.q;document.getElementById("feedback").textContent="Choose one answer to continue.";document.getElementById("nextQuestion").disabled=true;document.getElementById("nextQuestion").textContent=questionIndex===currentQuiz.questions.length-1?"See result →":"Next question →";document.getElementById("answerList").innerHTML=q.a.map((a,i)=>`<button class="answer-option" data-answer="${i}">${String.fromCharCode(65+i)}. &nbsp; ${a}</button>`).join("");document.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>chooseAnswer(Number(b.dataset.answer))))}
function chooseAnswer(i){if(selected!==null)return;selected=i;const q=currentQuiz.questions[questionIndex];const buttons=[...document.querySelectorAll("[data-answer]")];buttons.forEach((b,index)=>{b.disabled=true;if(index===q.correct)b.classList.add("correct");else if(index===i)b.classList.add("wrong")});if(i===q.correct){score++;document.getElementById("feedback").textContent="Correct! "+q.why}else{document.getElementById("feedback").textContent="Not quite. "+q.why}document.getElementById("nextQuestion").disabled=false}
function finishQuiz(){showPage("result");document.getElementById("scoreText").textContent=`${score} / ${currentQuiz.questions.length}`;const percent=score/currentQuiz.questions.length;document.getElementById("resultMessage").textContent=percent===1?"Excellent work! You got every question right.":percent>=.6?"Nice effort! Keep practising to improve even more.":"Good attempt. Review the explanations and give it another try.";try{let history=JSON.parse(localStorage.getItem("brainstormu_demo_history")||"[]");history.push({quiz:currentQuiz.title,score,total:currentQuiz.questions.length,date:new Date().toISOString()});localStorage.setItem("brainstormu_demo_history",JSON.stringify(history))}catch(e){}}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{showPage("quizzes");document.getElementById("categoryFilter").value=b.dataset.category;renderQuizzes()}));
document.getElementById("searchInput").addEventListener("input",renderQuizzes);document.getElementById("categoryFilter").addEventListener("change",renderQuizzes);
document.getElementById("nextQuestion").addEventListener("click",()=>{if(questionIndex<currentQuiz.questions.length-1){questionIndex++;renderQuestion()}else finishQuiz()});
document.getElementById("backToQuizzes").addEventListener("click",()=>showPage("quizzes"));
document.getElementById("retryQuiz").addEventListener("click",()=>startQuiz(lastQuiz));
document.getElementById("resultBack").addEventListener("click",()=>showPage("quizzes"));
const modal=document.getElementById("loginModal");
document.getElementById("closeModal").addEventListener("click",()=>modal.classList.remove("show"));
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("show")});
renderQuizzes();

// Firebase Authentication
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  getRedirectResult, onAuthStateChanged, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC4zD8kfTSaQbfuO2MvvvzShzJlwSnM4DU",
  authDomain: "brainstormu.firebaseapp.com",
  projectId: "brainstormu",
  storageBucket: "brainstormu.firebasestorage.app",
  messagingSenderId: "885075418543",
  appId: "1:885075418543:web:26e2099711453b7cc0a35a"
};
const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();
const authStatus = document.getElementById("authStatus");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const emailLoginButton = document.getElementById("emailLogin");
const toggleSignupButton = document.getElementById("toggleSignup");
let createAccountMode = false;

function showAuthMessage(message, isError=false) {
  authStatus.textContent = message;
  authStatus.style.background = isError ? "#fff1f1" : "#f1f4ff";
  authStatus.style.color = isError ? "#a33b3b" : "#3857a6";
}
function friendlyAuthError(error) {
  const messages = {
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/missing-password": "Please enter your password.",
    "auth/weak-password": "Choose a password with at least 6 characters.",
    "auth/email-already-in-use": "An account with this email already exists. Please log in.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/user-not-found": "No account found. Create an account first.",
    "auth/wrong-password": "Incorrect password. Please try again.",
    "auth/popup-closed-by-user": "The Google sign-in window was closed before completion.",
    "auth/unauthorized-domain": "This website domain is not authorised in Firebase. Add brainstormu.netlify.app under Authentication → Settings → Authorised domains."
  };
  return messages[error.code] || `Sign-in failed (${error.code || "unknown error"}). Please try again.`;
}

emailLoginButton.addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  if (!email || !password) return showAuthMessage("Enter your email address and password.", true);
  emailLoginButton.disabled = true;
  showAuthMessage(createAccountMode ? "Creating your account…" : "Signing you in…");
  try {
    if (createAccountMode) await createUserWithEmailAndPassword(auth, email, password);
    else await signInWithEmailAndPassword(auth, email, password);
    modal.classList.remove("show");
  } catch (error) { showAuthMessage(friendlyAuthError(error), true); }
  finally { emailLoginButton.disabled = false; }
});

toggleSignupButton.addEventListener("click", () => {
  createAccountMode = !createAccountMode;
  emailLoginButton.textContent = createAccountMode ? "Create account" : "Log in with email";
  toggleSignupButton.textContent = createAccountMode ? "Already have an account? Log in" : "New here? Create an account";
  passwordInput.autocomplete = createAccountMode ? "new-password" : "current-password";
  showAuthMessage(createAccountMode ? "Enter your email and create a password (at least 6 characters)." : "Enter your email and password to log in.");
});

document.getElementById("googleLogin").addEventListener("click", async () => {
  try {
    showAuthMessage("Connecting to Google…");
    await signInWithPopup(auth, googleProvider);
    modal.classList.remove("show");
  } catch (error) {
    if (error.code === "auth/popup-blocked" || error.code === "auth/operation-not-supported-in-this-environment") {
      try { await signInWithRedirect(auth, googleProvider); }
      catch (redirectError) { showAuthMessage(friendlyAuthError(redirectError), true); }
    } else showAuthMessage(friendlyAuthError(error), true);
  }
});

getRedirectResult(auth).catch(error => showAuthMessage(friendlyAuthError(error), true));
onAuthStateChanged(auth, user => {
  const loginButton = document.getElementById("loginButton");
  if (user) {
    loginButton.textContent = "Log out";
    loginButton.title = user.email || user.displayName || "Signed in";
    document.querySelector(".modal h2").textContent = "You're signed in";
    showAuthMessage(`Signed in as ${user.email || user.displayName || "your Google account"}.`);
  } else {
    loginButton.textContent = "Log in";
    loginButton.title = "";
    document.querySelector(".modal h2").textContent = "Log in or create an account";
  }
});

document.getElementById("loginButton").addEventListener("click", async () => {
  if (auth.currentUser) {
    try { await signOut(auth); }
    catch (error) { showAuthMessage(friendlyAuthError(error), true); }
  } else modal.classList.add("show");
});

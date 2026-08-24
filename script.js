const welcome = document.getElementById("welcome");
const loveQuestion = document.getElementById("loveQuestion");
const result = document.getElementById("result");

const startBtn = document.getElementById("startBtn");
const yesBtn = document.getElementById("yesBtn");


// Click "Click here"
startBtn.addEventListener("click", function () {

    welcome.style.display = "none";
    loveQuestion.style.display = "block";

});


// Click "YES"
yesBtn.addEventListener("click", function () {

    loveQuestion.style.display = "none";
    result.style.display = "block";

});

let noClickCount = 0;

noBtn.addEventListener("click", function () {

    noClickCount++;

    if (noClickCount === 1) {
        noBtn.innerText = "Are you sure? 🥺";
    }
    else if (noClickCount === 2) {
        noBtn.innerText = "Think again 🤔";
    }

});


function goToPage(page) {
    window.location.href = page;
}





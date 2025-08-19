const container = document.getElementById("keyboard");
const wordcontainer = document.getElementById("wordcon");
const words = document.getElementById("word");
const failCount = document.getElementById("fail");
let img = document.getElementById("pic");
const gameover = document.getElementById("gameover");
const youwin = document.getElementById("youwin");
const rtrybtn = document.getElementById("rtrybtn");
const keyboard = [
  "Q",
  "W",
  "E",
  "R",
  "T",
  "Y",
  "U",
  "I",
  "O",
  "P",
  "A",
  "S",
  "D",
  "F",
  "G",
  "H",
  "J",
  "K",
  "L",
  "Z",
  "X",
  "C",
  "V",
  "B",
  "N",
  "M",
];
const Word = [
  "BANANA",
  "APPLE",
  "ORANGE",
  "PINEAPLLE",
  "LYCHEE",
  "MANGO",
  "STRAWBERRY",
  "BLUEBERRY",
];
const randomIndex = Math.floor(Math.random() * Word.length);
const randomWord = Word[randomIndex];
console.log(randomWord);
const selectedLetters = [];
function showletters() {
  for (let i = 0; i < keyboard.length; i++) {
    const newDiv = document.createElement("button");
    newDiv.innerHTML = keyboard[i];
    container.appendChild(newDiv);
    newDiv.addEventListener("click", function () {
      selectedLetters.push(keyboard[i]);

      if (randomWord.includes(keyboard[i]) === false) {
        let fails = failCount.innerHTML;
        fails = Number(fails) + 1;
        failCount.innerHTML = fails;
        img.style.backgroundImage = `url(./${fails}.jpg)`;
      }
      console.log(selectedLetters);
      showword();
      isLose();
      isWin();
    });
  }
}

function showword() {
  let displayWord = "";
  for (let i = 0; i < randomWord.length; i++) {
    if (randomWord[i] === "  " || selectedLetters.includes(randomWord[i])) {
      displayWord = displayWord + randomWord[i];
    } else {
      displayWord = displayWord + "_ ";
    }
    words.innerHTML = displayWord;
  }
}

function isLose() {
  const failCount = document.getElementById("fail");
  if (Number(failCount.innerHTML) === 7) {
    gameover.style.visibility = "visible";
  }
}
window.onload = showletters();
window.onload = showword();
rtrybtn.addEventListener("click", function () {
  window.location.reload();
});

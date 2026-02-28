var count = 0;
function inc() {
  count+=4;
  document.getElementById("count").innerText = count;
}
function dec() {
  count-=2;
  document.getElementById("count").innerText = count;
}
function reset() {
  count = 0;
  document.getElementById("count").innerText = count;
}











































// let count = 0;

// const countDisplay = document.getElementById('count');
// const incrementBtn = document.getElementById('increment');
// const decrementBtn = document.getElementById('decrement');
// const resetBtn = document.getElementById('reset');

// function updateDisplay() {
//     countDisplay.textContent = count;
// }

// incrementBtn.addEventListener('click', () => {
//     count++;
//     updateDisplay();
// });

// decrementBtn.addEventListener('click', () => {
//     count--;
//     updateDisplay();
// });

// resetBtn.addEventListener('click', () => {
//     count = 0;
//     updateDisplay();
// });

const scoreHome = document.getElementById("scoreHome")
const scoreGuest = document.getElementById("scoreGuest")

let countHome = 0
let countGuest = 0

function plus1Home() {
  scoreHome.textContent = countHome += 1
}
function plus2Home() {
  scoreHome.textContent = countHome += 2
}
function plus3Home() {
  scoreHome.textContent = countHome += 3
}
function plus1Guest() {
  scoreGuest.textContent = countGuest += 1
}
function plus2Guest() {
  scoreGuest.textContent = countGuest += 2
}
function plus3Guest() {
  scoreGuest.textContent = countGuest += 3
}
function calculateScore() {
let score = 0;
const answers = document.querySelectorAll('input[type=radio]:checked');
answers.forEach(a => score += parseInt(a.value));
document.getElementById('result').innerText = "Your score is: " + score + "/10";
}
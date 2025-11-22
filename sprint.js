const analyzeBtn = document.querySelector('.btn-analyze');
const textarea = document.querySelector('#analyzer textarea');
const correctedDiv = document.querySelector('.corrected-text');


analyzeBtn.addEventListener('click', () => {
const userText = textarea.value.trim();
if(!userText) {
alert('Por favor, escribe tu texto.');
return;
}
// Ejemplo de corrección simulada
let correctedText = userText.replace(/yamo/gi, 'llamo');
correctedDiv.textContent = correctedText;
});
let sulfure = document.getElementById('valSulf');
let value = 0;
renderSulfure();
function renderSulfure(){
    sulfure.textContent = value;
}
function addSulfur(amount){
    value += amount;
    renderSulfure();
}
function resetSulfure(){
    value = 0;
    renderSulfure();
}
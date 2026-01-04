var player1Position = 0;
var player2Position = 0;
var maxPosition = 15;
var number1=0;
var number2=0;

function movePlayer(event) {
  if (event.keyCode === 68 && player1Position < maxPosition) { // D key for Player 1
    player1Position++;
    document.getElementById("player1").style.marginLeft = player1Position * 50 + "px";
  } else if (event.keyCode === 77 && player2Position < maxPosition) { // M key for Player 2
    player2Position++;
    document.getElementById("player2").style.marginLeft = player2Position * 50 + "px";
  }

  checkWinner();
}
function addbox1(){
  // if 1st box win 
    number1=number1+10;
    document.getElementById('box1').value=number1;
}
function minusbox1(){
  // if first box lose.
    number1=number1-10;
    document.getElementById('box1').value=number1;
  
}
function addbox2(){
  // if 2nd box win .
    number2=number2+10;
    document.getElementById('box2').value=number2;
}
function minusbox2(){
  // if 2nd box lose.
    number2=number2-10;
    document.getElementById('box2').value=number2;
  
}


function checkWinner() {
  if (player1Position >= maxPosition) {
    alert("THE FIRST PLAYER WINS ! CONGRAGULATIONS *** ");
    resetGame();
    addbox1();
    minusbox2();
    
  } else if (player2Position >= maxPosition) {
    alert("THE 2nd PLAYER WINS ! CONGRAGULATIONS *** ");
    resetGame();
     addbox2();
    minusbox1();
   
  }
}

function resetGame() {
  player1Position = 0;
  player2Position = 0;
  document.getElementById("player1").style.marginLeft = 0;
  document.getElementById("player2").style.marginLeft = 0;
}

document.addEventListener("keydown", movePlayer);
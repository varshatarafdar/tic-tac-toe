let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let playAgainBtn = document.querySelector("#play-again-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let board = ["","","","","","","","",""];
let turn0 = true;
let count = 0;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];
boxes.forEach((box,index) => {
  box.addEventListener("click", () => {
    const player = turn0 ? "O" : "X";
    box.innerText = player;
    box.classList.add(turn0 ? "o-color" : "x-color");
    box.disabled = true;
    board[index] = player;
    turn0 = !turn0;
    count++;
    const winner = checkWinner();
    if(winner) showWinner(winner);
    else if(count === 9) gameDraw();
  });
});
const checkWinner = () => {
  for(let pattern of winPatterns){
    const [a,b,c] = pattern;
    if(board[a] && board[a] === board[b] && board[b] === board[c]){
      boxes[a].classList.add("win");
      boxes[b].classList.add("win");
      boxes[c].classList.add("win");
      return board[a];
    }
  }
  return null;
}
const showWinner = (winner) => {
  msg.innerText = `Winner: ${winner}`;
  msg.classList.remove("draw-text");
  msg.classList.add("winner-text");
  msgContainer.classList.remove("hide");
  disableBoxes();
}
const gameDraw = () => {
  msg.innerText = "It's a Draw!";
  msg.classList.remove("winner-text");
  msg.classList.add("draw-text");
  msgContainer.classList.remove("hide");
}
const disableBoxes = () => boxes.forEach(b => b.disabled = true);
const resetGame = () => {
  board.fill("");
  count = 0;
  turn0 = true;
  boxes.forEach(b => {
    b.disabled = false;
    b.innerText = "";
    b.classList.remove("x-color","o-color","win");
  });
  msgContainer.classList.add("hide");
}
[resetBtn, playAgainBtn].forEach(btn => btn.addEventListener("click", resetGame));

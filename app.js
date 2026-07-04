let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnIndicator = document.querySelector("#turn-indicator");
let xScore =0;
let oScore = 0;
let drawScore = 0;
const xDisplay =  document.querySelector("#x-score");
const oDisplay = document.querySelector("#o-score"); 
const drawDisplay = document.querySelector("#draw-score");

let turnO = true ;
let count = 0 ; //for draw 



const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
   turnO = true ;
   count = 0;
   enableBoxes();
   msgContainer.classList.add("hide");
   turnIndicator.innerText = "Turn : O"
};

boxes.forEach((box) => {
    box.addEventListener("click" , () => {
        // console.log("box was clicked");
       
        if(turnO) {
            box.innerText = "O";
            box.style.color = "red"
            turnO = false;
            turnIndicator.innerText = "Turn : X";
        }
        else {
            box.innerText = "X" ;
            box.style.color = "green"
            turnO = true;
            turnIndicator.innerText = "Turn : O";
        }
        box.disabled = true;
         count++;

         let isWinner = checkWinner();

         if(count === 9 && !isWinner) {
            drawScore++;
            drawDisplay.innerText = drawScore;
            msg.innerText = "Its a Draw.";
            msgContainer.classList.remove("hide");
            disableBoxes();         
        }

        // checkWinner();

    }) ;
});

const disableBoxes = () => {
  for(let box of boxes) {
    box.disabled = true ;
  }
};

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false ;
        box.innerText = "";
        box.classList.remove("winner");
    }
};

const showWinner = (winner) => {
    if(winner === "X") {
        xScore++;
        xDisplay.innerText = xScore;
    }
    else {
        oScore++;
        oDisplay.innerText = oScore;
    }
    msg.innerText = `🎉Congratulations!!Winner is ${winner}👏`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};
const checkWinner = () => {
     for(let pattern of winPatterns) {
       let pos1Val = boxes[pattern[0]].innerText;
       let pos2Val = boxes[pattern[1]].innerText;
       let pos3Val = boxes[pattern[2]].innerText;

       if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
        if(pos1Val === pos2Val && pos2Val === pos3Val) {
            // console.log("Winner" ,pos3Val);
            boxes[pattern[0]].classList.add("winner");
            boxes[pattern[1]].classList.add("winner");
            boxes[pattern[2]].classList.add("winner");
            showWinner(pos3Val);
            return true;
        }
       }
    }
};

newGameBtn.addEventListener("click" , resetGame);
resetBtn.addEventListener("click" ,resetGame);
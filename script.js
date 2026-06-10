function playGame(userChoice){

    const choices = ["Rock", "Paper", "Scissors"];

    const computerChoice =
    choices[Math.floor(Math.random() * 3)];

    let result = "";

    if(userChoice === computerChoice){
        result = "It's a Draw!";
    }
    else if(
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ){
        result = "You Win!";
    }
    else{
        result = "Computer Wins!";
    }

    document.getElementById("userChoice").innerText =
    "Your Choice: " + userChoice;

    document.getElementById("computerChoice").innerText =
    "Computer Choice: " + computerChoice;

    document.getElementById("result").innerText =
    result;
}
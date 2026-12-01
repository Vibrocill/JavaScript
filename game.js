function rockPaperScissors(player) {
    let game = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * game.length);
    let computer = game[randomIndex];

    console.log(`Player: ${player}`);
    console.log(`Computer: ${computer}`);

    if (player == computer) {
        console.log("Draw");
    } else if ((player == "rock" && computer == "scissors") || (player == "paper" && computer == "rock") || (player == "scissors" && computer == "paper")); {
        console.log("Won");
  
    }
        console.log("Lost");
    
}

rockPaperScissors("rock");
rockPaperScissors("paper");
rockPaperScissors("scissors");

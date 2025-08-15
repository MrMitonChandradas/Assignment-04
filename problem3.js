function bestTeam(player1, player2) {
  // You have to write your code here
  if (
    typeof player1 !== "object" ||
    typeof player2 !== "object" ||
    player1 === null ||
    player2 === null
  ) {
    return "Invalid";
  }

  const player1Score = player1.foul + player1.cardY + player1.cardR;
  const player2Score = player2.foul + player2.cardY + player2.cardR;

  if (player1Score === player2Score) {
    return "Tie";
  } else if (player1Score < player2Score) {
    return player1.name;
  } else {
    return player2.name;
  }
}

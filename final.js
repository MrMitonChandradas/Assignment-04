function totalFine(fare) {
  // You have to write your code here
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  const surCharge = fare * 0.2;
  const extraCharge = 30;
  const fine = fare + surCharge + extraCharge;
  return fine;
}

function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str !== "string") {
    return "Invalid";
  }
  const spacesRemoved = str.replace(/\s/g, "");
  const character = spacesRemoved.toUpperCase();
  return character;
}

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

function isSame(arr1, arr2) {
  // You have to write your code here
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

function resultReport(marks) {
  // You have to write your code here
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  if (marks.length === 0) {
    return {
      finalScore: 0,
      pass: 0,
      fail: 0,
    };
  }
  let totalSum = 0;
  let pass = 0;
  let fail = 0;
  for (let mark of marks) {
    totalSum += mark;
    if (mark >= 40) {
      pass++;
    } else {
      fail++;
    }
  }
  const average = totalSum / marks.length;
  const finalScore = Math.round(average);
  return {
    finalScore: finalScore,
    pass: pass,
    fail: fail,
  };
}

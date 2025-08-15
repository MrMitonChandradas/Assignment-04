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

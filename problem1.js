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

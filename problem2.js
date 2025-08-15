function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str !== "string") {
    return "Invalid";
  }
  const spacesRemoved = str.replace(/\s/g, "");
  const character = spacesRemoved.toUpperCase();
  return character;
}

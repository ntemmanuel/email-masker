function maskEmail(email){
  let position = email.indexOf("@");
  let leftText = email.slice(position - 1);
  let portion = email.slice(1, (position));
  let replaceText = portion.replace(portion, "*");
  let repeatStar = replaceText.repeat(position - 2);
  let output = `${email[0]}${repeatStar}${leftText}`;
  return output;
}

let email = "apple.pie@example.com";

console.log(maskEmail(email));
// console.log(maskEmail("freecodecamp@example.com"));
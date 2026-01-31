const characters = [
  "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
  "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
  "0","1","2","3","4","5","6","7","8","9",
  "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
  "/"
];

let passwordFieldOne = document.getElementById("password-field-1");
let passwordFieldTwo = document.getElementById("password-field-2");


function generatePassword() {
    let inputEl = document.getElementById("input-el");
    let lengthValue = inputEl.value;
    let passwordLength = Number(lengthValue);

    let passwordOne = renderPassword(passwordLength);
    let passwordTwo = renderPassword(passwordLength);
    passwordFieldOne.textContent = passwordOne;
    passwordFieldTwo.textContent = passwordTwo;
}

function renderPassword (n) {
    let password = "";
    for (let i = 0; i < n; i ++) {
        let index = Math.floor(Math.random() * characters.length);
        password += characters[index];
    }
    return password;
}

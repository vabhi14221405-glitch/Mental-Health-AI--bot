const form = document.getElementById("form");
const emailAddressInputField = document.getElementById("emailAddress");
const emailInputFieldBox = document.getElementById("emailInputFieldBox");
const passwordInputField = document.getElementById("passwordInputField");
const passwordInputFieldBox = document.getElementById("passwordInputFieldBox");
const confirmPasswordInputField = document.getElementById('confirmPasswordInputField')



function addAndRemoveErrorInputClass(inputField, inputBox) {
  if (inputField.value === "") {
    inputBox.parentElement.classList.add("errorInput");
    
  }
  inputField.addEventListener("input", (e) => {
    inputBox.parentElement.classList.remove("errorInput");
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addAndRemoveErrorInputClass(emailAddressInputField, emailInputFieldBox);
  addAndRemoveErrorInputClass(passwordInputField, passwordInputFieldBox);
});

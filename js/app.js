let cardNumber = document.querySelector(".card-number");
let cardName = document.querySelector(".card-name");
let cardFrontMonth = document.querySelector(".card-front-month");
let cardFrontYear = document.querySelector(".card-front-year");
let cardBackCvc = document.querySelector(".card-back-cvc");
let cardholderName = document.querySelector(".Cardholder-Name");
let cardHolderNumber = document.querySelector(".Cardholder-Number");
let cardMonth = document.querySelector(".Card-Month");
let cardYear = document.querySelector(".Card-Year");
let cvcNumber = document.querySelector(".Cvc-Number");
let myBtn = document.querySelector(".my-btn");
let error = document.querySelector(".error");
let confirmContainer = document.querySelector(".complete-container");
let interactiveRightCard = document.querySelector(".Interactive-Right-Card")

myBtn.addEventListener("click", () => {
  function showError(element, message) {
    let inputControl = element.parentElement;
    let inputElement = inputControl.querySelector(".error");
    inputElement.innerText = message;
    inputControl.classList.add("error");
    error.style.display = "block";
  }

  function showSuccess(element, message) {
    let inputControl = element.parentElement;
    let inputElement = inputControl.querySelector(".error");
    inputElement.innerText = message;
  }

  function allLetters(text) {
    let textTest = /^[A-Za-z]+$/;
    if (text.value.match(textTest)) {
      showSuccess(text, "");
    } else {
      showError(text, "Letters only");
    }
  }

  function allNumbers(numbers) {
    let numberTest = /^[0-9]+$/;
    if (!numbers.value.match(numberTest)) {
      showError(numbers, "Numbers only");
    } else {
      showSuccess(numbers, "");
    }
  }

  function cardFunc(cardText, cardHolder) {
    cardText.innerHTML = cardHolder.value;
  }

  function cardNumberFunc() {
    let cardHolderNumberSpace = cardHolderNumber.value.match(/.{1,4}/g).join(' ');
    cardNumber.innerHTML = cardHolderNumberSpace;
  }

  function cardholderNameFunc() {
    if (cardholderName.value === "") {
      showError(cardholderName, "Can't be blank");
    } else {
      allLetters(cardholderName);
    }
    cardFunc(cardName, cardholderName);
  }

  function cardHolderNumberFunc() {
    if (cardHolderNumber.value === "") {
      showError(cardHolderNumber, "Can't be blank");
    } else if (cardHolderNumber.value.length !== 16) {
      showError(cardHolderNumber, "Wrong format");
    } else {
      allNumbers(cardHolderNumber);
    }
  }

  function cardMonthFunc() {
    if (cardMonth.value === "") {
      showError(cardMonth, "Can't be blank");
    } else if (cardMonth.value > 12 || cardMonth.value < 1) {
      showError(cardMonth, "Invalid month");
    } else {
      allNumbers(cardMonth);
      cardFrontMonth.innerHTML = cardMonth.value.padStart(2, '0');
    }
  }

  function cardYearFunc() {
    if (cardYear.value === "") {
      showError(cardYear, "Can't be blank");
    } else if (cardYear.value.length !== 2) {
      showError(cardYear, "Must be 2 digits");
    } else {
      allNumbers(cardYear);
      cardFrontYear.innerHTML = cardYear.value;
    }
  }

  function cvcNumberFunc() {
    if (cvcNumber.value === "") {
      showError(cvcNumber, "Can't be blank");
    } else if (cvcNumber.value.length !== 3) {
      showError(cvcNumber, "Must be 3 digits");
    } else {
      allNumbers(cvcNumber);
      cardBackCvc.innerHTML = cvcNumber.value;
    }
  }

  cardholderNameFunc();
  cardHolderNumberFunc();
  cardMonthFunc();
  cardYearFunc();
  cvcNumberFunc();
  cardNumberFunc();

  confirmContainer.style.display = "block";
  interactiveRightCard.style.display = "none"
});

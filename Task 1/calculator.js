const display = document.querySelector('#display');
const buttons = document.querySelectorAll('button');
buttons.forEach((item) => {
  item.onclick = () => {
    if (item.id == 'clear') {
      display.innerText = '';
    } else if (item.id == 'backspace') {
      let string = display.innerText.toString();
      display.innerText = string.substr(0, string.length - 1);
    }else if (display.innerText != '' && item.id == 'equal') {
      display.innerText = eval(display.innerText);
    }else if (display.innerText == '' && item.id == 'equal') {
      display.innerText = 'Empty!';
      setTimeout(() => (display.innerText = ''), 2000);
    }else {
      display.innerText += item.id;
    }
  }
})
const themeToggleBtn = document.querySelector('.theme-toggler');
const calculator = document.querySelector('.dark');
const toggleIcon = document.querySelector('.toggler-icon');
let isDark = true;
themeToggleBtn.onclick = () => {
  calculator.classList.toggle('dark');
  themeToggleBtn.classList.toggle('active');
  isDark = !isDark;
}  
document.addEventListener("keydown", function(event) {
    const display = document.getElementById("buttons"); 

    if ((event.key >= '0' && event.key <= '9') || ['+', '-', '*', '/'].includes(event.key)) {
        // Append number or operator to display
        display.value += event.key;
    } else if (event.key === 'Enter') {
        // Trigger calculation
        calculateResult(); // Your function to perform the calculation
    } else if (event.key === 'Backspace') {
        // Remove last character
        display.value = display.value.slice(0, -1);
    } else if (event.key === 'Escape' || event.key === 'Delete') {
        // Clear the display
        display.value = '';
    }
});


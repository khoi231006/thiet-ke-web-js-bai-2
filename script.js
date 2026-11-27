let year = parseInt(prompt("Nhập vào năm cần kiểm tra:"));
let isLeapYear = false;

if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
  isLeapYear = true;
}

if (isLeapYear) {
  alert(year + ": năm nhuận");
} else {
  alert(year + ": năm không nhuận");
}

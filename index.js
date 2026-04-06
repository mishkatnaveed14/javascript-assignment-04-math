function popup() {
  let user = prompt(
    `Enter which would do you want!
        1. Backward counting
        2. Forward counting
        3. Tables
        Enter 1 , 2 or 3 to select the option.`
  );
   if (!user) return;
  let output = document.getElementById("output");
  let result = "";

  if (user === "1" || user === "backward counting") {
    let num = +prompt("Enter a number to count backward from");
    result += `<h2>🔽 Backward Counting</h2>`;

    for (let i = num; i >= 1; i--) {
      result += `<div class="card-item">${i}</div>`;
    }
  } else if (user === "2" || user === "forward counting") {

    let num = +prompt("Enter a number to count forward to");
    result += `<h2>🔼 Forward Counting</h2>`;

    for (let i = 1; i <= num; i++) {
      result += `<div class="card-item">${i}</div>`;
    }

  } else if (user === "3" || user === "tables") {
    let num = +prompt("Enter a number to generate its multiplication table");
    let num2 = +prompt("Enter the length of the multiplication table");
    result += `<h2>📊 Table of ${num}</h2>`;
    for (let i = 1; i <= num2; i++) {
      result += `<div class="card-item">${num} x ${i} = ${num * i}</div>`;
    }
  } else {
    alert(
      "Invalid input! Please enter 'backward counting', 'forward counting', or 'tables'.",
    );
    return;
  }
  document.getElementById("home").style.display = "none";
  output.innerHTML = `<div class="output-box">${result}</div>`;
}



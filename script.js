/************************************************
 STEP 2 — IF ELSE (User Input)
************************************************/

function checkNumber() {

    let number = document.getElementById("numberInput").value;
    let result = document.getElementById("ifElseResult");

    number = Number(number);

    if (number > 0) {
        result.textContent = number + " is Positive";
    }
    else if (number < 0) {
        result.textContent = number + " is Negative";
    }
    else if (number === 0) {
        result.textContent = "The number is Zero";
    }
    else {
        result.textContent = "Please enter a valid number";
    }
}


/************************************************
 STEP 3 — SWITCH (User Input)
************************************************/

function checkDay() {

    let day = Number(document.getElementById("dayInput").value);
    let result = document.getElementById("switchResult");

    let dayName;

    switch (day) {
        case 1: dayName = "Sunday"; break;
        case 2: dayName = "Monday"; break;
        case 3: dayName = "Tuesday"; break;
        case 4: dayName = "Wednesday"; break;
        case 5: dayName = "Thursday"; break;
        case 6: dayName = "Friday"; break;
        case 7: dayName = "Saturday"; break;
        default: dayName = "Invalid day number";
    }

    result.textContent = "Day: " + dayName;
}


/************************************************
 Helper Function for Steps 4–6
************************************************/

function printSection(title, contentArray) {

    const output = document.getElementById("output");

    const section = document.createElement("div");
    section.className = "section";

    const heading = document.createElement("h2");
    heading.textContent = title;

    section.appendChild(heading);

    contentArray.forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        section.appendChild(p);
    });

    output.appendChild(section);
}


/************************************************
 STEP 4 — LOOPS
************************************************/

let forLoop = [];
for (let i = 1; i <= 5; i++) {
    forLoop.push(i);
}

let whileLoop = [];
let i = 1;
while (i <= 5) {
    whileLoop.push(i);
    i++;
}

let doWhileLoop = [];
let j = 1;
do {
    doWhileLoop.push(j);
    j++;
} while (j <= 5);

printSection("Step 4: For Loop", forLoop);
printSection("Step 4: While Loop", whileLoop);
printSection("Step 4: Do…While Loop", doWhileLoop);


/************************************************
 STEP 5 — BREAK & CONTINUE
************************************************/

let breakOutput = [];

for (let k = 1; k <= 5; k++) {
    if (k === 3) break;
    breakOutput.push(k);
}

let continueOutput = [];

for (let m = 1; m <= 5; m++) {
    if (m === 3) continue;
    continueOutput.push(m);
}

printSection("Step 5: Break Example", breakOutput);
printSection("Step 5: Continue Example", continueOutput);


/************************************************
 STEP 6 — SCOPE
************************************************/

let globalVar = "I'm global!";
let scopeOutput = [];

function scopeExample() {

    let localVar = "I'm local!";

    scopeOutput.push("Inside Function:");
    scopeOutput.push(globalVar);
    scopeOutput.push(localVar);
}

scopeExample();

scopeOutput.push("Outside Function:");
scopeOutput.push(globalVar);
scopeOutput.push("localVar is NOT accessible outside");

printSection("Step 6: Scope Example", scopeOutput);

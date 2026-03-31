// Select elements
let courseName = document.getElementById("course-name");
let units = document.getElementById("course-units");
let grade = document.getElementById("course-grade");
let addBtn = document.querySelector(".add-btn");
let subjectDisplay = document.getElementById("subject-display-area");
let calculateGWA = document.getElementById("gwaBtn");
let result = document.getElementById("resultGwa");

addBtn.onclick = function(event) {
    event.preventDefault();

    let course = courseName.value;
    let unitAmount = parseFloat(units.value);
    let grades = parseFloat(grade.value);

    if(course === "" || isNaN(unitAmount) || isNaN(grades)) {
        alert("Please fill in all fields correctly!");
        return;
    }

    let newCardHTML = `
        <div class="subject-card">
            <span><strong>${course}</strong> - <span class="unit-value"> ${unitAmount} </span> Units 
            (Grade: <span class="grade-value">${grades}</span>)</span>
            <button type="button" class="removeBtn">Remove</button>
        </div>
    `;

    subjectDisplay.innerHTML += newCardHTML;

    courseName.value = "";
    units.value = "";
    grade.value = "";
}

subjectDisplay.addEventListener('click', function(event) {
    if (event.target.classList.contains('removeBtn')) {
        event.target.parentElement.remove(); 
    }
});

// Calculate GWA function

calculateGWA.onclick = function() {
    let cards = document.querySelectorAll(".subject-card");
    totalUnits = 0;
    totalGrade = 0;

    cards.forEach(card => {
        let u = parseFloat(card.querySelector(".unit-value").innerText);
        let g = parseFloat(card.querySelector(".grade-value").innerText);
        totalUnits += u;
        totalGrade += (u * g);
    });

    let finalGWA = totalGrade/totalUnits;
    if (totalUnits > 0) {
        let finalGWA = totalGrade / totalUnits;
        result.innerText = finalGWA.toFixed(2);
    } else {
    document.getElementById("resultGwa").innerText = "0.00";
    }
}
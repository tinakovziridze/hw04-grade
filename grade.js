// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 51) {
    grade = "B";
} else {
    grade = "F";
}

const result = score >= 51 ? "passed" : "not passed";

console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result);

switch (grade) {
    case "A":
        console.log("Excellent work!");
        break;

    case "B":
        console.log("Good job!");
        break;

    case "F":
        console.log("Keep practicing!");
        break;

    default:
        console.log("Unknown grade");
        break;
}
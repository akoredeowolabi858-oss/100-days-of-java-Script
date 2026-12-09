const prompt = require("prompt-sync")();

let studentNumber = Number(prompt("enter Student number: "));
let quizNumber = Number(prompt("enter number of quiz taken: "));

let sum = 0;
let sumOfStudent = 0;

let studentArray = [];
let average = [];
let averageOfStudent = [];

for (let indexStudent = 0; indexStudent < studentNumber; indexStudent++) {
  sumOfStudent = 0;
  studentArray[indexStudent] = [];
  console.log("--- Student " + indexStudent + 1 + " ---");

  for (let quizIndex = 0; quizIndex < quizNumber; quizIndex++) {
    let score = Number(prompt("Score for Quiz " + (quizIndex + 1) + ": "));

    if (score < 0 || score > 100 || isNaN(score)) {
      console.log("Invalid Input");
      process.exit(0);
    }

    studentArray[indexStudent][quizIndex] = score;
    sumOfStudent += studentArray[indexStudent][quizIndex];
  }

  averageOfStudent[indexStudent] = sumOfStudent / quizNumber;
}

for (let indexOfAverage = 0; indexOfAverage < quizNumber; indexOfAverage++) {
  sum = 0;
  for (let indexStudent = 0; indexStudent < studentNumber; indexStudent++) {
    sum += studentArray[indexStudent][indexOfAverage];
  }
  average[indexOfAverage] = sum / studentNumber;
}

let largest = average[0];
let largestIndex = 1;

for (let index = 1; index < average.length; index++) {
  if (average[index] > largest) {
    largest = average[index];
    largestIndex = index + 1;
  }
}

console.log("\n=========QUIZ GRADE REPORT=========\n");
console.log("----------------------------------------\n");

let header = "STUDENT\t";
for (let index = 1; index <= quizNumber; index++) {
  header += "\tQZ" + index;
}
header += "\tAVG";
console.log(header);

for (let index = 0; index < studentNumber; index++) {
  let row = "Student " + (index + 1);
  for (let quizScores = 0; quizScores < quizNumber; quizScores++) {
    row += "\t" + studentArray[index][quizScores];
  }
  row += "\t" + averageOfStudent[index].toFixed(1);
  console.log(row);
}

console.log("===================================================\n");

console.log("Quiz Averages: ");
for (let index = 1; index <= average.length; index++) {
  console.log("\tQZ" + index + ": " + average[index - 1].toFixed(1));
}

console.log("\nBest Quiz: ");
console.log("\tQZ" + largestIndex + " (" + largest.toFixed(1) + ")");


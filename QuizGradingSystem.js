const prompt = require("prompt-sync")();
numbersOfStudent = Number(prompt("Enter Number Of Students: "));
numbersOfQuiz = Number(prompt("Enter Number Of Quizes: "));
studentArray = [];
sumOfStudent = 0;
averageOfStudent = [];
average = [];

for (indexOfStudent = 0;indexOfStudent<numbersOfStudent; indexOfStudent++){
    quizArray = [];
    sumOfStudent=0;
    console.log (`==========Student ${indexOfStudent+1}==========`)
    for (indexOfQuiz = 0; indexOfQuiz<numbersOfQuiz; indexOfQuiz++){
        while(true){
        score = Number(prompt(`Enter Score for Quiz ${indexOfQuiz+1}: `));
        if (score>100 || score<0 || isNaN(score)){
        console.log("Invalid Input") 
        continue;
        }
        break
        }
        quizArray[indexOfQuiz] = score;
        sumOfStudent += score
    }
    averageOfStudent[indexOfStudent] = sumOfStudent/numbersOfQuiz;
    studentArray[indexOfStudent]=quizArray;
}
for (indexOfAverage = 0; indexOfAverage<numbersOfQuiz;indexOfAverage++ ){
			sum = 0;
			  for (indexOfStudent = 0; indexOfStudent < numbersOfStudent; indexOfStudent++){
			    sum+= studentArray[indexOfStudent][indexOfAverage];
			  }
			  average [indexOfAverage] = sum/numbersOfStudent;
}

largest = average[0];
largestIndex = 0;
for (index = 1; index< average.length; index++){
	if (average[index]>largest){
			largest = average[index];
			largestIndex = index+1;
	}
}

design = "--------------------------------------------"
top = "==========QUIZ REPORT==========\n";
header = "Student\t";
for (index = 1; index <=numbersOfQuiz; index++){
			  header+= `\tQZ${index}`;
}

header+= `\tAVG`;
scores =``;
for (index = 0; index<numbersOfStudent; index++){
    scores+=`\nStudent ${index+1}`;
    for (indexOfQuiz = 0; indexOfQuiz< numbersOfQuiz; indexOfQuiz++){
        scores+=`\t${studentArray[index][indexOfQuiz]}`;
    }
    scores+=`\t${averageOfStudent[index]}`;
}

bestAverageAndScore = `Quiz Averages:`;
for (index = 0; index< numbersOfQuiz; index++){
    bestAverageAndScore+= `\tQZ${index+1}: ${average[index]}`;
}

bestScore = `Best Score: Qz${largestIndex}: ${largest}`;

console.log(top)
console.log(header)
console.log(design)
console.log(scores)
console.log(design)
console.log(bestAverageAndScore)
console.log(bestScore)

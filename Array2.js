

const prompt = require("prompt-sync")();
let numbers =[0];

for(let index1 = 0; index1 >= 0; index1++){
let userInput =prompt(("enter a number(enter done to end): "));
if(userInput.toLowerCase()== "done"){
break;
}
userInput = Number(userInput);
numbers[index1]=userInput;

}
console.log("This is the number you entered: ",numbers);
let counter = 0;
let sum = 0;
let largest = 0;
let sort = " "
for(let index = 0; index< numbers.length; index++){
numbers[index]= numbers[index]*2
counter+=1

sum+=numbers[index];

}
console.log("This is the numbers you entered*2: " ,numbers);


for (let index2 = 0; index2 < numbers.length; index2++) {
  for (let count = 0; count < numbers.length - 1; count++) {
    if (numbers[count] > numbers[count + 1]) {
      let temp = numbers[count];
      numbers[count] = numbers[count + 1];
      numbers[count + 1] = temp;
    }
  }
}

let mean = sum/counter;


console.log("Sort: ",numbers);

console.log("The Mean of"," ", numbers," ","is: "  ,mean);



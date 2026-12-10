const prompt =require("prompt-sync")();

let number = Number(prompt("enter number: "));



let sum=0;
let result = 0;

let answer = 0;

while(number>0){
	answer = number%10;
	result += answer;
	number =Math.floor( number/10);
	}
if(result < 10){
	console.log(result);
}
else{



while(result >0){
	answer = result%10;
	sum += answer;
	result =Math.floor( result/10);
	}


console.log(sum)
}




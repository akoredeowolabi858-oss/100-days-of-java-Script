const prompt = require("prompt-sync")();

let option = Number(prompt("please type 1 for first class and type 2 for economy: "));
   
   switch(option){
    case 1: console.log("U have booked for firstclass ")
            let optionClass =Number(prompt("pls enter a seat number: "));
                switch(optionClass){
                    case 1 : console.log("your seat number in firstclass is 1");
                        break;
                    case 2: console.log("your seat number in firstclass is 2");
                        break;
                    case 3 : console.log("your seat number in firstclass is 3");
                        break;
                    case 4 : console.log("your seat number in firstclass is 4");
                        break;
                    case 5 : console.log("your seat number in firstclass is 5");
                        break;
                        
                    default : console.log(" invalid seat number in firstclass would you like to be in the Economy")
                    
                
                }
   
   
   }


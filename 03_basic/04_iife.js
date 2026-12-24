// Imediately Invoked Function Expression(IIFE)

//IIFE is basically a function that executes immediately after it is created

//Normally,when we create a function ,we have to call it separately.But with IIFE ,the function executes automatically

//Lets understand the difference 

//For normal 

//function greet(){
//    console.log("Hello")
//}

//greet() // output will be Hello 


//Using IIFE


(function greet(){
    console.log("Hello")
})();   //Output will be Hello 




//IIFE with parameters


(function Greet(name){
    console.log("Hello" + name)
})("Krishna"); //Output will be HelloKrishna 


//IIFE with Return Value

 const result = (function AddTwo(num1,num2){
    return num1+num2
})(10,20);

console.log(result); // 30 will the output 

//The semicolon after the first IIFE is important because it separates the two expressions if you wrote two IIFE 


(function() {
    console.log("First"); // Output will be First
})();

(function() {
    console.log("Second"); // Output will be Second
})();





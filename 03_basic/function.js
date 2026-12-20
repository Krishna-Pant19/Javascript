//What is function in javascript?
//instead of writing the same code again and again we can write it once inside a function and call it whenever you need it 

function greet(){
    console.log("Hello Krishna")
}

greet();

//What is parameter in javascript function?
//parameter are variable that you define inside the  paranthesis of the function 
//they allow you to pass in information into a function

function greet(name){
    console.log("Hello" + name)
}

greet("Krishna") // output will be Hello Krishna
greet("surya") 

// Note:() without using this the function can't be executed

//function greet(name) here name is parameter and "Krishna" and "surya" are arguments

//Adding two numbers using function 

function add(num1,num2){
    console.log(num1+num2)
}
add(2,3) // output will be 5
add(5,"6") // output will be 56 because 6 is a string and 5 ne socha same shit that's why dono string ki tarah ka karne lag jayenge therefore answer will be 56 
add("5","6") //output will be 56

// sorting two numbers using function

function sort(num1,num2){
    obj1 = [num1,num2]
    console.log((obj1.sort()))
}

sort(6,5) // output will be [5,6]

//Using reutrn statement in function 

function add(num1,num2){
    return num1+num2;
}

const result = add(4,5)
console.log(result) //output will be 9
console.log(result*2) // output will be 18

//NOTE:We use return statement in function because gives calculated value back which can be elsewhere used here when we need to print result*2
// on the ohter hand console.log simply gives the result

function subtract(num1,num2){
    return num1-num2;
}

const value = add(8,4)
console.log(Math.max(value*5,50)) // here value*5 is more which is 60 therefore the max will print which is the output

//Default value in function
//When no value is assigned javascript prints default value

function f1(name = "GOAT"){
    console.log("hello"+ name)
}

f1("Krishna");
f1(); // here got is used as default value therfore it get printed as a default value



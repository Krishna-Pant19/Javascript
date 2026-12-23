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
f1(); // here got is used as default value therefore it get printed as a default value


//Function with parameters and non-parameters

//With non-parameters-Here the function always displays only one type of output 

function welcome(){
    console.log("welcome to javascript")
}

welcome();

//With parameters-Here the function display different kinds of output as you want and can be changed 

function welcome(name){
    console.log("welcome to javascript" + name)
}

welcome("Krishna");


//Function Expression-It's an another way to create the function 

const func1 = function greet(name){
    console.log("Hello" + name)
}

greet("Krishna")


//Arrow Function-Shorter way to write function in javascript using arrow

//Normal method

function add(a,b){
    return(a+b)
}

console.log(add(10,20)) //output will be 30

//Arrow Function

const add1=(a,b) => {
    return a+b;
}

console.log(add1(10,20))

//We can make it even shorter with

const add2=(a,b) => a+b;
console.log(add2(10,20))

const sub=(num1,num2) => num1-num2;
console.log(sub(40,20))



//Logic building-There is a case for example where you want to do sum user add to cart things but you don't know how much things gonna be added and you have to do it and for this...

function sumofCart(num1){
    return num1
}

console.log(sumofCart(100,200,300,400,500)); //so here the price has not been calculated and output we get is 100

function CalculatingCartValue(...num1){
    return num1
}

console.log(CalculatingCartValue(100,200,300,400,500)) //output will be in an array [100,200,300,400,500]

//we used this to learn how to put all the values in an array then we can apply loop to add the values 
//This is called Rest operators 

//Passing array through function

const arr1 = [100,200,300,400,500]

function PassingArr(arr1){
    return(arr1)              //output will [100,200,300,400,500]
}
console.log(arr1[1])          // output is 200

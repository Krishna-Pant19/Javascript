//{} => this is called scopes (Mostly it is called block scope)
//Scope determines whether you can access a variable in your code  


var num1 = 300;
const num2 =500;
if(true){
    var num1= 200;
    console.log(num1);

    const num2 = 700;
    console.log(num2)
}

//console.log(num1) // Here num1 ka output inner se liya gya hai and uparwale ko ignore  kiya gya hai
//console.log(num2) // Here also num2 ka output inner se liya gya hai 


//Point to Point convo
//There are mainly three types of scopes
//Global scope
//Function scope
//Block scope (imp)



//1. Global scope-something that is available thorughout the program
//A variable declared outside all functions & blocks has gobal scope 

//2. Function scope- something that is available just inside the function where it is declared 

function greet(){
    let name = "Krishna"
    console.log(name)
    var name2 = "Meow"
    console.log(name2)
}

greet(); //Krishna
//console.log(name); // reference error:name is not defined this is done because name is declared inside the function 
//console.log(name2); // Even for Var function scope is there 


//Block scope - Whenever you write code inside curly brackets {},you create a block in javascript in constructs such as if,for,while

if (true){
    let a = 10;
    console.log(a); //output will be 10 because it's inside the block
}

//console.log(a); //output will be ReferenceError : a is not defined because a is defined inside the block 

if(true){
    const b = 20;
    console.log(b); // output will be 20
}
//console.log(b) // output will not reference error: b not defined 

//Let & const => Block scope

//But in case of var

if(true){
    var c = 30;
    console.log(c); //output will be 30
}
console.log(c); // output will be 30

//So,what happened in case of var it can be accessed from outside and inside both because it not an block scope 

//Scope Chain 

function one(){
    let a = 10;

    function two(){
        let b = 20;
        console.log(b);
        console.log(a);
    }

    two()
}
//   one()


//The most inner function can access the output the the outer function but on the ohter hand outer function can't access the inner function

function three(){
    let c = 30;
    console.log(c)
    console.log(d);

    function four(){
        let d = 40;
    }
    four() 
}

//three()

//Here the output will be for c will be found that's 30
//But for d the output will not be found because it's an inner function and it can't be accessed from outside therefore the function will be ReferenceError :d is not defined 

function addone(num){
        return num + 1;
}

console.log(addone(5)) // Output will be 6

const addtwo = function(num){
    return num + 2
}

console.log(addtwo(5))

//Hoisting in js-suppose you wrote console.log before writing the the function then also the code will run this is called hoisting in js.

console.log(addthree(5)) 

function addthree(num){
    return num + 3
}

console.log(addthree(5))


const add = (a,b) =>{
    return a+b;
};
console.log(add(10,20)) // output will be 30

//Arrow Function is basically a way to write cleaner code

const greet = (name) =>{
    return "Hello" + name
}

console.log(greet("Krishna")) // Output will be HelloKrishna


//This Function - This refers to name property of the object that is calling or executing the function 

const user = {
    name:"Krishna",
    age:19,

    greet:function(){
        console.log(this.name);
    }
}

user.greet(); //Output:Krishna 

//This inside function 

function chai(){
    const name1 ="Krishna"
    console.log(this.name1)
}

chai(); // output will be undefined therefore from this we will know that we can't use this inside function


// More About Arrow Function
// () => {}
    
const addTwo =(num1,num2) =>{
    return num1 + num2
}

console.log(addTwo(3,4)) // Output will be 7


const AddThree =(num1,num2,num3) =>{
    console.log(num1+num2+num3)
}

AddThree(3,4,5) // 12 becuase isme direct print huahai value return nhi that's why 


//Another way to write arrow function is to remove the parenthesis {}
//React sikhne ke time pe bohot kaam aata hai 


const SubTwo =(num1,num2) => num1-num2;
console.log(SubTwo(5,2))  //Output will be 3

const MulTwo = (num1,num2) => num1*num2;
console.log(MulTwo(3,3)) // output will be 9

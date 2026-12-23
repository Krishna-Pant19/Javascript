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


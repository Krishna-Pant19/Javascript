//methods in obejcts 

const obj = {
    name:"krishna",
    class:"F3",
    rollno:22,
    college:"JSSSTU"
}

console.log(obj); 

console.log(Object.keys(obj)); // output will be ['name','class','rollno','college'] // give all keys as output 

console.log(Object.values(obj));//output will be ['krishna','F3','22','JSSSTU'] // give all values as output

console.log(Object.entries(obj)); // Returns Key values pairs therefore output will be [['name','krishna'],['class','F3'],['rollno',22],[college,'JSSSTU']] 

console.log(Object.assign(obj,{name:"surya"})); // returns the new value value which is assigned here the output will be {name:'surya',class:'F3',rollno:22,college:'JSSSTU'} 

//Creating an empty object

const tinderUser = new Object(); // Singleton object 
console.log(tinderUser); // output will be {} that is it is an empty object

const tinderuser2 = {}
console.log(tinderuser2); // output will be {} but difference is that it is a literal object or non-singleton object

tinderUser.id = "6767";
tinderUser.name = "krishna";
console.log(tinderUser); // output will be {id:'6767',name:'krishna'}
 
//Object inside Object wala case 

const TinderUser3 = {
    id:"6767",
    name:"krishna",
    city:"Mysuru",
    Type:{
    
        hobbies:"bakchodi",
        personality:["cool","funny","caring"]

        }

}

console.log(TinderUser3) // output will be same as expected 
console.log(TinderUser3.Type) // object type as dictionary output will be its hobbies and personality
console.log(TinderUser3.Type.personality) // output will be ["cool","funny","caring"] which is array 

// Adding two objects or merging two objects together

const obj1 = {
    1: "a",
    2: "b"
}

const obj2 ={
    3: "c",
    4: "d"
}

console.log(obj1,obj2) // output will be {1:'a',2:'b'} {3:'c',4:'d'}

console.log(obj1 + obj2) // output will be [object Object][object Object] because it is not possible to add two objects together

console.log(Object.assign(obj1,obj2)) // output will be {1:"a",2:"b",3:"c",4:"d"} because it is possible to merge two objects together using object.assign method

console.log(Object.assign ({},obj1,obj2)) // Same output but better way to write 

console.log({...obj1,...obj2}) // Same output but better way to write using spread operator

console.log(Object.hasOwn(obj2, 4)) // Checks if obj2 has a property with key 4
console.log(Object.hasOwn(obj1,2)) // Checks if obj1 has a property with key 2 returns boolean true or false 

obj4 = {
    name:"krishna",
    class:"F3",
    rollno:"22",
    colllege:"JSSSTU"
}

console.log(obj4.hasOwnProperty("class"))  // returns true or false boolean value
console.log(obj4.hasOwnProperty("rollno")) // returns true or false boolean value


//Object Destructing in Javascript

//Suppose we have an object student and we want to extract the values of name,class and rollno etc so we can use object destructing in javascript to extract the values of name,class and rollno etc from the student object
// const {key1,key2,key3} = objectName; // Syntax for object destructing 


const student = {
    name:"krishna",
    class:"F3",
    rollno:"22",
}

const {name, class:studentClass , rollno} = student; //We wrote class:studentClass because class is a reserved keyword in javascript so we cannot use it as a variable name so we used studentClass instead of class
console.log(name) // output:krishna
console.log(studentClass) // output will be F3 because we used studentClass instead of class 
console.log(rollno) // output:22


//Changing variable names during destructing
// What if we want to extract the values but also stroe them in different variables 

const {name:StudentName, class:StudentClass, rollno:StudentRollNo} = student;
console.log(StudentName) // output:krishna
console.log(StudentClass) // output will be F3 because we used StudentClass instead of class
console.log(StudentRollNo) // output:22

//Default values in desturcting
//Suppose an object doesn't contain any particular property 

const student2 = {
    name:"krishna",
    rollno:"22",
    college:"JSSSTU"
}

console.log(student2) // output as expected

const{ branch = "ISE"} = student2;
console.log(student2.branch) // output will be undefined because branch is not present in student2 object but we can give a default value to branch property using destructing so that if branch is not present in student2 object then it will take the default value of branch which is ISE
console.log(branch) // output will be ISE because we gave a default value to branch property using destructing

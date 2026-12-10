//Objects are the most important data type in javascript. Objects are coolection of properties stored in key-value pair.
//Objects can contain function. When it is function inside an object it is called method.


// Objects Literals

const obj1 = {
    name:"krishna",
    dob:"19/05/2007",
    class:"F3",
    "email":"krishnapant@gmail.com"
}

console.log(obj1.class) // output will be F3
console.log(obj1.email) // output is normal as expected beacause emial,class,dob all acts as string only 

console.log(typeof obj1.email) //output is string but iska type object he kehata hai 
console.log(typeof obj1.class) //output is string only if you specified it or not

obj1.name = "surya"
console.log(obj1.name)

//Object.freeze(obj1) // value change nhi hoga ise ab 
obj1.name = "krishna" // after changing the value again we will not be able to get krishna because we have freezed the obj.name on surya 
console.log(obj1.name) // therefore the output will be surya only 

obj1.rollno = function(){
    console.log("22")
}
console.log(obj1.rollno()) // 22 as an ouput before the output use // before object.freeze because you're changing the obj1 by adding the value 


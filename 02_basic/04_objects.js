//methods in obejcts 

const obj1 = {
    name:"krishna",
    class:"F3",
    rollno:22,
    college:"JSSSTU"
}

console.log(obj1); 

console.log(Object.keys(obj1)); // output will be ['name','class','rollno','college'] // give all keys as output 

console.log(Object.values(obj1));//output will be ['krishna','F3','22','JSSSTU'] // give all values as output

console.log(Object.entries(obj1)); // Returns Key values pairs therefore output will be [['name','krishna'],['class','F3'],['rollno',22],[college,'JSSSTU']] 

console.log(Object.assign(obj1,{name:"surya"})); // returns the new value value which is assigned here the output will be {name:'surya',class:'F3',rollno:22,college:'JSSSTU'} 


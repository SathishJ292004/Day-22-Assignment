let obj1 = {
    name: "Sathish",
    age: 20,
    sayHello: function() {
        return "Hello, My Name is " + this.name;
    }
};
console.log(obj1.name); 
console.log(obj1.age); 

obj1.age = 21;
obj1.name = "Mani";

console.log(obj1.name); 
console.log(obj1.age);  
console.log(obj1.sayHello()); 

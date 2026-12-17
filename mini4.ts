function divide(a:number,b:number):number{
    return a/b;
}
console.log(divide(20,10));
const greet =(name:string):string=>{
    return "Hello"+name;

    }    ;
console.log(greet("Riya"));
function add(a:number,b:number=10):number{
    return a+b;
}
console.log(add(5));
console.log(add(4));
console.log(add(5,20));
function fullName(firstName:string, lastName:string,middleName?:string):string{
if (middleName) {
    return firstName+" "+middleName+" "+lastName;
    
}

    return firstName+" "+lastName;
}
console.log(fullName("john","Doe"));
console.log(fullName("John","Doe","david"));
function sum(...numbers:number[]):number{
    return numbers.reduce((acc,curr)=>acc+curr,0);

}
console.log(sum(10,20,30));
console.log(sum(10,20,30,40));
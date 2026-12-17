function add(a: number, b: number): number { return a + b; }
function subtract(a: number, b: number): number { return a - b; }
function  multiply(a:number,b:number):number{return a*b;}
function  divide(a:number,b:number):number{return b!==0?a/b:0;}
function  modulus(a:number,b:number):number{return a%b;}
console.log("E1 Add:",add(10,5));
console.log("E2 Substract:", subtract (10,5));
console.log("E3 Multiply:",multiply(10,5));
console.log("E4 Divide:",divide(10,5));
console.log("E1 modulus:",modulus(10,4));
// MEDIUM LEVEL — control flow + string/boolean types
function evenOrOdd(n:number):string{
    if(n%2===0)return "Even";
    return "odd";
}
console.log(evenOrOdd(4));
console.log(evenOrOdd(5));
function checkPass(score:number):string{
    return score>=50?"Pass":"Fail";

}
function getGrade(marks:number):string{
    switch(true){
        case marks>=90: return"A";
        case marks>=75:return"B";
        case marks>=50:return"C";
        default:return"F";
    }
}
console.log("M2 Pass:", checkPass(75) );
console.log("M1 Pass:",checkPass(30));
console.log("M3 Grade:", getGrade(92));
console.log("M4 Grade:",getGrade(55)); 
//square
const square_value = (x: number): number => x * x;
console.log("E1 Square:", square_value(6));
//cube
const cube = (x: number): number => x * x * x;
console.log("E2 Cube:", cube(6));
// Double — number in, number out
const double_value = (x: number): number => x * 2;
console.log("E3 Double:", double_value(8));
//triple
const triple = (x: number): number => x * 3;
console.log("E4 Triple:", triple(4));
//half the number
const half = (x: number): number => x / 2;
console.log("E5 Half:", half(10));
// Greet — string in, string out
const greetByName = (name: string): string => `Hello, ${name}`;
console.log("E6 Greet:", greetByName("Sapthagiri"));
// Is positive — number in, boolean out
const isPositiveNum = (n: number): boolean => n > 0;
console.log("E7 IsPositive:", isPositiveNum(5), isPositiveNum(-3));
// if else even or odd
const evenOrOdd1 = (n: number): string => {
  if (n % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
};
console.log("M1 EvenOrOdd1:", evenOrOdd(10), evenOrOdd(7));
// Flow: divide by 10 until 0 
const countDigits = (num: number): number => {
  let n = Math.abs(num);
  let count = 0;
  while (n > 0) {
    count++;
    n = Math.floor(n / 10);
  }
  return count === 0 ? 1: count;
};
console.log("M5 CountDigits:", countDigits(12345), countDigits(0));
//find max in number array
const findMaxNum = (nums: number[]): number => {
  let max = nums[0];
  for (const n of nums) {
    if (n > max) {
      max = n;
    }
  }
  return max;
};
console.log("M6 FindMax:", findMaxNum([3, 9, 1, 7, 5]));

function greetUser(name:string,title?:string):string{
  if(title)return`Hello,${title}${name}`;
  return`Hello,${name}`;

}
function calcTotal(Price:number,tax?:number,discount?:number):number{
  let total=Price;
  if(tax)total+=(Price*tax)/100;
  if(discount)total-=(Price*discount)/100;
  return total;
}
console.log("M2 Total:", calcTotal(1000, 18, 5));
function JoinParts(...Parts:(string | undefined)[]):string{
  let result="";
  for(const part of Parts){
    if(part)result+=part+"";

  }
  return result.trim();

}
console.log("M3:",JoinParts("Type","script",undefined,"Practice"));
function findInArray(nums:number[],target?:number):number | string{
if(target===undefined) return "No target given";
for(const n of nums){
  if(n===target)return n;

}
return "Not found";
}
console.log("M4:", findInArray([1, 2, 3], 2));
function describeNumber(n: number, label?: string): string {
  const type = n % 2 === 0 ? "Even" : "Odd";
  return label ? `${label}: ${n} is ${type}` : `${n} is ${type}`;
}
console.log("M5:", describeNumber(7, "Check"));
// string functions
function greetUser(name: string = "Guest"): string {
  return `Welcome, ${name}!`;
}
function setCity(city: string = "Chennai"): string {
  return `City: ${city}`;
}
function setRole()
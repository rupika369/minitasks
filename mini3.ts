const str="Type Script with Playwrite";
let count=0;
for (let ch of str.toLowerCase()) {
    if ("aeiou".includes(ch)) count++;
}
 console.log(`Vowels: ${count}`);
const str1="Type Script with Playwrite";
let count1=0;
for (let ch1 of str1.toUpperCase()) {
    if ("AEIOU".includes(ch1)) count1++;
}
console.log(`Vowels: ${count1}`);
let i=1;
while(i<=60){
    if(i%2===0)
        console.log(i);
    i++; 
} 
let j=1;
let evenCount=0;
while(j<=60){
    if(j%2===0)
    {
        evenCount++;
    }
    j++;
}
console.log(`Total Even Numbers:${evenCount}`);
for (let i=1; i<=100; i++)
{
if(i%15===0)console.log("FizzBuzz");
else if(i%3===0)console.log("Fizz");
else if(i%5===0)console.log("Buzz");
else console.log(i);
}
const text="typescript loops";
let freq:Record<string,number>={};
for(let ch of text){
if(ch ==="")continue;
freq[ch]= (freq[ch]||0) +1;
}
console.log(freq);

export{};
const arr:number[]=[1,2,3,4,5];
let reversed:number[]=[];
for(let i=arr.length-1;i>=0;i--)
{
    reversed.push(arr[i]!);

}
console.log(reversed);
// secount largest number
const numsArr:number[]=[12,45,67,23,45];
let first=-Infinity, second=-Infinity;
for(let n of numsArr){
    if(n>first){
        second=first;
        first=n;

    } else if(n>second&&n!==first)
    {
        second=n;
    }
}
console.log("second largest:",second);
export{};
const nums: number[]=[5,-3,0,8,-1,0];
let positive=0,negative=0,zero=0;
for(let n of nums){
    if(n>0)positive++;
    else if(n<0)negative++;
    else zero++;
}
console.log(`positive:${positive},negative:${negative},zero:${zero}`);
// prime no
for(let num=2; num<=100;num++){
    let isprime=true;
for(let j=2; j<=Math.sqrt(num);j++){
    if(num%j===0){isprime=false; break;}
}
if(isprime) console.log(num);
}
// object properties
const user={name:"Alice",age:25,city:"Delhi",active:true};
for(let key in user){
if(typeof user[key as keyof typeof user]=== "number"||"string") {
    console.log(`${key}:${user[key as keyof typeof user]}`);
}
}
function isStrong(password: string): boolean {
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNum   = /\d/.test(password);
    const hasSpec  = /[!@#$%^&*]/.test(password);
    return password.length >= 8 && hasUpper && hasLower && hasNum && hasSpec;
}
console.log(isStrong("Aa1@abcd")); 
const actions: string[]=["1","1","3","2","4"];
let nums1:number[]=[];
let step=0;
var choice:string[];
do{
    let choice = actions[step++];
    console.log(`Choice: ${choice}`);
    switch(choice){
        case "1":
            nums1.push(step*10);
            break;
            case "2":
                nums1.shift();
                break;
                case"3":
                console.log("Numbers:",nums1);
                break;
    }


    }while(choice !=="4");
    console.log("Program Ended");
    export{};


for(let i=1; i<=5; i++){
    console.log("step:",i);

}
let count=1;
while(count <=3) {
    console.log("count:", count);
    count++;
}
let num=1;
do{
    console.log("Number:", num);
    num++;
} while(num<=3);
let fruits=["Apple","Banana","cherry"];
for(let fruit of fruits){
    console.log("Fruit:",fruit);
}
let student={ name:"ramu",age:20,grade:"A"};
for(let key in student){
    console.log(key,":",student[key as keyof typeof student]);
    
}
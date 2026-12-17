let customer: { customerName: string; customerId: number; membershipType: string } = {
  customerName: "Riya",
  customerId: 101,
  membershipType: "Gold"
};

console.log(customer);
let customer2: { customerName: string; customerId: number; membershipType: string } = {
  customerName: "Raya",
  customerId: 102,
  membershipType: "Platinum"
};

console.log(customer2);
let customer3: { customerName: string; customerId: number; membershipType: string } = {
  customerName: "maya",
  customerId: 103,
  membershipType: "Silver"
};
console.log(customer3);

let product: { productName: string; productCategory: string; productPrice: number; quantity: number; isAvailable: boolean } = {
  productName: "Shoes",
  productCategory: "Fashion",
  productPrice: 3000,
  quantity: 2,
  isAvailable: true
};



console.log(product);
let product1: { productName: string; productCategory: string; productPrice: number; quantity: number; isAvailable: boolean } = {
  productName: "chain",
  productCategory: "Fashion",
  productPrice: 2000,
  quantity: 9,
  isAvailable: true
};


console.log(product1);
let product2: { productName: string; productCategory: string; productPrice: number; quantity: number; isAvailable: boolean } = {
  productName: "ring",
  productCategory: "Fashion",
  productPrice: 5000,
  quantity: 8,
  isAvailable: true
};
console.log(product2);
//calculating the following
let tasks: {  Subtotal: number; ProductDiscount: number;GSTAmount: number; FinalBillAmount: number }[] = [
  {  Subtotal: 1, ProductDiscount: 25, GSTAmount: 5000,FinalBillAmount: 9000 },
  {  Subtotal: 2, ProductDiscount: 50, GSTAmount: 8000, FinalBillAmount: 8000 }
];
console.log(tasks);
let membershipType = "Platinum";
let discountPercent = 20;

console.log(`Membership Type: ${membershipType}`);
console.log(`Discount Percent: ${discountPercent}%`);

let membershipType1 = "Gold";
let discountPercent1 = 15;

console.log(`Membership Type: ${membershipType1}`);
console.log(`Discount Percent: ${discountPercent1}%`);

let membershipType2 = "Silver";
let discountPercent2 = 10;

console.log(`Membership Type: ${membershipType2}`);
console.log(`Discount Percent: ${discountPercent2}%`);

let membershipType3 = "Regular";
let discountPercent3= 0;

console.log(`Membership Type: ${membershipType3}`);
console.log(`Discount Percent: ${discountPercent3}%`);
//  Validate Coupon Code

let isCouponValid = true;

if (isCouponValid) {
  console.log("Coupon is valid - Apply an additional discount");
} else {
  console.log("Coupon is not valid - Continue without a coupon discount");
}
//  Check Free Delivery Eligibility
let price: number=2500;
if(price>=2000)
{
    console.log("free delivery");
} else {
  console.log("Delivery Charge ₹150");
}
let price1: number=1500;
if(price1>=2000)
{
    console.log("free delivery");
} else {
  console.log("Delivery Charge ₹150");
}

//  Check Product Availability
let stock: number=50;
if(stock>=10)
{
    console.log("continue purchase");
} else {
  console.log("out of stock");
}

console.log(`=============================`);

console.log("INVOICE");

console.log(`Customer Name: ${customer.customerName}`);
console.log(`Customer ID: ${customer.customerId}`);
console.log(`Membership Type: ${customer.membershipType}`);
console.log(`Product Name: ${product.productName}`);
console.log(`Product Category: ${product.productCategory}`);
console.log(`Product Price: Rs.${product.productPrice}`);
console.log(`Quantity: ${product.quantity}`);

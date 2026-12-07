//1-masala
// let a = +prompt("a = ");
// let b = +prompt("b = ");
// let sanoq = 0;

// for (let i = a; i <= b; i++) {
//   console.log(i);
//   sanoq++;
// }

// console.log("Sonlar soni:", sanoq);

//2-massla
// let a = +prompt("a = ");
// let b = +prompt("b = ");
// let sanoq = 0;

// for (let i = b - 1; i > a; i--) {
//   console.log(i);
//   sanoq++;
// }

// console.log("Sonlar soni:", sanoq);

//3-masala
// let narx = +prompt("1 kg konfet narxi:");

// for (let i = 1; i <= 10; i++) {
//   if (i == 1 || i == 2 || i == 10) {
//     console.log(i + " kg:", narx * i);
//   }
// }

//4-masalaa

// let narx = +prompt("1 kg konfet narxi:");

// for (let i = 12; i <= 20; i += 2) {
//   console.log(i / 10 + " kg:", (narx * i) / 10);
// }

//5-masala

// let a = +prompt("a = ");
// let b = +prompt("b = ");
// let s = 0;

// for (let i = a; i <= b; i++) {
//   s += i;
// }

// console.log(s);

//6-masala
// let a = +prompt("a = ");
// let b = +prompt("b = ");
// let p = 1;

// for (let i = a; i <= b; i++) {
//   p *= i;
// }

// console.log(p);

//7-massala

// let a = +prompt("a = ");
// let b = +prompt("b = ");
// let s = 0;

// for (let i = a; i <= b; i++) {
//   s += i * i;
// }

// console.log(s);

//8-masala
// let a = +prompt("a = ");
// let b = +prompt("b = ");
// let s = 0;

// for (let i = a; i <= b; i++) {
//   s += i * i;
// }

// console.log(s);

//9-masala

// let n = +prompt("n = ");
// let p = 1;

// for (let i = 11; i <= n * 10; i++) {
//   p *= i / 10;
// }

// console.log(p);

//10-masala

// let n = +prompt("n = ");
// let s = 0;

// for (let i = 1; i <= n; i++) {
//   s += 2 * i - 1;
//   console.log(i + " ning kvadrati:", s);
// }

//11-masala

// let n = +prompt("n = ");
// let a = +prompt("a = ");
// let p = 1;

// for (let i = 1; i <= n; i++) {
//   p *= a;
// }

// console.log(p);

//12-
// let n = +prompt("n = ");
// let a = +prompt("a = ");
// let p = 1;

// for (let i = 1; i <= n; i++) {
//   p *= a;
//   console.log(p);
// }

//13-m
// let n = +prompt("n = ");
// let a = +prompt("a = ");
// let p = 1;
// let s = 1;

// for (let i = 1; i <= n; i++) {
//   p *= a;
//   s += p;
// }

// console.log(s);

//14
// let n = +prompt("n = ");
// let f = 1;
// let s = 0;

// for (let i = 1; i <= n; i++) {
//   f *= i;
//   s += f;
// }

// console.log(s);

//15-misol
// let n = +prompt("N = ");
// let k = +prompt("K = ");
// let s = 0;

// for (let i = 1; i <= n; i++) {
//   s += i ** k;
// }

// console.log(s);

//16
// let n = +prompt("N = ");
// let s = 0;

// for (let i = 1; i <= n; i++) {
//   s += i ** i;
// }

// console.log(s);

//17 -masala

// let a = +prompt("A = ");
// let b = +prompt("B = ");

// for (let i = a; i <= b; i++) {
//   for (let j = 1; j <= i + 1; j++) {
//     console.log(i);
//   }
// }

//18
let n = +prompt("Son kiriting:");
let sanoq = 0;
let s = 0;

for (let i = 1; i <= n; i++) {
  if (n % i == 0) {
    console.log(i);
    sanoq++;
    s += i;
  }
}

console.log("Bo'luvchilar soni:", sanoq);
console.log("Yig'indisi:", s);

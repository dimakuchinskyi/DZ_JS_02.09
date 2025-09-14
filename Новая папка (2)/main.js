//1

// let age = prompt("Ваш вік: ");
// if(age < 18){
//     alert("Доступ заборонено");
// }
// else if( age >= 18 && age <= 60){
//     alert("Доступ дозволено");
// }
// else if(age >= 60){
//     alert("Рекомендуєтся відпочиок");
// }


//2

// let num1 = Number(prompt("Введіть перше число: "));
// let num2 = Number(prompt("Введіть друге число: "));
// let operation = prompt("Введіть операцію (+, -, *, /): ");
// switch(operation){
//     case '+':
//         alert(sum = num1);
//         break;
//     case'-':
//         alert(num1 - num2);
//         break;
//     case'*':
//         alert(num1 * num2);
//         break;
//     case'/':
//         alert(num1 / num2);
//         break;
// }

//3

// for(let i = 1; i <= 50; i++){
//     if(i % 2 === 0){
//         console.log(i);
//     }
// }

//4

// let mas = [1, 2, 3, 4, 5];
// let suma = 0;
// for(let i = 0; i < mas.length; i++){
//     suma += mas[i];
// }
// console.log(suma);


// 5
// let x;
// do{
//     x = prompt("Введіть stop для того, щоб зупинити цикл");
// }
// while(x !== 'stop')

//8

// function isPrime(n) {
//     if (n <= 1) return false;
//     for (let i = 2; i <= Math.sqrt(n); i++) {
//         if (n % i === 0) return false;
//     }
//     return true;
// }

///7


// function reverseString(str) {
//     return str.split('').reverse().join('');
// }
// console.log(reverseString("привіт"));

// function getFactorial(n){
//     if (n === 0) return 1;
//     return n * getFactorial(n - 1);
// }

// console.log(getFactorial(6));

// (function numberGame() {
//     const secret = Math.floor(Math.random() * 100) + 1;
//     let guess;
//     do {
//         guess = Number(prompt('Вгадайте число від 1 до 100:'));
//         if (guess > secret) {
//             alert('Менше!');
//         } else if (guess < secret) {
//             alert('Більше!');
//         }
//     } while (guess !== secret);
//     alert('Вітаю! Ви вгадали число: ' + secret);
// })();


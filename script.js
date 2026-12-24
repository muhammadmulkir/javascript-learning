// const age = 23;

// age >= 18 ? console.log('I like to drink wine 🍷') : console.log('I like to drink water 💧');

// const drink = age >= 18 ? 'wine 🍷' : 'water 💧';
// console.log(drink);

// console.log(`I like to drink ${age >= 18 ? 'wine 🍷' : 'water 💧'}`);

// 'use strict';

// function logger() {
//     console.log("My name is Mulki");
// }

// logger();
// logger();
// logger();

// function fruitProcessor(apples, oranges) {
//     console.log(apples, oranges);
//     const juice = `Juice with ${apples} apples and ${oranges} oranges.`;
//     return juice;
// }

// function calculator(num1, num2, opt) {
//     switch(opt) {
//         case 0:
//             return num1 + num2;
//         break;

//         case 1:
//             return num1 - num2;
//         break;

//         case 2:
//             return num1 * num2;
//         break;

//         case 3:
//             return num1 / num2;
//         break;

//         case 4:
//             return num1 % num2;
//         break;

//         default:
//             return null;
//     }
// }

// const calc = calculator(1,5,9);
// console.log(calc);

// function calcAge1(birthYear) {
//     return 2026 - birthYear;
// }

// const age1 = calcAge1(2006);

// const calcAge2 = function (birthYear) {
//     return 2026 - birthYear;
// }

// const age2 = calcAge2(2006);
// console.log(age1, age2);

// const calcAge3 = birthYear => 2026 - birthYear;
// const age3 = calcAge3(2006);
// console.log(age3);

// const yearsUntiulRetirement = (birthYear, firstName) => {
//     const age = 2026 - birthYear;
//     const retirement = 65 - age;
//     return `${firstName} retires in ${retirement} years`;
// }

// console.log(yearsUntiulRetirement(2006, "Mulki"));
// console.log(yearsUntiulRetirement(2001, "Bobby"));

// function cutFruitPieces(fruit) {
//     return fruit * 4;
// }

// function fruitProcessor(apples, oranges) {
//     const applePieces = cutFruitPieces(apples);
//     const orangePieces = cutFruitPieces(oranges);
//     const juice = `Juices with ${applePieces} apples and ${orangePieces} oranges.`;
//     return juice;
// }

// console.log(fruitProcessor(2,3));

// const friends = ['Michael', 'Steven', 'Peter'];
// console.log(friends);

// console.log(friends[0]);
// console.log(friends[2]);

// console.log(friends.length);
// console.log(friends[friends.length - 1]);

// friends[friends.length - 2] = 'Jay';
// console.log(friends);

// const firstName = 'Mulki';
// const mulki = [firstName, 'rasyad', 2026 - 2006, 'student', friends];
// console.log(mulki);

// function calcAge (birthYear) {
//     return 2026 - birthYear;
// }

// const years = [1990, 1996, 2002, 2010, 2018];
// const ages = [calcAge(years[0]), calcAge(years[1]), calcAge(years[years.length - 1])];
// console.log(ages);

// for (i = 0; i < years.length; i++) {
//     console.log(`Umur sekarang jika lahir tahun ${years[i]} adalah: ${calcAge(years[i])}`);
// }

// const friends = ['Michael', 'Steven', 'Peter'];
// const newLength = friends.push('Jay');
// console.log(friends);
// console.log(newLength);

// friends.unshift('John');
// console.log(friends);

// friends.pop();
// console.log(friends);

// friends.shift();
// console.log(friends);

// console.log(friends.indexOf('Michael'));
// console.log(friends.indexOf('Bob'));

// friends.push(23);
// console.log(friends.includes('Michael'));
// console.log(friends.includes('Bob'));
// console.log(friends.includes(23));


// const mulkiArray = [
//     'Mulki',
//     'Rasyad',
//     2026 - 2006,
//     'student',
//     ['Michael', 'Peter', 'Steven']
// ];

// const mulki = {
//     firstName: 'Mulki',
//     lastName: 'Rasyad',
//     age: 2026 - 2006,
//     role: 'Student',
//     friends: ['Michael', 'Peter', 'Steven']
// };

// console.log(mulki);

// console.log(mulki.lastName);
// console.log(mulki['lastName']);

// const nameKey = 'Name';
// console.log(`Full name: ${mulki['first' + nameKey]} ${mulki['last' + nameKey]}`);

// const input = prompt('What do you want to know about mulki? choose between firstName, lastName, age, role, and friends');

// if (mulki[input]) {
//     console.log(mulki[input]);
// } else {
//     console.log('The property does not exist. choose between firstName, lastName, age, job, and friends');
// }

// mulki.location = 'Indonesia';
// mulki['company'] = 'Matcha Studio';

// console.log(mulki);

// // Challenge
// console.log(`${mulki['first' + nameKey]} has ${mulki.friends.length} friends, and his best friend is called ${mulki.friends[0]}`);

// const mulki = {
//     firstName: 'Mulki',
//     lastName: 'Rasyad',
//     birthYear: 2006,
//     role: 'Student',
//     friends: ['Michael', 'Peter', 'Steven'],
//     hasDriverLicense: true,

//     // calcAge: function(birthYear) {
//     //     calc = 2026 - birthYear;
//     //     return calc;
//     // }

//     // calcAge: function () {
//     //     console.log(this);
//     //     return 2026 - this.birthYear;
//     // }

//     calcAge: function () {
//         this.age = 2026 - this.birthYear;
//         return this.age;
//     },

//     getSummary : function() {
//         return `${this.firstName} is a ${this.age}-year old ${this.role}, and he has ${this.hasDriverLicense ? 'a' : 'no'} driver's license.` 
//     } 
// };

// console.log(mulki.calcAge());

// console.log(mulki.age);
// console.log(mulki.getSummary());
// console.log(mulki['calcAge'](2006));

// for (let rep = 0; rep < 30; rep++) {
//     console.log(`Litfting weights repetition ${rep+1} 🏋️‍♀️`);
// }

// const mulki = [
//     'Mulki',
//     'Rasyad',
//     2026 - 2006,
//     'Student',
//     ['Michael', 'Peter', 'Steven'],
//     true
// ];

// const types = [];

// for (let i = 0; i < mulki.length; i++) {
//     console.log(mulki[i], typeof mulki[i]);

//     // types[i] = typeof mulki[i];
//     types.push(typeof mulki[i]);
// }

// console.log(types);

// const years = [1991, 1994, 1998, 2002, 2008];
// const ages = [];

// for (let i = 0; i < years.length; i++) {
//     ages[i] = 2026 - years[i];
// }
// console.log(ages);

// for (let i = 0; i < mulki.length; i++) {
//     if (typeof mulki[i] !== 'string') continue;

//     console.log(mulki[i]);
// }

// for (let i = 0; i < mulki.length; i++) {
//     if (typeof mulki[i] === 'number') break;

//     console.log(mulki[i]);
// }

// const mulki = [
//     'Mulki',
//     'Rasyad',
//     2026 - 2006,
//     'Student',
//     ['Michael', 'Peter', 'Steven'],
//     true
// ];

// for (let i = mulki.length - 1; i >= 0; i--) {
//     console.log(mulki[i]);
// }

// for (let i = 1; i < 4; i++) {
//     console.log(`------ Starting Exercise ------ ${i}`);
//     for (let j = 1; j < 6; j++) {
//         console.log(`Exercise ${i}: Litfting weight repetition ${j} 🏋️‍♀️`);
//     }
// }

// let rep = 1;

// while (rep <= 10) {
//     console.log(`Litfting weights repetition ${rep} 🏋️‍♀️`);
//     rep++;
// }

// let dice = Math.trunc(Math.random() * 6) + 1;
// let i = 0;

// while (dice != 6 && i != 4) {
//     console.log(`Rolling dice again, until 6! (Right now: ${dice})`);
//     dice = Math.trunc(Math.random() * 6) + 1;
//     i++
// }

// if (dice == 6) {
//     console.log('You got the prize! got 6');
// } else {
//     console.log('You failed 5 times...');
// }
/* let FullName = 'Johngreat Odey';
let age = 20;
let isStudent = false;

document.getElementById("p1").textcontent = `My name is ${FullName}`;
document.getElementById("p2").textcontent = `I am ${age} old`;
document.getElementById("p3").textcontent = `Enrolled: ${isStudent}`; */

/* console.log('Hello');
console.log('I love pizza');

window.alert(`There is a bomb next to you`);
window.alert(`I love banannas`);

document.getElementById("myh1").textContent = 'Hello';
document.getElementById('myp').textContent = 'I love Fruits so much'; */

// variable
/* let x;
x = 100;
let age = 14;
console.log(`I am ${age} old`);
console.log(x); */

//strings
/* let firstName = "bro";

console.log(typeof firstName);
console.log(`I am the big ${firstName} of the house`); */

//Boolean
//it is used for true or false instances
/* let online = true;

console.log(`Bro is online: ${online}`); */

/* let students = 30;

students = students +2

console.log(students); */

/* let username;

username = window.prompt('hi how areu doing?');

console.log(username); */

let username;
document.getElementById('submit').onclick = function(){
   username = document.getElementById('text').value;
   document.getElementById('p1').textContent = `Hi ${username}`
   console.log('username');
};

let age = window.prompt('how old are u');
age = Number(age);
age+=1;

console.log(age, typeof age);
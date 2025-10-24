console.log("👉 ... Practice Excercise of Map funtion .....");
console.log("👉 Use map to create a new array with each number doubled:");

const numbers = [ 1,2,3,4,5];
const doubled = numbers.map(num => num * 2);
console.log(doubled);

console.log("👉 Use map to make all fruit names uppercase:");

const fruits = ["Apple", "Banana","Grapes","Apricot","Strawberry"];
const uppercase = fruits.map(fruit => fruit.toUpperCase());
console.log(uppercase);

console.log("👉 Use map to add 5 to every score:");

const number = [22,55,63,90];
const addFive = number.map(num => num + 5);
console.log(addFive);

console.log("👉 Use map to return only the names in a new array:");

const data = [
    { name : "Iram ", age : 30},
    { name : "Ali" , age : 20 },
    { name : "Ayesha" , age : 22 },
    { name : "Bisma" , age : 23 },
    { name : "Ahmed" , age : 25 },
    { name : "Afnan", age : 16 }
];
const showNames = data.map(names => names.name);
console.log(showNames); 

console.log("👉 Use map to add 'city:' before each name:");

const cities = ["Lahore","Karachi","Multan","Faislabad"];
const city = cities.map(city => "City : " + city);
console.log(city);

console.log("👉 ... Practice Excercise of Filter funtion .....");

console.log("👉 Use filter to keep only even numbers:");

const evenNum = [1,2,3,4,5,6,7,8,9,10,11,12,13,14];
const showEven = evenNum.filter(evens => evens%2 === 0);
console.log(showEven);

console.log("👉 Use filter to keep only words with more than 5 characters:");

const words = ["machine","robot","pizza","pasta","banana","macroni","dolfins"];
const onlyFive = words.filter(word => word.length > 5);
console.log(onlyFive);

console.log("👉 Keep only people who are 18 or older:");

const users = [
    { name : "Iram ", age : 22},
    { name : "Ali" , age : 20 },
    { name : "Ayesha" , age : 21 },
    { name : "Bisma" , age : 23 },
    { name : "Ahmed" , age : 25 },
    { name : "Afnan", age : 16 }
];

const match = users.filter(user => user.age > 20);
console.log(match);


console.log("👉 ... Practice Excercise of Find funtion .....:");

console.log("👉 Find the first even number:");

const AllNumbers = [ 33,55,64,3,2,90];
const firstEven = AllNumbers.find(even => even%2 === 0);
console.log(firstEven);

console.log("👉 Return the first word that contains ‘a’:")

const alphabets = ["a", "b", "c","d","a","e","t"];
const onlyA = alphabets.find(alphabet => alphabet === "a");
console.log(onlyA);

console.log("👉 Check if any number is even:");

const evens = [55,77,46];
const findEven = evens.some(even => even%2 === 0);
console.log(findEven);

console.log("👉 Use some() to see if any name starts with ‘A’:");

const isA = ["Asma","Bisma","Ayesha"];
const checkA = isA.some(check => check.startsWith('A'));
console.log(checkA);

console.log("👉 ... Practice Excercise of Spread funtion .....");
console.log("👉 Make one array containing all items using spread operator:");

const vegitables =["potato","tomato","Palak"];
const flowers =["lovander","rose","sunFlower"];
const mixup = [...vegitables,...flowers];
console.log(mixup);


console.log("👉 Make a copy of this array using spread operator:");

const Numbers =[1,2,6,8,9];
const mix = [...Numbers,...Numbers];
console.log(mix);

console.log(" 👉 Merge both into one object:");

const females = [
    {name: "Ifra", age : 22},
    {name: "Ayesha", age : 22},
    {name: "Bisma", age : 22},
];
const males = [
    {name: "Ahmed", age : 22},
    {name: "Afaan", age : 22},
    {name: "Faheem", age : 22},
];

const merge = [... females,...males];
console.log(merge);


//......... thats all .................
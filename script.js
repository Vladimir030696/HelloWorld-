function randomNUMBER() 
{ 
  const min = 1;
const max = 100;
const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
  while (true) {
  let a = Number(prompt( `Угодай число`));
  
  
  const b =randomNum ;
  if( a === b){
    alert(`good`);
   break;
  }  
  else if ( a > b){
    alert(`Твое число больше загаданного, попробуй еще!`);
  
  } 
  else if(a===0){
    alert(`Галя !!! Отмена!!!`)
    break;
  }
  else if (isNaN(a)){
alert(`Пиши Цыфры !!!!!`)
  }
  else{
     alert(`Твое число меньше загаданного, попробуй еще!`);
  }
}
}

function numbres( e, v){
  return  v;
}
console.log(numbres(8,4))
function isEven(number) {
	return number % 2 === 0;
}
console.log(isEven(4)); 
console.log(isEven(5)); 
function calc(q,w){
  let sum = q ** w
  console.log(sum)
}


let age =  Number(prompt('сколько вам лет?'));
let message;
if(age <= 12)
  {
    message = 'Привет, друг!';
} 
else if (age >= 12){
message = `Добро пожаловать!`
} 
else {
    message = 'Вы ввели неправильное значение';
}
alert(message);
function summa(a, b) {
  retern = a + b;
}
let mount = summa(233220,23233245)
console.log ( `Сумма сложения ${retern}`);


let c = Number(prompt(`Ввидите число задие 6`))
 if (isNaN(c)) {
  alert(`пиши цифры`)
 }
 else if( c <= 10){
  alert( `${c ** 2}`  )
 };








 const circle1 = {
  radius: 5, // Пример радиуса для circle1
  getArea: function() {
    return Math.PI * this.radius * this.radius; // Формула площади круга: π * r²
  }
};

const circle2 = {
  radius: 10, // Пример радиуса для circle2
  getArea: function() {
    return Math.PI * this.radius * this.radius;
  }
};

// Пример использования:
console.log("Площадь circle1:", circle1.getArea());
console.log("Площадь circle2:", circle2.getArea());







const circle13 = {
  radius: 5,
  getPerimeter: function() {
    return 2 * Math.PI * this.radius;
  }
};

const circle23 = {
  radius: 10,
  getPerimeter: function() {
    return 2 * Math.PI * this.radius;
  }
};

console.log(`Периметр первого круга: ${circle13.getPerimeter()}`); // Вывод: Периметр первого круга: 31.41592653589793
console.log(`Периметр второго круга: ${circle23.getPerimeter()}`);
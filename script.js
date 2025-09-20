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
 if (e <= v) {
console.log(e)  
 } else {
  console.log(v)
}
return ;
}
numbres(3,4);


function isEven(number) {
	return number % 2 === 0 ? `Четоное` : `Нечетное`;
}
console.log(isEven(4)); 
console.log(isEven(5)); 

function calc(q,w){
  return sum = q ** w
  
}
 console.log(calc(4,4));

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

// 5-я задача ???
// Создаем функцию, у которой будет два входных параметра ok
//В функции проверяем оба входных параметра через isNan
//Если все хорошо - то возвращаем произведение этих чисел, 
// а если какой-то из входных параметров не число - строку 
// "Одно или оба значения не являются числами)
// Создаем функцию, у которой будет два входных параметра ok
function calcc(a, b)
{if (Number(isNaN(a)) || Number(isNaN(b))){
     console.log  (`Одно или оба значения не являются числом ${a,b}`);
    return }
     else { 
      return a * b; 
    }
  }
    console.log(calcc(3,4))
   console.log(calcc(`a,b`))







let c = Number(prompt(`Ввидите число задие 6`))
 if  (isNaN(c)) {
  alert(`пиши цифры`)
 }
 else{
  alert( `${c ** 3}`  )
 };

// 7-е задание оченьтяжело дается изза самой 
// задачи которую нужно следать условия вообще 
// не понял тут уже геометрия пошла а я ее в школе не любил )))))
function Circle(radius) {
  this.radius = radius;
  // умножаю число пи на this который возвожу в квадрат 
  this.getArea = function() {
    return Math.PI * this.radius * this.radius;
  };
  // Формула через радиус 2 умножаем на число пи 
 // и умножаем на радиус 
  this.getPerimeter = function() {
    return 2 * Math.PI * this.radius;
  };
}
// Создание объектов circle1 и circle2
const circle1 = new Circle(5); 
const circle2 = new Circle(10); 
console.log(`Площадь круга 1: ${circle1.getArea()}`); 
console.log(`Периметр круга 1: ${circle1.getPerimeter()}`); 
console.log(`Площадь круга 2: ${circle2.getArea()}`);
console.log(`Периметр круга 2: ${circle2.getPerimeter()}`); 
 

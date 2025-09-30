function randomNUMBER() 
{ const min = 1;
const max = 100;
const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
  while (true) {
  let a = Number(prompt( `Угодай число`));
  const b =randomNum ;
  if( a === b){ alert(`good`);
   break;}  
  else if ( a > b){ alert(`Твое число больше загаданного, попробуй еще!`);
  } 
  else if(a===0){alert(`Галя !!! Отмена!!!`)
    break;}
  else if (isNaN(a)){alert(`Пиши Цыфры !!!!!`)}
  else{alert(`Твое число меньше загаданного, попробуй еще!`);}
}
}

function simpleArithmetic() {
  const operations = ["-", "+", "*", "/"];
  let a, b, result;
  let operatorItem;
  do {
    a = Math.floor(Math.random() * 10) + 1;
    b = Math.floor(Math.random() * 10) + 1;
    const operatorIndex = Math.floor(Math.random() * operations.length);
    operatorItem = operations[operatorIndex];

    if (operatorItem === "/") {
      if (a % b === 0) {
        result = a / b;
      } else {
        continue;
      }
    } else {
      switch (operatorItem) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
      }
    }
  } while (operatorItem === "/" && a % b !== 0);
  const userAnswer = Number(prompt(`Решите пример ${a} ${operatorItem} ${b} =`));
  if (userAnswer === result) {
    alert(`Верно!`);
  } else {
    alert(`Неверно, ответ: ${result}`);
  }
}


function turnText () {
  let a = (prompt( `пиши слово`));
  alert(a.split(``).reverse(``).join(``));
}


function simpleQuiz() {
  

  const quiz = [
           {
               question: "Какой цвет небо?",
               options: ["1. Красный", "2. Синий", "3. Зеленый"],
               correctAnswer: 2 
           },
           {
               question: "Сколько дней в неделе?",
               options: ["1. Шесть", "2. Семь", "3. Восемь"],
               correctAnswer: 2
           },
           {
               question: "Сколько у человека пальцев на одной руке?",
               options: ["1. Четыре", "2. Пять", "3. Шесть"],
               correctAnswer: 2
           }
       ];
      let num = 0;
      for (let index = 0; index < quiz.length; index++) {
       let quizOne = Number(prompt(`Выбере правельный ответ ${quiz[index].question} ${quiz[index].options.join(``)}`)) 
        if( quizOne === quiz[index].correctAnswer){
          num++
          alert(`Молодец правекльно!!`)
        } else{
          alert(`Нет правельный ответ `)
        }
      }
      alert(`Вы ответили правельно на ${num} вопроса`)
    }




    // 1 zadanie
    let js = `js`
    let jsMAX = js.toUpperCase()
    console.log(jsMAX)

    // 2 zadanie
    const products = ['Хлеб Бородинский', 'Молоко Молочник', 'Коровка Молоко', 
'Груша Конференция'];
const search = 'груша';
products.forEach((product) => {
   if (product.toLowerCase().startsWith(search.toLowerCase())) {
      console.log(product);
   }
});

// 3 zadanie 
//Округлить число 32.58884: До меньшего целого.До большего целого.До ближайшего целого.
//Используйте встроенные функции Math.floor(), Math.ceil()и Math.round()для округления значений.
let numbres = 32.58884;
console.log(Math.floor(numbres))
console.log(Math.ceil(numbres))
console.log(Math.round(numbres))


// 4 zadanie 
//Найти минимальное и максимальное значения из чисел 52, 53, 49, 77, 21, 32 и вывести их в консоль.
//Используйте функции Math.min() и Math.max()
// для нахождения минимального и максимального значений.
let nomera =  [52, 53, 49, 77, 21, 32]
const min = Math.min(...nomera);
const max = Math.max(...nomera);

console.log(min)
console.log(max)

// 5 zadanuie 
// Создать функцию, которая выводит в консоль случайное число от 1 до 10.
function random() {
let m =  Math.floor(Math.random() * 10) + 1;
console.log(m);
}
random()


// zadanie 6 
//Написать функцию, которая принимает целое число и возвращает массив
//  случайных чисел от 0 до этого числа. Длина массива должна быть в 
// два раза меньше переданного числа.
//В JavaScript функция Math.random() возвращает случайное число от 
//0 (включительно) до 1 (не включая).

function six(n) {
  const result = [];
  const two = Math.floor(n / 2);
  for (let i = 0; i < two; i++) {
    const b = Math.floor(Math.random() * (n + 1));
    result.push(b);
  }
  return result;
}
const q = 10;
const p = six(q);
console.log(p);



// zadanie 7 
//Создать функцию, которая принимает два целых числа и возвращает случайное число в этом диапазоне.
//Функция принимает два целых числа и возвращает случайное число в этом диапазоне с использованием 
//Math.random(), Math.floor() или Math.ceil().
function getRandomInt(min, max) {
  min = Math.ceil(min); 
  max = Math.floor(max); 
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
let randomNumber = getRandomInt(5, 15);
console.log(randomNumber);


// zadanie 8 
//Вывести в консоль текущую дату

const currentDate = new Date();
console.log(currentDate);




let theBigDay = new Date(2025, 9, 30);
theBigDay.setDate(73); 
console.log(theBigDay)






let currenntDate = new Date();
const currentDatee = new Date();
const optionss = { weekday: 'long', year: 'numeric', month: 'long', 
day: 'numeric' };
let options = {hour: '2-digit', minute:'2-digit', second:'2-digit'};
const formattedDate = currentDatee.toLocaleDateString('ru-RU', optionss);
console.log(formattedDate,currenntDate.toLocaleTimeString('ru-RU', options,))

function randomNUMBER() {
  const min = 1;
  const max = 100;
  const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
  while (true) {
    let a = Number(prompt(`Угодай число`));
    const b = randomNum;
    if (a === b) {
      alert(`good`);
      break;
    }
    else if (a > b) {
      alert(`Твое число больше загаданного, попробуй еще!`);
    }
    else if (a === 0) {
      alert(`Галя !!! Отмена!!!`)
      break;
    }
    else if (isNaN(a)) { alert(`Пиши Цыфры !!!!!`) }
    else { alert(`Твое число меньше загаданного, попробуй еще!`); }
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


function turnText() {
  let a = (prompt(`пиши слово`));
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
    if (quizOne === quiz[index].correctAnswer) {
      num++
      alert(`Молодец правекльно!!`)
    } else {
      alert(`Нет правельный ответ `)
    }
  }
  alert(`Вы ответили правельно на ${num} вопроса`)
}

function stoneScissors() {
  // 1. Получение выбора пользователя
  const user = prompt("Выберите: камень, ножницы или бумага?").toLowerCase();
  if (!["камень", "ножницы", "бумага"].includes(user)) {  
        alert(` Ты ввел белеберду! Пожалуйста, выберите камень, ножницы или бумагу. другое выбирать не надо *))))`);  
        return;  
    } 
  // 2. Генерация случайного выбора компьютера
  const choices = ["камень", "ножницы", "бумага"];
  const computer = choices[Math.floor(Math.random() * choices.length)];
  // 3. Определение победителя
  let result = "";

  if (user === computer) {
    result = "Ничья!";
  } 
  else if (
    (user === "камень" && computer === "ножницы") ||
    (user === "ножницы" && computer === "бумага") ||
    (user === "бумага" && computer === "камень")
  ) {
    result = "Вы победили!";
  } else {
    result = "Компьютер победил!";
  }
  // 4. Вывод результата
  alert(`Вы выбрали: ${user}`);
  alert(`Компьютер выбрал: ${computer}`);
  alert(`Результат: ${result}`);
}


// 1 zadanie
const people = [
  { name: 'Глеб', age: 29 },
  { name: 'Анна', age: 17 },
  { name: 'Олег', age: 7 },
  { name: 'Оксана', age: 47 }
];
people.sort((a,b) => a.age - b.age)
console.log(people)
// Допишите колбэк для sort, изучите, как работает колбэк, в документации
//Помните, что метод 
//sort принимает функцию сравнения в качестве аргумента. Эта функция должна принимать два элемента массива и возвращать значение < 0,
// если первый элемент должен быть перед вторым, и значение > 0, если второй элемент должен быть перед первым.




// 2 zadanie 
//Реализуйте функцию filter которая должна работать аналогично методу массива filter. Возьмите за основу функцию 
//map, которую мы реализовывали на уроке.Чтобы из функции map сделать filter, нужно, в зависимости от результата вызова 
//ruleFunction, принимать решение о том, добавлять в результирующий массив очередной элемент или нет.

function isPositive(nambur) {
// писать код тут
return nambur > 0
}
function isMale(person) {
// писать код тут
 return person.gender === 'male',`female`;
}
function filter(arr, ruleFunction) {
  const result = []; 

  for (let i = 0; i < arr.length; i++) {
    const currentItem = arr[i];
    if (ruleFunction(currentItem)) {
      result.push(currentItem);
    }
  }
  
  return result;
}


console.log(filter([3, -4, 1, 9], isPositive));

const peoplee = [
   {name: 'Глеб', gender: 'male'},
   {name: 'Анна', gender: 'female'},
   {name: 'Олег', gender: 'male'},
   {name: 'Оксана', gender: 'female'}
];

console.log(filter(peoplee, isMale));

//Функция filter должна принимать массив и функцию-правило (которое возвращает 
//true или false для каждого элемента),
// а возвращать — новый массив, который содержит только те элементы, для которых функция-правило возвращает true.


// 3 zadanie
function logCurrentDate() {
  const now = new Date();
  console.log(now.toLocaleString());
}
const intervalId = setInterval(logCurrentDate, 3000);
setTimeout(() => {
  clearInterval(intervalId); 
  console.log("30 секунд прошло"); 
}, 30000);


// 4 zadanie
//Сейчас код ниже выводит в консоль «Привет, Глеб!» сразу после запуска.
//Допишите функцию delayForSecond так, чтобы приветствие выводилось в консоль не сразу, а спустя 1 секунду. Используйте 
//setTimeout.
function delayForSecond(callback) {
    // Код писать можно только внутри этой функции
   setTimeout(callback,1000);
}

delayForSecond(function () {
   console.log('Привет, Глеб!');
})



// 5 zadanie 
// Функция delayForSecond через 1 секунду пишет в консоль 
// «Прошла одна секунда», а затем вызывает переданный колбэк
function delayForSecond(cb) {
    setTimeout(() => {
        console.log('Прошла одна секунда');
        if(cb) {  cb(); }
    }, 1000)
}

// Функция sayHi выводит в консоль приветствие для указанного имени
function sayHi (name) {
    console.log('Привет, ${name}!');
}

// Код выше менять нельзя

// Нужно изменить код ниже:
delayForSecond(() => sayHi('Глеб'))
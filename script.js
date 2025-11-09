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

    function randomColor() {
        const randomColorNumber = Math.floor(Math.random() * 16777215);
        const hexColor = "#" + randomColorNumber.toString(16).padStart(6, '0');
        const colorElement = document.querySelector('.section');
        if (colorElement) {
            colorElement.style.backgroundColor = hexColor;
        }
    }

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



// 1-e zadanie
const one =[1, 5, 4, 10, 0, 3]
  for (const onee of one ){
    console.log ( onee)  
if ( onee === 10 ){
  break;
}
}


// 2-e zadanie 
//Дан массив: 
const too =[1, 5, 4, 10, 0, 3]
let index = too.indexOf(4)
console.log(index)
//Найдите индекс значения 
// в консоле  значение 2 так как 
// 1 это 0, 5 это 1; и 2 этот 4



// 3 - zadanie 
//Дан массив чисел: 
const free =[1, 3, 5, 10, 20]
const freee = free.join(" ")
console.log(freee)
//С помощью метода 
//join
// выведите элементы массива через пробел (пустую строку)



// 4 - zadanie 
const result = []; 
for (let i = 0; i < 3; i++) { 
  const row = []; 
  for (let j = 0; j < 3; j++) { 
    row.push(1); 
  }
  result.push(row); 
}
console.log(result);



// zadanie 5 
//Дан массив: 
let faif = [1, 1, 1]
//. Добавьте в конец массива значения 2, 2, 2.
faif.push(2,2,2)
console.log(faif)



// zadanie 6 
//Дан массив: 
let sixs = [9, 8, 7, 'a', 6, 5]
//С помощью метода sort отсортируйте массив и удалите букву 
//'a'  из массива. Затем выведите массив.
const filtered = sixs.filter(sixs => sixs !== `a`);
filtered .sort((a, b) => a - b);
console.log( filtered );



// zadanie 7
//Дан массив: 
 let seven = [9, 8, 7, 6, 5]
 let s =Number((prompt(`угодай число ))`)))
 if( seven.includes(s))
  { alert(`good`);
  }  
  else{
    alert(`no`)}
//Попросите пользователя угадать число с помощью метода 
//prompt Если значение, которое ввел пользователь, есть в массиве, выведите в 
//alert «Угадал», в противном случае — «Не угадал».
//Используйте метод includes() для проверки наличия элемента.
// Заданный массив
 

// zadanie 8
 //Дана строка: 'abcdef'. Выведите в консоль 'fedcba'.
//Для этого задания вам пригодится метод reverse(). Он располагает элементы массива в порядке, обратном исходному.
//Преобразуйте строку в массив, используйте 
//reverse() и снова преобразуйте в строку.
let abcdef = "abcdef";
let reverseAbcdef = abcdef.split('').reverse('').join('');
console.log (reverseAbcdef);


// zadanie 9
// Дан массив: [[1, 2, 3],[4, 5, 6]]
// Выведите в консоль массив вида:[1, 2, 3, 4, 5, 6]
// Используйте оператор spread для объединения массивов.
let nine = [
  [1, 2, 3],
  [4, 5, 6]];
let newNine = [...nine [0],...nine[1]];
console.log(newNine)

// zadanie 10
//Создайте массив с произвольными числами (диапазон от 1 до 10).
//Переберите его с помощью цикла for.В каждой итерации выведите в консоль сумму текущего и следующего элементов массива.
//Следующий элемент массива можно получить с помощью индекса: i + 1. Обратите внимание, что у последнего элемента нет следующего.
let ten = [1,2,3,4,5];
for( let i = 0; i < ten.length -1; i++){
let tenTwo = ten [i];
let tenThree = ten[i + 1];
let summa = tenTwo + tenThree;
console.log (tenTwo, tenThree, summa)
}



// zadanie 11 
//Создайте функцию, которая принимает на вход массив целых чисел,
//а возвращает массив квадратов этих чисел.
// Используйте метод map() для создания нового массива на основе исходного массива.
const salari = [100,200,300];
let resylt = salari.map(item => ( item  ** 2 ));
console.log( resylt);



// zadanie 12 
// Создайте функцию, которая принимает на вход массив строк, а возвращает массив длины слов.
// Используйте метод map() для создания нового массива, где каждый элемент является длиной строки из исходного массива.
 function twelve(words) {
  return words.map(word => word.length);
}
const hay = ["привет"];
const lengths = twelve(hay);
console.log(lengths);



// zadanie 13
//Создайте функцию, которая принимает на вход массив целых чисел,
//а возвращает массив, содержащий только отрицательные значения.
//Используйте метод filter() для создания нового массива на основе условия проверки отрицательности числа.
const ages = [11, -18, 10, -17, 21, -31, 16];
const filteredAges = ages.filter(age => (age < 0));
console.log(filteredAges)


//zadanie 14 
//Создайте массив, состоящий из 10 значений. Значения массива необходимо сгенерировать с помощью метода 
//Math.random() в диапазоне от 0 до 10.
//В данном массиве найдите все четные значения и добавьте их в новый массив.
//  Результат работы программы необходимо вывести в консоль — это будут два массива: 
// исходный массив и массив с четными значениями.
//Используйте цикл для генерации исходного массива и метод 
//filter() для создания массива с четными числами.
const n = [];
for (let i = 0; i < 10; i++) {
  const m =  Math.floor(Math.random() * 10); 
  n.push(m);
}
const d = n.filter(number => (number % 2 === 0));
console.log(n);
console.log(d); 

// zadanie 15 
//Создайте массив, состоящий из 6 элементов. Элементы массива необходимо сгенерировать с помощью 
//Math.random() в диапазоне от 1 до 10.
//Требуется найти среднее арифметическое этих цифр, результат программы вывести в консоль.
// Для вычисления среднего арифметического воспользуйтесь методом 
// reduce() для суммирования всех элементов массива и разделите результат на их количество.
const array = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10) + 1);
const sum = array.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
const average = sum / array.length;
console.log("Массив:", array);
console.log("Сумма элементов:", sum);
console.log("Среднее арифметическое:", average);
  let i = 1;
  let n = Number(prompt(`Сколько раз вам скать привет ?`))
  while (i <= n) {
    alert(`Привет`);
    i++;
  }
  let g = 1;
  while (g < 6) {
    console.log(g);
    g++
  }
   let v = 7;
  while (v < 23) {
    console.log(v);
    v++
  }
const zp = {
Коля: '200$',
Вася : '300$',
Петя : '400$'
}

for (let key in zp) {
   console.log(`${key}: ${zp[key]}`);
};
let k = 1;
let s = 1000;
do {
  console.log( s / 2 / 2 / 2 / 2 / 2);
} while (s <= 50);


for (let index = 5; index < 31; index += 7) {
  console.log(index)
  
}


let Friday =
 [`Сегодня пятница, 5-е число. Необходимо подготовить отчет.`, 
  `Сегодня пятница, 12-е число. Необходимо подготовить отчет.`,
   `Сегодня пятница, 19-е число. Необходимо подготовить отчет.`,
  `Сегодня пятница, 26-е число. Необходимо подготовить отчет.`
  ];
for (let i = 0; i < Friday.length; i++) {
  console.log(Friday[i]);
}


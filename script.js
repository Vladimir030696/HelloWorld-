  let i = 1;
  let n = Number(prompt(`Сколько раз вам скать привет ?`))
  while (i <= n) {
    console.log(`Привет`);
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

let s = 1000;
const too = 2;
do {
  s = s / too;
  console.log( s );
} while (s >= 50);



for (let index = (5); index < 31; index += 7) {
  console.log(`Сегодня пятница,${index}-е число. Необходимо подготовить отчет.`)
  
}




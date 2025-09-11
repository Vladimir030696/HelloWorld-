function randomNUMBER() {
  while (true) {
  let a = Number(prompt( `Угодай число`));
  let b = 50;
  if( a === b){
    alert(`good`);
   break;
  } else if ( a > b){
    alert(`Твое число больше загаданного, попробуй еще!`);
  } else{
     alert(`Твое число меньше загаданного, попробуй еще!`);
  }
}
}



  
console.log(`Hello Chubby`);

for (let i = 0; i < 5; i++) {
  alert(`Hello Chubby lần thứ ${i + 1}`);
}

//Vòng lặp không biết trước số chẵn

let number = 0;
while (number <= 10) {
  if (number % 2 === 0) {
    document.write(`${number} là số chẵn`);
  }
  number++;
}

do {
  //code body
  //code bla bla
} while (count == 3);

let amount = Number(prompt(`Số lượng người trả sách`));
let late = 0;
for (let i = 0; i < amount; i++) {
  prompt(`Tên người trả`);
  prompt(`Tên sách`);
  let day;
  do {
    day = Number(prompt(`Số ngày đã mượn`));
    if (day <= 0) console.log(`Cảnh báo: yêu cầu nhập lại`);
  } while (day <= 0);

  if (day <= 14) console.log(`Trả đúng hạn`);
  else if (day <= 21) {
    console.log(`Trả muộn `);
    late++;
  } else {
    console.log(`Quá hạn nghiêm trọng`);
    late++;
  }
}

document.write(`Số lượt trả sách: ${amount}`);
document.write(`SỐ lượt muộn: ${late}`);

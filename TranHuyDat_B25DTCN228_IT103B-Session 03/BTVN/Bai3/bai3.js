let falled = 0;
let success = 0;
let extend;
do {
  extend = prompt(`GIa hạn tiếp?`);
  if (extend && extend.toLowerCase() === "không") break;
  let name = prompt(`Tên người đọc`);
  let bookName = prompt(`Tên sách`);
  let borrowDays = Number(prompt(`Số ngày đã mượn`));
  let extendDays = Number(prompt(`Số ngày gia hạn tiếp`));

  if (borrowDays + extendDays > 60) {
    console.log("Không được phép gia hạn, tổng thời gian vượt quá 60 ngày");
    falled++;
  } else if (extendDays > 45) {
    console.log(`Không được gia hạn đã quá 45 ngày`);
    falled++;
  } else {
    console.log(`Gia hạn thành công`);
    success++;
  }
} while (true);

document.write(`
  Số lần gia hạn thành công: ${success}<br>
  Số lần gia hạn thất bại: ${falled}
`);

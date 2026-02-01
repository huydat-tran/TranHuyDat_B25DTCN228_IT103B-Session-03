let continueChecking;
let lostBook = 0;
let soldOut = 0;
let sachTonKho = 0;
let sachTonKhoNhieu = 0;
let totalBooks = 0;
do {
  continueChecking = prompt(`Tiếp tục kiểm kê?`);
  if (!continueChecking || continueChecking.toLowerCase() === "không") break;

  let bookID = Number(prompt(`Nhập mã sách`));
  let bookName = prompt(`Nhập tên sách`);
  let quantity = Number(prompt(`Nhập số lượng sách`));
  let bookStatus = Number(prompt(`Tình trạng sách (1-2)`));
  totalBooks++;
  if (bookStatus === 2) {
    console.log(`Sách mất`);
    lostBook++;
  } else if (bookStatus === 1 && quantity === 0) {
    console.log(`Sách hết hàng`);
    soldOut++;
  } else if (bookStatus === 1 && quantity >= 10) {
    console.log(`Sách tồn kho nhiều`);
    sachTonKhoNhieu++;
  } else if (bookStatus === 1 && quantity < 10) {
    console.log(`Sách tồn kho bình thường `);
    sachTonKho++;
  }
} while (true);

document.write(
  `  Tổng số sách đã kiểm kê: ${continueChecking} 
     Tổng số sách mất: ${lostBook} 
     Tổng số sách hết hàng: ${soldOut}`,
);

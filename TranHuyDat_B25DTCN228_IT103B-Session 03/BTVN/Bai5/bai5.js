let reject = 0;
let accept = 0;
let wait = 0;
let total = 0;

let continueChecking;

do {
  continueChecking = prompt(`Tiếp tục hay không`);
  if (!continueChecking || continueChecking.toLowerCase() === "không") break;

  let clientName = prompt(`Nhập tên`);
  let bookID = prompt(`Mã sách`);
  let bookName = prompt(`Tên sách `);
  let waitingDays = Number(prompt(`Số ngày chờ`));
  let priority = Number(prompt(`Độ ưu tiên`));
  total++;

  if (waitingDays > 45) {
    reject++;
    console.log(`Từ chối số ngày chờ quá lâu`);
  } else if (priority === 3) {
    accept++;
    console.log(`Đặt trước thành công, ưu tiên cao nhất`);
  } else if (priority === 2 && waitingDays <= 30) {
    accept++;
    console.log(`Đặt trước thành công`);
  } else if (priority === 1 && waitingDays <= 21) {
    accept++;
    console.log(`Đặt trước thành công`);
  } else {
    wait++;
    console.log(`Đặt trước tạm thời`);
  }
} while (true);

document.write(
  `Tổng số yêu cầu đã xử lý: ${total}<br>
   Tổng số yêu cầu đặt trước thành công: ${accept}<br>
   Tổng số yêu cầu bị từ chối: ${reject}<br>
   Tổng số yêu cầu chờ xét duyệt: ${wait}`,
);

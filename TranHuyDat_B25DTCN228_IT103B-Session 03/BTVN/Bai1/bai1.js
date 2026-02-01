let amount = Number(prompt(`Số lượng người hôm nay mượn sách`));

for (let i = 0; i < amount; i++) {
  prompt(`Tên người mượn`);
  prompt(`Tên sách`);
  let day;
  do {
    day = Number(prompt(`Số ngày mượn`));
    if (day > 14 || day <= 0)
      console.log(
        `Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày) hoặc là rỗng`,
      );
    else break;
  } while (day > 14 || day <= 0);
}

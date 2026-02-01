let password;
let attemps = 0;
let isLogged = true;

while (attemps < 3) {
  password = prompt(`Hãy nhập mật khẩu của bạn`);

  if (password === `admin123`) {
    isLogged = true;
    console.log(`Bạn đã đăng nhập thành công`);
    break;
  } else {
    attemps++;
    console.log(`Nhập sai mật khẩu lần ${attemps}`);
    isLogged = false;
  }
}

if (!isLogged && attemps === 3) {
  console.log(`Bạn đã bị khê`);
} else {
  let choice;
  do {
    choice = Number(
      prompt(`
    1. Nhập lô sách mới\n
    2. Vẽ sơ đò kệ sách\n
    3. Thoát\n
    `),
    );
    switch (choice) {
      case 1:
        let total = 0;
        let quantity;
        do {
          quantity = Number(prompt(`Bạn muốn nhập bao nhiêu lô sách`));
          if (!quantity || quantity <= 0) {
            console.log(`Bạn đã nhập sai vui lòng nhập lại`);
          } else break;
        } while (true);

        for (let i = 0; i < quantity; i++) {
          let price = Number(prompt(`Nhập tiền sách thứ ${i + 1}`));
          if (price <= 0) {
            console.log(`Nhập sai giá`);
            continue;
          }
          total += price;
        }
        console.log(`Tổng tiền: ${total}`);
        break;
      case 2:
        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 5; j++) {
            if (i === 1 && j === 2) {
              console.log(`Khu ${i + 1} - kệ ${j + 1} - Đang khê`);
              continue;
            }
            console.log(`Khu ${i + 1} kệ ${j + 1}`);
          }
        }
        break;
      case 3:
        console.log(`Tạm biệt `);
        break;

      default:
        console.log(`Bạn chọn sai chức năng yêu cầu chọn lại`);

        break;
    }
  } while (choice !== 3);
}

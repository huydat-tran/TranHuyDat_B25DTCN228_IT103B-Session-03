let severe = 0;
let medium = 0;
let light = 0;
let improvementSuggest = 0;

let positiveFeedback = 0;
let total = 0;
let continueChecking;

do {
  continueChecking = prompt(`Tiếp tục kiểm tra khiếu nại?`);
  if (!continueChecking || continueChecking.toLowerCase() === `không`) break;

  let name = prompt(`Tên bạn đọc`);
  let id = prompt(`Mã thẻ bạn đọc`);
  let type = Number(prompt(`Loại phản hồi`));
  let level = Number(prompt(`Mức độ nghiêm trọng`));
  let describe = prompt(`Nội dung ngắn gọn về khiếu nại`);
  total++;
  if (type === 1 && level === 3) {
    severe++;
    console.log(`Khiếu nại nghiêm trọng`);
  } else if (type === 1 && level === 2) {
    medium++;
    console.log(`Khiếu nại trung bình`);
  } else if (type === 1 && level === 1) {
    light++;
    console.log(`Khiếu nại nhẹ`);
  } else if (type === 2) {
    improveSuggest++;
    console.log(`Cảm ơn bạn vì đã đề xuất`);
  } else if (type === 3) {
    positiveFeedback++;
    console.log(`Cảm ơn bạn vì đã phản hồi tích cực`);
  }
} while (true);
console.log(`Tổng số phản hồi: ${total}`);
console.log(`Số khiếu nại nghiêm trọng: ${severe}`);
console.log(`Số khiếu nại trung bình ${medium}`);
console.log(`Số khiếu nại nhẹ ${light}`);
console.log(`Số đề xuất cải thiện ${improvementSuggest}`);
console.log(`Số phản hồi tích cực ${positiveFeedback}`);

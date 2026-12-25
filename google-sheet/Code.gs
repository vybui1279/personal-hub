/* Hộp thư Personal Hub: lưu Google Sheet + nhắn Telegram + gửi mail.
   KHÔNG dán mã bot Telegram vào file này. Mã bot đặt ở: Cài đặt dự án → Thuộc tính tập lệnh → TELEGRAM_TOKEN */
const SHEET_ID = ''; // để trống nếu mở Apps Script từ chính Google Sheet; ngược lại dán ID của Sheet
const TAB = 'Khách hàng';
const HEAD = ['Thời gian', 'Tên', 'Email', 'Vấn đề gặp phải', 'Muốn được giúp', 'Trạng thái', 'Ghi chú'];

// Chạy hàm này một lần sau khi đã nhắn cho bot một tin bất kỳ
function caiDat() {
  const p = PropertiesService.getScriptProperties();
  p.setProperty('SHEET_ID', SHEET_ID || SpreadsheetApp.getActiveSpreadsheet().getId());
  p.setProperty('MAIL_TO', Session.getEffectiveUser().getEmail());
  sheet_();
  MailApp.getRemainingDailyQuota(); // xin quyền gửi mail
  const token = p.getProperty('TELEGRAM_TOKEN');
  if (!token) return console.log('Sheet đã xong. Chưa có TELEGRAM_TOKEN nên chưa bật Telegram.');
  const r = JSON.parse(UrlFetchApp.fetch('https://api.telegram.org/bot' + token.trim() + '/getUpdates', { muteHttpExceptions: true }).getContentText());
  if (!r.ok) return console.log('TELEGRAM_TOKEN chưa đúng, kiểm tra lại nhé.');
  const m = r.result.filter(u => u.message && u.message.chat.type === 'private').pop();
  if (!m) return console.log('Chưa thấy tin nhắn nào. Mở bot trong Telegram, bấm Start, nhắn "hi" rồi chạy lại.');
  p.setProperty('TELEGRAM_CHAT', String(m.message.chat.id));
  telegram_('Đã nối xong. Thư từ Personal Hub sẽ báo về đây.');
  console.log('Xong hết! Kiểm tra Telegram xem có tin nhắn chưa.');
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const cut = (v, n) => String(v || '').trim().slice(0, n);
    const name = cut(d.name, 80), email = cut(d.email, 120), problem = cut(d.problem, 2000), help = cut(d.help, 2000);
    if (d.website || !name || !problem || !help || !/^[^\s@]+@[^\s@]+$/.test(email)) return json_({ success: false, message: 'invalid' });

    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      // dấu ' ở đầu: ô luôn là chữ thường, không bị hiểu thành công thức
      sheet_().appendRow([new Date()].concat([name, email, problem, help].map(v => "'" + v), ['Mới', '']));
      SpreadsheetApp.flush();
    } finally { lock.releaseLock(); }

    // Sheet đã lưu; mail hay Telegram lỗi cũng không làm mất thư
    const text = 'Tên: ' + name + '\nEmail: ' + email + '\n\nVấn đề gặp phải:\n' + problem + '\n\nMuốn được giúp:\n' + help;
    try { telegram_('Thư mới từ Personal Hub\n\n' + text); } catch (err) { console.error('Telegram: lỗi gửi'); }
    try {
      MailApp.sendEmail({ to: PropertiesService.getScriptProperties().getProperty('MAIL_TO'), replyTo: email, name: 'Personal Hub', subject: 'Liên hệ từ Personal Hub: ' + name.replace(/\s+/g, ' '), body: text });
    } catch (err) { console.error('Mail: ' + err.message); }
    return json_({ success: true });
  } catch (err) {
    console.error(err.message);
    return json_({ success: false, message: 'error' });
  }
}

function sheet_() {
  const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
  let s = ss.getSheetByName(TAB);
  if (!s) {
    s = ss.insertSheet(TAB, 0);
    s.appendRow(HEAD);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#565030').setFontColor('#f3e9c6');
    s.getRange('A2:A').setNumberFormat('dd/MM/yyyy HH:mm');
    s.getRange('D:E').setWrap(true);
    s.setColumnWidth(3, 220); s.setColumnWidths(4, 2, 360);
  }
  return s;
}

function telegram_(text) {
  const p = PropertiesService.getScriptProperties();
  const token = p.getProperty('TELEGRAM_TOKEN'), chat = p.getProperty('TELEGRAM_CHAT');
  if (!token || !chat) return;
  const r = UrlFetchApp.fetch('https://api.telegram.org/bot' + token.trim() + '/sendMessage', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    payload: JSON.stringify({ chat_id: chat, text: text.length > 4000 ? text.slice(0, 3950) + '…\n(xem đủ trong Google Sheet)' : text, disable_web_page_preview: true })
  });
  if (r.getResponseCode() !== 200) console.error('Telegram trả về ' + r.getResponseCode());
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

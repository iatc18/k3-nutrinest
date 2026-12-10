// IATC - To Tro ly AI - K3 NutriNest - AI Kaizen 10/12/2026
// Tao Form re nhanh A/B + gui email tu dong. Dap an Phan A KHONG nam trong file nay.
var CFG = {
  TIEU_DE: 'K3 NutriNest – AI Kaizen 10/12 – Trợ lý AI và SOP của bạn',
  LINK_HO_TRO: 'https://iatc18.github.io/k3-nutrinest/ai-kaizen-1012/',
  HAN_NOP: new Date('2026-12-11T12:00:00+07:00'),
  HAN_NOP_TEXT: '12:00 trưa thứ Sáu 11/12/2026',
  CC: 'iatchcm@gmail.com,alexnguyenthanglong@gmail.com',
  TEN_GUI: 'Tổ Trợ lý AI – Trung tâm IATC',
  CHON_NOP: 'Nộp bài: chỉ làm Phần A (được ghi nhận đã làm bài AI Kaizen, không chấm điểm)',
  CHON_TIEP: 'Làm tiếp Phần B: được tính điểm và hướng dẫn làm lại đến khi đạt từ 90/100'
};

var CAU_A = [
 ['Câu 1. Trong Tổ Trợ lý AI của Buổi 5, vì sao bạn chỉ giao việc cho Claude mà không tự đi giao cho từng AI?',
  ['A. Vì ChatGPT và Gemini bản miễn phí không nhận yêu cầu trực tiếp từ người dùng',
   'B. Vì giao việc cho nhiều AI cùng lúc dễ lộ dữ liệu, nên chỉ nên dùng một AI duy nhất',
   'C. Vì Claude là Tổ trưởng: nhận việc, chia việc cho ChatGPT, Gemini, kiểm tra rồi báo cáo lại',
   'D. Vì Claude tự làm hết mọi việc, còn ChatGPT và Gemini chỉ dự phòng khi Claude hết Token']],
 ['Câu 2. Trưởng phòng Hành chính gửi email nhờ chuyển 6,5 triệu đồng cho đơn vị in bao bì, hạn 20/12. Việc chuyển tiền thuộc phòng Kế toán. Theo quy tắc 3 nhóm email, bạn xếp email này thế nào?',
  ['A. LÀM NGAY, vì việc liên quan đến tiền nên phải tự tay xử lý ngay trong ngày',
   'B. GIAO VIỆC cho Kế toán, vì cần người khác làm và phải ghi rõ giao cho ai',
   'C. ĐỂ SAU, vì hạn còn hơn 3 ngày nên chưa cần đụng tới trong tuần này',
   'D. LÀM NGAY rồi chuyển tiếp, vì việc chi tiền luôn cần Giám đốc duyệt sớm']],
 ['Câu 3. Tổ trưởng lập báo cáo 1 trang từ bảng điểm danh có 1 dòng trùng và 1 ô trống. Cách làm nào đúng "nguyên tắc vàng" của Bài 2 (Dữ liệu – Báo cáo)?',
  ['A. Để Claude đếm trực tiếp trên bảng gốc, vì Claude đọc dữ liệu nhanh và ít nhầm',
   'B. Lấy số do Gemini đưa ra, vì Gemini đọc được toàn bộ dữ liệu lớn trong Google',
   'C. Cho ba AI cùng tính, con số nào được hai AI chọn thì đưa vào báo cáo chính thức',
   'D. Làm sạch dòng trùng, ô trống, tính bằng công thức Sheet và nhờ AI khác tính lại']],
 ['Câu 4. Bộ phận của bạn đang cân nhắc đổi nhà cung cấp bao bì. Cách giao việc nào đúng tinh thần Bài 4 (Tư vấn – Phản biện)?',
  ['A. So sánh ít nhất 3 phương án kể cả không đổi, giao 1 AI phản biện, tách số liệu với giả định',
   'B. Hỏi Claude "có nên đổi không?", rồi nhờ ChatGPT và Gemini xác nhận lại cùng câu hỏi đó',
   'C. Cho cả ba AI cùng trả lời; nếu cả ba đều đồng ý thì xem như đã có bằng chứng để quyết',
   'D. Nhờ Gemini tìm thật nhiều nguồn trên mạng, nguồn nào nhiều lượt xem nhất thì làm theo']],
 ['Câu 5. KPI doanh thu quý (loại cộng dồn) mới đạt 60% mục tiêu, trong khi thời gian của quý đã qua 72,8%. Đọc KPI này thế nào cho đúng?',
  ['A. Đèn xanh, vì 60% đã vượt quá một nửa mục tiêu của cả quý rồi',
   'B. Đang chậm vì 60% thấp hơn 72,8% thời gian đã qua; xếp vàng hay đỏ theo ngưỡng đã quy định',
   'C. So thẳng với mục tiêu 100% thì đang đỏ, phải dừng mọi việc khác để xử lý ngay',
   'D. Chưa đọc được, vì KPI cộng dồn chỉ đánh giá trạng thái vào ngày cuối của quý']]
];

function taoForm() {
  var f = FormApp.create(CFG.TIEU_DE);
  f.setDescription('Bài AI Kaizen sau Buổi 5 "Trợ lý AI" (08/12). Hạn nộp: ' + CFG.HAN_NOP_TEXT + '.\n\n' +
    'PHẦN A (5 câu trắc nghiệm, khoảng 10 phút). Sau Phần A bạn chọn:\n' +
    '• Nộp bài: được ghi nhận đã làm bài AI Kaizen, không chấm điểm.\n' +
    '• Làm tiếp Phần B (5 câu về dự án mini SOP có AI): được tính điểm, nhận phiếu điểm qua Gmail và được hướng dẫn làm lại đến khi đạt từ 90/100.\n\n' +
    'Tài liệu hỗ trợ Phần B (prompt Phỏng vấn ngược, cách ước lượng thời gian): ' + CFG.LINK_HO_TRO + '\n\n' +
    'Tổ Trợ lý AI – Trung tâm IATC · Tiến bộ mỗi ngày');
  f.setRequireLogin(false);
  f.setCollectEmail(false);
  f.setAllowResponseEdits(false);
  f.setLimitOneResponsePerUser(false);
  f.setProgressBar(true);
  f.setConfirmationMessage('Cảm ơn Anh Chị đã làm bài AI Kaizen! Tổ Trợ lý AI của Trung tâm IATC sẽ gửi phản hồi qua Gmail Anh Chị đã ghi. Tiến bộ mỗi ngày – #KeepRising');

  // Trang 1: thong tin
  f.addTextItem().setTitle('Họ và tên').setRequired(true);
  f.addTextItem().setTitle('Mã nhân viên (ví dụ: NB-235)').setHelpText('Ghi đúng Mã NV như bài thi giữa kỳ để Tổ Trợ lý đối chiếu dự án của bạn.').setRequired(true);
  f.addTextItem().setTitle('Bộ phận').setRequired(true);
  var em = FormApp.createTextValidation().requireTextIsEmail().setHelpText('Vui lòng nhập đúng địa chỉ email').build();
  f.addTextItem().setTitle('Gmail nhận phản hồi từ Tổ Trợ lý AI').setHelpText('Phiếu xác nhận hoặc phiếu điểm sẽ gửi về địa chỉ này.').setValidation(em).setRequired(true);

  // Trang 2: Phan A
  f.addPageBreakItem().setTitle('PHẦN A · 5 câu trắc nghiệm về Buổi 5 "Trợ lý AI"').setHelpText('Mỗi câu chọn 1 đáp án đúng nhất. Các phương án dài tương đương nhau: hãy đọc kỹ và suy nghĩ.');
  CAU_A.forEach(function (c) {
    var it = f.addMultipleChoiceItem().setTitle(c[0]).setRequired(true);
    it.setChoices(c[1].map(function (x) { return it.createChoice(x); }));
  });
  var chon = f.addMultipleChoiceItem().setTitle('Bạn muốn làm gì tiếp theo?').setRequired(true);

  // Trang 3: Phan B
  var pb = f.addPageBreakItem().setTitle('PHẦN B · Dự án mini ứng dụng AI vào SOP của bạn (50 điểm)')
    .setHelpText('Còn 2 tuần nữa là bài thi tốt nghiệp. Mỗi Anh Chị giữ đúng 1 dự án mini ứng dụng AI vào 1 SOP của chính mình. Tài liệu hỗ trợ: ' + CFG.LINK_HO_TRO);
  chon.setChoices([chon.createChoice(CFG.CHON_NOP, FormApp.PageNavigationType.SUBMIT), chon.createChoice(CFG.CHON_TIEP, pb)]);

  var gk = f.addMultipleChoiceItem().setTitle('So với bài thi giữa kỳ (01/12), dự án mini của bạn hiện nay:').setRequired(true);
  gk.setChoices([gk.createChoice('Giữ nguyên dự án'), gk.createChoice('Giữ dự án, có cập nhật thêm'), gk.createChoice('Đổi sang dự án mới (ghi lý do ở Câu 6)')]);
  f.addParagraphTextItem().setTitle('Câu 6 (10đ). Nhắc lại TÊN dự án mini ứng dụng AI vào SOP của bạn, kèm MÔ TẢ ngắn gọn SOP của bạn là quy trình làm việc gì.')
    .setHelpText('Hãy dùng AI giúp bạn mô tả cho chính xác: vào trang hỗ trợ, copy prompt "Phỏng vấn ngược", để AI hỏi bạn lần lượt 4 câu rồi viết mô tả. Đọc lại, sửa cho đúng thực tế rồi dán vào đây. Ví dụ mẫu có trên trang hỗ trợ.').setRequired(true);
  f.addTextItem().setTitle('Câu 7 (10đ). Gửi lại ảnh SOP có thiết kế nhúng AI của bạn.')
    .setHelpText('Bạn đã nộp ảnh này trong bài thi giữa kỳ ngày 01/12/2026. Bạn có thể đổi bây giờ hoặc cập nhật bản chi tiết hơn (ghi rõ bước nào có AI, bước nào người duyệt). Dán link ảnh trên Google Drive đặt chế độ "Bất kỳ ai có đường liên kết đều xem được". Nếu giữ nguyên ảnh giữa kỳ, ghi: Giữ nguyên.').setRequired(true);
  f.addParagraphTextItem().setTitle('Câu 8 (10đ). Ước tính thời gian làm việc của bạn cho SOP ở trên KHI CHƯA sử dụng AI.')
    .setHelpText('Ghi từng bước: phút mỗi lần (bấm giờ thật 2–3 lần lấy trung bình, hoặc ghi "ước lượng"), cộng cả thời gian chờ, tìm file, sửa lỗi. Sau đó nhân số lần làm mỗi tháng ra giờ/tháng. Xem bảng ví dụ trên trang hỗ trợ.').setRequired(true);
  f.addParagraphTextItem().setTitle('Câu 9 (10đ). Ước tính thời gian làm việc cho SOP đó KHI CÓ sử dụng AI, và thời gian tiết kiệm được nhờ AI.')
    .setHelpText('Dùng đúng các bước ở Câu 8, ghi thời gian mới cho từng bước. Nhớ cộng thời gian chuẩn bị dữ liệu, chạy prompt/Skill và thời gian bạn DUYỆT kết quả AI. Tiết kiệm = (phút trước − phút sau) × số lần/tháng; ghi thêm %.').setRequired(true);
  f.addParagraphTextItem().setTitle('Câu 10 (10đ). Hãy kể 1 lần AI cho kết quả SAI hoặc CHƯA ĐÚNG khi bạn chạy thử SOP của mình: ở bước nào, bạn phát hiện bằng cách nào, bạn đã sửa prompt hoặc Skill ra sao, và từ nay ai duyệt bước đó, duyệt theo tiêu chí gì?')
    .setHelpText('Viết bằng trải nghiệm thật, gắn với dữ liệu thật của bộ phận bạn (khoảng 100–200 từ). Nếu chưa chạy thử lần nào, hãy chạy thử 1 lần với dữ liệu mẫu đã ẩn thông tin mật rồi kể lại.').setRequired(true);

  // Sheet ket qua
  var ss = SpreadsheetApp.create(CFG.TIEU_DE + ' (Câu trả lời)');
  f.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  DriveApp.getFileById(ss.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  try { DriveApp.getFileById(f.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) { Logger.log('Chia se Form: ' + e); }

  PropertiesService.getScriptProperties().setProperties({ FORM_ID: f.getId(), SHEET_ID: ss.getId() });
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('khiNopBai').forForm(f).onFormSubmit().create();
  ScriptApp.newTrigger('dongForm').timeBased().at(CFG.HAN_NOP).create();

  Logger.log('FORM_EDIT: ' + f.getEditUrl());
  Logger.log('FORM_LINK: ' + f.getPublishedUrl());
  Logger.log('SHEET: ' + ss.getUrl());
}

function dongForm() {
  FormApp.openById(PropertiesService.getScriptProperties().getProperty('FORM_ID')).setAcceptingResponses(false);
}

function layTraLoi_(r) {
  var o = {};
  r.getItemResponses().forEach(function (ir) { o[ir.getItem().getTitle()] = ir.getResponse(); });
  return o;
}

function khiNopBai(e) {
  var o = layTraLoi_(e.response);
  var ten = o['Họ và tên'] || 'Anh Chị';
  var mail = (o['Gmail nhận phản hồi từ Tổ Trợ lý AI'] || '').trim();
  var chon = o['Bạn muốn làm gì tiếp theo?'] || '';
  if (!mail) return;
  // Học viên gõ Gmail 2 lần: không khớp thì KHÔNG gửi, báo Thầy xử lý (tránh lộ thông tin)
  var mail2 = (o['Confirm địa chỉ email để nhận kết quả làm bài của bạn'] || '').trim();
  if (mail.toLowerCase() !== mail2.toLowerCase()) {
    ghiNhatKy_([new Date(), ten, mail + ' / ' + mail2, 'EMAIL KHÔNG KHỚP', 'Không gửi thư cho học viên - chờ Thầy xử lý']);
    GmailApp.sendEmail('alexnguyenthanglong@gmail.com', '[IATC · K3] Cảnh báo: học viên gõ 2 lần Gmail không khớp', 'Học viên: ' + ten + '\nMã NV: ' + (o['Mã nhân viên (ví dụ: NB-235)'] || '') + '\nGmail lần 1: ' + mail + '\nGmail lần 2: ' + mail2 + '\nHệ thống KHÔNG gửi thư cho học viên này. Xin Thầy xác minh qua Mã NV rồi báo em gửi lại.', { name: CFG.TEN_GUI });
    return;
  }
  var gio = Utilities.formatDate(e.response.getTimestamp(), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM/yyyy');
  if (chon.indexOf('Nộp bài') === 0) {
    var html = khung_('XÁC NHẬN: BẠN ĐÃ LÀM BÀI AI KAIZEN',
      '<p>Chào ' + ten + ',</p><p>Tổ Trợ lý AI của Trung tâm IATC xác nhận Anh Chị <b>đã làm bài AI Kaizen ngày 10/12</b> (Phần A). Bài được ghi nhận, không chấm điểm.</p>' +
      bang_([['Họ và tên', ten], ['Mã NV', o['Mã nhân viên (ví dụ: NB-235)'] || ''], ['Thời gian nộp', gio], ['Phần đã làm', 'Phần A (5 câu trắc nghiệm)'], ['Trạng thái', '✅ Đã ghi nhận']]) +
      '<p>Muốn được chấm điểm và hướng dẫn hoàn thiện dự án mini SOP có AI? Anh Chị có thể làm lại Form và chọn <b>"Làm tiếp Phần B"</b> trước ' + CFG.HAN_NOP_TEXT + '.</p>' +
      '<p>Chúc Anh Chị một ngày làm việc nhẹ nhàng, có thêm thời gian nhờ AI! 🌱</p>');
    GmailApp.sendEmail(mail, '[IATC · K3 NutriNest] Xác nhận đã làm bài AI Kaizen 10/12', 'Ban da lam bai AI Kaizen 10/12.', { htmlBody: html, name: CFG.TEN_GUI });
    ghiNhatKy_([new Date(), ten, mail, 'Xác nhận Phần A', 'Đã gửi']);
  } else {
    var htmlB = khung_('ĐÃ NHẬN BÀI AI KAIZEN (PHẦN A + PHẦN B)',
      '<p>Chào ' + ten + ',</p><p>Tổ Trợ lý AI của Trung tâm IATC <b>đã nhận bài AI Kaizen ngày 10/12</b> của Anh Chị, gồm Phần A và Phần B.</p>' +
      bang_([['Họ và tên', ten], ['Mã NV', o['Mã nhân viên (ví dụ: NB-235)'] || ''], ['Thời gian nộp', gio], ['Phần đã làm', 'Phần A + Phần B (dự án mini SOP có AI)'], ['Trạng thái', '⏳ Đang chấm']]) +
      '<p><b>Phiếu điểm</b> kèm đánh giá và hướng dẫn hoàn thiện sẽ gửi về Gmail này sau khi Tổ chấm xong. Nếu chưa đạt từ 90/100, Anh Chị được hướng dẫn làm lại đến khi đạt.</p>' +
      '<p>Cảm ơn Anh Chị đã đầu tư cho dự án mini của mình. Hẹn gặp ở bài tốt nghiệp! 🌱</p>');
    GmailApp.sendEmail(mail, '[IATC · K3 NutriNest] Đã nhận bài AI Kaizen 10/12 (Phần A + B)', 'Da nhan bai AI Kaizen 10/12 (Phan A + B).', { htmlBody: htmlB, name: CFG.TEN_GUI });
    ghiNhatKy_([new Date(), ten, mail, 'Đã nhận Phần B (chờ chấm)', 'Đã gửi thư nhận bài']);
  }
}

function khung_(tieuDe, noiDung) {
  return '<div style="font-family:Arial,sans-serif;max-width:640px;color:#1B2433">' +
    '<div style="background:#0B1F3A;color:#fff;padding:14px 18px;border-radius:10px 10px 0 0"><b style="color:#FF6B1A">IATC</b> · Trung tâm AI Công nghiệp<br><span style="font-size:17px;font-weight:bold">' + tieuDe + '</span></div>' +
    '<div style="height:5px;background:linear-gradient(90deg,#0B1F3A 25%,#00C2FF 25% 50%,#00D68F 50% 75%,#FF6B1A 75%)"></div>' +
    '<div style="padding:14px 18px;border:1px solid #D7DDE8;border-top:0;border-radius:0 0 10px 10px">' + noiDung +
    '<p style="margin-top:18px">Trân trọng,<br><b>Nguyễn Thăng Long</b><br>Giám đốc Đào tạo, Học viện AI Lab Mastery</p>' +
    '<p style="font-size:12px;color:#5B6578">—<br>Tổ Trợ lý AI · Trung tâm AI Công nghiệp IATC · Học viện AI Lab Mastery - ALM<br>Email: hcm@iatcvn.com · Website: https://iatcvn.com - https://alm.edu.vn<br>✳ Tiến bộ mỗi ngày - Hướng thượng và hướng thiện</p></div></div>';
}

function bang_(rows) {
  return '<table style="border-collapse:collapse;width:100%;font-size:14px">' + rows.map(function (r, i) {
    return '<tr><td style="border:1px solid #D7DDE8;padding:7px 9px;background:#F4F6FA;width:38%"><b>' + r[0] + '</b></td><td style="border:1px solid #D7DDE8;padding:7px 9px">' + r[1] + '</td></tr>';
  }).join('') + '</table>';
}

function ghiNhatKy_(row) {
  var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
  var sh = ss.getSheetByName('Nhat_ky_email') || ss.insertSheet('Nhat_ky_email');
  if (sh.getLastRow() === 0) sh.appendRow(['Thời điểm', 'Họ tên', 'Gmail', 'Loại', 'Trạng thái']);
  sh.appendRow(row);
}

// Cham Phan A (dap an dat trong DAP_AN_A o cuoi du an, khong cong khai) -> tab Diem_A
function chamPhanA() {
  var f = FormApp.openById(PropertiesService.getScriptProperties().getProperty('FORM_ID'));
  var out = [['Thời điểm', 'Họ tên', 'Mã NV', 'Gmail', 'Lựa chọn', 'Điểm A (/50)', 'Câu sai']];
  f.getResponses().forEach(function (r) {
    var o = layTraLoi_(r), d = 0, sai = [];
    CAU_A.forEach(function (c, i) {
      var tl = (o[c[0]] || '').charAt(0);
      if (tl === DAP_AN_A[i]) d += 10; else sai.push((i + 1) + ':' + (tl || '-'));
    });
    out.push([r.getTimestamp(), o['Họ và tên'], o['Mã nhân viên (ví dụ: NB-235)'], o['Gmail nhận phản hồi từ Tổ Trợ lý AI'],
      (o['Bạn muốn làm gì tiếp theo?'] || '').indexOf('Nộp bài') === 0 ? 'Chỉ A' : 'A + B', d, sai.join(' ')]);
  });
  var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
  var sh = ss.getSheetByName('Diem_A') || ss.insertSheet('Diem_A');
  sh.clear(); sh.getRange(1, 1, out.length, out[0].length).setValues(out);
}

// Thêm ô "Confirm địa chỉ email" ngay sau ô Gmail (chạy 1 lần)
function themXacNhanEmail() {
  var form = FormApp.openById(PropertiesService.getScriptProperties().getProperty('FORM_ID'));
  var items = form.getItems();
  var viTri = -1;
  for (var i = 0; i < items.length; i++) { if (items[i].getTitle() === 'Gmail nhận phản hồi từ Tổ Trợ lý AI') viTri = i; }
  if (viTri < 0) throw new Error('Không thấy ô Gmail');
  var tieuDe = 'Confirm địa chỉ email để nhận kết quả làm bài của bạn';
  for (var j = 0; j < items.length; j++) { if (items[j].getTitle() === tieuDe) { Logger.log('Đã có ô confirm, bỏ qua'); return; } }
  var it = form.addTextItem().setTitle(tieuDe).setHelpText('Gõ lại đúng địa chỉ Gmail ở ô trên. Nếu hai ô khác nhau, hệ thống sẽ không gửi kết quả để tránh gửi nhầm người.').setRequired(true);
  it.setValidation(FormApp.createTextValidation().requireTextIsEmail().build());
  form.moveItem(it.getIndex(), viTri + 1);
  Logger.log('Đã thêm ô confirm sau ô Gmail, vị trí ' + (viTri + 1));
}

// Tong hop toi: thay cho CC tung thu nhan bai (giam so nguoi nhan/ngay). Chay moi toi 21:00.
function guiTongHopToi() {
  var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
  var sh = ss.getSheetByName('Nhat_ky_email');
  var data = sh.getDataRange().getValues();
  var homNay = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy');
  var rows = [], dem = {};
  for (var i = 1; i < data.length; i++) {
    var t = data[i][0];
    var ngay = (t instanceof Date) ? Utilities.formatDate(t, 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy') : String(t).slice(0, 10);
    if (ngay !== homNay) continue;
    rows.push(data[i]);
    dem[data[i][3]] = (dem[data[i][3]] || 0) + 1;
  }
  var TD = 'border:1px solid #9aa7b8;padding:5px 8px;font-size:13px';
  var TH = 'border:1px solid #9aa7b8;padding:5px 8px;background:#0B1F3A;color:#fff;font-size:13px;text-align:left';
  var tomTat = '';
  for (var k in dem) tomTat += '<tr><td style="' + TD + '">' + k + '</td><td style="' + TD + '">' + dem[k] + '</td></tr>';
  var ct = '';
  for (var j = 0; j < rows.length; j++) {
    var tg = (rows[j][0] instanceof Date) ? Utilities.formatDate(rows[j][0], 'Asia/Ho_Chi_Minh', 'HH:mm') : String(rows[j][0]).slice(11, 16);
    ct += '<tr><td style="' + TD + '">' + tg + '</td><td style="' + TD + '">' + rows[j][1] + '</td><td style="' + TD + '">' + rows[j][3] + '</td><td style="' + TD + '">' + rows[j][4] + '</td></tr>';
  }
  var html = khung_('TỔNG HỢP THƯ TỰ ĐỘNG NGÀY ' + homNay,
    '<p>Tổng số lượt ghi nhật ký trong ngày: <b>' + rows.length + '</b>. Thư nhận bài gửi học viên không CC từng thư; bản tổng hợp này thay cho CC.</p>' +
    '<table style="border-collapse:collapse;width:100%"><tr><th style="' + TH + '">Loại</th><th style="' + TH + '">Số lượt</th></tr>' + tomTat + '</table><p></p>' +
    '<table style="border-collapse:collapse;width:100%"><tr><th style="' + TH + '">Giờ</th><th style="' + TH + '">Họ tên</th><th style="' + TH + '">Loại</th><th style="' + TH + '">Trạng thái</th></tr>' + ct + '</table>');
  GmailApp.sendEmail('iatchcm@gmail.com', '[IATC · K3] Tổng hợp thư tự động ngày ' + homNay, 'Tong hop thu tu dong ngay ' + homNay + ': ' + rows.length + ' luot.', { htmlBody: html, cc: 'alexnguyenthanglong@gmail.com', name: CFG.TEN_GUI });
}

// Chay 1 lan de dat lich 21:00 moi ngay (khong tao trung)
function taoLichTongHop() {
  var ts = ScriptApp.getProjectTriggers();
  for (var i = 0; i < ts.length; i++) { if (ts[i].getHandlerFunction() === 'guiTongHopToi') { Logger.log('Da co lich, bo qua'); return; } }
  ScriptApp.newTrigger('guiTongHopToi').timeBased().everyDays(1).atHour(21).inTimezone('Asia/Ho_Chi_Minh').create();
  Logger.log('Da dat lich tong hop 21:00 moi ngay');
}

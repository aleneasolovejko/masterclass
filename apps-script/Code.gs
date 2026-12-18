/**
 * Майстер-клас Alena Solovejko: анкети в Google-таблицю + листи автоматично.
 *
 * Що робить:
 *  1. Кожну анкету з сайту записує новим рядком у таблицю (це і є твоя CRM).
 *  2. Одразу надсилає людині лист-підтвердження з датою і посиланням на Zoom.
 *  3. За добу і за годину до ефіру надсилає нагадування з посиланням на Zoom.
 *
 * Міняй тільки блок НАЛАШТУВАННЯ нижче.
 */

/* ============ НАЛАШТУВАННЯ ============ */
const SETTINGS = {
  ZOOM_LINK: 'https://us05web.zoom.us/j/84517934261?pwd=5DsguDbbdoL3dN0WrkgdDaSr7iC2DG.1',
  START: '2026-12-19T19:00:00+02:00',      // старт за Києвом
  DATE_TEXT: '19 грудня, субота, о 19:00 за Києвом',
  TITLE: 'Майстер-клас Alena Solovejko',
  SENDER_NAME: 'Alena Solovejko',
  INSTAGRAM: 'https://instagram.com/aleneasolovejko',
  GUIDE_LINK: 'https://aleneasolovejko.github.io/masterclass/guide/',
  SHEET_NAME: 'Анкети'
};
/* ====================================== */

const HEADERS = [
  'Дата реєстрації', 'Ім\'я', 'Email', 'Телефон', 'Instagram', 'Чим займається',
  'Що хоче отримати від майстер-класу',
  'Квиток', 'Статус', 'Нотатки', 'Нагадування за добу', 'Нагадування за годину', 'Сторінка'
];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SETTINGS.SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SETTINGS.SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    // випадаючий список статусів для CRM
    const rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['Зареєструвався', 'Прийшов на ефір', 'Не прийшов', 'Купив інтенсив', 'Персональна пропозиція', 'Відмова'], true)
      .build();
    sh.getRange(2, 9, 1000, 1).setDataValidation(rule);
  }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.type === 'start') {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let t = ss.getSheetByName('СТАРТ анкети');
      if (!t) {
        t = ss.insertSheet('СТАРТ анкети');
        t.appendRow(['Дата', "Ім'я", 'Instagram / Telegram', 'Email', 'Чим займається', 'Скільки заробляє', 'Чого хоче і що заважає', 'Статус', 'Нотатки']);
        t.setFrozenRows(1);
      }
      t.appendRow([new Date(), d.name || '', d.contact || '', d.email || '', d.niche || '', d.income || '', d.q_expect || '', 'Нова анкета', '']);
      return json_({ ok: true });
    }
    if (d.type === 'test') {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let t = ss.getSheetByName('Тест СТЕЛЯ');
      if (!t) {
        t = ss.insertSheet('Тест СТЕЛЯ');
        t.appendRow(['Дата', 'Як заробляє', 'Годин на клієнтів', 'Питають, чи навчає', 'Скільки хоче', 'Що заважає', 'Результат', 'Перейшов на майстер-клас']);
        t.setFrozenRows(1);
      }
      if (d.click) { t.appendRow([new Date(), '', '', '', '', '', d.result || '', 'так']); return json_({ ok: true }); }
      t.appendRow([new Date(), d.q1 || '', d.q2 || '', d.q3 || '', d.q4 || '', d.q5 || '', d.result || '', '']);
      return json_({ ok: true });
    }
    if (d.type === 'intensive') {
      // анкети з сайту інтенсиву: окрема вкладка «Інтенсив», без листів про майстер-клас
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let t = ss.getSheetByName('Інтенсив');
      if (!t) {
        t = ss.insertSheet('Інтенсив');
        t.appendRow(['Дата', "Ім'я", 'Email', 'Телефон', 'Instagram', 'Чим займається', 'Формат', 'Джерело', 'Статус', 'Нотатки', 'Сторінка']);
        t.setFrozenRows(1);
        t.getRange(1, 1, 1, 11).setFontWeight('bold');
        const rule = SpreadsheetApp.newDataValidation()
          .requireValueInList(['Нова анкета', 'Написала', 'Надіслала програму', 'Оплатив', 'Думає', 'Відмова'], true).build();
        t.getRange(2, 9, 1000, 1).setDataValidation(rule);
      }
      t.appendRow([new Date(), d.name || '', d.email || '', d.phone || '', d.instagram || '', d.niche || '',
        d.plan || '', d.source || '', 'Нова анкета', '', d.page || '']);
      return json_({ ok: true });
    }
    if (d.type === 'services') {
      // заявки з сайту послуг: окрема вкладка «Послуги», без листів про майстер-клас
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let t = ss.getSheetByName('Послуги');
      if (!t) {
        t = ss.insertSheet('Послуги');
        t.appendRow(['Дата', "Ім'я", 'Email', 'Телефон', 'Instagram / контакт', 'Чим займається', 'Що цікавить', 'Деталі', 'Статус', 'Нотатки', 'Сторінка']);
        t.setFrozenRows(1);
        t.getRange(1, 1, 1, 11).setFontWeight('bold');
        const rule = SpreadsheetApp.newDataValidation()
          .requireValueInList(['Нова заявка', 'Написала', 'Дзвінок', 'Пропозиція', 'Оплатив', 'Відмова'], true).build();
        t.getRange(2, 9, 1000, 1).setDataValidation(rule);
      }
      t.appendRow([new Date(), d.name || '', d.email || '', d.phone || '', d.instagram || d.contact || '',
        d.niche || '', d.want || '', d.task || '', 'Нова заявка', '', d.page || '']);
      return json_({ ok: true });
    }
    if (d.type === 'platform' || d.type === 'platform_visit') {
      return json_(platform_(d));
    }
    if (!d.email || !d.name) return json_({ ok: false, error: 'no data' });
    const ticketId = 'MK-' + Utilities.getUuid().slice(0, 8).toUpperCase();
    sheet_().appendRow([
      new Date(), d.name, d.email, d.phone || '', d.instagram || '', d.niche || '',
      d.q_expect || '',
      ticketId, 'Зареєструвався', '', '', '', d.page || ''
    ]);
    sendConfirmation_(d.name, d.email, ticketId);
    return json_({ ok: true, ticketId: ticketId });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* Платформа Marketing OS: хто зареєструвався і хто користується */
function platform_(d) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let t = ss.getSheetByName('Платформа');
  if (!t) {
    t = ss.insertSheet('Платформа');
    t.appendRow(['Дата реєстрації', "Ім'я", 'Email', 'Instagram', 'Звідки', 'Останній вхід', 'Кількість входів', 'Останній розділ', 'Статус', 'Нотатки']);
    t.setFrozenRows(1);
    t.getRange(1, 1, 1, 10).setFontWeight('bold');
  }
  const email = String(d.email || '').trim().toLowerCase();
  if (!email) return { ok: false, error: 'no email' };
  const last = t.getLastRow();
  let row = 0;
  if (last > 1) {
    const emails = t.getRange(2, 3, last - 1, 1).getValues();
    for (let i = 0; i < emails.length; i++) {
      if (String(emails[i][0]).trim().toLowerCase() === email) { row = i + 2; break; }
    }
  }
  const now = new Date();
  if (!row) {
    t.appendRow([now, d.name || '', email, d.instagram || '', d.source || '', now, 1, d.module || '', 'Новий', '']);
    return { ok: true, isNew: true };
  }
  if (d.type === 'platform_visit') {
    const n = Number(t.getRange(row, 7).getValue()) || 0;
    t.getRange(row, 6, 1, 3).setValues([[now, n + 1, d.module || t.getRange(row, 8).getValue()]]);
  }
  return { ok: true };
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function calendarLink_() {
  const start = new Date(SETTINGS.START);
  const end = new Date(start.getTime() + 90 * 60000);
  const z = d => Utilities.formatDate(d, 'UTC', "yyyyMMdd'T'HHmmss'Z'");
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text=' + encodeURIComponent(SETTINGS.TITLE)
    + '&dates=' + z(start) + '/' + z(end)
    + '&details=' + encodeURIComponent(hasZoom_() ? 'Посилання на ефір: ' + SETTINGS.ZOOM_LINK : 'Посилання на ефір прийде на пошту');
}

function letter_(name, lines, button) {
  const p = lines.map(t => '<p style="margin:0 0 14px;font-size:16px;line-height:1.6;color:#21161a">' + t + '</p>').join('');
  const btn = button
    ? '<p style="margin:24px 0"><a href="' + button.url + '" style="background:#6B1E2A;color:#F7F0E4;padding:14px 26px;border-radius:999px;text-decoration:none;font-size:16px;display:inline-block">' + button.text + '</a></p>'
    : '';
  return '<div style="background:#F7F0E4;padding:32px 20px;font-family:Arial,sans-serif">'
    + '<div style="max-width:520px;margin:0 auto;background:#fffaf2;border:1px solid #B08D57;border-radius:20px;padding:28px">'
    + '<p style="font-family:Georgia,serif;font-size:22px;margin:0 0 18px;color:#6B1E2A">Привіт, ' + name + '!</p>'
    + p + btn
    + '<p style="margin:24px 0 0;font-size:14px;color:#7a6a5c">Алена<br><a href="' + SETTINGS.INSTAGRAM + '" style="color:#B08D57">Instagram</a></p>'
    + '</div></div>';
}

function hasZoom_() { return /^https?:\/\//.test(SETTINGS.ZOOM_LINK); }

function sendConfirmation_(name, email, ticketId) {
  const zoomLine = hasZoom_()
    ? 'Посилання на ефір: <a href="' + SETTINGS.ZOOM_LINK + '">' + SETTINGS.ZOOM_LINK + '</a>'
    : 'Посилання на ефір я надішлю тобі ближче до дати, тож стеж за поштою!';
  MailApp.sendEmail({
    to: email,
    name: SETTINGS.SENDER_NAME,
    subject: 'Твоє місце на майстер-класі заброньоване!',
    htmlBody: letter_(name, [
      'Ти в списку! Майстер-клас пройде <b>' + SETTINGS.DATE_TEXT + '</b>.',
      'Запису не буде, тож додай ефір у календар, щоб не пропустити.',
      zoomLine,
      'Номер твого квитка: <b>' + ticketId + '</b>',
      'Я ще нагадаю тобі за добу і за годину до початку.',
      'А поки тримай мій подарунок, гайд «Сценарій на мільйон»: <a href="' + SETTINGS.GUIDE_LINK + '">' + SETTINGS.GUIDE_LINK + '</a>'
    ], { text: 'Додати в календар', url: calendarLink_() })
  });
}

/**
 * Запускається автоматично щогодини (див. інструкцію, крок 5).
 * Надсилає нагадування за добу і за годину до ефіру тим, хто ще не отримав.
 */
function sendReminders() {
  if (!hasZoom_()) return;   // поки немає посилання на Zoom, нагадування не йдуть
  const start = new Date(SETTINGS.START).getTime();
  const hoursLeft = (start - Date.now()) / 3600000;
  let col, subject, lines;
  if (hoursLeft <= 25 && hoursLeft > 2) {
    col = 11; subject = 'Завтра майстер-клас!';
    lines = ['Нагадую: майстер-клас уже завтра, <b>' + SETTINGS.DATE_TEXT + '</b>.',
             'Запису не буде, тож заплануй цей час для себе і приходь з питаннями!'];
  } else if (hoursLeft <= 1.5 && hoursLeft > -0.25) {
    col = 12; subject = 'Починаємо вже скоро!';
    lines = ['Майстер-клас стартує менше ніж за годину!',
             'Приготуй блокнот і чай, і заходь за посиланням нижче.'];
  } else {
    return;
  }
  const sh = sheet_();
  const last = sh.getLastRow();
  if (last < 2) return;
  const rows = sh.getRange(2, 1, last - 1, HEADERS.length).getValues();
  rows.forEach((r, i) => {
    if (!r[2] || r[col - 1]) return;
    if (MailApp.getRemainingDailyQuota() < 1) return;
    MailApp.sendEmail({
      to: r[2], name: SETTINGS.SENDER_NAME, subject: subject,
      htmlBody: letter_(r[1], lines, { text: 'Зайти на ефір', url: SETTINGS.ZOOM_LINK })
    });
    sh.getRange(i + 2, col).setValue(new Date());
  });
}

/** Для перевірки: запусти вручну, і собі на пошту прийде тестовий лист. */
function testEmail() {
  sendConfirmation_('Алена', Session.getActiveUser().getEmail(), 'MK-TEST');
}

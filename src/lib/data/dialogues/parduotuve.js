export default {
  id: 'parduotuve',
  since: '2026-12-02',
  voice: 'f',
  turns: [
    {
      id: 'dlg-parduotuve-1',
      q: { lt: 'Laba diena! Kuo galiu padėti?', uk: 'Добрий день! Чим можу допомогти?', ru: 'Добрый день! Чем могу помочь?', en: 'Good afternoon! How can I help you?' },
      lt: [{ a: 'labas', to: 1 }, { n: 'diena', c: 'V', num: 'sg', after: '!' }, { pr: 'as', c: 'V', opt: true }, { v: 'ieškoti', t: 'pres', p: 'sg1' }, { n: 'duona', c: 'K', num: 'sg' }],
      uk: 'Добрий день! Я шукаю хліб.',
      ru: 'Добрый день! Я ищу хлеб.',
      en: 'Good afternoon! I’m looking for bread.'
    },
    {
      id: 'dlg-parduotuve-2',
      q: { lt: 'Duona yra ten, prie kasos.', uk: 'Хліб там, біля каси.', ru: 'Хлеб там, у кассы.', en: 'The bread is over there, by the checkout.' },
      lt: [{ w: 'ačiū', after: '.' }, { w: 'o' }, { w: 'kur' }, { v: 'buti', t: 'pres', p: 'p3', opt: true }, { n: 'pienas', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Дякую. А де молоко?',
      ru: 'Спасибо. А где молоко?',
      en: 'Thank you. And where is the milk?'
    },
    {
      id: 'dlg-parduotuve-3',
      q: { lt: 'Pienas yra kairėje, prie sūrio.', uk: 'Молоко ліворуч, біля сиру.', ru: 'Молоко слева, у сыра.', en: 'The milk is on the left, next to the cheese.' },
      lt: [{ w: 'kiek' }, { v: 'kainuoti', t: 'pres', p: 'p3' }, { d: 'sitas', to: 3, alt: [{ d: 'sis' }, { d: 'tas' }] }, { n: 'duona', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Скільки коштує цей хліб?',
      ru: 'Сколько стоит этот хлеб?',
      en: 'How much is this bread?'
    },
    {
      id: 'dlg-parduotuve-4',
      q: { lt: 'Du eurai. Ji labai šviežia.', uk: 'Два євро. Він дуже свіжий.', ru: 'Два евро. Он очень свежий.', en: 'Two euros. It’s very fresh.' },
      lt: [{ w: 'puiku', after: ',' }, { pr: 'as', c: 'V', opt: true }, { pr: 'ji', c: 'G' }, { v: 'imti', t: 'fut', p: 'sg1', alt: [{ t: 'pres' }] }],
      uk: 'Чудово, я його візьму.',
      ru: 'Отлично, я его возьму.',
      en: 'Great, I’ll take it.'
    },
    {
      id: 'dlg-parduotuve-5',
      q: { lt: 'Laba diena. Ar jums reikia maišelio?', uk: 'Добрий день. Вам потрібен пакет?', ru: 'Добрый день. Вам нужен пакет?', en: 'Hello. Do you need a bag?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'ačiū', after: '.' }, { pr: 'as', c: 'V', opt: true }, { v: 'tureti', t: 'pres', p: 'sg1' }, { n: 'maišelis', c: 'G', num: 'sg' }],
      uk: 'Ні, дякую. У мене є пакет.',
      ru: 'Нет, спасибо. У меня есть пакет.',
      en: 'No, thank you. I have a bag.'
    },
    {
      id: 'dlg-parduotuve-6',
      q: { lt: 'Gerai. Iš viso trys eurai.', uk: 'Добре. Разом три євро.', ru: 'Хорошо. Всего три евро.', en: 'All right. That’s three euros altogether.' },
      lt: [{ w: 'ar', opt: true }, { w: 'galima' }, { n: 'kortelė', c: 'In', num: 'sg' }],
      end: '?',
      uk: 'Можна карткою?',
      ru: 'Можно картой?',
      en: 'Can I pay by card?'
    },
    {
      id: 'dlg-parduotuve-7',
      q: { lt: 'Žinoma. Ar reikia čekio?', uk: 'Звісно. Чек потрібен?', ru: 'Конечно. Чек нужен?', en: 'Of course. Do you need the receipt?' },
      lt: [{ w: 'taip', after: ',' }, { v: 'prašyti', t: 'pres', p: 'sg1' }, { n: 'čekis', c: 'K', num: 'sg' }],
      uk: 'Так, чек, будь ласка.',
      ru: 'Да, чек, пожалуйста.',
      en: 'Yes, the receipt, please.'
    },
    {
      id: 'dlg-parduotuve-8',
      q: { lt: 'Prašom, štai jūsų čekis.', uk: 'Прошу, ось ваш чек.', ru: 'Пожалуйста, вот ваш чек.', en: 'Here you are, here’s your receipt.' },
      lt: [{ w: 'ačiū', after: '.' }, { w: 'ar', opt: true }, { pr: 'jus', c: 'V', opt: true }, { v: 'dirbti', t: 'pres', p: 'pl2' }, { n: 'sekmadienis', c: 'G', num: 'sg' }],
      end: '?',
      uk: 'Дякую. Ви працюєте в неділю?',
      ru: 'Спасибо. Вы работаете в воскресенье?',
      en: 'Thank you. Are you open on Sunday?'
    },
    {
      id: 'dlg-parduotuve-9',
      q: { lt: 'Taip, sekmadienį dirbame iki aštuonių vakaro.', uk: 'Так, у неділю ми працюємо до восьмої вечора.', ru: 'Да, в воскресенье мы работаем до восьми вечера.', en: 'Yes, on Sunday we’re open until eight in the evening.' },
      lt: [{ w: 'puiku', after: '.' }, { w: 'labai' }, { w: 'ačiū' }],
      end: '!',
      uk: 'Чудово. Щиро дякую!',
      ru: 'Отлично. Большое спасибо!',
      en: 'Great. Thank you very much!'
    },
    {
      id: 'dlg-parduotuve-10',
      q: { lt: 'Prašom. Geros dienos!', uk: 'Будь ласка. Гарного дня!', ru: 'Пожалуйста. Хорошего дня!', en: 'You’re welcome. Have a nice day!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'ir' }, { pr: 'jus', c: 'N' }],
      end: '!',
      uk: 'Дякую, і вам!',
      ru: 'Спасибо, и вам!',
      en: 'Thank you, you too!'
    }
  ]
};

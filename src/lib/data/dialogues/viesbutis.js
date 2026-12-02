export default {
  id: 'viesbutis',
  since: '2026-12-02',
  voice: 'f',
  turns: [
    {
      id: 'dlg-viesbutis-1',
      q: { lt: 'Laba diena! Kuo galiu padėti?', uk: 'Добрий день! Чим можу допомогти?', ru: 'Добрый день! Чем могу помочь?', en: 'Good afternoon! How can I help you?' },
      lt: [{ a: 'labas', to: 1 }, { n: 'diena', c: 'V', num: 'sg', after: '!' }, { pr: 'as', c: 'V', opt: true }, { v: 'tureti', t: 'pres', p: 'sg1' }, { n: 'rezervacija', c: 'G', num: 'sg' }],
      uk: 'Добрий день! У мене бронювання.',
      ru: 'Добрый день! У меня бронь.',
      en: 'Good afternoon! I have a reservation.'
    },
    {
      id: 'dlg-viesbutis-2',
      q: { lt: 'Gerai. Kiek naktų būsite?', uk: 'Добре. Скільки ночей ви пробудете?', ru: 'Хорошо. Сколько ночей вы пробудете?', en: 'All right. How many nights will you stay?' },
      lt: [{ q: '2', to: 1 }, { n: 'naktis', c: 'G', num: 'pl', after: ',' }, { prep: 'iki' }, { n: 'sekmadienis', c: 'K', num: 'sg' }],
      uk: 'Дві ночі, до неділі.',
      ru: 'Две ночи, до воскресенья.',
      en: 'Two nights, until Sunday.'
    },
    {
      id: 'dlg-viesbutis-3',
      q: { lt: 'Prašyčiau jūsų paso.', uk: 'Ваш паспорт, будь ласка.', ru: 'Ваш паспорт, пожалуйста.', en: 'Your passport, please.' },
      lt: [{ w: 'štai' }, { w: 'mano' }, { n: 'pasas', c: 'V', num: 'sg' }],
      uk: 'Ось мій паспорт.',
      ru: 'Вот мой паспорт.',
      en: 'Here is my passport.'
    },
    {
      id: 'dlg-viesbutis-4',
      q: { lt: 'Ačiū. Jūsų kambarys trečiame aukšte. Štai raktas.', uk: 'Дякую. Ваш номер на третьому поверсі. Ось ключ.', ru: 'Спасибо. Ваш номер на третьем этаже. Вот ключ.', en: 'Thank you. Your room is on the third floor. Here is the key.' },
      lt: [{ w: 'ačiū', after: '.' }, { w: 'kur' }, { v: 'buti', t: 'pres', p: 'p3', opt: true }, { n: 'liftas', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Дякую. Де ліфт?',
      ru: 'Спасибо. Где лифт?',
      en: 'Thank you. Where is the lift?'
    },
    {
      id: 'dlg-viesbutis-5',
      q: { lt: 'Liftas yra ten, kairėje.', uk: 'Ліфт он там, ліворуч.', ru: 'Лифт вон там, слева.', en: 'The lift is over there, on the left.' },
      lt: [{ w: 'kada' }, { v: 'buti', t: 'fut', p: 'p3', alt: [{ t: 'pres' }] }, { n: 'pusryčiai', c: 'V', num: 'pl' }],
      end: '?',
      uk: 'Коли буде сніданок?',
      ru: 'Когда будет завтрак?',
      en: 'When will breakfast be?'
    },
    {
      id: 'dlg-viesbutis-6',
      q: { lt: 'Pusryčiai nuo septynių iki dešimties, pirmame aukšte.', uk: 'Сніданок із сьомої до десятої, на першому поверсі.', ru: 'Завтрак с семи до десяти, на первом этаже.', en: 'Breakfast is from seven to ten, on the ground floor.' },
      lt: [{ w: 'puiku', after: '.' }, { w: 'ar', opt: true }, { n: 'kambarys', c: 'Vt', num: 'sg' }, { v: 'buti', t: 'pres', p: 'p3' }, { n: 'internetas', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Чудово. А в номері є інтернет?',
      ru: 'Отлично. А в номере есть интернет?',
      en: 'Great. Is there internet in the room?'
    },
    {
      id: 'dlg-viesbutis-7',
      q: { lt: 'Taip, internetas nemokamas. Slaptažodis yra ant kortelės.', uk: 'Так, інтернет безкоштовний. Пароль — на картці.', ru: 'Да, интернет бесплатный. Пароль — на карточке.', en: 'Yes, the internet is free. The password is on the card.' },
      lt: [{ w: 'ačiū', after: '.' }, { w: 'kur' }, { v: 'galeti', t: 'pres', p: 'sg1' }, { v: 'pavakarieniauti', t: 'inf', alt: [{ v: 'vakarieniauti' }] }],
      end: '?',
      uk: 'Дякую. Де я можу повечеряти?',
      ru: 'Спасибо. Где я могу поужинать?',
      en: 'Thank you. Where can I have dinner?'
    },
    {
      id: 'dlg-viesbutis-8',
      q: { lt: 'Mūsų restoranas pirmame aukšte. Jis dirba iki dešimtos vakaro.', uk: 'Наш ресторан на першому поверсі. Він працює до десятої вечора.', ru: 'Наш ресторан на первом этаже. Он работает до десяти вечера.', en: 'Our restaurant is on the ground floor. It is open until ten in the evening.' },
      lt: [{ w: 'ačiū', after: '.' }, { w: 'rytoj' }, { n: 'rytas', c: 'Vt', num: 'sg', alt: [{ c: 'G' }] }, { pr: 'as', c: 'N' }, { v: 'reikėti', t: 'fut', p: 'p3', alt: [{ t: 'pres' }] }, { w: 'taksi' }],
      uk: 'Дякую. Завтра зранку мені потрібне таксі.',
      ru: 'Спасибо. Завтра утром мне нужно такси.',
      en: 'Thank you. Tomorrow morning I need a taxi.'
    },
    {
      id: 'dlg-viesbutis-9',
      q: { lt: 'Gerai, užsakysiu jums taksi. Ar dar ko nors reikia?', uk: 'Добре, я замовлю вам таксі. Вам ще щось потрібно?', ru: 'Хорошо, я закажу вам такси. Вам ещё что-нибудь нужно?', en: 'All right, I will book a taxi for you. Do you need anything else?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'ačiū', after: '.' }, { w: 'tai' }, { w: 'viskas' }],
      uk: 'Ні, дякую. Це все.',
      ru: 'Нет, спасибо. Это всё.',
      en: 'No, thank you. That’s all.'
    },
    {
      id: 'dlg-viesbutis-10',
      q: { lt: 'Gero poilsio!', uk: 'Гарного відпочинку!', ru: 'Хорошего отдыха!', en: 'Have a good rest!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'ir' }, { pr: 'jus', c: 'N' }],
      end: '!',
      uk: 'Дякую, і вам!',
      ru: 'Спасибо, и вам!',
      en: 'Thank you, good night!'
    }
  ]
};

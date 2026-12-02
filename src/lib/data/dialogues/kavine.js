export default {
  id: 'kavine',
  since: '2026-12-01',
  voice: 'm',
  turns: [
    {
      id: 'dlg-kavine-1',
      q: { lt: 'Laba diena! Kiek jūsų bus?', uk: 'Добрий день! Скільки вас буде?', ru: 'Добрый день! Сколько вас будет?', en: 'Good afternoon! How many of you are there?' },
      lt: [{ a: 'labas', to: 1 }, { n: 'diena', c: 'V', num: 'sg', after: '!' }, { pr: 'mes', c: 'V', opt: true }, { w: 'dviese' }],
      uk: 'Добрий день! Нас двоє.',
      ru: 'Добрый день! Нас двое.',
      en: 'Good afternoon! There are two of us.'
    },
    {
      id: 'dlg-kavine-2',
      q: { lt: 'Prašom. Kur norėtumėte atsisėsti?', uk: 'Прошу. Де ви хотіли б сісти?', ru: 'Пожалуйста. Где вы хотели бы сесть?', en: 'This way, please. Where would you like to sit?' },
      lt: [{ prep: 'prie' }, { n: 'langas', c: 'K', num: 'sg', after: ',' }, { w: 'jei' }, { w: 'galima' }],
      uk: 'Біля вікна, якщо можна.',
      ru: 'У окна, если можно.',
      en: 'By the window, if possible.'
    },
    {
      id: 'dlg-kavine-3',
      q: { lt: 'Gerai. Štai meniu. Ką gersite?', uk: 'Добре. Ось меню. Що питимете?', ru: 'Хорошо. Вот меню. Что будете пить?', en: 'All right. Here is the menu. What would you like to drink?' },
      lt: [{ v: 'prašyti', t: 'pres', p: 'sg1' }, { n: 'kava', c: 'K', num: 'sg' }, { prep: 'su' }, { n: 'pienas', c: 'In', num: 'sg' }],
      uk: 'Каву з молоком, будь ласка.',
      ru: 'Кофе с молоком, пожалуйста.',
      en: 'A coffee with milk, please.'
    },
    {
      id: 'dlg-kavine-4',
      q: { lt: 'Ar norėsite ko nors valgyti?', uk: 'Будете щось їсти?', ru: 'Будете что-нибудь есть?', en: 'Would you like something to eat?' },
      lt: [{ w: 'taip', after: ',' }, { pr: 'as', c: 'V', opt: true }, { v: 'imti', t: 'fut', p: 'sg1' }, { n: 'diena', c: 'K', num: 'sg' }, { n: 'sriuba', c: 'G', num: 'sg' }],
      uk: 'Так, я візьму суп дня.',
      ru: 'Да, я возьму суп дня.',
      en: 'Yes, I’ll have the soup of the day.'
    },
    {
      id: 'dlg-kavine-5',
      q: { lt: 'Šiandien dienos sriuba – burokėlių.', uk: 'Сьогодні суп дня — буряковий.', ru: 'Сегодня суп дня — свекольный.', en: 'Today the soup of the day is beetroot.' },
      lt: [{ w: 'puiku', after: '.' }, { w: 'o' }, { w: 'ką' }, { v: 'tureti', t: 'pres', p: 'pl2' }, { n: 'desertas', c: 'N', num: 'sg' }],
      end: '?',
      uk: 'Чудово. А що у вас на десерт?',
      ru: 'Отлично. А что у вас на десерт?',
      en: 'Great. And what do you have for dessert?'
    },
    {
      id: 'dlg-kavine-6',
      q: { lt: 'Turime obuolių pyrago ir ledų.', uk: 'Є яблучний пиріг і морозиво.', ru: 'Есть яблочный пирог и мороженое.', en: 'We have apple pie and ice cream.' },
      lt: [{ v: 'prašyti', t: 'pres', p: 'sg1' }, { n: 'obuolys', c: 'K', num: 'pl' }, { n: 'pyragas', c: 'K', num: 'sg' }],
      uk: 'Яблучний пиріг, будь ласка.',
      ru: 'Яблочный пирог, пожалуйста.',
      en: 'Apple pie, please.'
    },
    {
      id: 'dlg-kavine-7',
      q: { lt: 'Gal dar ko nors?', uk: 'Може, ще щось?', ru: 'Может, ещё что-нибудь?', en: 'Anything else?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'ačiū', after: '.' }, { w: 'tai' }, { w: 'viskas' }],
      uk: 'Ні, дякую. Це все.',
      ru: 'Нет, спасибо. Это всё.',
      en: 'No, thank you. That’s all.'
    },
    {
      id: 'dlg-kavine-8',
      q: { lt: 'Ar viskas buvo skanu?', uk: 'Чи все було смачно?', ru: 'Всё было вкусно?', en: 'Was everything good?' },
      lt: [{ w: 'taip', after: ',' }, { w: 'labai' }, { w: 'skanu', after: '.' }, { v: 'prašyti', t: 'pres', p: 'sg1' }, { n: 'sąskaita', c: 'K', num: 'sg' }],
      uk: 'Так, дуже смачно. Рахунок, будь ласка.',
      ru: 'Да, очень вкусно. Счёт, пожалуйста.',
      en: 'Yes, very tasty. The bill, please.'
    },
    {
      id: 'dlg-kavine-9',
      q: { lt: 'Mokėsite kortele ar grynaisiais?', uk: 'Платитимете карткою чи готівкою?', ru: 'Будете платить картой или наличными?', en: 'Will you pay by card or in cash?' },
      lt: [{ n: 'kortelė', c: 'In', num: 'sg', after: ',' }, { v: 'prašyti', t: 'pres', p: 'sg1' }],
      uk: 'Карткою, будь ласка.',
      ru: 'Картой, пожалуйста.',
      en: 'By card, please.'
    },
    {
      id: 'dlg-kavine-10',
      q: { lt: 'Ačiū, geros dienos!', uk: 'Дякую, гарного дня!', ru: 'Спасибо, хорошего дня!', en: 'Thank you, have a nice day!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'viso' }, { w: 'gero' }],
      end: '!',
      uk: 'Дякую, до побачення!',
      ru: 'Спасибо, до свидания!',
      en: 'Thank you, goodbye!'
    }
  ]
};

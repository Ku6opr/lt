export default {
  id: 'drabuziai',
  since: '2026-12-02',
  voice: 'm',
  turns: [
    {
      id: 'dlg-drabuziai-1',
      q: { lt: 'Laba diena! Ar galiu jums padėti?', uk: 'Добрий день! Чи можу я вам допомогти?', ru: 'Добрый день! Могу я вам помочь?', en: 'Good afternoon! Can I help you?' },
      lt: [{ w: 'taip', after: ',' }, { pr: 'as', c: 'V', opt: true }, { v: 'ieškoti', t: 'pres', p: 'sg1' }, { n: 'striukė', c: 'K', num: 'sg' }],
      uk: 'Так, я шукаю куртку.',
      ru: 'Да, я ищу куртку.',
      en: 'Yes, I’m looking for a jacket.'
    },
    {
      id: 'dlg-drabuziai-2',
      q: { lt: 'Kokios spalvos norėtumėte?', uk: 'Якого кольору ви хотіли б?', ru: 'Какого цвета вы хотели бы?', en: 'What colour would you like?' },
      lt: [{ a: 'juodas', to: 1 }, { n: 'spalva', c: 'K', num: 'sg', opt: true, after: ',' }, { w: 'jei' }, { w: 'galima' }],
      uk: 'Чорного кольору, якщо можна.',
      ru: 'Чёрного цвета, если можно.',
      en: 'Black, if possible.'
    },
    {
      id: 'dlg-drabuziai-3',
      q: { lt: 'Štai juodos striukės. Norite pasimatuoti?', uk: 'Ось чорні куртки. Хочете приміряти?', ru: 'Вот чёрные куртки. Хотите примерить?', en: 'Here are the black jackets. Would you like to try one on?' },
      lt: [{ w: 'taip', after: ',' }, { w: 'ačiū', after: '.' }, { w: 'kur' }, { v: 'buti', t: 'pres', p: 'p3', opt: true }, { n: 'veidrodis', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Так, дякую. Де дзеркало?',
      ru: 'Да, спасибо. Где зеркало?',
      en: 'Yes, thank you. Where is the mirror?'
    },
    {
      id: 'dlg-drabuziai-4',
      q: { lt: 'Veidrodis yra ten. Na, kaip? Ar tinka?', uk: 'Дзеркало он там. Ну як? Підходить?', ru: 'Зеркало вон там. Ну как? Подходит?', en: 'The mirror is over there. Well? Does it fit?' },
      lt: [{ w: 'ne', after: ',' }, { d: 'sis', to: 2, alt: [{ d: 'sitas' }, { d: 'tas' }] }, { n: 'striukė', c: 'V', num: 'sg' }, { pr: 'as', c: 'N' }, { w: 'per' }, { a: 'mažas', to: 2 }],
      uk: 'Ні, ця куртка мені замала.',
      ru: 'Нет, эта куртка мне мала.',
      en: 'No, this jacket is too small for me.'
    },
    {
      id: 'dlg-drabuziai-5',
      q: { lt: 'Štai didesnė. Pasimatuokite šitą.', uk: 'Ось більша. Приміряйте цю.', ru: 'Вот побольше. Примерьте эту.', en: 'Here is a bigger one. Try this one on.' },
      lt: [{ w: 'taip', after: ',' }, { d: 'sis', to: 2, alt: [{ d: 'sitas' }, { d: 'tas' }] }, { n: 'striukė', c: 'V', num: 'sg' }, { pr: 'as', c: 'N', opt: true }, { w: 'gerai' }, { v: 'tikti', t: 'pres', p: 'p3' }],
      uk: 'Так, ця куртка добре сидить.',
      ru: 'Да, эта куртка хорошо сидит.',
      en: 'Yes, this jacket fits well.'
    },
    {
      id: 'dlg-drabuziai-6',
      q: { lt: 'Jums labai tinka. Ar dar ko nors ieškote?', uk: 'Вам дуже пасує. Шукаєте ще щось?', ru: 'Вам очень идёт. Ищете ещё что-нибудь?', en: 'It really suits you. Are you looking for anything else?' },
      lt: [{ w: 'taip', after: ',' }, { pr: 'as', c: 'N' }, { v: 'reikėti', t: 'pres', p: 'p3' }, { a: 'baltas', to: 4 }, { n: 'marškiniai', c: 'K', num: 'pl' }],
      uk: 'Так, мені потрібна біла сорочка.',
      ru: 'Да, мне нужна белая рубашка.',
      en: 'Yes, I need a white shirt.'
    },
    {
      id: 'dlg-drabuziai-7',
      q: { lt: 'Balti marškiniai yra štai čia. Ar šitie jums patinka?', uk: 'Білі сорочки ось тут. Ця вам подобається?', ru: 'Белые рубашки вот здесь. Эта вам нравится?', en: 'The white shirts are right here. Do you like this one?' },
      lt: [{ w: 'taip', after: '.' }, { w: 'kiek' }, { w: 'viskas' }, { v: 'kainuoti', t: 'pres', p: 'p3' }],
      end: '?',
      uk: 'Так. Скільки коштує все?',
      ru: 'Да. Сколько стоит всё?',
      en: 'Yes. How much is everything?'
    },
    {
      id: 'dlg-drabuziai-8',
      q: { lt: 'Striukė ir marškiniai – iš viso devyniasdešimt eurų.', uk: 'Куртка й сорочка — разом дев’яносто євро.', ru: 'Куртка и рубашка — всего девяносто евро.', en: 'The jacket and the shirt are ninety euros in total.' },
      lt: [{ w: 'gerai', after: ',' }, { pr: 'as', c: 'V', opt: true }, { pr: 'jie', c: 'G' }, { v: 'imti', t: 'fut', p: 'sg1', alt: [{ t: 'pres' }] }],
      uk: 'Добре, я їх візьму.',
      ru: 'Хорошо, я их возьму.',
      en: 'OK, I’ll take them.'
    },
    {
      id: 'dlg-drabuziai-9',
      q: { lt: 'Ar jums reikia maišelio?', uk: 'Вам потрібен пакет?', ru: 'Вам нужен пакет?', en: 'Do you need a bag?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'ačiū', after: '.' }, { pr: 'as', c: 'V', opt: true }, { v: 'tureti', t: 'pres', p: 'sg1' }, { n: 'kuprinė', c: 'G', num: 'sg' }],
      uk: 'Ні, дякую. У мене є рюкзак.',
      ru: 'Нет, спасибо. У меня есть рюкзак.',
      en: 'No, thank you. I have a backpack.'
    },
    {
      id: 'dlg-drabuziai-10',
      q: { lt: 'Ačiū už pirkinį! Geros dienos!', uk: 'Дякуємо за покупку! Гарного дня!', ru: 'Спасибо за покупку! Хорошего дня!', en: 'Thank you for your purchase! Have a nice day!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'ir' }, { pr: 'jus', c: 'N' }],
      end: '!',
      uk: 'Дякую, і вам!',
      ru: 'Спасибо, и вам!',
      en: 'Thank you, you too!'
    }
  ]
};

export default {
  id: 'turgus',
  since: '2026-12-02',
  voice: 'm',
  turns: [
    {
      id: 'dlg-turgus-1',
      q: { lt: 'Laba diena! Ko norėtumėte?', uk: 'Добрий день! Що бажаєте?', ru: 'Добрый день! Что желаете?', en: 'Good afternoon! What would you like?' },
      lt: [{ a: 'labas', to: 1 }, { n: 'diena', c: 'V', num: 'sg', after: '!' }, { w: 'ar', opt: true }, { n: 'pomidoras', c: 'V', num: 'pl' }, { v: 'buti', t: 'pres', p: 'p3', opt: true }, { a: 'šviežias', to: 3 }],
      end: '?',
      uk: 'Добрий день! Помідори свіжі?',
      ru: 'Добрый день! Помидоры свежие?',
      en: 'Good afternoon! Are the tomatoes fresh?'
    },
    {
      id: 'dlg-turgus-2',
      q: { lt: 'Taip, labai švieži, iš mūsų ūkio.', uk: 'Так, дуже свіжі, з нашої ферми.', ru: 'Да, очень свежие, с нашей фермы.', en: 'Yes, very fresh, from our farm.' },
      lt: [{ w: 'kiek' }, { v: 'kainuoti', t: 'pres', p: 'p3' }, { n: 'kilogramas', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Скільки коштує кілограм?',
      ru: 'Сколько стоит килограмм?',
      en: 'How much is a kilo?'
    },
    {
      id: 'dlg-turgus-3',
      q: { lt: 'Trys eurai.', uk: 'Три євро.', ru: 'Три евро.', en: 'Three euros.' },
      lt: [{ v: 'prašyti', t: 'pres', p: 'sg1' }, { q: '2', to: 2 }, { n: 'kilogramas', c: 'K', num: 'pl', alt: [{ c: 'G' }] }],
      uk: 'Два кілограми, будь ласка.',
      ru: 'Два килограмма, пожалуйста.',
      en: 'Two kilos, please.'
    },
    {
      id: 'dlg-turgus-4',
      q: { lt: 'Bus truputį daugiau. Ar tinka?', uk: 'Буде трохи більше. Підходить?', ru: 'Будет немного больше. Подходит?', en: 'It’s a little over. Is that OK?' },
      lt: [{ w: 'taip', after: '.' }, { w: 'o' }, { w: 'kiek' }, { v: 'kainuoti', t: 'pres', p: 'p3' }, { n: 'agurkas', c: 'V', num: 'pl' }],
      end: '?',
      uk: 'Так. А скільки коштують огірки?',
      ru: 'Да. А сколько стоят огурцы?',
      en: 'Yes. And how much are the cucumbers?'
    },
    {
      id: 'dlg-turgus-5',
      q: { lt: 'Agurkai – du eurai už kilogramą.', uk: 'Огірки — два євро за кілограм.', ru: 'Огурцы — два евро за килограмм.', en: 'Cucumbers are two euros a kilo.' },
      lt: [{ v: 'prašyti', t: 'pres', p: 'sg1' }, { w: 'ir' }, { n: 'kilogramas', c: 'K', num: 'sg', alt: [{ c: 'G' }] }, { n: 'agurkas', c: 'K', num: 'pl' }],
      uk: 'І кілограм огірків, будь ласка.',
      ru: 'И килограмм огурцов, пожалуйста.',
      en: 'And a kilo of cucumbers, please.'
    },
    {
      id: 'dlg-turgus-6',
      q: { lt: 'Prašom. Gal dar ko nors?', uk: 'Прошу. Може, ще щось?', ru: 'Пожалуйста. Может, ещё что-нибудь?', en: 'Here you are. Anything else?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'ačiū', after: '.' }, { w: 'kiek' }, { w: 'viskas' }, { v: 'kainuoti', t: 'pres', p: 'p3' }],
      end: '?',
      uk: 'Ні, дякую. Скільки все коштує?',
      ru: 'Нет, спасибо. Сколько всё стоит?',
      en: 'No, thank you. How much is it all?'
    },
    {
      id: 'dlg-turgus-7',
      q: { lt: 'Iš viso aštuoni eurai ir trisdešimt centų.', uk: 'Разом вісім євро тридцять центів.', ru: 'Всего восемь евро тридцать центов.', en: 'That’s eight euros thirty altogether.' },
      lt: [{ w: 'štai' }, { q: '9', to: 2 }, { n: 'euras', c: 'V', num: 'pl' }],
      uk: 'Ось дев’ять євро.',
      ru: 'Вот девять евро.',
      en: 'Here’s nine euros.'
    },
    {
      id: 'dlg-turgus-8',
      q: { lt: 'Ačiū. Štai jūsų grąža.', uk: 'Дякую. Ось ваша решта.', ru: 'Спасибо. Вот ваша сдача.', en: 'Thank you. Here’s your change.' },
      lt: [{ w: 'ačiū', after: '.' }, { w: 'ar', opt: true }, { pr: 'jus', c: 'V', opt: true }, { v: 'buti', t: 'fut', p: 'pl2' }, { w: 'čia' }, { w: 'ir' }, { w: 'rytoj' }],
      end: '?',
      uk: 'Дякую. Ви будете тут і завтра?',
      ru: 'Спасибо. Вы будете здесь и завтра?',
      en: 'Thank you. Will you be here tomorrow too?'
    },
    {
      id: 'dlg-turgus-9',
      q: { lt: 'Ne, rytoj ne. Būsiu šeštadienį.', uk: 'Ні, завтра ні. Буду в суботу.', ru: 'Нет, завтра нет. Буду в субботу.', en: 'No, not tomorrow. I’ll be here on Saturday.' },
      lt: [{ w: 'puiku', after: '.' }, { prep: 'iki' }, { n: 'šeštadienis', c: 'K', num: 'sg' }],
      end: '!',
      uk: 'Чудово. До суботи!',
      ru: 'Отлично. До субботы!',
      en: 'Great. See you on Saturday!'
    },
    {
      id: 'dlg-turgus-10',
      q: { lt: 'Iki! Geros dienos!', uk: 'Бувайте! Гарного дня!', ru: 'До встречи! Хорошего дня!', en: 'Bye! Have a nice day!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'viso' }, { w: 'gero' }],
      end: '!',
      uk: 'Дякую, до побачення!',
      ru: 'Спасибо, до свидания!',
      en: 'Thank you, goodbye!'
    }
  ]
};

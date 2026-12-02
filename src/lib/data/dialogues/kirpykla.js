export default {
  id: 'kirpykla',
  since: '2026-12-02',
  voice: 'f',
  turns: [
    {
      id: 'dlg-kirpykla-1',
      q: { lt: 'Laba diena! Kuo galiu jums padėti?', uk: 'Добрий день! Чим можу вам допомогти?', ru: 'Добрый день! Чем могу вам помочь?', en: 'Good afternoon! How can I help you?' },
      lt: [{ w: 'ar', opt: true }, { w: 'šiandien' }, { v: 'galeti', t: 'pres', p: 'pl2', alt: [{ t: 'cond' }] }, { pr: 'as', c: 'G' }, { v: 'apkirpti', t: 'inf', alt: [{ v: 'kirpti' }] }],
      end: '?',
      uk: 'Ви можете сьогодні мене підстригти?',
      ru: 'Вы можете сегодня меня подстричь?',
      en: 'Can you cut my hair today?'
    },
    {
      id: 'dlg-kirpykla-2',
      q: { lt: 'Taip, po pusvalandžio. Ar lauksite?', uk: 'Так, за пів години. Чекатимете?', ru: 'Да, через полчаса. Будете ждать?', en: 'Yes, in half an hour. Will you wait?' },
      lt: [{ w: 'taip', after: ',' }, { pr: 'as', c: 'V', opt: true }, { v: 'laukti', t: 'fut', p: 'sg1' }],
      uk: 'Так, чекатиму.',
      ru: 'Да, буду ждать.',
      en: 'Yes, I’ll wait.'
    },
    {
      id: 'dlg-kirpykla-3',
      q: { lt: 'Sėskitės čia, prašau. Kaip kirpsime?', uk: 'Сідайте сюди, будь ласка. Як будемо стригти?', ru: 'Садитесь сюда, пожалуйста. Как будем стричь?', en: 'Sit here, please. How shall we cut it?' },
      lt: [{ w: 'trumpai', after: ',' }, { w: 'bet' }, { w: 'ne' }, { w: 'per' }, { w: 'trumpai' }],
      uk: 'Коротко, але не надто коротко.',
      ru: 'Коротко, но не слишком коротко.',
      en: 'Short, but not too short.'
    },
    {
      id: 'dlg-kirpykla-4',
      q: { lt: 'Gerai. Ar plausime galvą?', uk: 'Добре. Миємо голову?', ru: 'Хорошо. Будем мыть голову?', en: 'All right. Shall we wash your hair?' },
      lt: [{ w: 'taip', after: ',' }, { v: 'prašyti', t: 'pres', p: 'sg1' }],
      uk: 'Так, будь ласка.',
      ru: 'Да, пожалуйста.',
      en: 'Yes, please.'
    },
    {
      id: 'dlg-kirpykla-5',
      q: { lt: 'Vanduo ne per karštas?', uk: 'Вода не надто гаряча?', ru: 'Вода не слишком горячая?', en: 'The water’s not too hot?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'viskas' }, { w: 'gerai' }],
      uk: 'Ні, усе добре.',
      ru: 'Нет, всё хорошо.',
      en: 'No, everything is fine.'
    },
    {
      id: 'dlg-kirpykla-6',
      q: { lt: 'Ar kirpti ir kirpčiukus?', uk: 'Чубчик теж підстригти?', ru: 'Чёлку тоже подстричь?', en: 'Shall I trim the fringe too?' },
      lt: [{ w: 'taip', after: ',' }, { w: 'truputį' }],
      uk: 'Так, трохи.',
      ru: 'Да, немного.',
      en: 'Yes, a little.'
    },
    {
      id: 'dlg-kirpykla-7',
      q: { lt: 'Ar išdžiovinti plaukus?', uk: 'Висушити волосся?', ru: 'Высушить волосы?', en: 'Shall I dry your hair?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'ačiū', after: '.' }, { pr: 'as', c: 'V', opt: true }, { v: 'skubėti', t: 'pres', p: 'sg1' }],
      uk: 'Ні, дякую. Я поспішаю.',
      ru: 'Нет, спасибо. Я спешу.',
      en: 'No, thank you. I’m in a hurry.'
    },
    {
      id: 'dlg-kirpykla-8',
      q: { lt: 'Štai, pažiūrėkite į veidrodį. Ar patinka?', uk: 'Ось, подивіться в дзеркало. Подобається?', ru: 'Вот, посмотрите в зеркало. Нравится?', en: 'There you go, have a look in the mirror. Do you like it?' },
      lt: [{ w: 'taip', after: ',' }, { pr: 'as', c: 'N' }, { w: 'labai' }, { v: 'patikti', t: 'pres', p: 'p3' }],
      uk: 'Так, мені дуже подобається.',
      ru: 'Да, мне очень нравится.',
      en: 'Yes, I like it very much.'
    },
    {
      id: 'dlg-kirpykla-9',
      q: { lt: 'Puiku. Prašom prie kasos.', uk: 'Чудово. Прошу до каси.', ru: 'Отлично. Пройдите к кассе.', en: 'Great. This way to the till, please.' },
      lt: [{ w: 'kiek' }, { w: 'tai' }, { v: 'kainuoti', t: 'pres', p: 'p3' }],
      end: '?',
      uk: 'Скільки це коштує?',
      ru: 'Сколько это стоит?',
      en: 'How much is it?'
    },
    {
      id: 'dlg-kirpykla-10',
      q: { lt: 'Dvidešimt eurų. Mokėsite kortele?', uk: 'Двадцять євро. Платитимете карткою?', ru: 'Двадцать евро. Будете платить картой?', en: 'Twenty euros. Will you pay by card?' },
      lt: [{ w: 'taip', after: ',' }, { n: 'kortelė', c: 'In', num: 'sg', after: '.' }, { w: 'ačiū', after: ',' }, { w: 'viso' }, { w: 'gero' }],
      end: '!',
      uk: 'Так, карткою. Дякую, до побачення!',
      ru: 'Да, картой. Спасибо, до свидания!',
      en: 'Yes, by card. Thank you, goodbye!'
    }
  ]
};

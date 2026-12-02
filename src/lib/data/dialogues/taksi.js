export default {
  id: 'taksi',
  since: '2026-12-02',
  voice: 'm',
  turns: [
    {
      id: 'dlg-taksi-1',
      q: { lt: 'Laba diena. Kur važiuojame?', uk: 'Добрий день. Куди їдемо?', ru: 'Добрый день. Куда едем?', en: 'Good afternoon. Where are we going?' },
      lt: [{ prep: 'į' }, { n: 'senamiestis', c: 'G', num: 'sg', after: ',' }, { v: 'prašyti', t: 'pres', p: 'sg1' }],
      uk: 'До Старого міста, будь ласка.',
      ru: 'В Старый город, пожалуйста.',
      en: 'To the old town, please.'
    },
    {
      id: 'dlg-taksi-2',
      q: { lt: 'Gerai. Ar skubate?', uk: 'Добре. Ви поспішаєте?', ru: 'Хорошо. Вы спешите?', en: 'All right. Are you in a hurry?' },
      lt: [{ w: 'taip', after: ',' }, { pr: 'as', c: 'V', opt: true }, { w: 'labai' }, { v: 'skubėti', t: 'pres', p: 'sg1' }],
      uk: 'Так, я дуже поспішаю.',
      ru: 'Да, я очень спешу.',
      en: 'Yes, I’m in a big hurry.'
    },
    {
      id: 'dlg-taksi-3',
      q: { lt: 'Supratau. Važiuosime per tiltą.', uk: 'Зрозумів. Поїдемо через міст.', ru: 'Понял. Поедем через мост.', en: 'Got it. We’ll go over the bridge.' },
      lt: [{ w: 'kiek' }, { n: 'laikas', c: 'K', num: 'sg' }, { pr: 'mes', c: 'V', opt: true }, { v: 'važiuoti', t: 'fut', p: 'pl1' }],
      end: '?',
      uk: 'Скільки часу ми їхатимемо?',
      ru: 'Сколько времени мы будем ехать?',
      en: 'How long will the ride take us?'
    },
    {
      id: 'dlg-taksi-4',
      q: { lt: 'Apie penkiolika minučių.', uk: 'Близько п’ятнадцяти хвилин.', ru: 'Около пятнадцати минут.', en: 'About fifteen minutes.' },
      lt: [{ w: 'o' }, { w: 'kiek' }, { v: 'kainuoti', t: 'fut', p: 'p3' }, { n: 'kelionė', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'А скільки коштуватиме поїздка?',
      ru: 'А сколько будет стоить поездка?',
      en: 'And how much will the ride cost?'
    },
    {
      id: 'dlg-taksi-5',
      q: { lt: 'Maždaug dešimt eurų.', uk: 'Приблизно десять євро.', ru: 'Примерно десять евро.', en: 'About ten euros.' },
      lt: [{ w: 'ar', opt: true }, { pr: 'jus', c: 'V', opt: true }, { v: 'galeti', t: 'pres', p: 'pl2', alt: [{ t: 'cond' }] }, { v: 'atidaryti', t: 'inf' }, { n: 'langas', c: 'G', num: 'sg' }],
      end: '?',
      uk: 'Ви можете відчинити вікно?',
      ru: 'Вы можете открыть окно?',
      en: 'Could you open the window?'
    },
    {
      id: 'dlg-taksi-6',
      q: { lt: 'Žinoma. Štai ir senamiestis. Kur sustoti?', uk: 'Звісно. Ось і Старе місто. Де зупинитися?', ru: 'Конечно. Вот и Старый город. Где остановиться?', en: 'Of course. Here is the old town. Where should I stop?' },
      lt: [{ v: 'sustoti', t: 'imp', p: 'pl2' }, { w: 'čia', after: ',' }, { prep: 'prie' }, { n: 'bažnyčia', c: 'K', num: 'sg' }],
      uk: 'Зупиніться тут, біля церкви.',
      ru: 'Остановитесь здесь, у церкви.',
      en: 'Stop here, by the church.'
    },
    {
      id: 'dlg-taksi-7',
      q: { lt: 'Atvažiavome. Devyni eurai.', uk: 'Приїхали. Дев’ять євро.', ru: 'Приехали. Девять евро.', en: 'Here we are. Nine euros.' },
      lt: [{ w: 'ačiū', after: '.' }, { v: 'pasilikti', t: 'imp', p: 'pl2' }, { n: 'grąža', c: 'G', num: 'sg' }],
      uk: 'Дякую. Решту залиште собі.',
      ru: 'Спасибо. Сдачу оставьте себе.',
      en: 'Thank you. Keep the change.'
    },
    {
      id: 'dlg-taksi-8',
      q: { lt: 'Labai ačiū! Ar reikia kvito?', uk: 'Щиро дякую! Потрібна квитанція?', ru: 'Большое спасибо! Нужна квитанция?', en: 'Thank you very much! Do you need a receipt?' },
      lt: [{ w: 'taip', after: ',' }, { w: 'jei' }, { w: 'galima' }],
      uk: 'Так, якщо можна.',
      ru: 'Да, если можно.',
      en: 'Yes, if possible.'
    },
    {
      id: 'dlg-taksi-9',
      q: { lt: 'Prašom. Ar padėti išimti lagaminą?', uk: 'Прошу. Допомогти дістати валізу?', ru: 'Пожалуйста. Помочь достать чемодан?', en: 'Here you are. Shall I help you get the suitcase out?' },
      lt: [{ w: 'taip', after: ',' }, { w: 'ačiū', after: '.' }, { n: 'lagaminas', c: 'V', num: 'sg' }, { v: 'buti', t: 'pres', p: 'p3', opt: true }, { w: 'labai' }, { a: 'sunkus', to: 2 }],
      uk: 'Так, дякую. Валіза дуже важка.',
      ru: 'Да, спасибо. Чемодан очень тяжёлый.',
      en: 'Yes, thank you. The suitcase is very heavy.'
    },
    {
      id: 'dlg-taksi-10',
      q: { lt: 'Štai jūsų lagaminas. Geros dienos!', uk: 'Ось ваша валіза. Гарного дня!', ru: 'Вот ваш чемодан. Хорошего дня!', en: 'Here is your suitcase. Have a nice day!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'ir' }, { pr: 'jus', c: 'N' }, { a: 'geras', to: 4 }, { n: 'diena', c: 'K', num: 'sg' }],
      end: '!',
      uk: 'Дякую, і вам гарного дня!',
      ru: 'Спасибо, и вам хорошего дня!',
      en: 'Thank you, you too, have a nice day!'
    }
  ]
};

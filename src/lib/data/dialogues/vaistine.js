export default {
  id: 'vaistine',
  since: '2026-12-02',
  voice: 'f',
  turns: [
    {
      id: 'dlg-vaistine-1',
      q: { lt: 'Laba diena. Kuo galiu padėti?', uk: 'Добрий день. Чим можу допомогти?', ru: 'Добрый день. Чем могу помочь?', en: 'Good afternoon. How can I help you?' },
      lt: [{ a: 'labas', to: 1 }, { n: 'diena', c: 'V', num: 'sg', after: '.' }, { pr: 'as', c: 'N' }, { v: 'skaudėti', t: 'pres', p: 'p3' }, { n: 'gerklė', c: 'G', num: 'sg', alt: [{ c: 'V' }] }],
      uk: 'Добрий день. У мене болить горло.',
      ru: 'Добрый день. У меня болит горло.',
      en: 'Good afternoon. I have a sore throat.'
    },
    {
      id: 'dlg-vaistine-2',
      q: { lt: 'Ar turite temperatūros?', uk: 'У вас є температура?', ru: 'У вас есть температура?', en: 'Do you have a temperature?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'bet' }, { pr: 'as', c: 'N', opt: true }, { v: 'skaudėti', t: 'pres', p: 'p3' }, { w: 'ir' }, { n: 'galva', c: 'G', num: 'sg', alt: [{ c: 'V' }] }],
      uk: 'Ні, але болить і голова.',
      ru: 'Нет, но болит и голова.',
      en: 'No, but my head hurts too.'
    },
    {
      id: 'dlg-vaistine-3',
      q: { lt: 'Ar kosėjate?', uk: 'Ви кашляєте?', ru: 'Вы кашляете?', en: 'Do you have a cough?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'bet' }, { pr: 'as', c: 'V', opt: true }, { v: 'tureti', t: 'pres', p: 'sg1' }, { n: 'sloga', c: 'G', num: 'sg' }],
      uk: 'Ні, але в мене нежить.',
      ru: 'Нет, но у меня насморк.',
      en: 'No, but I have a runny nose.'
    },
    {
      id: 'dlg-vaistine-4',
      q: { lt: 'Ar seniai sergate?', uk: 'Ви давно хворієте?', ru: 'Вы давно болеете?', en: 'Have you been ill for long?' },
      lt: [{ w: 'jau' }, { q: '2', to: 2 }, { n: 'diena', c: 'G', num: 'pl' }],
      uk: 'Вже два дні.',
      ru: 'Уже два дня.',
      en: 'For two days already.'
    },
    {
      id: 'dlg-vaistine-5',
      q: { lt: 'Siūlau šias tabletes. Jos padeda nuo skausmo.', uk: 'Раджу ці таблетки. Вони допомагають від болю.', ru: 'Советую эти таблетки. Они помогают от боли.', en: 'I recommend these tablets. They help with the pain.' },
      lt: [{ w: 'kaip' }, { w: 'dažnai' }, { pr: 'jos', c: 'G' }, { v: 'reikėti', t: 'pres', p: 'p3' }, { v: 'gerti', t: 'inf' }],
      end: '?',
      uk: 'Як часто їх треба пити?',
      ru: 'Как часто их нужно пить?',
      en: 'How often do I need to take them?'
    },
    {
      id: 'dlg-vaistine-6',
      q: { lt: 'Po vieną tabletę tris kartus per dieną.', uk: 'По одній таблетці тричі на день.', ru: 'По одной таблетке три раза в день.', en: 'One tablet three times a day.' },
      lt: [{ w: 'ar', opt: true }, { v: 'reikėti', t: 'pres', p: 'p3' }, { n: 'receptas', c: 'K', num: 'sg' }],
      end: '?',
      uk: 'Чи потрібен рецепт?',
      ru: 'Нужен ли рецепт?',
      en: 'Do I need a prescription?'
    },
    {
      id: 'dlg-vaistine-7',
      q: { lt: 'Ne, recepto nereikia.', uk: 'Ні, рецепт не потрібен.', ru: 'Нет, рецепт не нужен.', en: 'No, you don’t need a prescription.' },
      lt: [{ w: 'gerai', after: '.' }, { w: 'kiek' }, { pr: 'jos', c: 'V', opt: true }, { v: 'kainuoti', t: 'pres', p: 'p3' }],
      end: '?',
      uk: 'Добре. Скільки вони коштують?',
      ru: 'Хорошо. Сколько они стоят?',
      en: 'OK. How much are they?'
    },
    {
      id: 'dlg-vaistine-8',
      q: { lt: 'Šeši eurai. Ar dar ko nors reikia?', uk: 'Шість євро. Ще щось потрібно?', ru: 'Шесть евро. Ещё что-нибудь нужно?', en: 'Six euros. Do you need anything else?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'ačiū', after: '.' }, { w: 'tai' }, { w: 'viskas' }],
      uk: 'Ні, дякую. Це все.',
      ru: 'Нет, спасибо. Это всё.',
      en: 'No, thank you. That’s all.'
    },
    {
      id: 'dlg-vaistine-9',
      q: { lt: 'Gerkite daug šiltos arbatos ir ilsėkitės.', uk: 'Пийте багато теплого чаю й відпочивайте.', ru: 'Пейте много тёплого чая и отдыхайте.', en: 'Drink lots of warm tea and get some rest.' },
      lt: [{ w: 'gerai', after: ',' }, { w: 'ačiū' }, { prep: 'už' }, { n: 'patarimas', c: 'G', num: 'sg' }],
      uk: 'Добре, дякую за пораду.',
      ru: 'Хорошо, спасибо за совет.',
      en: 'OK, thank you for the advice.'
    },
    {
      id: 'dlg-vaistine-10',
      q: { lt: 'Prašom. Greito pasveikimo!', uk: 'Будь ласка. Швидкого одужання!', ru: 'Пожалуйста. Скорейшего выздоровления!', en: 'You’re welcome. Get well soon!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'viso' }, { w: 'gero' }],
      end: '!',
      uk: 'Дякую, до побачення!',
      ru: 'Спасибо, до свидания!',
      en: 'Thank you, goodbye!'
    }
  ]
};

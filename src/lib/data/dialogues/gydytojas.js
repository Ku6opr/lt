export default {
  id: 'gydytojas',
  since: '2026-12-02',
  voice: 'm',
  turns: [
    {
      id: 'dlg-gydytojas-1',
      q: { lt: 'Laba diena. Ką jums skauda?', uk: 'Добрий день. Що у вас болить?', ru: 'Добрый день. Что у вас болит?', en: 'Good afternoon. What hurts?' },
      lt: [{ pr: 'as', c: 'N' }, { v: 'skaudėti', t: 'pres', p: 'p3' }, { n: 'galva', c: 'G', num: 'sg', alt: [{ c: 'V' }] }, { w: 'ir' }, { n: 'gerklė', c: 'G', num: 'sg', alt: [{ c: 'V' }] }],
      uk: 'У мене болить голова і горло.',
      ru: 'У меня болит голова и горло.',
      en: 'I have a headache and a sore throat.'
    },
    {
      id: 'dlg-gydytojas-2',
      q: { lt: 'Kiek laiko jau sergate?', uk: 'Як довго ви вже хворієте?', ru: 'Как долго вы уже болеете?', en: 'How long have you been ill?' },
      lt: [{ v: 'sirgti', t: 'pres', p: 'sg1' }, { w: 'jau' }, { q: '3', to: 3 }, { n: 'diena', c: 'G', num: 'pl' }],
      uk: 'Хворію вже три дні.',
      ru: 'Болею уже три дня.',
      en: 'I’ve been ill for three days already.'
    },
    {
      id: 'dlg-gydytojas-3',
      q: { lt: 'Ar turite temperatūros?', uk: 'У вас є температура?', ru: 'У вас есть температура?', en: 'Do you have a temperature?' },
      lt: [{ w: 'taip', after: ',' }, { w: 'vakar' }, { v: 'buti', t: 'past', p: 'p3' }, { a: 'aukštas', to: 4 }, { n: 'temperatūra', c: 'V', num: 'sg' }],
      uk: 'Так, учора була висока температура.',
      ru: 'Да, вчера была высокая температура.',
      en: 'Yes, yesterday I had a high temperature.'
    },
    {
      id: 'dlg-gydytojas-4',
      q: { lt: 'Ar kosėjate?', uk: 'Ви кашляєте?', ru: 'Вы кашляете?', en: 'Do you have a cough?' },
      lt: [{ w: 'taip', after: ',' }, { w: 'ypač' }, { n: 'naktis', c: 'G', num: 'sg', alt: [{ c: 'In', num: 'pl' }] }],
      uk: 'Так, особливо вночі.',
      ru: 'Да, особенно ночью.',
      en: 'Yes, especially at night.'
    },
    {
      id: 'dlg-gydytojas-5',
      q: { lt: 'Ar vartojate kokius nors vaistus?', uk: 'Ви приймаєте якісь ліки?', ru: 'Вы принимаете какие-нибудь лекарства?', en: 'Are you taking any medicine?' },
      lt: [{ w: 'ne', after: ',' }, { v: 'gerti', t: 'pres', p: 'sg1' }, { n: 'arbata', c: 'G', num: 'sg', alt: [{ c: 'K' }] }, { prep: 'su' }, { n: 'medus', c: 'In', num: 'sg' }],
      uk: 'Ні, п’ю чай з медом.',
      ru: 'Нет, пью чай с мёдом.',
      en: 'No, I drink tea with honey.'
    },
    {
      id: 'dlg-gydytojas-6',
      q: { lt: 'Išsižiokite. Gerklė labai raudona.', uk: 'Відкрийте рот. Горло дуже червоне.', ru: 'Откройте рот. Горло очень красное.', en: 'Open your mouth. Your throat is very red.' },
      lt: [{ w: 'ar', opt: true }, { pr: 'as', c: 'N' }, { v: 'reikėti', t: 'pres', p: 'p3' }, { n: 'vaistai', c: 'K', num: 'pl' }],
      end: '?',
      uk: 'Мені потрібні ліки?',
      ru: 'Мне нужны лекарства?',
      en: 'Do I need medicine?'
    },
    {
      id: 'dlg-gydytojas-7',
      q: { lt: 'Taip. Gerkite šias tabletes tris kartus per dieną.', uk: 'Так. Пийте ці таблетки тричі на день.', ru: 'Да. Пейте эти таблетки три раза в день.', en: 'Yes. Take these pills three times a day.' },
      lt: [{ prep: 'prieš' }, { n: 'valgis', c: 'G', num: 'sg' }, { w: 'ar' }, { prep: 'po' }, { n: 'valgis', c: 'K', num: 'sg' }],
      end: '?',
      uk: 'До їжі чи після їжі?',
      ru: 'До еды или после еды?',
      en: 'Before or after meals?'
    },
    {
      id: 'dlg-gydytojas-8',
      q: { lt: 'Po valgio. Ir daug ilsėkitės.', uk: 'Після їжі. І багато відпочивайте.', ru: 'После еды. И побольше отдыхайте.', en: 'After meals. And get plenty of rest.' },
      lt: [{ v: 'suprasti', t: 'past', p: 'sg1', after: '.' }, { w: 'ar', opt: true }, { pr: 'as', c: 'V', opt: true }, { v: 'galeti', t: 'pres', p: 'sg1' }, { v: 'eiti', t: 'inf' }, { prep: 'į' }, { n: 'darbas', c: 'G', num: 'sg' }],
      end: '?',
      uk: 'Зрозуміло. Я можу ходити на роботу?',
      ru: 'Понятно. Я могу ходить на работу?',
      en: 'I see. Can I go to work?'
    },
    {
      id: 'dlg-gydytojas-9',
      q: { lt: 'Ne, savaitę pabūkite namie. Ateikite kitą pirmadienį.', uk: 'Ні, тиждень побудьте вдома. Приходьте наступного понеділка.', ru: 'Нет, неделю побудьте дома. Приходите в следующий понедельник.', en: 'No, stay at home for a week. Come back next Monday.' },
      lt: [{ w: 'gerai', after: '.' }, { w: 'ar', opt: true }, { w: 'galima' }, { n: 'rytas', c: 'Vt', num: 'sg', alt: [{ c: 'G' }] }],
      end: '?',
      uk: 'Добре. Можна вранці?',
      ru: 'Хорошо. Можно утром?',
      en: 'All right. Is the morning OK?'
    },
    {
      id: 'dlg-gydytojas-10',
      q: { lt: 'Taip, devintą valandą. Greito pasveikimo!', uk: 'Так, о дев’ятій годині. Швидкого одужання!', ru: 'Да, в девять часов. Скорейшего выздоровления!', en: 'Yes, at nine o’clock. Get well soon!' },
      lt: [{ w: 'labai' }, { w: 'ačiū', after: '.' }, { w: 'viso' }, { w: 'gero' }],
      end: '!',
      uk: 'Дуже дякую. До побачення!',
      ru: 'Большое спасибо. До свидания!',
      en: 'Thank you very much. Goodbye!'
    }
  ]
};

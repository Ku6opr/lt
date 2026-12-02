export default {
  id: 'susipazinimas',
  since: '2026-12-02',
  voice: 'f',
  turns: [
    {
      id: 'dlg-susipazinimas-1',
      q: { lt: 'Laba diena! Aš esu Rūta, jūsų kaimynė.', uk: 'Добрий день! Я Рута, ваша сусідка.', ru: 'Добрый день! Я Рута, ваша соседка.', en: 'Good afternoon! I’m Rūta, your neighbour.' },
      lt: [{ a: 'labas', to: 1 }, { n: 'diena', c: 'V', num: 'sg', after: '!' }, { w: 'labai' }, { w: 'malonu' }],
      uk: 'Добрий день! Дуже приємно.',
      ru: 'Добрый день! Очень приятно.',
      en: 'Good afternoon! Very nice to meet you.'
    },
    {
      id: 'dlg-susipazinimas-2',
      q: { lt: 'Ar jūs iš Vilniaus?', uk: 'Ви з Вільнюса?', ru: 'Вы из Вильнюса?', en: 'Are you from Vilnius?' },
      lt: [{ w: 'ne', after: ',' }, { pr: 'as', c: 'V', opt: true }, { prep: 'iš' }, { n: 'Kaunas', c: 'K', num: 'sg' }],
      uk: 'Ні, я з Каунаса.',
      ru: 'Нет, я из Каунаса.',
      en: 'No, I’m from Kaunas.'
    },
    {
      id: 'dlg-susipazinimas-3',
      q: { lt: 'O kur jūs dirbate?', uk: 'А де ви працюєте?', ru: 'А где вы работаете?', en: 'And where do you work?' },
      lt: [{ pr: 'as', c: 'V', opt: true }, { v: 'dirbti', t: 'pres', p: 'sg1' }, { n: 'bankas', c: 'Vt', num: 'sg' }],
      uk: 'Я працюю в банку.',
      ru: 'Я работаю в банке.',
      en: 'I work at a bank.'
    },
    {
      id: 'dlg-susipazinimas-4',
      q: { lt: 'Ar jums patinka ten dirbti?', uk: 'Вам подобається там працювати?', ru: 'Вам нравится там работать?', en: 'Do you like working there?' },
      lt: [{ w: 'taip', after: ',' }, { n: 'darbas', c: 'V', num: 'sg' }, { v: 'buti', t: 'pres', p: 'p3', opt: true }, { w: 'labai' }, { a: 'įdomus', to: 1 }],
      uk: 'Так, робота дуже цікава.',
      ru: 'Да, работа очень интересная.',
      en: 'Yes, the work is very interesting.'
    },
    {
      id: 'dlg-susipazinimas-5',
      q: { lt: 'Jūs labai gerai kalbate lietuviškai!', uk: 'Ви дуже добре говорите литовською!', ru: 'Вы очень хорошо говорите по-литовски!', en: 'You speak Lithuanian very well!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'bet' }, { pr: 'as', c: 'V', opt: true }, { w: 'dar' }, { v: 'mokytis', t: 'pres', p: 'sg1' }],
      uk: 'Дякую, але я ще вчуся.',
      ru: 'Спасибо, но я ещё учусь.',
      en: 'Thank you, but I’m still learning.'
    },
    {
      id: 'dlg-susipazinimas-6',
      q: { lt: 'Ar kalbate dar kokiomis nors kalbomis?', uk: 'Ви ще якимись мовами розмовляєте?', ru: 'Вы говорите ещё на каких-нибудь языках?', en: 'Do you speak any other languages?' },
      lt: [{ pr: 'as', c: 'V', opt: true }, { v: 'kalbeti', t: 'pres', p: 'sg1' }, { w: 'angliškai' }, { w: 'ir' }, { w: 'vokiškai' }],
      uk: 'Я розмовляю англійською і німецькою.',
      ru: 'Я говорю по-английски и по-немецки.',
      en: 'I speak English and German.'
    },
    {
      id: 'dlg-susipazinimas-7',
      q: { lt: 'Ar turite vaikų?', uk: 'У вас є діти?', ru: 'У вас есть дети?', en: 'Do you have children?' },
      lt: [{ w: 'taip', after: ',' }, { pr: 'as', c: 'V', opt: true }, { v: 'tureti', t: 'pres', p: 'sg1' }, { q: '2', to: 4 }, { n: 'vaikas', c: 'G', num: 'pl' }],
      uk: 'Так, у мене двоє дітей.',
      ru: 'Да, у меня двое детей.',
      en: 'Yes, I have two children.'
    },
    {
      id: 'dlg-susipazinimas-8',
      q: { lt: 'Puiku! Ar jums patinka mūsų namas?', uk: 'Чудово! Вам подобається наш будинок?', ru: 'Отлично! Вам нравится наш дом?', en: 'Great! Do you like our building?' },
      lt: [{ w: 'taip', after: ',' }, { pr: 'mes', c: 'N' }, { w: 'labai' }, { v: 'patikti', t: 'pres', p: 'p3' }],
      uk: 'Так, нам дуже подобається.',
      ru: 'Да, нам очень нравится.',
      en: 'Yes, we like it very much.'
    },
    {
      id: 'dlg-susipazinimas-9',
      q: { lt: 'Jei ko nors reikės, aš gyvenu antrame aukšte.', uk: 'Якщо щось знадобиться, я живу на другому поверсі.', ru: 'Если что-нибудь понадобится, я живу на втором этаже.', en: 'If you need anything, I live on the second floor.' },
      lt: [{ w: 'labai' }, { w: 'ačiū', after: '!' }, { v: 'ateiti', t: 'imp', p: 'pl2' }, { prep: 'pas' }, { pr: 'mes', c: 'G' }],
      uk: 'Дуже дякую! Приходьте до нас.',
      ru: 'Большое спасибо! Приходите к нам.',
      en: 'Thank you very much! Come and visit us.'
    },
    {
      id: 'dlg-susipazinimas-10',
      q: { lt: 'Ačiū, būtinai ateisiu. Iki!', uk: 'Дякую, обов’язково прийду. Бувайте!', ru: 'Спасибо, обязательно приду. Пока!', en: 'Thank you, I’ll definitely come. Bye!' },
      lt: [{ pr: 'mes', c: 'V', opt: true }, { v: 'laukti', t: 'pres', p: 'pl1' }, { pr: 'jus', c: 'K', after: '!' }, { w: 'viso' }, { w: 'gero' }],
      end: '!',
      uk: 'Чекаємо на вас! До побачення!',
      ru: 'Ждём вас! До свидания!',
      en: 'We look forward to seeing you! Goodbye!'
    }
  ]
};

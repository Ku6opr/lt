export default {
  id: 'pastas',
  since: '2026-12-02',
  voice: 'm',
  turns: [
    {
      id: 'dlg-pastas-1',
      q: { lt: 'Sveiki! Kuo galiu padėti?', uk: 'Вітаю! Чим можу допомогти?', ru: 'Здравствуйте! Чем могу помочь?', en: 'Hello! How can I help you?' },
      lt: [{ a: 'labas', to: 1 }, { n: 'diena', c: 'V', num: 'sg', after: '!' }, { pr: 'as', c: 'V', opt: true }, { v: 'noreti', t: 'pres', p: 'sg1', alt: [{ t: 'cond' }] }, { v: 'išsiųsti', t: 'inf', alt: [{ v: 'siųsti' }] }, { n: 'siuntinys', c: 'G', num: 'sg' }],
      uk: 'Добрий день! Я хочу надіслати посилку.',
      ru: 'Добрый день! Я хочу отправить посылку.',
      en: 'Good afternoon! I want to send a parcel.'
    },
    {
      id: 'dlg-pastas-2',
      q: { lt: 'Siųsite Lietuvoje ar į užsienį?', uk: 'Надсилаєте по Литві чи за кордон?', ru: 'Отправляете по Литве или за границу?', en: 'Are you sending it within Lithuania or abroad?' },
      lt: [{ prep: 'į' }, { n: 'užsienis', c: 'G', num: 'sg', after: ',' }, { prep: 'į' }, { n: 'Ukraina', c: 'G', num: 'sg' }],
      uk: 'За кордон, в Україну.',
      ru: 'За границу, в Украину.',
      en: 'Abroad, to Ukraine.'
    },
    {
      id: 'dlg-pastas-3',
      q: { lt: 'Kas yra siuntinyje?', uk: 'Що в посилці?', ru: 'Что в посылке?', en: 'What is in the parcel?' },
      lt: [{ n: 'knyga', c: 'V', num: 'pl' }, { w: 'ir' }, { n: 'drabužiai', c: 'V', num: 'pl' }],
      uk: 'Книжки та одяг.',
      ru: 'Книги и одежда.',
      en: 'Books and clothes.'
    },
    {
      id: 'dlg-pastas-4',
      q: { lt: 'Padėkite jį ant svarstyklių. Trys kilogramai.', uk: 'Покладіть її на ваги. Три кілограми.', ru: 'Положите её на весы. Три килограмма.', en: 'Put it on the scales. Three kilograms.' },
      lt: [{ w: 'kiek' }, { w: 'tai' }, { v: 'kainuoti', t: 'pres', p: 'p3' }],
      end: '?',
      uk: 'Скільки це коштує?',
      ru: 'Сколько это стоит?',
      en: 'How much does it cost?'
    },
    {
      id: 'dlg-pastas-5',
      q: { lt: 'Penkiolika eurų.', uk: 'П’ятнадцять євро.', ru: 'Пятнадцать евро.', en: 'Fifteen euros.' },
      lt: [{ w: 'kada' }, { n: 'siuntinys', c: 'V', num: 'sg' }, { v: 'buti', t: 'fut', p: 'p3' }, { n: 'Ukraina', c: 'Vt', num: 'sg' }],
      end: '?',
      uk: 'Коли посилка буде в Україні?',
      ru: 'Когда посылка будет в Украине?',
      en: 'When will the parcel be in Ukraine?'
    },
    {
      id: 'dlg-pastas-6',
      q: { lt: 'Maždaug po savaitės.', uk: 'Приблизно через тиждень.', ru: 'Примерно через неделю.', en: 'In about a week.' },
      lt: [{ w: 'ar', opt: true }, { w: 'galima' }, { n: 'kortelė', c: 'In', num: 'sg' }],
      end: '?',
      uk: 'Можна карткою?',
      ru: 'Можно картой?',
      en: 'Can I pay by card?'
    },
    {
      id: 'dlg-pastas-7',
      q: { lt: 'Žinoma. Dar užpildykite muitinės deklaraciją.', uk: 'Звісно. Ще заповніть митну декларацію.', ru: 'Конечно. Ещё заполните таможенную декларацию.', en: 'Of course. Please also fill in the customs declaration.' },
      lt: [{ w: 'ar', opt: true }, { v: 'tureti', t: 'pres', p: 'pl2' }, { n: 'rašiklis', c: 'G', num: 'sg' }],
      end: '?',
      uk: 'У вас є ручка?',
      ru: 'У вас есть ручка?',
      en: 'Do you have a pen?'
    },
    {
      id: 'dlg-pastas-8',
      q: { lt: 'Štai rašiklis. Ar dar ko nors reikia?', uk: 'Ось ручка. Вам ще щось потрібно?', ru: 'Вот ручка. Вам ещё что-нибудь нужно?', en: 'Here is a pen. Do you need anything else?' },
      lt: [{ w: 'taip', after: '.' }, { pr: 'as', c: 'V', opt: true }, { v: 'noreti', t: 'pres', p: 'sg1', alt: [{ t: 'cond' }] }, { v: 'atsiimti', t: 'inf' }, { n: 'siuntinys', c: 'G', num: 'sg' }],
      uk: 'Так. Я хочу забрати посилку.',
      ru: 'Да. Я хочу забрать посылку.',
      en: 'Yes. I want to pick up a parcel.'
    },
    {
      id: 'dlg-pastas-9',
      q: { lt: 'Prašom parodyti asmens dokumentą.', uk: 'Покажіть, будь ласка, документ, що посвідчує особу.', ru: 'Покажите, пожалуйста, удостоверение личности.', en: 'Please show your ID.' },
      lt: [{ w: 'štai' }, { w: 'mano' }, { n: 'pasas', c: 'V', num: 'sg' }],
      uk: 'Ось мій паспорт.',
      ru: 'Вот мой паспорт.',
      en: 'Here is my passport.'
    },
    {
      id: 'dlg-pastas-10',
      q: { lt: 'Štai jūsų siuntinys. Geros dienos!', uk: 'Ось ваша посилка. Гарного дня!', ru: 'Вот ваша посылка. Хорошего дня!', en: 'Here is your parcel. Have a nice day!' },
      lt: [{ w: 'labai' }, { w: 'ačiū', after: ',' }, { w: 'viso' }, { w: 'gero' }],
      end: '!',
      uk: 'Дуже дякую, до побачення!',
      ru: 'Большое спасибо, до свидания!',
      en: 'Thank you very much, goodbye!'
    }
  ]
};

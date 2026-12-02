export default {
  id: 'kelias',
  since: '2026-12-02',
  voice: 'm',
  turns: [
    {
      id: 'dlg-kelias-1',
      q: { lt: 'Laba diena! Ar jums reikia pagalbos?', uk: 'Добрий день! Вам потрібна допомога?', ru: 'Добрый день! Вам нужна помощь?', en: 'Good afternoon! Do you need help?' },
      lt: [{ w: 'taip', after: ',' }, { w: 'atsiprašau', after: '.' }, { w: 'kur' }, { v: 'buti', t: 'pres', p: 'p3', opt: true }, { n: 'senamiestis', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Так, вибачте. Де Старе місто?',
      ru: 'Да, извините. Где Старый город?',
      en: 'Yes, excuse me. Where is the Old Town?'
    },
    {
      id: 'dlg-kelias-2',
      q: { lt: 'Senamiestis yra už upės.', uk: 'Старе місто за річкою.', ru: 'Старый город за рекой.', en: 'The Old Town is across the river.' },
      lt: [{ w: 'ar', opt: true }, { w: 'tai', opt: true }, { w: 'toli' }],
      end: '?',
      uk: 'Це далеко?',
      ru: 'Это далеко?',
      en: 'Is it far?'
    },
    {
      id: 'dlg-kelias-3',
      q: { lt: 'Ne, apie dvidešimt minučių pėsčiomis.', uk: 'Ні, хвилин двадцять пішки.', ru: 'Нет, минут двадцать пешком.', en: 'No, about twenty minutes on foot.' },
      lt: [{ w: 'o' }, { d: 'kuris', to: 2 }, { n: 'autobusas', c: 'V', num: 'sg' }, { v: 'važiuoti', t: 'pres', p: 'p3' }, { prep: 'į' }, { n: 'senamiestis', c: 'G', num: 'sg' }],
      end: '?',
      uk: 'А який автобус їде до Старого міста?',
      ru: 'А какой автобус идёт в Старый город?',
      en: 'And which bus goes to the Old Town?'
    },
    {
      id: 'dlg-kelias-4',
      q: { lt: 'Trečias. Stotelė yra už kampo.', uk: 'Третій. Зупинка за рогом.', ru: 'Третий. Остановка за углом.', en: 'Number three. The stop is around the corner.' },
      lt: [{ w: 'kiek' }, { v: 'kainuoti', t: 'pres', p: 'p3' }, { n: 'bilietas', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Скільки коштує квиток?',
      ru: 'Сколько стоит билет?',
      en: 'How much is a ticket?'
    },
    {
      id: 'dlg-kelias-5',
      q: { lt: 'Vienas euras. Bet šiandien gražus oras.', uk: 'Один євро. Але сьогодні гарна погода.', ru: 'Один евро. Но сегодня хорошая погода.', en: 'One euro. But the weather is nice today.' },
      lt: [{ w: 'ačiū', after: ',' }, { pr: 'as', c: 'V', opt: true }, { v: 'eiti', t: 'fut', p: 'sg1' }, { w: 'pėsčiomis' }],
      uk: 'Дякую, я піду пішки.',
      ru: 'Спасибо, я пойду пешком.',
      en: 'Thank you, I’ll walk.'
    },
    {
      id: 'dlg-kelias-6',
      q: { lt: 'Eikite tiesiai šia gatve. Prie šviesoforo pasukite.', uk: 'Ідіть прямо цією вулицею. Біля світлофора поверніть.', ru: 'Идите прямо по этой улице. У светофора поверните.', en: 'Go straight down this street. Turn at the traffic lights.' },
      lt: [{ prep: 'į' }, { n: 'kairė', c: 'G', num: 'sg' }, { w: 'ar' }, { prep: 'į' }, { n: 'dešinė', c: 'G', num: 'sg' }],
      end: '?',
      uk: 'Ліворуч чи праворуч?',
      ru: 'Налево или направо?',
      en: 'Left or right?'
    },
    {
      id: 'dlg-kelias-7',
      q: { lt: 'Į dešinę. Paskui pamatysite tiltą.', uk: 'Праворуч. Потім побачите міст.', ru: 'Направо. Потом увидите мост.', en: 'Right. Then you’ll see a bridge.' },
      lt: [{ w: 'ar', opt: true }, { v: 'reikėti', t: 'pres', p: 'p3' }, { v: 'eiti', t: 'inf' }, { prep: 'per' }, { n: 'tiltas', c: 'G', num: 'sg' }],
      end: '?',
      uk: 'Треба йти через міст?',
      ru: 'Нужно идти через мост?',
      en: 'Do I need to cross the bridge?'
    },
    {
      id: 'dlg-kelias-8',
      q: { lt: 'Taip. Iškart už tilto ir yra senamiestis.', uk: 'Так. Одразу за мостом і є Старе місто.', ru: 'Да. Сразу за мостом и есть Старый город.', en: 'Yes. The Old Town is right across the bridge.' },
      lt: [{ w: 'ar', opt: true }, { n: 'senamiestis', c: 'Vt', num: 'sg' }, { v: 'buti', t: 'pres', p: 'p3', opt: true }, { w: 'daug' }, { n: 'kavinė', c: 'K', num: 'pl' }],
      end: '?',
      uk: 'У Старому місті багато кав’ярень?',
      ru: 'В Старом городе много кафе?',
      en: 'Are there many cafés in the Old Town?'
    },
    {
      id: 'dlg-kelias-9',
      q: { lt: 'Labai daug. Ten visada daug žmonių.', uk: 'Дуже багато. Там завжди багато людей.', ru: 'Очень много. Там всегда много людей.', en: 'Lots of them. There are always many people there.' },
      lt: [{ w: 'puiku', after: '!' }, { w: 'labai' }, { w: 'ačiū' }, { prep: 'už' }, { n: 'pagalba', c: 'G', num: 'sg' }],
      uk: 'Чудово! Дуже дякую за допомогу.',
      ru: 'Отлично! Большое спасибо за помощь.',
      en: 'Great! Thank you very much for your help.'
    },
    {
      id: 'dlg-kelias-10',
      q: { lt: 'Nėra už ką. Geros dienos!', uk: 'Нема за що. Гарного дня!', ru: 'Не за что. Хорошего дня!', en: 'You’re welcome. Have a nice day!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'viso' }, { w: 'gero' }],
      end: '!',
      uk: 'Дякую, до побачення!',
      ru: 'Спасибо, до свидания!',
      en: 'Thank you, goodbye!'
    }
  ]
};

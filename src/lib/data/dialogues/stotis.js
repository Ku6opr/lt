export default {
  id: 'stotis',
  since: '2026-12-02',
  voice: 'f',
  turns: [
    {
      id: 'dlg-stotis-1',
      q: { lt: 'Laba diena. Kuo galiu padėti?', uk: 'Добрий день. Чим можу допомогти?', ru: 'Добрый день. Чем могу помочь?', en: 'Good afternoon. How can I help you?' },
      lt: [{ v: 'prašyti', t: 'pres', p: 'sg1' }, { n: 'bilietas', c: 'K', num: 'sg', alt: [{ c: 'G' }] }, { prep: 'į' }, { n: 'Kaunas', c: 'G', num: 'sg' }],
      uk: 'Квиток до Каунаса, будь ласка.',
      ru: 'Билет до Каунаса, пожалуйста.',
      en: 'A ticket to Kaunas, please.'
    },
    {
      id: 'dlg-stotis-2',
      q: { lt: 'Į vieną pusę ar į abi puses?', uk: 'В один бік чи туди й назад?', ru: 'В одну сторону или туда и обратно?', en: 'One way or return?' },
      lt: [{ prep: 'į' }, { q: '1', to: 2 }, { n: 'pusė', c: 'G', num: 'sg', after: ',' }, { v: 'prašyti', t: 'pres', p: 'sg1' }],
      uk: 'В один бік, будь ласка.',
      ru: 'В одну сторону, пожалуйста.',
      en: 'One way, please.'
    },
    {
      id: 'dlg-stotis-3',
      q: { lt: 'Kada norite važiuoti?', uk: 'Коли хочете їхати?', ru: 'Когда хотите ехать?', en: 'When do you want to travel?' },
      lt: [{ w: 'šiandien', after: '.' }, { w: 'kada' }, { v: 'išvykti', t: 'pres', p: 'p3' }, { n: 'traukinys', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Сьогодні. Коли відправляється поїзд?',
      ru: 'Сегодня. Когда отправляется поезд?',
      en: 'Today. When does the train leave?'
    },
    {
      id: 'dlg-stotis-4',
      q: { lt: 'Kitas traukinys išvyksta po dvidešimties minučių.', uk: 'Наступний поїзд відправляється за двадцять хвилин.', ru: 'Следующий поезд отправляется через двадцать минут.', en: 'The next train leaves in twenty minutes.' },
      lt: [{ w: 'puiku', after: '.' }, { w: 'kiek' }, { v: 'kainuoti', t: 'pres', p: 'p3' }, { n: 'bilietas', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Чудово. Скільки коштує квиток?',
      ru: 'Отлично. Сколько стоит билет?',
      en: 'Great. How much is the ticket?'
    },
    {
      id: 'dlg-stotis-5',
      q: { lt: 'Septyni eurai. Ar norite vietos prie lango?', uk: 'Сім євро. Хочете місце біля вікна?', ru: 'Семь евро. Хотите место у окна?', en: 'Seven euros. Would you like a window seat?' },
      lt: [{ w: 'taip', after: ',' }, { prep: 'prie' }, { n: 'langas', c: 'K', num: 'sg', after: ',' }, { v: 'prašyti', t: 'pres', p: 'sg1' }],
      uk: 'Так, біля вікна, будь ласка.',
      ru: 'Да, у окна, пожалуйста.',
      en: 'Yes, by the window, please.'
    },
    {
      id: 'dlg-stotis-6',
      q: { lt: 'Gerai. Mokėsite kortele?', uk: 'Добре. Платитимете карткою?', ru: 'Хорошо. Будете платить картой?', en: 'All right. Will you pay by card?' },
      lt: [{ w: 'taip', after: ',' }, { n: 'kortelė', c: 'In', num: 'sg' }],
      uk: 'Так, карткою.',
      ru: 'Да, картой.',
      en: 'Yes, by card.'
    },
    {
      id: 'dlg-stotis-7',
      q: { lt: 'Prašom, štai jūsų bilietas.', uk: 'Прошу, ось ваш квиток.', ru: 'Пожалуйста, вот ваш билет.', en: 'Here you are, this is your ticket.' },
      lt: [{ w: 'ačiū', after: '.' }, { prep: 'iš' }, { d: 'kuris', to: 3 }, { n: 'peronas', c: 'K', num: 'sg' }, { v: 'išvykti', t: 'pres', p: 'p3' }, { n: 'traukinys', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Дякую. З якої платформи відправляється поїзд?',
      ru: 'Спасибо. С какой платформы отправляется поезд?',
      en: 'Thank you. Which platform does the train leave from?'
    },
    {
      id: 'dlg-stotis-8',
      q: { lt: 'Iš antrojo perono.', uk: 'З другої платформи.', ru: 'Со второй платформы.', en: 'From platform two.' },
      lt: [{ w: 'kiek' }, { n: 'laikas', c: 'K', num: 'sg' }, { v: 'trukti', t: 'pres', p: 'p3' }, { n: 'kelionė', c: 'V', num: 'sg' }],
      end: '?',
      uk: 'Скільки часу триває поїздка?',
      ru: 'Сколько времени длится поездка?',
      en: 'How long does the journey take?'
    },
    {
      id: 'dlg-stotis-9',
      q: { lt: 'Apie valandą. Ar dar ko nors reikia?', uk: 'Близько години. Вам ще щось потрібно?', ru: 'Около часа. Вам ещё что-нибудь нужно?', en: 'About an hour. Do you need anything else?' },
      lt: [{ w: 'ne', after: ',' }, { w: 'ačiū', after: '.' }, { pr: 'as', c: 'V', opt: true }, { v: 'grįžti', t: 'fut', p: 'sg1' }, { n: 'autobusas', c: 'In', num: 'sg' }],
      uk: 'Ні, дякую. Я повернуся автобусом.',
      ru: 'Нет, спасибо. Я вернусь автобусом.',
      en: 'No, thank you. I’ll come back by bus.'
    },
    {
      id: 'dlg-stotis-10',
      q: { lt: 'Gerai. Geros kelionės!', uk: 'Добре. Щасливої дороги!', ru: 'Хорошо. Счастливого пути!', en: 'All right. Have a good trip!' },
      lt: [{ w: 'ačiū', after: ',' }, { w: 'viso' }, { w: 'gero' }],
      end: '!',
      uk: 'Дякую, до побачення!',
      ru: 'Спасибо, до свидания!',
      en: 'Thank you, goodbye!'
    }
  ]
};

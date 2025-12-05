import { Email } from '../types';

export const SHARED_EMAILS: Email[] = [
  {
    id: '1',
    sender: 'Zespół Google',
    senderEmail: 'no-reply@google.com',
    subject: 'Alert bezpieczeństwa',
    snippet: 'Zalogowano się na nowym urządzeniu...',
    body: 'Witaj,\n\nZauważyliśmy nowe logowanie na Twoim koncie Google z urządzenia Windows. Jeśli to Ty, możesz zignorować tę wiadomość.\n\nPozdrawiamy,\nZespół Kont Google',
    timestamp: 'Dzisiaj, 10:30',
    isRead: false,
    folder: 'inbox'
  },
  {
    id: '2',
    sender: 'Anna Kowalska',
    senderEmail: 'anna.kowalska@firma.pl',
    subject: 'Pilne: Projekt Q4 - status',
    snippet: 'Cześć, przesyłam aktualizację dotyczącą projektu...',
    body: 'Cześć,\n\nPrzesyłam aktualizację dotyczącą projektu na czwarty kwartał. Wszystko idzie zgodnie z planem, ale potrzebujemy Twojej akceptacji budżetu marketingowego do końca dnia.\n\nTo bardzo pilne.\n\nPozdrawiam,\nAnna',
    timestamp: 'Dzisiaj, 09:15',
    isRead: false,
    folder: 'inbox'
  },
  {
    id: '3',
    sender: 'Jan Nowak',
    senderEmail: 'jan.nowak@klient.pl',
    subject: 'Oferta współpracy',
    snippet: 'Dzień dobry, nawiązując do rozmowy...',
    body: 'Dzień dobry,\n\nChcielibyśmy zamówić 50 licencji Waszego oprogramowania. Proszę o przesłanie faktury proforma.\n\nZ poważaniem,\nJan Nowak',
    timestamp: 'Wczoraj',
    isRead: true,
    folder: 'inbox'
  },
  {
    id: '4',
    sender: 'Newsletter Tech',
    senderEmail: 'news@techdaily.com',
    subject: 'Nowości w świecie AI',
    snippet: 'Gemini 1.5 Pro jest już dostępne dla wszystkich...',
    body: 'Tygodniowe podsumowanie newsów technologicznych:\n\n1. Nowe modele AI od Google.\n2. React 19 nadchodzi.\n3. TypeScript 5.5 wydany.\n\nKliknij tutaj aby przeczytać więcej.',
    timestamp: '3 dni temu',
    isRead: true,
    folder: 'inbox'
  },
  {
    id: '5',
    sender: 'Marek Z.',
    senderEmail: 'marek@poczta.pl',
    subject: 'Spotkanie w przyszłym miesiącu',
    snippet: 'Cześć, czy termin 15-go Ci pasuje?',
    body: 'Cześć, organizujemy wyjazd integracyjny. Daj znać czy pasuje Ci termin 15-go przyszłego miesiąca.',
    timestamp: '2 tygodnie temu',
    isRead: true,
    folder: 'inbox'
  }
];
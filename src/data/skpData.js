const BASE_URL = import.meta.env.BASE_URL

export const topBarData = {
  href: 'https://mc.radom.pl',
  textBefore:
    'Potrzebujesz naprawy mechanicznej lub wymiany opon? Odwiedź nasz serwis główny:',
  highlightText: 'mc.radom.pl',
}

export const logoData = {
  href: '#home',
  src: `${BASE_URL}assets/images/logo.webp`,
  alt: 'Logo MOTO CENTRUM Stacja Kontroli Pojazdów',
  width: 236,
  height: 100,
}

export const navLinks = [
  { href: '#o-nas', label: 'O nas' },
  { href: '#uslugi', label: 'Zakres badań' },
  { href: '#cennik', label: 'Cennik' },
  { href: '#checklista', label: 'Checklista' },
  { href: '#faq', label: 'FAQ' },
  { href: '#kontakt', label: 'Kontakt' },
]

export const heroData = {
  title: 'Stacja Kontroli Pojazdów',
  subtitle: 'MOTO CENTRUM - Milejowice (WRA/046/P)',
  description:
    'Bezpieczeństwo na drodze zaczyna się od sprawnego samochodu. Przeprowadzamy kompleksowe i rzetelne przeglądy rejestracyjne.',
  primaryCta: {
    href: '#kontakt',
    label: 'Umów przegląd',
  },
  secondaryCta: {
    href: '#uslugi',
    label: 'Zobacz ofertę',
  },
}

export const statsData = [
  {
    id: 'station-number',
    icon: 'fa-solid fa-id-card',
    number: 'WRA/046/P',
    text: 'Numer ewidencyjny stacji',
  },
  {
    id: 'max-weight',
    icon: 'fa-solid fa-car-side',
    number: 'Do 3.5t',
    text: 'Dopuszczalna masa całkowita',
  },
  {
    id: 'saturday-hours',
    icon: 'fa-solid fa-clock',
    number: 'Soboty',
    text: 'Czynne w godz. 09:00 - 14:00',
  },
  {
    id: 'certified-path',
    icon: 'fa-solid fa-square-check',
    number: '100%',
    text: 'Certyfikowana ścieżka diagnostyczna',
  },
]

export const aboutData = {
  title: 'O naszej Stacji Kontroli Pojazdów',
  paragraphs: [
    'Witamy w Podstawowej Stacji Kontroli Pojazdów MOTO CENTRUM w Milejowicach. Doskonale wiemy, że sprawny pojazd to gwarancja bezpieczeństwa Twojego oraz Twoich bliskich na drodze.',
    'Nasza stacja wyposażona jest w certyfikowaną ścieżkę diagnostyczną. Badania techniczne przeprowadzamy sprawnie, skrupulatnie i w przyjaznej atmosferze.',
  ],
  features: [
    'Nowoczesny sprzęt pomiarowy i diagnostyczny',
    'Wykwalifikowana kadra diagnostów z doświadczeniem',
    'Dogodny dojazd przy drodze ekspresowej S7',
  ],
  highlight: {
    icon: 'fa-solid fa-bolt',
    title: 'Przeglądy bez zbędnych kolejek',
    description:
      'Obsługujemy kierowców na bieżąco! Wystarczy przyjechać w godzinach otwarcia stacji – kompleksowa weryfikacja zawieszenia, hamulców, oświetlenia oraz analizy spalin zajmuje zazwyczaj zaledwie 15-20 minut.',
  },
}

export const contactData = {
  cardImage: `${BASE_URL}assets/images/skp_glowne.webp`,
  cardImageAlt: 'Wnętrze Stacji Kontroli Pojazdów MOTO CENTRUM',
  cardTitle: 'Godziny Pracy | Kontakt',
  openingHoursTitle: 'Godziny otwarcia SKP',
  openingHours: [
    'Poniedziałek – Piątek: 09:00 – 18:00',
    'Sobota: 09:00 – 14:00',
  ],
  locationTitle: 'Lokalizacja',
  addressLines: ['ul. Radomska 74', '26-652 Milejowice'],
  phoneTitle: 'Bezpośredni kontakt do diagnosty',
  phoneHref: 'tel:+48661969623',
  phoneDisplay: '661 969 623',
  diagnosticianName: 'Kacper Niewiadomski',
  sectionTitle: 'Skontaktuj się z nami',
  formTitle: 'Napisz do nas / Zapytaj o termin',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79860.2014023157!2d21.1000000!3d51.4150000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471887e4620fbd57%3A0x2863c0beff3d5cd2!2sul.%20Radomska%2074%2C%2026-652%20Milejowice!5e0!3m2!1spl!2spl!4v1710000000000!5m2!1spl!2spl',
  mapTitle: 'Lokalizacja Stacji Kontroli Pojazdów MOTO CENTRUM',
}

export const servicesSectionData = {
  title: 'Zakres wykonywanych badań',
  subtitle:
    'Jako Podstawowa Stacja Kontroli Pojazdów posiadamy uprawnienia do badania następujących kategorii pojazdów:',
}

export const servicesData = [
  {
    id: 'osobowe-dostawcze',
    icon: 'fa-solid fa-car',
    title: 'Samochody Osobowe i Dostawcze',
    description:
      'Badania okresowe i techniczne pojazdów o dopuszczalnej masie całkowitej do 3.5 tony.',
  },
  {
    id: 'motocykle-motorowery',
    icon: 'fa-solid fa-motorcycle',
    title: 'Motocykle i Motorowery',
    description:
      'Kompleksowe sprawdzanie stanu technicznego jednośladów przed sezonem i do dowodu rejestracyjnego.',
  },
  {
    id: 'lpg-cng',
    icon: 'fa-solid fa-gas-pump',
    title: 'Pojazdy z Instalacją LPG / CNG',
    description:
      'Przeglądy aut z instalacją gazową z weryfikacją szczelności oraz dokumentacji zbiornika.',
  },
  {
    id: 'z-zagranicy',
    icon: 'fa-solid fa-plane-arrival',
    title: 'Pojazdy z Zagranicy',
    description:
      'Pierwsze badania techniczne w kraju dla pojazdów sprowadzonych z zagranicy.',
  },
  {
    id: 'haki-holownicze',
    icon: 'fa-solid fa-trailer',
    title: 'Badania Haków Holowniczych',
    description:
      'Badania dodatkowe po montażu haka holowniczego w celu uzyskania wpisu w wydziale komunikacji.',
  },
  {
    id: 'powypadkowe-skierowania',
    icon: 'fa-solid fa-triangle-exclamation',
    title: 'Badania Powypadkowe / Skierowania',
    description:
      'Przeglądy pojazdów po kolizjach lub skierowanych przez organy kontroli ruchu drogowego (Policję/ITD).',
  },
]

export const gallerySlides = [
  {
    id: 'skp-slide-1',
    src: `${BASE_URL}assets/images/skp_1.webp`,
    alt: 'Ścieżka diagnostyczna SKP MOTO CENTRUM 1',
  },
  {
    id: 'skp-slide-2',
    src: `${BASE_URL}assets/images/skp_2.webp`,
    alt: 'Ścieżka diagnostyczna SKP MOTO CENTRUM 2',
  },
  {
    id: 'skp-slide-3',
    src: `${BASE_URL}assets/images/skp_3.webp`,
    alt: 'Ścieżka diagnostyczna SKP MOTO CENTRUM 3',
  },
]

export const pricingData = {
  title: 'Urzędowy Cennik Badań',
  description:
    'Opłaty za badania techniczne pojazdów są regulowane odgórnie przez rozporządzenie Ministra Infrastruktury. Cennik jest ujednolicony i obowiązuje w identycznej kwocie na wszystkich stacjach kontroli w Polsce.',
  pdfUrl: 'https://mc.radom.pl/cennik_skp.pdf',
  buttonLabel: 'Pobierz urzędowy cennik (PDF)',
}

export const checklistSectionData = {
  title: 'Checklista przed przeglądem',
  subtitle:
    'Sprawdź, czy masz wszystko gotowe przed przyjazdem na naszą stację diagnostyczną.',
}

export const checklistItems = [
  {
    id: 'dowod-rejestracyjny',
    title: 'Dowód rejestracyjny pojazdu',
    description:
      'Zabierz ze sobą aktualny dowód rejestracyjny lub pozwolenie czasowe z czytelnym numerem VIN.',
    category: 'Dokumenty',
    onlyLpg: false,
  },
  {
    id: 'decyzja-tdt-lpg',
    title: 'Aktualna decyzja TDT / świadectwo legalizacji zbiornika LPG',
    description:
      'Wymagany dokument potwierdzający ważność i dopuszczenie zbiornika gazowego do eksploatacji.',
    category: 'Dokumenty LPG',
    onlyLpg: true,
  },
  {
    id: 'oswietlenie-zewnetrzne',
    title: 'Sprawne oświetlenie zewnętrzne',
    description:
      'Światła mijania, drogowe, stopu, kierunkowskazy i podświetlenie tablicy rejestracyjnej.',
    category: 'Bezpieczeństwo',
    onlyLpg: false,
  },
  {
    id: 'stan-opon',
    title: 'Stan opon i głębokość bieżnika',
    description:
      'Min. 1,6 mm głębokości bieżnika oraz brak pęknięć, wybrzuszeń i uszkodzeń bocznych.',
    category: 'Bezpieczeństwo',
    onlyLpg: false,
  },
  {
    id: 'obowiazkowe-wyposazenie',
    title: 'Obowiązkowe wyposażenie',
    description:
      'Sprawna gaśnica samochodowa oraz homologowany trójkąt ostrzegawczy.',
    category: 'Wyposażenie',
    onlyLpg: false,
  },
  {
    id: 'szyby-wycieraczki',
    title: 'Szyby, wycieraczki i spryskiwacze',
    description:
      'Brak pęknięć w polu widzenia kierowcy oraz sprawne pióra wycieraczek i spryskiwacze.',
    category: 'Widoczność',
    onlyLpg: false,
  },
  {
    id: 'tablice-i-wycieki',
    title: 'Czytelne tablice rejestracyjne i brak widocznych wycieków płynów',
    description:
      'Czyste, nieuszkodzone tablice rejestracyjne oraz brak wycieków oleju i płynów eksploatacyjnych.',
    category: 'Stan ogólny',
    onlyLpg: false,
  },
]

export const faqSectionData = {
  title: 'Często Zadawane Pytania (FAQ)',
}

export const faqData = [
  {
    id: 'faq-documents',
    question: 'Co muszę ze sobą zabrać na badanie techniczne?',
    answer:
      'Na przegląd rejestracyjny należy zabrać Dowód Rejestracyjny pojazdu. W przypadku pojazdów z instalacją gazową (LPG) wymagane jest również aktualne świadectwo legalizacji zbiornika (tzw. decyzja TDT).',
  },
  {
    id: 'faq-duration',
    question: 'Ile trwa badanie techniczne samochodu?',
    answer:
      'Standardowe badanie okresowe samochodu osobowego trwa około 15–20 minut. W tym czasie diagnosta weryfikuje stan zawieszenia, układu hamulcowego, kierowniczego, oświetlenia, spalin oraz spód pojazdu.',
  },
  {
    id: 'faq-appointment',
    question: 'Czy muszę wcześniej rezerwować termin wizyty?',
    answer:
      'Nie ma konieczności wcześniejszego umawiania się – obsługujemy kierowców na bieżąco. Jeśli jednak zależy Ci na konkretnej godzinie, możesz skorzystać z naszego formularza kontaktowego lub zadzwonić.',
  },
  {
    id: 'faq-negative-result',
    question: 'Co się stanie, jeśli samochód nie przejdzie przeglądu?',
    answer:
      'W przypadku wykrycia usterek stwarzających zagrożenie, diagnosta wydaje zaświadczenie z wynikiem negatywnym. Właściciel ma 14 dni na usunięcie usterek i powrót na stację w celu ponownego sprawdzenia wyłącznie naprawionych elementów.',
  },
]

export const footerData = {
  brand: {
    title: 'MOTO CENTRUM SKP',
    description:
      'Podstawowa Stacja Kontroli Pojazdów WRA/046/P w Milejowicach. Rzetelność, profesjonalizm i certyfikowany sprzęt diagnostyczny.',
  },
  quickLinksTitle: 'Szybkie linki',
  quickLinks: [
    { href: '#o-nas', label: 'O nas' },
    { href: '#uslugi', label: 'Zakres badań' },
    { href: '#cennik', label: 'Cennik urzędowy' },
    { href: '#checklista', label: 'Checklista' },
    { href: '#faq', label: 'Najczęstsze pytania' },
    { href: '#kontakt', label: 'Kontakt' },
  ],
  workshop: {
    title: 'Usługi Warsztatowe',
    description: 'Szukasz mechaniki, serwisu opon lub pomocy drogowej?',
    linkHref: 'https://mc.radom.pl',
    linkLabel: 'Odwiedź serwis główny mc.radom.pl',
  },
  contact: {
    title: 'Dane Kontaktowe',
    items: [
      {
        id: 'footer-address',
        icon: 'fa-solid fa-location-dot',
        text: 'ul. Radomska 74, 26-652 Milejowice',
      },
      {
        id: 'footer-phone',
        icon: 'fa-solid fa-phone',
        text: '661 969 623 (Diagnosta SKP)',
      },
      {
        id: 'footer-email',
        icon: 'fa-solid fa-envelope',
        text: 'motocentrum4@wp.pl',
      },
    ],
  },
  copyright:
    '© 2026 MOTO CENTRUM Stacja Kontroli Pojazdów. Wszelkie prawa zastrzeżone.',
}

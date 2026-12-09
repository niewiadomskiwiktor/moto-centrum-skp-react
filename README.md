# Podstawowa Stacja Kontroli Pojazdów MOTO CENTRUM Milejowice (`WRA/046/P`)

Migracja statycznej strony internetowej Podstawowej Stacji Kontroli Pojazdów **MOTO CENTRUM Milejowice (`WRA/046/P`)** do aplikacji **React** (JSX, komponenty, `props`, `useState`) z automatycznym budowaniem i wdrażaniem na **GitHub Pages** przez **GitHub Actions**.

## Linki

- **Repozytorium:** https://github.com/niewiadomskiwiktor/moto-centrum-skp-react
- **Wersja live (GitHub Pages):** https://niewiadomskiwiktor.github.io/moto-centrum-skp-react/

## Funkcjonalności

- Podział aplikacji na komponenty React z przekazywaniem danych przez `props` i wydzieloną warstwą danych.
- **Interaktywna checklista przed przeglądem technicznym** — nowa funkcja w oparciu o `useState`, z przełącznikiem LPG/CNG, paskiem postępu i przyciskiem resetu.
- **Zmigrowane funkcje:** przełącznik motywu jasny/ciemny (`localStorage`), menu mobilne (hamburger), akordeon FAQ, karuzela zdjęć z autoplayem, walidacja formularza kontaktowego i przycisk powrotu na górę.
- Pełna responsywność (RWD: desktop `1366px` i mobile `375–390px`).

## Technologie

- React, JSX, JavaScript (ES6+)
- HTML5, CSS3
- Node.js, npm, Vite
- Git, GitHub, GitHub Actions, GitHub Pages

## Uruchomienie lokalne

```bash
git clone https://github.com/niewiadomskiwiktor/moto-centrum-skp-react.git
cd moto-centrum-skp-react
npm install
npm run dev    # serwer deweloperski
npm run build  # budowanie wersji produkcyjnej
```

## Autor

Wiktor Niewiadomski

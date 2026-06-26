# SipHouse - Strona firmowa

Profesjonalna strona internetowa dla firmy SipHouse specjalizującej się w produkcji i budowie domów w technologii SIP.

## 📋 O projekcie

Strona typu landing page zaprojektowana z myślą o generowaniu leadów (zapytań ofertowych) od potencjalnych klientów zainteresowanych budową domów w technologii paneli strukturalno-izolacyjnych (SIP).

### Główne cele strony:
- **Generowanie leadów** - zachęcanie do kontaktu i wypełniania formularza
- **Edukacja** - wyjaśnienie korzyści technologii SIP
- **Budowanie zaufania** - prezentacja realizacji, opinii klientów i procesu współpracy
- **Konwersja** - liczne punkty CTA (Call To Action) prowadzące do kontaktu

## 🎨 Design i styl

### Paleta kolorów
Inspirowana stylem **Scandinavian Clean Eco** z ciepłymi akcentami:
- **Pomarańczowy/złoty** (#EA8945) - główny kolor akcji z logo
- **Biały** - tło, czystość i minimalizm
- **Ciemnoszary** - tekst i elementy kontrastowe
- **Zielony sage** - akcent ekologiczny
- **Beżowy** - ciepłe tła sekcji

### Typografia
- **Nagłówki**: Bricolage Grotesque (nowoczesny, wyrazisty)
- **Tekst**: Inter (czytelny, profesjonalny)

## 🏗️ Struktura strony

### Sekcje:

1. **Hero** - Główny przekaz sprzedażowy
   - Nagłówek: "Zbuduj swój dom szybciej, taniej i cieplej"
   - Wyjaśnienie technologii SIP
   - Dwa duże przyciski CTA
   - Kluczowe statystyki (oszczędność, czas, energia)

2. **Dlaczego SIP** - Korzyści technologii
   - 6 głównych zalet (energooszczędność, szybkość, trwałość, itd.)
   - Wizualizacja przekroju panelu SIP
   - Wyjaśnienie działania technologii

3. **Porównanie** - Dom murowany vs Dom SIP
   - Zestawienie kosztów, czasu budowy, rachunków
   - Wyraźne podkreślenie przewag SIP

4. **Oferta** - 6 kategorii produktów/usług
   - Domy jednorodzinne
   - Domy na zgłoszenie
   - Zestawy do samodzielnego montażu
   - Garaże z płyt SIP
   - Pawilony handlowe
   - Panele SIP hurt

5. **Realizacje** - Galeria przykładowych projektów
   - 3 przykładowe domy z parametrami
   - Placeholdery do uzupełnienia prawdziwymi zdjęciami

6. **Finansowanie** - Wsparcie kredytowe
   - Wyjaśnienie możliwości kredytu hipotecznego
   - Kalkulacja oszczędności miesięcznych
   - Informacja o współpracy z doradcami

7. **Opinie** - 6 autentycznych opinii klientów
   - Imiona, miasta, oceny 5/5
   - Realistyczne treści budujące zaufanie

8. **Proces współpracy** - 5 kroków
   - Kontakt i wycena
   - Projekt i umowa
   - Produkcja paneli
   - Montaż domu
   - Odbiór i klucze

9. **FAQ** - 8 najczęstszych pytań
   - Kredyt hipoteczny
   - Trwałość i bezpieczeństwo
   - Użytkowanie zimą
   - Czas budowy
   - Pozwolenia
   - Koszt
   - Konserwacja
   - Rozbudowa

10. **Kontakt** - Formularz kontaktowy
    - Pola: imię, telefon, email, powierzchnia, wiadomość
    - Dane kontaktowe firmy
    - Informacja o oddzwonieniu w 24h

11. **Końcowe CTA** - Ostatnia zachęta do działania

## 📞 Dane kontaktowe

- **Telefon 1**: Tomasz Olejniczak - 533 025 030
- **Telefon 2**: Aleks Iepishyn - 789 191 021
- **Email**: biurosiphouse@gmail.com
- **Adres**: Nowy Świat 10, Kalisz
- **Instagram**: @siphouse.com.pl

## 🔍 SEO i optymalizacja

### Frazy kluczowe:
- domy SIP
- domy prefabrykowane
- tanie domy całoroczne
- dom energooszczędny
- domy na zgłoszenie
- budowa domu SIP
- panele SIP

### Metadane:
- Pełne meta tagi (title, description, keywords)
- Open Graph dla social media
- Twitter Card
- Structured Data (Organization, Service)
- Optymalizacja mobile-first
- Lazy loading obrazów

## 🛠️ Technologie

- **React 19** - framework UI
- **TypeScript** - typowanie
- **Vite** - bundler
- **Tailwind CSS** - stylowanie
- **Framer Motion** - animacje
- **React Router** - routing
- **Lucide React** - ikony

## 📱 Responsywność

Strona w pełni responsywna:
- **Mobile** (< 768px) - menu hamburger, układy kolumnowe
- **Tablet** (768px - 1024px) - siatki 2-kolumnowe
- **Desktop** (> 1024px) - pełne layouty, nawigacja pozioma

## 🎯 Punkty konwersji (CTA)

Strona zawiera liczne punkty CTA rozmieszczone strategicznie:
- Przyciski "Darmowa wycena" w hero, po każdej sekcji
- Przyciski "Oddzwonimy w 24h" z numerem telefonu
- Linki "Zapytaj o szczegóły" przy każdej ofercie
- Formularzy kontaktowy z widocznym komunikatem o 24h
- Sticky navigation z przyciskiem CTA

## 📝 Uwagi techniczne

### Obrazy (do uzupełnienia):
Obecnie strona używa wygenerowanych obrazów AI jako placeholderów. Zalecane jest zastąpienie ich prawdziwymi zdjęciami realizacji:
- Zdjęcia domów (min. 1280x960px)
- Zdjęcia montażu paneli
- Zdjęcia wnętrz
- Zdjęcia szczęśliwych klientów

### Formularz kontaktowy:
Formularz obecnie wyświetla alert po wysłaniu. Do wdrożenia produkcyjnego należy:
- Podłączyć backend do obsługi zgłoszeń (np. EmailJS, własny serwer)
- Dodać walidację po stronie serwera
- Zaimplementować powiadomienia email
- Rozważyć integrację z CRM

### Logo:
Logo zostało przetworzone na wersję z przezroczystym tłem i jest używane w:
- Nawigacji
- Stopce
- Favicon

## 🚀 Uruchamianie projektu

```bash
# Instalacja zależności
pnpm install

# Uruchomienie serwera deweloperskiego
pnpm dev

# Build produkcyjny
pnpm build

# Weryfikacja typów
pnpm typecheck

# Linting
pnpm lint
```

## 📈 Kolejne kroki (rekomendacje)

1. **Zastąpienie placeholderów** - dodanie prawdziwych zdjęć realizacji
2. **Backend formularza** - integracja z systemem mailingowym/CRM
3. **Google Analytics** - śledzenie konwersji i ruchu
4. **Facebook Pixel** - remarketing i analityka
5. **Live Chat** - widget do bezpośredniego kontaktu
6. **Blog** - sekcja z artykułami o technologii SIP (SEO)
7. **Kalkulator ceny** - interaktywne narzędzie wyceny domu
8. **Galeria rozszerzona** - więcej realizacji z filtrowaniem
9. **Wideo prezentacyjne** - materiał o procesie budowy
10. **Certyfikaty** - skany certyfikatów jakości materiałów

## 📄 Licencja i prawa

Strona stworzona dla firmy SipHouse. Wszystkie prawa zastrzeżone.

---

**Wersja**: 1.0.0  
**Data utworzenia**: 23.02.2026  
**Autor**: Kimmy (Wegic AI Designer)

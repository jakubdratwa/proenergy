# ProEnergy - System Zarządzania Umowami i Prowizjami

## 📋 Opis projektu

ProEnergy to kompleksowa aplikacja webowa do zarządzania spotkaniami biznesowymi, umowami i prowizjami. System umożliwia planowanie działań sprzedażowych, śledzenie umów oraz automatyczne obliczanie prowizji na podstawie indywidualnego procentu użytkownika.

## 🚀 Funkcjonalności

### 1. System Autoryzacji
- **Rejestracja użytkownika:**
  - Imię i nazwisko
  - Email
  - Hasło (minimum 6 znaków)
  - Procent prowizji (1-100%)
- **Logowanie:**
  - Email i hasło
  - Automatyczne przywracanie sesji
- **Zarządzanie sesją:**
  - Dane przechowywane lokalnie w localStorage
  - Bezpieczne wylogowanie

### 2. Kalkulator Spotkań Biznesowych
Narzędzie do planowania działań sprzedażowych:
- **Wejście:**
  - Cel zarobkowy na miesiąc (PLN)
  - Liczba cykli do przepracowania
- **Wyjście:**
  - Liczba umów potrzebnych do osiągnięcia celu
  - Całkowita liczba spotkań do umówienia
  - Dzienna liczba spotkań

**Algorytm:**
```
Umowy = ZAOKRĄGLIJ_W_GÓRĘ(Cel / 7000)
Całkowite_spotkania = Umowy × 12
Dzienne_spotkania = ZAOKRĄGLIJ_W_GÓRĘ(Całkowite_spotkania / Cykle)
```

### 3. Zarządzanie Umowami

#### 3.1 Umowy w procesie
- **Dodawanie umowy:**
  - Imię i nazwisko klienta
  - Wygenerowana marża (PLN)
  - Automatyczne obliczanie prowizji: `Prowizja = Marża × (Procent_użytkownika / 100)`
- **Wyświetlanie:**
  - Lista wszystkich umów w procesie
  - Twoja prowizja dla każdej umowy
  - **Suma potencjalnej kwoty do wypłaty** (pomarańczowy kolor)
- **Akcje:**
  - ✓ Klient sfinalizowany - przenosi umowę do "Umowy do wypłacenia"
  - 🗑️ Usuń - z potwierdzeniem "Na pewno chcesz usunąć?"

#### 3.2 Umowy do wypłacenia
- Lista sfinalizowanych umów
- Prowizja wyświetlana na zielono
- Możliwość cofnięcia finalizacji
- Opcja usunięcia umowy

### 4. Moja Prowizja
- **Główny wyświetlacz:**
  - Suma prowizji ze wszystkich sfinalizowanych umów (zielony kolor)
  - Duża, czytelna cyfra (48px na desktop)
- **Lista sfinalizowanych umów:**
  - Imię i nazwisko klienta
  - Twoja prowizja

### 5. Twój Procent
- **Wyświetlanie:**
  - Aktualny procent prowizji (duży wyświetlacz 72px)
  - Gradient w kolorach firmowych
- **Edycja:**
  - Formularz do aktualizacji procentu
  - Walidacja: wartość 1-100%
  - Potwierdzenie zmiany
- **Informacja:**
  - Wyjaśnienie zastosowania procentu

### 6. Powiadomienia i UX
- **Toast gratulacyjny (3 sekundy):**
  - Ikona pucharu 🏆
  - "Gratulacje! Do wypłaty masz X zł"
  - Półprzezroczyste tło (overlay)
- **Animacje:**
  - Płynne przejścia między zakładkami
  - Animowane liczniki w kalkulatorze
  - Efekty hover na przyciskach i kartach
- **Walidacja formularzy:**
  - Sprawdzanie poprawności danych w czasie rzeczywistym
  - Komunikaty błędów
  - Zapobieganie wprowadzaniu nieprawidłowych wartości

## 🎨 Design i Interfejs

### Kolory
- **Główny gradient:** #667eea → #764ba2 (fioletowy)
- **Sukces/Prowizja:** #48bb78 (zielony)
- **Ostrzeżenie/Potencjał:** #f59e0b (pomarańczowy)
- **Błąd:** #fc8181 (czerwony)
- **Tła:** Białe z cieniami

### Responsywność
- **Desktop:** Pełna funkcjonalność, 4 zakładki w rzędzie
- **Tablet:** Grid 2×2 dla zakładek głównych
- **Mobile:** Optymalizowane przyciski i layout, dostosowane czcionki

### Animacje
- Fade-in dla nowych elementów
- Slide-in dla wyników kalkulatora
- Toast z efektem scale
- Smooth scroll

## 📊 Struktura Danych

### Użytkownik (localStorage: 'users')
```javascript
{
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  percent: number (1-100)
}
```

### Umowa (localStorage: 'contracts_{email}')
```javascript
{
  id: number (timestamp),
  clientName: string,
  margin: number,
  commission: number,
  finalized: boolean,
  dateAdded: string (ISO)
}
```

### Sesja (localStorage: 'currentUser')
```javascript
email: string
```

## 🛠️ Technologie

- **HTML5** - Struktura semantyczna
- **CSS3** - Stylizacja, animacje, responsywność
- **JavaScript (ES6+)** - Logika aplikacji
- **LocalStorage API** - Przechowywanie danych

## 📁 Struktura Plików

```
proenergy/
├── index.html          # Główny plik HTML
├── style.css           # Wszystkie style CSS
├── script.js           # Logika aplikacji
└── README.md           # Dokumentacja
```

## 🚀 Instalacja i Uruchomienie

1. Sklonuj repozytorium:
```bash
git clone https://github.com/[username]/proenergy.git
cd proenergy
```

2. Otwórz `index.html` w przeglądarce:
```bash
open index.html
# lub
start index.html
# lub po prostu kliknij dwukrotnie na plik
```

Aplikacja nie wymaga instalacji serwera - działa bezpośrednio w przeglądarce!

## 📖 Instrukcja Użytkowania

### Pierwsze kroki
1. **Rejestracja:**
   - Otwórz aplikację
   - Kliknij "Zarejestruj się"
   - Wypełnij formularz (imię, nazwisko, email, hasło, procent)
   - Po rejestracji zostaniesz automatycznie zalogowany

2. **Ustawienie procentu:**
   - Po zalogowaniu przejdź do zakładki "Twój procent"
   - Ustaw swój procent prowizji (np. 70%)
   - Możesz go zmienić w każdej chwili

### Praca z aplikacją

#### Planowanie spotkań (Kalkulator)
1. Wpisz cel zarobkowy (np. 21,000 zł)
2. Podaj liczbę cykli (np. 6)
3. Kliknij "Oblicz"
4. Zobacz szczegółowy plan działania

#### Dodawanie umów
1. Przejdź do "Moje umowy"
2. Zakładka "Umowy w procesie"
3. Kliknij "➕ Dodaj spisaną umowę"
4. Wypełnij dane klienta i marżę
5. Prowizja zostanie automatycznie obliczona

#### Finalizacja umowy
1. W liście umów kliknij "✓ Klient sfinalizowany"
2. Zobacz toast z gratulacjami
3. Umowa przeniesie się do "Umowy do wypłacenia"
4. Prowizja zostanie dodana do "Moja prowizja"

#### Sprawdzanie prowizji
1. Przejdź do "Moja prowizja"
2. Zobacz sumę wszystkich sfinalizowanych prowizji
3. Przeglądaj listę sfinalizowanych umów

## 🔐 Bezpieczeństwo

⚠️ **Ważne:** Aplikacja używa localStorage do przechowywania danych. Jest to rozwiązanie odpowiednie dla demonstracji i użytku lokalnego, ale NIE zalecane dla produkcji z wrażliwymi danymi.

Dla wersji produkcyjnej zalecane jest:
- Backend API z bazą danych
- Szyfrowanie haseł (bcrypt/hash)
- JWT lub sesje serwerowe
- HTTPS
- Walidacja po stronie serwera

## 🐛 Znane ograniczenia

- Dane przechowywane lokalnie - nie synchronizują się między urządzeniami
- Brak backupu danych
- Hasła przechowywane w czystym tekście (localStorage)
- Brak limitu liczby umów/użytkowników

## 🔄 Migracja danych

Aplikacja automatycznie migruje stare dane:
- Użytkownicy bez procentu dostają powiadomienie
- Stare umowy bez prowizji są przeliczane przy pierwszym załadowaniu

## 📝 Historia zmian

### Wersja 1.0 (2025-12-10)
- ✅ System rejestracji i logowania
- ✅ Kalkulator spotkań biznesowych
- ✅ Zarządzanie umowami (dodawanie, finalizacja, usuwanie)
- ✅ System procentowy prowizji
- ✅ Automatyczne obliczanie prowizji
- ✅ Zakładka "Twój procent" z edycją
- ✅ Toast gratulacyjny przy finalizacji
- ✅ Responsywny design
- ✅ Animacje i efekty UX
- ✅ Walidacja formularzy

## 👨‍💻 Autor

Projekt stworzony dla ProEnergy

## 📄 Licencja

Wszystkie prawa zastrzeżone © 2025 ProEnergy

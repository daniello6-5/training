# Trening — wersja przeglądarkowa

Dziennik treningowy działający w przeglądarce (telefon i komputer), także bez internetu.
To ta sama aplikacja co wersja na Androida: plany, serie, superserie, minutnik przerwy,
historia, wykresy postępu, import planu z Excela (.xlsx).

## Zawartość folderu

| Plik | Do czego |
|---|---|
| `index.html` | cała aplikacja |
| `manifest.webmanifest` | nazwa i ikona przy „Dodaj do ekranu głównego” |
| `sw.js` | działanie bez internetu (np. na siłowni bez zasięgu) |
| `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | ikony |
| `.gitignore` | blokuje przypadkowe wrzucenie danych (`.json`, `.xlsx`) |

## Bezpieczeństwo — przeczytaj najpierw

- Na darmowym GitHubie **strona i repozytorium są publiczne**.
- **Twoje dane nie trafiają na GitHub.** Plany i treningi zapisują się tylko w przeglądarce
  na Twoim telefonie. Ktoś, kto wejdzie pod ten adres, zobaczy pustą aplikację.
- **Nie wrzucaj** do repozytorium plików z danymi: `Daniel.xlsx`, kopii `trening-kopia-*.json`.
  `.gitignore` je blokuje, ale przy wgrywaniu przez stronę GitHuba pilnuj tego sam.

---

## Krok 1. Załóż repozytorium

1. Zaloguj się na <https://github.com> (albo załóż darmowe konto).
2. Kliknij **+** (prawy górny róg) → **New repository**.
3. **Repository name:** np. `trening` (to będzie część adresu).
4. Zaznacz **Public** (darmowe GitHub Pages wymaga publicznego repozytorium).
5. Kliknij **Create repository**.

## Krok 2. Wgraj pliki

### Sposób A — przez przeglądarkę (najprostszy)

1. Na stronie nowego repozytorium kliknij link **uploading an existing file**
   (albo **Add file → Upload files**).
2. Przeciągnij **wszystkie pliki z tego folderu** (razem z `README.md` — GitHub pokaże go jako opis repozytorium).
   - `.gitignore` jest ukryty w systemie; jeśli go nie widzisz, pomiń go — przy wgrywaniu
     przez przeglądarkę i tak sam decydujesz, co wgrywasz.
3. Na dole kliknij **Commit changes**.

### Sposób B — z terminala (git)

W tym folderze (`github-pages`):

```bash
git init -b main
git add .
git commit -m "Trening - wersja przeglądarkowa"
git remote add origin https://github.com/TWOJ_LOGIN/trening.git
git push -u origin main
```

(`TWOJ_LOGIN` zamień na swój login z GitHuba. Przy `push` GitHub poprosi o zalogowanie —
zamiast hasła używa się tokenu: *Settings → Developer settings → Personal access tokens*.)

## Krok 3. Włącz GitHub Pages

1. W repozytorium: **Settings** → w menu po lewej **Pages**.
2. **Source:** `Deploy from a branch`.
3. **Branch:** `main`, folder `/ (root)` → **Save**.
4. Po 1–2 minutach odśwież tę stronę — pojawi się adres:
   **`https://TWOJ_LOGIN.github.io/trening/`**

Otwórz go w przeglądarce i sprawdź, czy aplikacja działa.

## Krok 4. Zainstaluj na telefonie

**iPhone (musi być Safari):**
1. Otwórz adres w **Safari**.
2. Przycisk **Udostępnij** (kwadrat ze strzałką) → **Do ekranu początkowego** → **Dodaj**.
3. Uruchamiaj aplikację **zawsze z ikony** — dane z ikony i z Safari to osobne „szuflady”.

**Android (Chrome):**
1. Otwórz adres w **Chrome**.
2. Menu **⋮** → **Dodaj do ekranu głównego** (lub **Zainstaluj aplikację**).
3. Uruchamiaj z ikony.

Po pierwszym otwarciu aplikacja działa też **bez internetu**.

## Krok 5. Przenieś dane z aplikacji na Androida (opcjonalnie)

1. W aplikacji APK: zakładka **Postęp** → **⋮** → **Eksportuj dane (kopia)** →
   wyślij sobie tekst (np. do notatek / e-mailem) i skopiuj go.
2. W wersji przeglądarkowej: **Postęp** → **⋮** → **Importuj dane** → wklej tekst → **Importuj**.

Działa też w drugą stronę (kopia z przeglądarki → APK).

---

## Kopie zapasowe — ważne

Dane siedzą tylko w pamięci przeglądarki na danym urządzeniu. Znikną, jeśli:
- wyczyścisz dane przeglądarki / strony,
- odinstalujesz ikonę z ekranu (na iPhonie),
- zmienisz telefon.

Dlatego **co jakiś czas** (np. raz w tygodniu): **Postęp → ⋮ → Zapisz kopię do pliku (.json)**
i wrzuć ten plik na **Google Drive** (nie na GitHuba!). Odtworzenie: **Importuj dane → Wybierz plik…**

Każde urządzenie (telefon, komputer) ma swoje osobne dane — nie synchronizują się same.

## Aktualizacja aplikacji

1. Podmień `index.html` w repozytorium (Sposób A: **Add file → Upload files**; Sposób B: `git add`, `commit`, `push`).
2. W `sw.js` zmień numer wersji: `const CACHE = 'trening-v1';` → `'trening-v2'` (i tak dalej przy każdej aktualizacji).
3. Na telefonie zamknij i otwórz aplikację (czasem dwa razy) — pobierze nową wersję.
   Twoje dane zostają nietknięte.

## Znane ograniczenia

- Sygnał końca przerwy działa, gdy aplikacja jest na ekranie. Przy zablokowanym telefonie
  (szczególnie iPhone) dźwięk może nie zadziałać — wtedy po odblokowaniu pasek pokaże „Koniec przerwy”.
- Ekran nie gaśnie podczas treningu (jeśli przeglądarka to obsługuje — Chrome i nowe Safari tak).

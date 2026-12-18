# Autofixer Garaż — ekran główny kierowcy

Zadanie praktyczne na stanowisko **Fullstack Software Engineer (AI-native)** w Autofixer.

Pomysł: nowy produkt Autofixera dla kierowcy nie powinien być kolejnym sklepem z częściami. Powinien być **garażem, który mówi kierowcy, co się dzieje z jego autem i co z tym zrobić** — a części i asystent AI są pod ręką dokładnie wtedy, gdy są potrzebne.

Zakres: poniżej 2 h pracy merytorycznej nad aplikacją (commity z datami 15–18.12.2026); recenzje Kimi K3.1 Pro i Muse Ember 1.1, test na emulatorze oraz rozbudowa eksportu AI to domknięcie z 22.12.2026.

| Ekran główny | Plan opieki | Asystent (drawer) |
| --- | --- | --- |
| ![Ekran główny](docs/screenshots/home.png) | ![Plan opieki](docs/screenshots/plan.png) | ![Asystent](docs/screenshots/assistant.png) |

## Demo

- Nagranie ekranu z emulatora Androida (Pixel 7, Android 15, Expo Go 58.0.7; 41,7 s): [`docs/demo.mp4`](docs/demo.mp4)
- Zapis sesji z AI: podsumowanie [`docs/AI_SESSION.md`](docs/AI_SESSION.md), oczyszczony, wyselekcjonowany eksport rozmowy [`docs/ai-session.html`](docs/ai-session.html) i [`docs/ai-session-export.json`](docs/ai-session-export.json)
- Workflow z AI w skrócie: sekcja [„Praca z AI”](#praca-z-ai)

## Co pokazuję na ekranie głównym i dlaczego (3–5 zdań)

Na pierwszym ekranie kierowca widzi **swoje auto i jego formę (84/100)**, a nie katalog części. Pod kartą auta jest **jedna rzecz wymagająca uwagi** (klocki hamulcowe) z konkretnym następnym krokiem, a pod nią **Plan opieki** z pozostałymi sprawami: olejem, polisą OC i przeglądem. Chciałem, żeby w trzy sekundy dało się zobaczyć, co wymaga uwagi i co warto zrobić, a szczegóły były o jedno dotknięcie dalej. Przycisk **„Zapytaj asystenta”** otwiera drawer z losową wskazówką, zdjęciem i prognozą wydatków — asystent ma dawać konkret, a nie pustą rozmowę. Ekran reaguje na dane: odhaczenie sprawy podnosi formę, zmienia kartę uwagi i kolejność planu, a po odhaczeniu wszystkiego przechodzi w spokojny stan „Wszystko pod kontrolą”.

## Uruchomienie

Wymagania: Node.js 22+, npm oraz emulator iOS/Android albo telefon z aplikacją **Expo Go** (SDK 58).

```bash
npm install
npx expo start
```

Następnie:

- **Android**: wciśnij `a` w terminalu (działa z uruchomionym emulatorem Android Studio) albo zeskanuj kod QR w Expo Go. Testowane na emulatorze Android 15 (AVD Pixel 7) z Expo Go 58.0.7.
- **iOS**: wciśnij `i` (symulator Xcode na macOS) albo zeskanuj kod QR w Expo Go. Nie testowałem na macOS (brak hosta), ale używam wyłącznie modułów dostępnych w Expo Go.
- **Szybki podgląd w przeglądarce**: `npm run web` (ten sam interfejs w widoku mobilnym).

Bez backendu i logowania. Dane przykładowe są w plikach JSON, a stan (odhaczone sprawy) żyje tylko w pamięci aplikacji — po przeładowaniu wraca do wartości początkowych.

### Pozostałe komendy

```bash
npm test           # 14 testów logiki domenowej (Vitest)
npm run typecheck  # TypeScript, tryb strict
npm run web        # Expo Web (podgląd mobilny)
```

## Co jest w aplikacji

### Ekran główny

- **Karta auta** — Volkswagen Golf VII, tablica, przebieg i animowany wskaźnik formy (84/100) liczony z otwartych spraw w planie.
- **Karta uwagi** — wybiera najważniejszą otwartą sprawę na podstawie priorytetu i pokazuje: co się dzieje, ile zostało (km albo dni), pasek pozostałego „życia” i dwa działania: „Zapytaj asystenta” oraz „Zrobione”.
- **Plan opieki** — lista generowana z danych; dotknięcie wiersza oznacza sprawę jako zrobioną (lub przywraca ją), zmienia formę auta, przelicza kartę uwagi, przestawia wiersze i aktualizuje licznik. Po odhaczeniu wszystkiego karta uwagi zmienia się w zielony stan „Wszystko pod kontrolą”, a forma rośnie do 100.
- **Sticky CTA** — „Zapytaj asystenta” jest zawsze pod ręką; ma sprężysty press state i otwiera drawer.

### Drawer asystenta

- Otwiera się **sprężynie** od dołu (spring, damping 25), z przyciemnionym tłem i animowanym wejściem treści.
- Karta sprawy i dolny sticky przycisk **„Zapytaj asystenta”** otwierają ten sam panel, ale karta przekazuje kontekst: przy otwarciu z karty asystent preferuje wskazówkę pasującą do tej sprawy (np. olej → wskazówka o oleju); jeśli pasuje kilka, wybiera losowo, a gdy jedyna pasująca była już pokazana, losuje inną. Przycisk „Pokaż inną wskazówkę” losuje bez preferencji.
- Przy **każdym otwarciu** losuje inną wskazówkę niż poprzednio (`pickInsight` gwarantuje brak powtórki, dopóki są alternatywy). Przycisk „Pokaż inną wskazówkę” losuje kolejną i odtwarza animację wykresu.
- W środku: **tekst** (kategoria, tytuł, krótki konkret), **zdjęcie** z lokalnego bundla i **wykres słupkowy** prognozy wydatków na 6 miesięcy (animowane słupki, wyróżniony najdroższy miesiąc).
- **Zamknięcie gestem**: przeciągnięcie w dół z dowolnego miejsca panelu; skrót zamyka od razu, wolne przeciągnięcie poniżej progu wraca sprężyną. Działają też: przycisk X, tap w tło i przycisk Back na Androidzie.
- **Haptyka** (`expo-haptics`): średni impact przy otwarciu, lekki przy zamknięciu, `selection` przy losowaniu wskazówki, `success` przy odhaczeniu sprawy i miękki impact przy cofnięciu. Wywołania są bezpieczne, jeśli platforma nie ma wibracji (web / emulator).

### Ruch i detale

- Wejście ekranu: kaskadowe `FadeInDown` (nagłówek → powitanie → karta auta → karta uwagi → plan).
- Licznik formy (`AnimatedNumber`) i pierścień SVG animują się przy każdej zmianie stanu; pasek postępu w karcie uwagi rośnie od zera.
- Słupki wykresu wchodzą kaskadowo (`withDelay` + `withTiming`), a drawer można przerwać w połowie gestu.
- Webowy podgląd dostaje lekki „phone chrome” (pasek statusu i home indicator); na iOS/Android renderowany jest natywny pasek statusu i bezpieczne marginesy.
- Paleta: ciepły papier (`#F4F0E7`), grafit (`#121815`), sygnałowy pomarańcz (`#FF5A2A`) i limonka (`#D8F25A`); typografia Sora + DM Sans.

## Decyzje techniczne

- **Expo SDK 58 / React Native 0.88 / TypeScript strict** — zgodnie z wymaganiami; tylko moduły dostępne w Expo Go.
- **Dane oddzielone od widoku**: `src/data/*.json` → typy w `src/domain/types.ts` → czyste selektory w `src/domain/garage.ts` i `src/domain/insights.ts` → komponenty. Dzięki temu logikę (forma, terminy, sortowanie, losowanie) testuję bez renderowania UI.
- **Własny bottom sheet** na `react-native-gesture-handler` (nowe hookowe `usePanGesture`) i `react-native-reanimated` zamiast gotowej biblioteki — pełna kontrola nad sprężyną, progiem zamknięcia i wyglądem, bez dodatkowej warstwy.
- **Wykres i pierścień** na `react-native-svg` + Reanimated; bez ciężkich bibliotek wykresów.
- **Bez backendu**: stan odhaczeń w pamięci, dane w JSON. Świadomie nie dokładałem AsyncStorage, żeby nie komplikować zakresu; to pierwszy punkt w „Co bym zrobił dalej”.

## Struktura projektu

```text
App.tsx                      # fonty, GestureHandlerRootView, SafeAreaProvider
src/
  screens/GarageScreen.tsx   # stan ekranu, otwieranie drawera, kompozycja
  components/
    BrandHeader.tsx          # nagłówek z logo i avatarem
    HeroCarCard.tsx          # karta auta + dekoracyjne tło SVG
    HealthRing.tsx           # animowany pierścień formy (SVG)
    AnimatedNumber.tsx       # licznik po stronie UI
    SpotlightCard.tsx        # karta „wymaga uwagi” / „w planie” / spokojny stan
    CarePlanSection.tsx      # lista planu opieki z checkboxami
    StickyAssistantCTA.tsx   # dolny przycisk „Zapytaj asystenta”
    AssistantSheet.tsx       # drawer, gest, tło, nagłówek, stopka
    ForecastChart.tsx        # animowany wykres słupkowy
    PressableScale.tsx       # wspólny sprężysty press state
    WebChrome.tsx            # pasek statusu / home indicator tylko na web
  domain/
    types.ts                 # typy danych i modelu
    garage.ts                # forma, terminy, spotlight, sortowanie, copy
    insights.ts              # losowanie wskazówek bez powtórki
    __tests__/               # 14 testów Vitest
  data/
    garage.json              # przykładowe auto i plan opieki
    insights.json            # wskazówki i prognoza wydatków
    images.ts / index.ts     # mapowanie lokalnych zdjęć i eksport danych
  lib/haptics.ts             # bezpieczne wrappery expo-haptics
  theme/tokens.ts            # kolory, fonty, promienie, cienie
  theme/taskVisuals.ts       # ikony i kolory kategorii spraw
docs/
  PRODUCT.md                 # kontekst produktu: kierowca, zasady, non-goals
  DESIGN.md                  # tokeny, typografia, ruch, haptyka, dostępność, anti-slop
  DECYZJE.md                 # dziennik decyzji (ADR-lite)
  tasks/                     # protokół + plik zadania (status, plan, weryfikacja, co dalej)
  demo.mp4                   # natywne nagranie z emulatora Androida
  AI_SESSION.md              # podsumowanie sesji z AI
  ai-session.html / .json    # oczyszczony, wyselekcjonowany eksport: rozmowa, recenzje Kimi + Muse, log narzędzi
  screenshots/               # zrzuty użyte w README (natywne)
PROMPTS.md                   # prompt log: jak prowadziłem agenta, co odrzuciłem, co poprawiłem sam
AGENTS.md                    # instrukcje dla agenta: kolejność czytania, komendy, zasady, finish
```

## Weryfikacja

Co zostało sprawdzone:

- `npm test` — 14 testów, wszystkie przechodzą (forma, terminy km/daty, stan spokojny, sortowanie, losowanie bez powtórek).
- `npm run typecheck` — przechodzi bez błędów.
- `npx expo-doctor` — 20/20 sprawdzeń, brak uwag.
- `npx expo export --platform android` — bundel JS/Hermes dla Androida buduje się poprawnie (5,8 MB).
- **Emulator Android 15** (AVD Pixel 7, 1080×2400, Expo Go 58.0.7, Metro `exp://192.168.1.110:8081`): pełny scenariusz — ekran główny, „Zrobione” (84 → 92), scroll planu, odhaczenie polisy, otwarcie asystenta z karty oleju (wskazówka o oleju), shuffle, zamknięcie gestem, ponowne otwarcie z innej akcji, shuffle, zamknięcie X, odhaczenie oleju i przeglądu (98 → 100), powrót na górę w stanie „Wszystko pod kontrolą”. Nagranie `docs/demo.mp4` pochodzi z tego emulatora (41,7 s, 720×1600, H.264).
- Ręczne scenariusze w przeglądarce (Playwright, Chromium) na viewportach **390×844** i **375×667**: te same ścieżki stanu + brak błędów w konsoli.

Czego **nie** udało się sprawdzić w tym środowisku:

- **iOS** (symulator Xcode) — brak macOS w środowisku; kod używa wyłącznie modułów Expo Go i jest przygotowany pod `npx expo start`.
- **Haptyka na fizycznym telefonie** — wywołania `expo-haptics` działają w emulatorze bez błędu, ale wibracji nie da się poczuć na emulatorze. Warto przeklikać tę samą ścieżkę na telefonie z Expo Go.

## Pamięć projektu i workflow AI

Zamiast trzymać kontekst w czacie, projekt ma własną, wersjonowaną pamięć — tak samo jak moje większe repo (`docs/tasks`, `DECYZJE.md`, `AGENTS.md`):

- [`docs/tasks/2026-12-15-autofixer-garage.md`](docs/tasks/2026-12-15-autofixer-garage.md) — żywy plik zadania: cel, zakres, plan, decyzje, weryfikacja, ryzyka, „co dalej”. Protokół i szablon: [`docs/tasks/README.md`](docs/tasks/README.md), [`docs/tasks/TEMPLATE.md`](docs/tasks/TEMPLATE.md).
- [`docs/PRODUCT.md`](docs/PRODUCT.md) — dla kogo jest produkt, jakie pytania ma odpowiadać i czego świadomie nie robimy.
- [`docs/DESIGN.md`](docs/DESIGN.md) — tokeny, typografia, ruch, haptyka, dostępność i lista anti-slop, żeby agent nie wprowadzał przypadkowego stylu.
- [`docs/DECYZJE.md`](docs/DECYZJE.md) — dlaczego takie podejście i jakie alternatywy odrzucono.
- [`PROMPTS.md`](PROMPTS.md) — jak prowadziłem agenta, sekwencja promptów, co odrzuciłem i co napisałem/poprawiłem sam.
- [`AGENTS.md`](AGENTS.md) — kolejność czytania, komendy, zasady i finish (dowód z testów zamiast „gotowe”).
- [`docs/AI_SESSION.md`](docs/AI_SESSION.md) + [`docs/ai-session.html`](docs/ai-session.html) / [`docs/ai-session-export.json`](docs/ai-session-export.json) — skrót i oczyszczony, wyselekcjonowany eksport rozmowy oraz recenzji Kimi K3.1 Pro i Muse Ember 1.1.

## Praca z AI

Budowałem w **OpenCode** (agent `build`, model DeepSeek V4.1 Flash). Najpierw rozłożyłem zadanie na model danych, czyste selektory i komponenty, potem zbudowałem ekran i drawer, a na końcu sprawdzałem efekty w przeglądarce w dwóch rozmiarach telefonu oraz na emulatorze Androida i poprawiałem to, co agent zostawił „prawie dobrze”. Sam zdecydowałem o pomyśle i hierarchii ekranu, dobrałem paletę i typografię, zaprojektowałem przebieg stanów (84 → 92 → 100, karta uwagi → stan spokoju) i wymusiłem poprawki: kontrast paska statusu przy scrollu, procent zamiast powtórzonego „pozostało”, spójność komunikatu „świetna forma” przy wyniku 92, neutralny podpis zdjęcia zamiast „dopasowane do Golfa” (żeby nie sugerować, że zdjęcie stockowe przedstawia to auto) oraz układ drawera na ekranie 375×667. Po zbudowaniu wersji 1 poprosiłem o read-only recenzje **Kimi K3.1 Pro** i **Muse Ember 1.1**; obie zwróciły P0/P1/P2 i po poprawkach dały *APPROVE WITH MINOR NOTES*. W repo jest **oczyszczony, wyselekcjonowany eksport rozmowy** (wybrane prompty i odpowiedzi, pełne recenzje obu modeli oraz log aktywności narzędzi) — [`docs/ai-session.html`](docs/ai-session.html) i [`docs/ai-session-export.json`](docs/ai-session-export.json), a obok skrótowe [`docs/AI_SESSION.md`](docs/AI_SESSION.md). Surowy eksport zawiera reasoning i prywatne ustalenia organizacyjne, dlatego nie jest dołączony.

## Co bym zrobił dalej (gdybym miał więcej czasu)

1. **Trwałość stanu** — zapis odhaczonych spraw i „cofnij” w AsyncStorage; synchronizacja z backendem i historia zmian.
2. **Prawdziwy asystent** — streaming odpowiedzi, cytowanie źródeł (VIN, historia serwisowa, instrukcja), stany niepewności i błędu; obecnie wskazówki są losowane z lokalnego zestawu.
3. **Dostępność** — obsługa `Reduce Motion`, dynamiczna wielkość tekstu, pełny audit TalkBack/VoiceOver, większe cele dotykowe w planie.
4. **Testy E2E** — Maestro/Detox w CI, weryfikacja haptyki i wydajności na fizycznym telefonie (szczególnie słabszym Androidzie), analityka (PostHog) i eksperymenty.
5. **Produkt** — ekran „Porozmawiaj z asystentem”, dodawanie auta po VIN, przypomnienia push, tryb ciemny i wersja EN.

## Źródła zdjęć

Zdjęcia w `assets/images/` pochodzą z [Unsplash](https://unsplash.com/license) (licencja Unsplash, użycie ilustracyjne):

- `insight-workshop.jpg` — `photo-1625047509248-ec889cbff17f`
- `insight-oil.jpg` — `photo-1487754180451-c456f719a1fc`
- `insight-winter.jpg` — `photo-1517524008697-84bbe3c3fd98`
- `insight-road.jpg` — `photo-1449965408869-eaa3f722e40d`
- `insight-engine.jpg` — `photo-1486262715619-67b85e0b08d3`

Ikony: [Lucide](https://lucide.dev) (ISC). Fonty: Sora i DM Sans (SIL Open Font License).

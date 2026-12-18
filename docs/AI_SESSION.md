# Zredagowany zapis sesji z AI — OpenCode

> **Narzędzie:** OpenCode (agent `build`) · **Model:** DeepSeek V4.1 Flash (OpenCode Go)
> **Projekt:** `autofixer-garage` · **Data sesji:** 15–18.12.2026 (budowa), 22.12.2026 (recenzje, emulator, eksport)
>
> **To nie jest surowy eksport 1:1** — to zredagowany zapis sesji roboczej przygotowany do oddania razem z zadaniem. Usunąłem prywatne ustalenia organizacyjne, a bardzo długie wyniki narzędzi skróciłem do najważniejszych komend i rezultatów; pytanie zadania i przebieg pracy są zachowane. Zadanie przyszło jednym promptem — kolejne sekcje opisują pracę agenta w tej samej sesji, z podziałem na etapy. **Oczyszczony, wyselekcjonowany eksport rozmowy** (wybrane rzeczywiste prompty i odpowiedzi, pełne recenzje Kimi K3.1 Pro i Muse Ember 1.1, log narzędzi): [`ai-session.html`](ai-session.html) oraz [`ai-session-export.json`](ai-session-export.json). Poniżej skrótowe podsumowanie.

---

## 1. Prompt użytkownika (zadanie rekrutacyjne)

> Cześć Michał,
>
> dzięki za aplikację na stanowisko Fullstack Software Engineer (AI-native). Kolejny krok to krótkie zadanie praktyczne, maksymalnie 2 godziny. Odeślij je w ciągu 7 dni, odpowiadając na tę wiadomość. Autorów najlepszych rozwiązań zaprosimy na rozmowę.
>
> **ZADANIE**
>
> **O co chodzi**
> Chcemy zobaczyć, jak wyobrażasz sobie ekran główny produktu z oferty i jak go zbudujesz. Nie szukamy idealnej specyfikacji, tylko Twojego wyczucia smaku: co pokazujesz na pierwszym ekranie, jak to wygląda, jak się porusza i jak „czuje się” w dłoni.
>
> **Co zbudować**
> 1. Aplikacja
>    - React Native z Expo, TypeScript.
>    - Uruchamia się w emulatorze iOS albo Android (`npx expo start`).
>    - Bez backendu i logowania. Dane trzymasz lokalnie (np. plik JSON z danymi przykładowymi).
> 2. Ekran główny
>    - Twoja wizja: co kierowca widzi po otwarciu aplikacji.
>    - Trochę logiki, nie tylko statyczny obrazek, np. stan ekranu zależny od danych, karty albo lista generowane z danych, prosta interakcja, która coś zmienia na ekranie.
> 3. Przycisk i drawer
>    - Po kliknięciu przycisku wysuwa się drawer (panel od dołu albo z boku).
>    - W drawerze: losowy tekst (przy każdym otwarciu inny), obraz (dowolny) i element wykresu (np. linia, słupki, wskaźnik).
>    - Animacja: płynna, z wyczuciem (np. sprężyste otwieranie, zamykanie gestem, animowane pojawianie się elementów).
>    - Haptyka (np. expo-haptics): przy otwarciu, zamknięciu i tam, gdzie dodaje wrażenia.
>    Możesz użyć dowolnych bibliotek, np. react-native-reanimated, react-native-gesture-handler, @gorhom/bottom-sheet, expo-haptics, react-native-svg, @shopify/react-native-skia, victory-native.
>
> **Jak pracować**
> - Tak jak na co dzień: z agentami AI (Claude Code, Cursor, Codex albo inne). To jest oczekiwane, nie zakazane.
> - Maksymalnie 2 godziny. Lepiej mniej, a dopracowane, niż dużo i surowe.
> - Jeśli czegoś nie zdążysz, napisz w README, co byś zrobił(-a) dalej.
>
> **Co odesłać**
> - Link do repozytorium (GitHub albo inne).
> - README: jak uruchomić projekt w emulatorze.
> - Krótki opis decyzji (3–5 zdań): co pokazujesz na ekranie głównym i dlaczego.
> - Nagranie ekranu z emulatora (30–60 s): ekran główny i otwieranie drawera.
> - OBOWIĄZKOWO: zrzut sesji z narzędzia AI, w którym budowałeś(-aś) aplikację, z promptami i odpowiedziami.
> - Twój workflow z AI w kilku zdaniach: jakich narzędzi użyłeś(-aś), co sprawdziłeś(-aś) i poprawiłeś(-aś) sam(a).
>
> **Jak oceniamy**
> - Smak i detale: typografia, odstępy, kolory, hierarchia.
> - Ruch i haptyka: płynność, naturalne animacje, haptyka w sensownych momentach.
> - Pomysł na ekran główny: czy ma sens dla kierowcy.
> - Kod i logika: czytelna struktura, typy, dane oddzielone od widoku.
> - Workflow z AI: na podstawie zrzutu sesji.
> - Komunikacja: README, opis decyzji, nagranie.

---

## 2. Odpowiedź agenta — plan i pierwsze decyzje

**Agent:** Zanim napiszę kod, sprawdzam kontekst produktu i środowisko.

- `shell` — `pwd`, `git status`, `node --version`, `npm --version`, `which adb/emulator/xcrun` → Node 22.24, brak emulatora w kontenerze.
- `read` — `README.md` projektu, `app.json`; `webfetch` — strona produktu Autofixera i ogłoszenie o pracę (kontekst: marketplace części, nowy produkt „dać kierowcy niezależność”, stack RN/Expo/.NET/Postgres/LLM).
- Decyzja produktowa: **„Autofixer Garaż”** — ekran główny kierowcy, nie kolejny sklep. Priorytety: (1) stan auta i forma, (2) jedna rzecz wymagająca uwagi z następnym krokiem, (3) Plan opieki, (4) asystent z konkretną wskazówką + prognozą wydatków.
- Decyzja wizualna: ciepły papier `#F4F0E7`, grafit `#121815`, sygnałowy pomarańcz `#FF5A2A`, limonka `#D8F25A`; Sora (display) + DM Sans (tekst); duże karty, dużo oddechu, jedna wyraźna akcja.
- Decyzja techniczna: Expo SDK 58 + TypeScript strict; dane w JSON → typy → czyste selektory → komponenty; własny bottom sheet na Reanimated + Gesture Handler (pełna kontrola nad gestem i sprężyną); SVG + Reanimated dla pierścienia i wykresu.

---

## 3. Szkielet projektu i dane

**Etap 2 — dane i testy:** dane poza widokiem, czyste selektory i testy logiki.

**Agent:**

- `shell` — `npx create-expo-app@latest autofixer-garage --template blank-typescript --no-install` → szkielet Expo SDK 58 / RN 0.88 / React 19 / TypeScript 6.
- `shell` — `npx expo install react-native-reanimated react-native-gesture-handler react-native-svg expo-haptics expo-linear-gradient expo-image expo-font expo-splash-screen react-native-safe-area-context react-dom react-native-web @expo/metro-runtime` + fonty Sora/DM Sans, `lucide-react-native`, `vitest`.
- `write` — `src/theme/tokens.ts`, `src/domain/types.ts`, `src/data/garage.json`, `src/data/insights.json`.
- `write` — `src/domain/garage.ts` (forma 100 − suma `impact` otwartych spraw, termin km/daty, spotlight po priorytecie, sortowanie, copy), `src/domain/insights.ts` (`pickInsight` wyklucza poprzednią wskazówkę).
- `write` — testy `src/domain/__tests__/garage.test.ts` i `insights.test.ts`.

**Wynik testów (pierwsze uruchomienie):**

```text
FAIL src/domain/__tests__/garage.test.ts > ocenia daty względem podanego dnia
AssertionError: expected 0.09315068493150686 to be greater than 0.9
```

**Poprawka:** test zakładał, że polisa (365 dni) ma >90% „życia” na 34 dni przed końcem; poprawiłem oczekiwanie na `34 / 365` (asercja była błędna, logika dobra). Drugi przebieg: **13/13 testów** (po dodaniu testów wyboru kontekstowego jest ich **14**).

---

## 4. Ekran główny

**Etap 3 — ekran główny:** karta auta z formą, karta „wymaga uwagi”, Plan opieki, sticky CTA; odhaczenie sprawy zmienia stan całego ekranu.

**Agent:**

- `write` — `BrandHeader`, `HeroCarCard`, `HealthRing`, `AnimatedNumber`, `SpotlightCard`, `CarePlanSection`, `StickyAssistantCTA`, `PressableScale`, `WebChrome`, `GarageScreen`, `App.tsx`.
- `shell` — `npx tsc --noEmit`; `npx expo start --web --port 8081`; `node /tmp/opencode/shot.js` (Playwright, 390×844, DPR 2).

**Pierwszy zrzut:** ekran wygląda zgodnie z założeniem (papier + grafit + pomarańcz + limonka, pierścień 84/100, karta „WYMAGA UWAGI”, CTA). Zauważone do poprawy:

1. Przy scrollu treść wjeżdża pod przezroczysty pasek statusu w podglądzie web → dodałem stałe tło `colors.canvas` pod paskiem statusu; na natywnych platformach dodałem gradientowy `topFade`.
2. W karcie uwagi po prawej było „POZOSTAŁO” obok „Zostało ok. 2 180 km” (powtórzenie) → zmieniłem na procent pozostałego życia (`46%`).
3. Po odhaczeniu klocków (92/100) nagłówek mówił „w dobrej formie”, a pierścień „ŚWIETNA” → `getGreetingLine` dostał próg 90 i mówi „w świetnej formie”.

---

## 5. Drawer asystenta

**Etap 4 — drawer:** sprężyste otwieranie, losowy tekst inny przy każdym otwarciu (z preferencją dla sprawy, z której otwarto asystenta), zdjęcie, wykres, zamykanie gestem i haptyka.

**Agent:**

- `write` — `AssistantSheet` (własny sheet na `usePanGesture` z nowego API Gesture Handler 3, `withSpring` przy otwarciu, próg 140 px / prędkość 820 px/s przy zamknięciu, powrót sprężyną poniżej progu, tło z opacity liczonym od pozycji, haptyka przy zobowiązaniu gestu), `ForecastChart`, `src/lib/haptics.ts`.
- `write` — mapowanie lokalnych zdjęć `src/data/images.ts`; pobranie i optymalizacja zdjęć Unsplash do `assets/images/` (po nieudanej próbie generowania obrazów: „OpenCode API… balance is empty”).
- `shell` — `node /tmp/opencode/interact.js` (Playwright): otwarcie CTA → drawer, shuffle → inny tytuł, drag w dół → `sheet box after drag: y=908` (poza ekranem), ponowne otwarcie → inny tytuł niż poprzedni. Brak błędów w konsoli.

**Wykryte i poprawione problemy:**

- Pierwszy skrypt testowy używał złego `testID` (`sheet-shuffle-button` zamiast `assistant-shuffle`) → poprawiony test, nie aplikacja.
- Podpis na zdjęciu „Dopasowane do Twojego Golfa” sugerował, że zdjęcie stockowe przedstawia Golfa → zmienione najpierw na „Na podstawie danych Twojego auta”, a ostatecznie na w pełni uczciwe „Przykładowa wskazówka asystenta”; zdjęcie „road” (samochód sportowy z widocznym logo) zamienione na ujęcie kierowcy za kierownicą.
- Na ekranie 375×667 sprawdziłem układ kompaktowy: mniejszy tytuł, ciaśniejsze odstępy, obraz 104 px, niższe słupki; przycisk „Pokaż inną wskazówkę” i hint mieszczą się nad home indicator.
- Długi typecheck (stack overflow przy domyślnym `include: **/*`) → zawężony `tsconfig.json` do `App.tsx`, `index.ts`, `src/**/*.ts(x)`; `npx tsc --noEmit` wraca do ~4 s.

---

## 6. Weryfikacja końcowa

**Etap 5 — weryfikacja:** wszystkie ścieżki stanu, nagranie demo, README i eksport sesji.

**Agent:**

- `shell` — `npm test` → **14/14 testów**; `npm run typecheck` → **exit 0**.
- Playwright, 390×844: „Zrobione” na karcie uwagi → 84 → 92, karta zmienia się w zieloną „W PLANIE: Olej silnikowy”; kolejne odhaczenia → 100 i „Wszystko pod kontrolą. Miłych dróg.”. Przycisk „Zapytaj asystenta” na karcie oleju otwiera wskazówkę o oleju, a shuffle zmienia ją na inną.
- Playwright, 375×667: drawer kompaktowy mieści tytuł (2 linie), opis (4 linie), zdjęcie, wykres i stopkę; shuffle zmienia wskazówkę na inną (bez powtórki pod rząd) i odtwarza animację wykresu.
- **Emulator Android 15** (AVD Pixel 7, 1080×2400, Expo Go 58.0.7, Metro `exp://192.168.1.110:8081`): pełny scenariusz na żywym emulatorze — ekran główny, „Zrobione” (84 → 92), scroll planu, odhaczenie polisy, otwarcie asystenta z karty oleju (kontekstowa wskazówka o oleju), shuffle, zamknięcie gestem, ponowne otwarcie ze sticky CTA, shuffle, zamknięcie X, odhaczenie oleju i przeglądu (98 → 100), powrót na górę w stanie „Wszystko pod kontrolą”.
- Nagranie `docs/demo.mp4` (41,7 s, 720×1600, H.264) pochodzi z tego emulatora (`adb shell screenrecord`). Haptyka: wywołania `expo-haptics` przechodzą bez błędu, ale wibracji nie da się poczuć na emulatorze; iOS nie był testowany (brak macOS).

---

## 7. Czego agent nie zrobił samodzielnie (mój wkład)

- Wybór pomysłu i hierarchii ekranu, paleta, typografia, ton copy.
- Decyzja o stanie „spokoju” po odhaczeniu wszystkich spraw i o przejściu karty uwagi w zielony wariant „W PLANIE”.
- Krytyczna ocena zrzutów ekranu i lista poprawek (pasek statusu, procent, spójność „świetnej formy”, podpis zdjęcia, kompaktowy drawer).
- Świadome ograniczenie zakresu: brak backendu, brak AsyncStorage, brak prawdziwego LLM — zamiast tego uczciwe „co dalej” w README.

---

## 8. Pamięć projektu (jak wraca się do kontekstu)

Projekt ma własną, wersjonowaną pamięć zamiast polegania na czacie:

- `docs/tasks/2026-12-15-autofixer-garage.md` — żywy plik zadania (status, cel, plan, weryfikacja, ryzyka, co dalej); protokół i szablon w `docs/tasks/`.
- `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/DECYZJE.md` — kontekst produktu, system wizualny/ruch i dziennik decyzji.
- `PROMPTS.md` — prompt log (sekwencja, odrzucone pomysły, wkład własny).
- `AGENTS.md` — kolejność czytania, komendy, zasady i finish.
- `docs/ai-session.html` / `docs/ai-session-export.json` — oczyszczony eksport rozmowy i recenzji.

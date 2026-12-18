# DECYZJE — Autofixer Garaż

> Dziennik decyzji (ADR-lite). Każdy wpis: kontekst → decyzja → dlaczego → alternatywy / koszt. Dopisuj nowe decyzje z datą; nie przepisuj historii.

## D1. Produkt: „garaż kierowcy”, nie kolejny sklep (15.12.2026)

- **Kontekst:** Autofixer to marketplace części; nowy produkt ma „dać kierowcy niezależność”.
- **Decyzja:** pierwszy ekran to stan auta, jedna rzecz wymagająca uwagi i Plan opieki; części i asystent są kontekstem, nie celem samym w sobie.
- **Dlaczego:** kierowca najpierw chce wiedzieć, co się dzieje i co zrobić; zakup ma być konsekwencją, nie punktem wyjścia.
- **Alternatywy:** ekran katalogu / czat jako home. Odrzucone: nie odpowiadają na pytanie „co z moim autem”.

## D2. Dane w JSON → typy → czyste selektory → widok (15.12.2026)

- **Decyzja:** `src/data/*.json` → `src/domain/types.ts` → `src/domain/garage.ts` / `insights.ts` → komponenty.
- **Dlaczego:** logikę (forma, terminy km/daty, spotlight, sortowanie, losowanie) testujemy bez renderowania; łatwo podmienić dane na API.
- **Koszt:** trochę więcej plików; brak runtime'owej walidacji JSON (typy przez `as`).

## D3. Forma 100 − suma `impact` otwartych spraw (15.12.2026)

- **Decyzja:** 84/100 startowo (klocki 8, olej 4, przegląd 2, OC 2); odhaczenie podnosi wynik, wszystkie sprawy = 100 i stan „Wszystko pod kontrolą”.
- **Dlaczego:** prosta, przewidywalna, natychmiast widoczna reakcja na działanie; dobry demonstracyjny łuk 84 → 92 → 98 → 100.
- **Ograniczenie:** to nie diagnoza techniczna; „Zrobione” w prototypie oznacza „ogarnięte”, nie „naprawione”.

## D4. Własny bottom sheet zamiast `@gorhom/bottom-sheet` (16.12.2026)

- **Decyzja:** `usePanGesture` (RNGH 3) + Reanimated 4; sprężyna, próg 140 px / 820 px/s, tło i modalność pod kontrolą.
- **Dlaczego:** mniej zależności, pełna kontrola nad gestem, wyglądem i haptyką; dobra okazja, by pokazać inżynierię ruchu.
- **Koszt:** sami dbamy o dostępność i przypadki brzegowe (Back, tap w tło, przerwany gest).

## D5. Kontekstowy asystent + losowość bez powtórki (16–18.12.2026)

- **Decyzja:** otwarcie z karty sprawy preferuje wskazówkę pasującą do kategorii; jeśli pasuje kilka — losuje; jeśli jedyna pasująca była już pokazana — losuje inną. Sticky CTA i shuffle losują bez preferencji.
- **Dlaczego:** wymóg „inny tekst przy każdym otwarciu” i sens produktowy (olej → wskazówka o oleju) mogą współistnieć.
- **Testy:** `pickInsight` (brak powtórki, preferencja, fallback) w `src/domain/__tests__/insights.test.ts`.

## D6. Haptyka przez `expo-haptics` w jednym miejscu (16.12.2026)

- **Decyzja:** `src/lib/haptics.ts` mapuje intencje (`open`, `close`, `select`, `success`, `toggle`), wywołania są best-effort.
- **Dlaczego:** łatwo zmienić mapowanie i nie powtarzać `try/catch` w komponentach.
- **Weryfikacja:** wywołania przechodzą na emulatorze; odczucie wymaga fizycznego telefonu.

## D7. Weryfikacja na trzech poziomach (16–22.12.2026)

- **Decyzja:** (1) testy domeny + strict typecheck, (2) Playwright 390×844 i 375×667, (3) emulator Android 15 (Pixel 7, Expo Go 58.0.7) + natywne nagranie.
- **Dlaczego:** web nie sprawdza natywnego gestu ani `expo-haptics`; sam typecheck nie sprawdza wyglądu.
- **Ograniczenie:** iOS nie testowany (brak macOS); haptyka bez fizycznego telefonu.

## D8. Eksport AI: oczyszczony i wyselekcjonowany, nie surowy JSON (18.12.2026, domknięte 22.12.2026)

- **Decyzja:** `docs/ai-session.html` + `docs/ai-session-export.json` zawierają wybrane rzeczywiste prompty i odpowiedzi, pełne recenzje Kimi K3.1 Pro i Muse Ember 1.1, log narzędzi; `AI_SESSION.md` to skrót; surowy eksport z reasoningiem i prywatnymi ustaleniami nie jest publikowany.
- **Dlaczego:** obowiązek eksportu sesji bez wyciekania prywatnych ustaleń; recenzje dwóch modeli są realnym, wartościowym materiałem.

## D9. Proces: task file + decyzje + prompt log + AGENTS (15–18.12.2026)

- **Decyzja:** każde zadanie ma plik `docs/tasks/<id>.md` (status, cel, plan, weryfikacja, ryzyka, następne kroki); kontekst produktu i designu żyje w `docs/PRODUCT.md` i `docs/DESIGN.md`; decyzje w `docs/DECYZJE.md`; prompt log w `PROMPTS.md`.
- **Dlaczego:** agent (i człowiek) po przerwie wraca do jednego miejsca, wie co już ustalono i czego nie ruszać; to ten sam model, którego używam w stars/apilo/jobtra (`docs/tasks`, `DECYZJE.md`, `AGENTS.md`).
- **Koszt:** trzeba aktualizować plik zadania na starcie, po planie, po implementacji i przed końcem.

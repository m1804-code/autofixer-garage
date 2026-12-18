# Prompt log — jak prowadziłem agenta

Krótki zapis pracy z AI (pełny oczyszczony eksport: [`docs/ai-session.html`](docs/ai-session.html), [`docs/ai-session-export.json`](docs/ai-session-export.json)). Trzymałem agenta krótko: najpierw produkt i model danych, potem jeden ekran, testy przy każdej regule, na końcu recenzje i weryfikacja na urządzeniu.

## Gdybym zaczynał od zera

> Budujemy „Autofixer Garaż” — ekran główny nowego produktu Autofixera dla kierowcy. Expo SDK 58 + React Native + TypeScript, bez backendu i logowania, dane w lokalnym JSON. Najpierw przeczytaj `docs/PRODUCT.md`, `docs/DESIGN.md` i `docs/DECYZJE.md`, potem prowadź `docs/tasks/2026-12-15-autofixer-garage.md`. Zasady: dane → typy → czyste selektory → widok; brak logiki w komponentach; własny bottom sheet na Reanimated 4 + RNGH 3; haptyka przez `expo-haptics` w jednym module; każdy stan (84/92/98/100, spokój) musi być widoczny na ekranie. Najpierw zaproponuj model danych i plan testów, nie pisz UI, dopóki nie zatwierdzę. Potem buduj krokami: dane + testy, ekran główny, drawer, weryfikacja. Nie dodawaj bibliotek, których nie potrzeba. Na koniec poproś o recenzję i popraw to, co wyjdzie.

## Sekwencja, której użyłem

1. **Plan produktu i danych** — „co kierowca widzi w 3 sekundy?”, „jakie pola ma zadanie w planie?”, „co liczy formę?”. Wybrałem: karta auta + jedna rzecz wymagająca uwagi + Plan opieki; forma = 100 − suma `impact` otwartych spraw; terminy km/daty liczone w domenie.
2. **Dane i selektory z testami** — `garage.json`, `insights.json`, `types.ts`, `garage.ts`, `insights.ts`, testy Vitest. Pierwszy test dat miał złe oczekiwanie (34/365 vs >90%) — poprawiłem test, nie logikę.
3. **Ekran główny** — karta auta z pierścieniem, spotlight (urgent/planned/calm), plan z checkboxami, sticky CTA; odhaczenie zmienia formę, kartę, kolejność i copy.
4. **Drawer** — własny sheet: sprężyna, próg 140 px / 820 px/s, tło od pozycji, X/tło/Back, haptyka przy otwarciu, zamknięciu, losowaniu, sukcesie. Wykres słupkowy z wartościami, zdjęcie z lokalnego bundla.
5. **Kontekst asystenta** — otwarcie z karty oleju preferuje wskazówkę o oleju; losowość i brak powtórki pod rząd zostają (`pickInsight` + testy).
6. **Weryfikacja** — `npm test`, `tsc --noEmit`, `expo-doctor`, `expo export --platform android`, Playwright 390×844 i 375×667, na końcu emulator Android 15 (AVD Pixel 7, Expo Go 58.0.7) i natywne nagranie `adb screenrecord`.
7. **Recenzje** — poprosiłem Kimi K3.1 Pro (techniczno-produktowo) i Muse Ember 1.1 (UX/design/kod) o read-only review z werdyktem i listą P0/P1/P2. Obie: *APPROVE WITH MINOR NOTES* po poprawkach; uwagi wdrożone i opisane w `docs/tasks/2026-12-15-autofixer-garage.md`.
8. **Pamięć projektu** — task file, `DECYZJE.md`, `PRODUCT.md`, `DESIGN.md`, `PROMPTS.md`, `AGENTS.md` i eksport AI, żeby po przerwie wrócić do kontekstu bez czytania czatu.

## Co odrzuciłem

- Kolejny ekran katalogu części jako home — nie odpowiada na pytanie „co z moim autem”.
- `@gorhom/bottom-sheet` — własny sheet daje pełną kontrolę nad gestem i wyglądem, bez dodatkowej warstwy.
- AsyncStorage w prototypie — świadomie poza zakresem, w „co dalej”.
- Prawdziwy LLM w drawerze — w 2 h ważniejszy był dopracowany stan i ruch; wskazówki są lokalne, a uczciwość danych widoczna w UI.
- `memo`/`useCallback` „na wszelki wypadek” — najpierw prostota i pomiar; komponenty są małe, stan trzymany nisko.
- Fioletowe gradienty „AI”, glassmorphism, ikonki bez etykiet przy akcjach zmieniających stan.

## Co napisałem lub poprawiłem sam

- Wybór pomysłu, hierarchia ekranu, paleta, typografia, ton copy (PL, daty z rokiem).
- Przebieg stanów 84 → 92 → 98 → 100 i przejście w „Wszystko pod kontrolą”.
- Kontekstowy asystent: karta sprawy przekazuje kategorię, sticky CTA losuje ogólnie.
- Poprawki po zrzutach: kontrast paska statusu przy scrollu, procent zamiast „POZOSTAŁO”, spójność „świetna forma” przy 92, uczciwy podpis zdjęcia, kompaktowy drawer 375×667, mniejsza pustka na wysokim ekranie.
- Dyscyplina procesu: task file, decyzje, anti-slop w `DESIGN.md`, „najpierw dowód, potem gotowe”.

## Pamięć projektu — co gdzie leży

| Plik | Po co |
| --- | --- |
| `docs/tasks/2026-12-15-autofixer-garage.md` | status, cel, plan, weryfikacja, ryzyka, co dalej |
| `docs/PRODUCT.md` | dla kogo i jakie zasady produktu |
| `docs/DESIGN.md` | tokeny, typografia, ruch, haptyka, dostępność, anti-slop |
| `docs/DECYZJE.md` | dlaczego tak, jakie alternatywy odrzucono |
| `PROMPTS.md` | jak prowadziłem agenta |
| `docs/AI_SESSION.md` + `docs/ai-session.*` | skrót i pełny oczyszczony eksport rozmowy + recenzji |
| `AGENTS.md` | instrukcje dla agenta: kolejność czytania, komendy, zasady, finish |

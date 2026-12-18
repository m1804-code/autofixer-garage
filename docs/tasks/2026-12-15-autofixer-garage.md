---
id: "2026-12-15-autofixer-garage"
title: "Autofixer Garaż — ekran główny kierowcy i drawer asystenta"
status: "done"
repo: "autofixer-garage"
branch: "main"
agent: "opencode (DeepSeek V4.1 Flash) + recenzje Kimi K3.1 Pro i Muse Ember 1.1"
created: "2026-12-15"
updated: "2026-12-22"
---

## Cel

Zbudować w ≤2 h ekran główny nowego produktu Autofixera dla kierowcy (Expo + React Native + TypeScript) z prawdziwą logiką stanu, drawerem asystenta (losowa wskazówka, zdjęcie, wykres, gest, haptyka) i kompletnym zestawem materiałów rekrutacyjnych.

## Problem / kontekst

Autofixer to marketplace części; nowy produkt ma „dać kierowcy niezależność”. Kierowca nie potrzebuje kolejnego katalogu na pierwszym ekranie — potrzebuje odpowiedzi, co się dzieje z autem i co wymaga uwagi. Brief ocenia smak, ruch, sens produktowy, kod, workflow AI i komunikację.

## Zakres

- Ekran główny: karta auta z formą (84/100), karta „wymaga uwagi” / „w planie” / stan spokoju, Plan opieki, sticky CTA.
- Logika: `applyCompletion`, `getHealthScore`, `getDueInfo` (km/daty), `getSpotlightTask`, `sortTasks`, `pickInsight` (kontekst + brak powtórki).
- Drawer: własny sheet na Reanimated 4 + RNGH 3 (`usePanGesture`), sprężyna, drag-close z progiem/prędkością, tło, X, Back, haptyka.
- Wykres słupkowy SVG/Reanimated z wartościami i wyróżnionym miesiącem; zdjęcia lokalne.
- Testy Vitest, Playwright (390×844, 375×667), emulator Android 15, natywne demo, README, eksport AI, szkic maila.

## Poza zakresem

- Backend, logowanie, płatności, prawdziwy LLM, VIN, push, wiele aut, tryb ciemny, iOS.
- Trwałość stanu (AsyncStorage) — stan żyje w pamięci.

## Plan (zrealizowany)

1. Szkielet Expo SDK 58 + tokeny + dane JSON + selektory + testy.
2. Komponenty ekranu głównego i logika stanu.
3. Drawer, gest, haptyka, wykres, kontekstowy asystent.
4. Weryfikacja: testy, typecheck, Playwright, `expo-doctor`, bundel Android, emulator.
5. Recenzje Kimi K3.1 Pro i Muse Ember 1.1 → poprawki → natywne demo + pełny eksport AI.

## Decyzje

- D1 „garaż kierowcy”, nie sklep; D2 dane → typy → selektory → widok; D3 forma 100 − suma `impact`; D4 własny sheet; D5 kontekstowy asystent + losowość bez powtórki; D6 haptyka w `src/lib/haptics.ts`; D7 trzy poziomy weryfikacji; D8 oczyszczony eksport AI; D9 task file + decyzje + prompt log + AGENTS. Szczegóły: [`../DECYZJE.md`](../DECYZJE.md).

## Co powstało

- `src/domain/garage.ts`, `src/domain/insights.ts`, `src/data/*.json`, testy (14).
- `src/components/*` (ekran, karta auta, pierścień, spotlight, plan, CTA, sheet, wykres), `src/screens/GarageScreen.tsx`.
- `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/DECYZJE.md`, `docs/tasks/*`, `PROMPTS.md`, `AGENTS.md`, README, eksport AI, demo, screenshoty.

## Weryfikacja

- `npm test` — 14/14.
- `npm run typecheck` — exit 0.
- `npx expo-doctor` — 20/20.
- `npx expo export --platform android` — bundel Hermes OK.
- Playwright 390×844 i 375×667: stany 84 → 92 → 98 → 100, drawer, shuffle, drag-close, kontekst oleju, brak błędów konsoli.
- Emulator Android 15 (AVD Pixel 7, Expo Go 58.0.7, WHPX): pełny scenariusz przeszedł; `docs/demo.mp4` z `adb shell screenrecord` (41,7 s, 720×1600, 30 fps).

## Ryzyka / ograniczenia

- iOS nie testowany (brak macOS).
- Haptyka: wywołania `expo-haptics` przechodzą, ale wibracji nie da się poczuć na emulatorze.
- Dane przykładowe; forma 100/100 to stan demonstracyjny, nie diagnoza techniczna.
- Eksport AI jest oczyszczony i wyselekcjonowany (bez reasoning i prywatnych ustaleń).

## Recenzje zewnętrzne

- Kimi K3.1 Pro: pierwsza runda borderline (P0: brak emulatora, słaby eksport AI; P1: kontekst asystenta, copy, czas); po poprawkach **APPROVE WITH MINOR NOTES**.
- Muse Ember 1.1: pierwsza runda invite/borderline-strong; po poprawkach **APPROVE WITH MINOR NOTES**.
- Wdrożone po recenzjach: kontekstowy asystent, uczciwy podpis zdjęcia, „Zrobione” jako tekst, animowany pasek, wartości wszystkich słupków, większy close button, ciemniejszy hint, haptyka przy geście, usunięty `SheetInsight`, 14 testów, natywne demo, pełny eksport AI.

## Co dalej

1. AsyncStorage + „cofnij” i synchronizacja.
2. Prawdziwy asystent (streaming, źródła, niepewność).
3. `Reduce Motion`, dynamiczny tekst, TalkBack/VoiceOver.
4. Maestro/Detox w CI, fizyczny telefon (haptyka, wydajność), iOS.
5. Więcej aut / VIN / push / EN / dark mode.

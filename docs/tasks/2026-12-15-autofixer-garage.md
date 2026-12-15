---
id: "2026-12-15-autofixer-garage"
title: "Autofixer Garaż — ekran główny kierowcy i drawer asystenta"
status: "in-progress"
repo: "autofixer-garage"
branch: "main"
agent: "opencode (DeepSeek V4.1 Flash)"
created: "2026-12-15"
updated: "2026-12-15"
---

## Cel

Zbudować w ≤2 h ekran główny nowego produktu Autofixera dla kierowcy (Expo + React Native + TypeScript) z prawdziwą logiką stanu, drawerem asystenta (losowa wskazówka, zdjęcie, wykres, gest, haptyka) i kompletnym zestawem materiałów rekrutacyjnych.

## Problem / kontekst

Autofixer to marketplace części; nowy produkt ma „dać kierowcy niezależność”. Kierowca nie potrzebuje kolejnego katalogu na pierwszym ekranie — potrzebuje odpowiedzi, co się dzieje z autem i co wymaga uwagi. Brief ocenia smak, ruch, sens produktowy, kod, workflow AI i komunikację.

## Zakres

- Ekran główny: karta auta z formą (84/100), karta „wymaga uwagi” / „w planie” / stan spokoju, Plan opieki, sticky CTA.
- Logika: `applyCompletion`, `getHealthScore`, `getDueInfo` (km/daty), `getSpotlightTask`, `sortTasks`, `pickInsight`.
- Drawer: własny sheet na Reanimated 4 + RNGH 3 (`usePanGesture`), sprężyna, drag-close, tło, X, Back, haptyka.
- Wykres słupkowy SVG/Reanimated; zdjęcia lokalne; testy Vitest + Playwright + emulator; README, eksport AI, szkic maila.

## Poza zakresem

- Backend, logowanie, płatności, prawdziwy LLM, VIN, push, wiele aut, tryb ciemny, iOS.
- Trwałość stanu (AsyncStorage) — stan żyje w pamięci.

## Plan

1. Szkielet Expo SDK 58 + tokeny + dane JSON + selektory + testy.
2. Komponenty ekranu głównego i logika stanu.
3. Drawer, gest, haptyka, wykres, kontekstowy asystent.
4. Weryfikacja: testy, typecheck, Playwright, `expo-doctor`, bundel Android, emulator.
5. Recenzje Kimi K3.1 Pro i Muse Ember 1.1 → poprawki → natywne demo + pełny eksport AI.

## Decyzje

- D1 „garaż kierowcy”, nie sklep; D2 dane → typy → selektory → widok; D3 forma 100 − suma `impact`; D4 własny sheet. Szczegóły: [`../DECYZJE.md`](../DECYZJE.md).

## Weryfikacja

- [ ] `npm test`
- [ ] `npm run typecheck`
- [ ] Playwright 390×844 / 375×667
- [ ] emulator Android

## Ryzyka / ograniczenia

- Czas ≤2 h; brak emulatora w kontenerze (szukamy rozwiązania po stronie Windows PC).
- Haptyka: odczucie wymaga fizycznego telefonu.

## Co dalej

- Po zielonych testach: recenzje, natywne demo, eksport AI, README.

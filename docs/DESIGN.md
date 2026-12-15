# DESIGN — system wizualny i ruch

> Kontekst dla zmian UI. Wartości są w `src/theme/tokens.ts`; ten plik opisuje **dlaczego** i **jak ich używać**, żeby agent nie wprowadzał przypadkowego stylu.

## Kierunek

**Ciepły papier + grafit + sygnałowy pomarańcz + limonka.** Editorialowy spokój zamiast „AI-owego” fioletu i szklanych kart. Duże karty, wyraźna typografia, jedna akcja na kartę, dużo oddechu.

## Tokeny

| Rola | Wartość | Użycie |
| --- | --- | --- |
| `canvas` | `#F4F0E7` | tło ekranu i sheetu |
| `card` / `surface` | `#FFFDF8` / `#FFFCF6` | wiersze planu, karty na papierze |
| `ink` | `#121713` | tekst, ciemne CTA, awatar |
| `inkSoft` / `inkMuted` | `#1C241F` / `#687069` | tekst pomocniczy, metadane |
| `line` / `lineStrong` | `#E4DDD0` / `#D6CDBD` | obramowania, separatory |
| `orange` / `orangeDeep` | `#FF5A2A` / `#E14618` | sprawa wymagająca uwagi, akcent ostrzegawczy |
| `lime` | `#D8F25A` | zdrowy stan, akcent CTA na ciemnym tle |
| `forest` | `#163D31` | karta „w planie” / stan spokoju |
| `dark` / `darkCard` | `#121815` | karta auta, wykres, ciemne CTA |

Zasady koloru:
- Pomarańcz = **jedna** rzecz wymagająca uwagi; nie używać go do dekoracji kilku kart naraz.
- Limonka = zdrowy stan / akcja na ciemnym tle; na papierze nie używać limonki jako tła dużych obszarów.
- Kontrast tekstu min. 4.5:1; małe etykiety (`inkMuted`) nie schodzą poniżej ~11 px.

## Typografia

- **Sora** (`display`, `displayBold`): nagłówki, tytuły kart, liczby (84, 92, 100, 1 840 zł).
- **DM Sans** (`body`, `bodyMedium`, `bodySemiBold`, `bodyBold`): treść, etykiety, metadane.
- Skala: hello 33/40, tytuł karty 21–22/27, tytuł wiersza 14.5/19, body 13.5/19.5, eyebrow 9.5–10 z letter-spacing 1.4–1.7.
- Daty zawsze z rokiem (`18 stycznia 2027`), liczby z separatorem tysięcy (`184 320 km`).

## Odstępy i promienie

- Padding ekranu: 20 px; karty: 18–20 px; wiersze planu: 13 px w poziomie, 11 px w pionie.
- Promienie: karty 28, karta uwagi 28, wiersze 20, CTA 21–22, sheet 34 u góry.
- Cienie: miękkie, nisko kontrastowe (`shadows.card`), unoszące tylko CTA i sheet.

## Ruch

- Wejście ekranu: kaskadowe `FadeInDown` (nagłówek → powitanie → karta auta → karta uwagi → plan), 380–450 ms.
- Drawer: `withSpring(0, { damping: 25, stiffness: 190, mass: 0.9 })`; zamknięcie gestem: próg `min(140, 0.22 × wysokość)` lub prędkość `> 820 px/s`, poniżej progu powrót sprężyną.
- Licznik formy: 900 ms `Easing.out(Easing.cubic)`; pierścień 1000 ms; pasek postępu 700 ms.
- Wykres: słupki kaskadowo `index × 55 ms`, 560 ms, `Easing.out(Easing.cubic)`.
- Nie animować wszystkiego: ruch ma tłumaczyć zmianę stanu, nie zwracać uwagi na siebie.

## Haptyka (`src/lib/haptics.ts`)

| Moment | Wrażenie |
| --- | --- |
| otwarcie drawera | `impactAsync(Medium)` |
| zamknięcie (X, tło, Back, zobowiązanie gestu) | `impactAsync(Light)` |
| losowanie wskazówki | `selectionAsync()` |
| odhaczenie sprawy | `notificationAsync(Success)` |
| cofnięcie odhaczenia | `impactAsync(Soft)` |

Wszystkie wywołania są `fire-and-forget` i nie mogą psuć UI, gdy platforma nie ma wibracji.

## Dostępność

- Każdy przycisk ma `accessibilityRole="button"` i polski `accessibilityLabel`; wiersze planu są `checkbox` ze stanem `checked`.
- Cele dotykowe min. 40–44 px (close 40 px + `hitSlop={8}`); cały wiersz planu jest klikalny.
- Stan licznika planu ma `accessibilityLiveRegion="polite"`.
- Otwarty sheet jest modalny (`accessibilityViewIsModal`), a treść pod nim nie przechwytuje dotyku.
- Do zrobienia: `Reduce Motion`, dynamiczna wielkość tekstu, pełny TalkBack/VoiceOver.

## Czego nie robimy (anti-slop)

- Brak fioletowych gradientów „AI”, glassmorphism i losowych emoji w UI.
- Brak więcej niż jednego głównego CTA na tym samym poziomie wizualnym; CTA na karcie (kontekstowe) i sticky (globalne) mają tę samą etykietę „Zapytaj asystenta”, ale różny kontekst — nie dokładaj trzeciego.
- Brak ikonek bez etykiety tam, gdzie akcja zmienia stan („Zrobione” jest tekstem).
- Brak danych na sztywno w komponentach — wszystko przez `src/data/*.json` i selektory.
- Brak „optymalizacji” bez pomiaru: najpierw profil, potem `memo`/`useCallback`.

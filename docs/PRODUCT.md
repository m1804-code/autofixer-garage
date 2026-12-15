# PRODUKT — Autofixer Garaż

> Kontekst produktu dla ludzi i agentów. Czytaj razem z [`DESIGN.md`](DESIGN.md), [`DECYZJE.md`](DECYZJE.md) i aktualnym plikiem w [`tasks/`](tasks/).

## Problem kierowcy

Kierowca nie potrzebuje kolejnego sklepu z częściami ani kolejnego czatu, w którym trzeba wszystko od nowa opowiadać. Potrzebuje odpowiedzi na trzy pytania:

1. **Co się dzieje z moim autem?** (stan, przebieg, zbliżające się terminy)
2. **Co wymaga uwagi teraz?** (jedna najważniejsza sprawa i konkretny następny krok)
3. **Ile mnie to będzie kosztować?** (prognoza wydatków, bez niespodzianek)

Autofixer ma przewagę, której nie ma generyczny asystent: katalog części, dopasowanie po VIN i logistykę. Nowy produkt powinien używać tej przewagi **dopiero wtedy, gdy kierowca już wie, co chce zrobić** — najpierw zaufanie i orientacja, potem zakup.

## Kto jest użytkownikiem

- Kierowca auta osobowego (w prototypie: Volkswagen Golf VII 1.5 TSI, 2019, 184 320 km), który nie jest mechanikiem.
- Ma w głowie kilka terminów (OC, przegląd, olej, klocki), ale nie trzyma ich w jednym miejscu.
- Korzysta z telefonu jedną ręką, często w pośpiechu — pierwszy ekran musi działać w 3 sekundy.

## Zasady produktu

1. **Auto i stan przed katalogiem.** Pierwszy ekran odpowiada „co z moim autem”, a nie „co mogę kupić”.
2. **Jedna rzecz naraz.** Karta uwagi pokazuje jedną sprawę; reszta żyje w Planie opieki.
3. **Konkret zamiast tajemnicy.** Każda wskazówka asystenta mówi, co zrobić i dlaczego; nie udaje pewności, której nie ma w danych.
4. **Stan jest widoczny.** Odhaczenie sprawy natychmiast zmienia formę, kartę uwagi, kolejność planu i copy.
5. **Spokój to też stan.** Po ogarnięciu wszystkiego ekran nie świeci pustką ani alertem — mówi „Wszystko pod kontrolą”.
6. **Uczciwość danych.** Dane są przykładowe (lokalny JSON); UI nie sugeruje, że zdjęcie stockowe przedstawia konkretne auto.

## Zakres prototypu

- Jedno auto, cztery sprawy w planie (klocki, olej, OC, przegląd), sześć wskazówek asystenta, jedna prognoza wydatków.
- Bez backendu, logowania, płatności i prawdziwego LLM — to świadome granice czasu.
- Docelowo: prawdziwe dane po VIN, streaming asystenta z cytowaniem źródeł, trwałość stanu, push, wiele aut.

## Sygnały, że ekran działa

- Kierowca w 3 sekundy wie, czy coś wymaga uwagi.
- „Zrobione” jest zrozumiałe bez ikonki podpowiedzi i zmienia stan całego ekranu.
- Asystent otwarty z karty oleju mówi o oleju (kontekst), a nie losuje czegoś z innej beczki.
- Drawer zamyka się naturalnym gestem, a nie tylko krzyżykiem.
- Po odhaczeniu wszystkiego ekran nadal chce się oglądać.

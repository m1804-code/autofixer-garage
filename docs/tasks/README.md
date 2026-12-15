# Tasks — pamięć projektu

Obowiązuje ludzi i agentów. Ten katalog odpowiada na pytanie: **„co w tym projekcie jest już zrobione, co jest w toku i co dalej?”** — bez czytania całej historii czatu.

## Zasada

**1 zadanie = 1 plik `docs/tasks/<id>.md` + 1 sesja główna.**

- ID: `RRRR-MM-DD-<slug>` (np. `2026-12-15-autofixer-garage`).
- W tym repo jest jedno zadanie (take-home); w większych projektach każde zadanie ma osobny plik i — zgodnie z moim workflow — osobny worktree.
- Plik zadania jest żywy: aktualizuj go **na starcie, po planie, po implementacji i przed oddaniem**.
- Nie wpisuj sekretów ani danych osobowych. Nie kopiuj całych plików — linkuj ścieżki.

## Statusy

`todo` · `in-progress` · `blocked` · `in-review` · `done` · `abandoned`

## Kiedy aktualizować

1. **Start:** cel, zakres, poza zakresem, plan, ryzyka.
2. **Po planie:** wybrane podejście i odrzucone alternatywy (szczegóły w `docs/DECYZJE.md`).
3. **Po implementacji:** co powstało, jakie testy przeszły, co sprawdzono ręcznie.
4. **Przed oddaniem:** wynik końcowy, znane ograniczenia, „co dalej”, `status: done`.

## Czego pilnować

- `AGENTS.md` → kolejność czytania: `PRODUCT.md` → `DESIGN.md` → `DECYZJE.md` → aktualny plik zadania.
- `PROMPTS.md` → jak prowadziłem agenta (i co odrzuciłem).
- `docs/AI_SESSION.md` + `docs/ai-session.html` / `.json` → pełniejszy zapis sesji i recenzji.
- `README.md` → jak uruchomić i co pokazuje aplikacja.

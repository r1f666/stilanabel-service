# AGENTS.md — СтиланаБел Сервис

Проект: статический сайт сервисного центра по заправке картриджей и ремонту принтеров в Минске.
Домен: `service.stilanabel.by`
Корень Jekyll: `/` (папка `docs/` удалена, сайт собирается из корня репозитория).

---

## Структура проекта

```
├── .github/workflows/pages.yml   # сборка Jekyll из корня → GitHub Pages
├── .gitignore
├── AGENTS.md
├── CNAME                         # service.stilanabel.by
├── Gemfile                       # jekyll ~> 4.3, jekyll-feed, jekyll-sitemap
├── Gemfile.lock
├── _config.yml
├── robots.txt
├── llms.txt
├── site.webmanifest
├── favicon.svg
├── 404.html
├── index.html                    # Главная (layout: default)
├── _layouts/
│   ├── default.html              # Базовый каркас: head, schema, header, breadcrumbs, content, footer, dock
│   └── post.html                 # Статья / кейс: бейдж, case-card, контент, CTA, похожие статьи
├── _includes/
│   ├── head.html                 # meta, canonical, OG/Twitter, шрифты, CSS, GA4 + Яндекс.Метрика
│   ├── header.html               # шапка, навигация, бургер, мобильное меню
│   ├── breadcrumbs.html          # хлебные крошки (обёртка .wrap внутри)
│   ├── footer.html               # футер
│   ├── dock.html                 # мобильная панель «Позвонить / Viber / Telegram»
│   ├── schema.html               # JSON-LD: LocalBusiness / Article / CollectionPage / FAQPage / BreadcrumbList
│   ├── cta-box.html              # CTA-блок «Не хотите разбираться сами?»
│   └── case-card.html            # поля кейса (модель, место, симптом, работы, время, цена)
├── _posts/                       # 11 статей блога (Jekyll posts)
├── blog/index.html               # База знаний: все статьи + JS-фильтр по категориям
├── cases/index.html              # Кейсы: вывод site.categories.keysy
└── assets/
    ├── css/style.css             # Все стили (один файл, CSS-переменные в :root)
    ├── js/main.js                # Год в футере, цели аналитики, бургер, фильтр статей
    └── img/
        ├── printer.webp
        ├── og-image.png
        ├── apple-touch-icon.png
        ├── ink-cartridge-refill.webp
        ├── kartridzh-tip.webp
        └── laser-cartridge-disassembled.webp
```

---

## Технологии и деплой

- **Jekyll 4.4** (`Gemfile`: `jekyll ~> 4.3`, версия зафиксирована в `Gemfile.lock`) — генератор статических сайтов; `permalink: /blog/:slug/`, `timezone: Europe/Minsk`, `lang: ru`.
- **GitHub Actions** — `.github/workflows/pages.yml`: push в `main` → `bundle exec jekyll build --trace` из корня → artifact `./_site` → `actions/deploy-pages@v4`.
- **В настройках репозитория GitHub Pages → Source обязательно должно стоять `GitHub Actions`** (не «Deploy from a branch»), иначе встроенный деплой конфликтует с workflow.
- **Плагины**: `jekyll-feed` (генерирует `/feed.xml`), `jekyll-sitemap` (генерирует `/sitemap.xml`). Ручной sitemap не нужен.
- **Чистый HTML/CSS/JS** — без фреймворков и сборщиков. Шрифты Onest + Unbounded через Google Fonts.
- **Исключения сборки** (`exclude` в `_config.yml`): `AGENTS.md`, `Gemfile*`, `.github`, `.idea`, `.gigacode*`, `.gigaide`, `vendor`, `node_modules` и т.п.

---

## Ключевые файлы

### `index.html` — Главная
- Jekyll layout: `default`, SEO-фронтматтер (title, description, keywords).
- Секции: Hero → Факты → **Симптомы (`#symptoms`, `.symptom-grid`)** → Услуги → Цены (`#prices`, таблица цен + `.diag-table` «симптом → причина → что делаем → цена») → Как работаем → Бренды → Отзывы → Контакты → Блог (3 последние статьи).
- JSON-LD `LocalBusiness` подключается через `_includes/schema.html`, инлайн-скрипта в `index.html` нет.
- `{{ content }}` вставляется в `<main id="main">` из `default.html` — свой `</main>` в страницах не писать.

### `_layouts/default.html`
- Подключает `head.html`, `schema.html`, `header.html`, `breadcrumbs.html`, `footer.html`, `dock.html`, `assets/js/main.js`.
- `lang` берётся из `page.lang` / `site.lang` (`ru`).

### `_layouts/post.html`
- Хедер статьи: бейдж «Кейс из практики» (если `categories` содержит `keysy`), дата `%d.%m.%Y`, h1, description.
- Для кейсов с фронтматтером `case:` выводит `.case-card` через `_includes/case-card.html`.
- После `{{ content }}`: `_includes/cta-box.html`, ссылка на `/blog/`, `.post-nav`.
- `.post-nav`: «Читайте также» — 3 самых новых поста с общей категорией, затем добор последними постами сайта (fallback, без дублей); «Полезные разделы» — `/#prices`, `/cases/`, `/blog/`, `/#services`, `/#contacts`.

### `_includes/head.html`
- Уникальные `title`/`description` страницы (из фронтматтера, fallback — `site.title`/`site.description`), `keywords` при наличии.
- **Self-canonical**: `{{ site.url }}{{ page.url | replace: 'index.html', '' }}` (для главной — `https://service.stilanabel.by/`).
- OG/Twitter: `og:type=article` для `layout: post`, иначе `website`; изображение `/assets/img/og-image.png` (1200×630).
- **Аналитика только здесь, один раз**: GA4 `G-ZDEPBV5P3Z` и Яндекс.Метрика `113988087` (с `noscript`). В `main.js` счётчики не дублируются — там только `YM_ID = 113988087` для отправки целей `reachGoal` по `[data-goal]`.

### `_includes/schema.html`
- Главная (`page.url == '/'`) — `LocalBusiness` (name, legalName, url, image, logo, telephone, email, foundingDate, areaServed Минск, address, priceRange, sameAs, `makesOffer` 22/30/35 BYN). `aggregateRating` не добавлять без реальных отзывов.
- Статья (`layout: post`) — `Article` (headline, description, image, datePublished, dateModified, author/publisher = ООО «СтиланаБел», mainEntityOfPage, articleSection, keywords).
- `blog/index.html` и `cases/index.html` — `CollectionPage`.
- Статьи с фронтматтером `faq:` (список `q`/`a`) — `FAQPage`; вопросы и ответы должны реально быть на странице (блок `<details>`).
- Все страницы с `breadcrumbs` — `BreadcrumbList` (последний пункт ведёт на `page.url`).

### `_includes/header.html` / `header`
- Логотип, навигация: Главная, Услуги, Цены, Блог, Кейсы, Контакты; телефон с `data-goal="call_header"`.
- Бургер (`.burger`, `aria-expanded`, `aria-controls="mobile-nav"`) + `.mobile-nav`.
- Skip-link `&lt;a class="skip" href="#main"&gt;` в начале `header.html`.

### `blog/index.html`
- Выводит **все** посты (`site.posts` уже отсортирован от новых к старым, `reverse` не нужен).
- Кнопки-фильтры `data-filter="all|diagnostika|kartridzhi|ofis|keysy"` и карточки с `data-cat="{{ post.categories | join: ' ' }}"`; JS переключает `.is-hidden` и `aria-pressed`.
- Бейдж категории на карточке: Кейс из практики / Диагностика / Картриджи / Офис.

### `cases/index.html`
- Отдельная коллекция не нужна: кейсы — обычные посты с `categories: [keysy]`, страница выводит `site.categories.keysy`.
- Каждая карточка `.case-teaser`: дата, бейдж, заголовок-ссылка, `.case-card` из `post.case`, описание, ссылка «Читать кейс полностью →».
- Внизу — `_includes/cta-box.html`.

### `assets/js/main.js`
- Год в футере (`#year`).
- Отправка целей в Метрику и GA4 по клику на `[data-goal]` (`YM_ID = 113988087`).
- Бургер-меню: открытие/закрытие, закрытие по Escape, скрытие при прокрутке >100px, сброс при ресайзе >900px.
- Фильтр статей блога по `data-filter` / `data-cat`.

---

## Статьи блога

Формат файла: `_posts/YYYY-MM-DD-slug.md`. URL: `/blog/slug/`.

```yaml
---
layout: post
title: "Заголовок"
date: YYYY-MM-DD
description: "Уникальное описание для сниппета и OG"
keywords: "ключевые слова"
breadcrumbs:
  - text: Главная
    url: /
  - text: Блог
    url: /blog/
  - text: Короткий заголовок
categories: [diagnostika]   # diagnostika | kartridzhi | ofis | keysy
case:                       # только для кейсов (categories: [keysy])
  model: "HP LaserJet P1102"
  place: "Офис на Немиге, 12 сотрудников"
  symptom: "Серый фон и чёрные полосы по краям листа"
  work: "Чистка бункера, замена барабана и ракеля, заправка, сброс чипа"
  time: "40 минут на месте"
  price: "40 BYN с НДС"
faq:                        # опционально; обязательно синхронно с видимым FAQ на странице
  - q: "Вопрос?"
    a: "Ответ."
---
```

### Текущие статьи (11)
1. `2026-11-03-chistka-printera.md` — «Почему принтер печатает с полосами…» — `diagnostika`
2. `2026-11-12-printer-privychki.md` — «Принтер в офисе: 5 привычек…» — `ofis`
3. `2026-11-13-uborka-v-ofise.md` — «Уборка в офисе и техника…» — `ofis`
4. `2026-11-15-kak-zapravit-kartridzh-samostoyatelno.md` — «Как заправить картридж самостоятельно» — `kartridzhi` (+ `faq`)
5. `2026-11-20-kartridzh-dlya-hp-p1102.md` — «Какой картридж нужен, как проверить и сколько стоит заправка» — `kartridzhi` (+ `faq`)
6. `2026-11-29-obzor-lazernykh-mfu-i-printserev-dlya-ofisa-2027.md` — Обзор лазерных МФУ и принтеров для офиса 2027 — `ofis` (+ `faq`)
7. `2026-12-02-printer-pechataet-bledno-polosy.md` — «Принтер печатает бледно или полосами: 7 причин…» — `diagnostika`
8. `2026-12-06-kartridzh-ili-novyj-printer-v-minske.md` — «Заправлять картридж или покупать новый…» — `kartridzhi`
9. `2026-12-10-keys-hp-p1102-ofis-nemiga.md` — «Кейс: HP LaserJet P1102 в офисе на Немиге…» — `keysy` (+ `case`)
10. `2026-12-15-keys-brother-dcp-1510r-zamyatie.md` — «Кейс: Brother DCP-1510R на Сурганова…» — `keysy` (+ `case`)
11. `2026-12-18-keys-epson-l3150-prostoj.md` — «Кейс: Epson L3150 после простоя…» — `keysy` (+ `case`)

### Правила для статей
- Обязательный фронтматтер: `layout`, `title`, `date`, `description`, `keywords`, `breadcrumbs`, `categories`.
- Контент: вводный абзац, разделы `##`, конкретика и цифры, CTA в конце (общий `.cta-box` добавляется шаблоном — дублировать кнопки в тексте не нужно).
- В каждой статье — 2–3 контекстные внутренние ссылки на другие материалы и/или `/#prices`, `/#contacts`.
- Изображения в markdown заменять на `<img src="/assets/img/..." alt="..." width="..." height="..." loading="lazy" decoding="async">` (реальные размеры, чтобы не было CLS).
- Вопросы FAQ оформлять `<details><summary><strong>…</strong></summary><p>…</p></details>` и дублировать в `faq:` фронтматтера.
- Кейсы помечать `categories: [keysy]` и заполнять `case:` — они попадают в `/cases/` и получают `.case-card`.

---

## SEO и перелинковка

- Self-canonical на всех страницах через `_includes/head.html`.
- Уникальные `title`/`description` у каждой страницы и статьи.
- JSON-LD: `LocalBusiness` (главная), `Article` + `FAQPage` + `BreadcrumbList` (статьи), `CollectionPage` + `BreadcrumbList` (блог, кейсы).
- Хлебные крошки всегда в `<div class="wrap">` внутри `.breadcrumbs` (см. `_includes/breadcrumbs.html`).
- `llms.txt` — актуальный список страниц и статей для AI-агентов; обновлять при добавлении статей/разделов.
- `robots.txt` — `Allow: /` + `Sitemap: https://service.stilanabel.by/sitemap.xml`.
- Внутренние ссылки на статьи — относительные (`/blog/slug/`), на главную — `/#prices`, `/#services`, `/#contacts`.

---

## CSS-компоненты (`assets/css/style.css`)
- Палитра CMYK в `:root`: `--c`, `--m`, `--y`, `--k`, `--ink`, `--paper`, `--muted`, `--line`, `--viber`, `--tg`.
- Базовые классы: `.wrap`, `.btn` (`--primary`, `--viber`, `--tg`, `--light`, `--ghost`), `.hero`, `.facts`, `.section`, `.section--tint`, `.item`, `.prices`, `.steps`, `.brands`, `.contact`, `.dock`, `.breadcrumbs`, `.blog-list`, `.blog-card`, `.post`, `.post-nav`.
- Новые компоненты (в конце файла): `.symptom-grid` / `.symptom-card`, `.diag-block` / `.diag-table` (адаптив: на ≤620px строки превращаются в карточки через `data-label`), `.case-badge`, `.case-card` / `.case-card__grid` / `.case-card__row`, `.case-teaser` / `.cases-list`, `.blog-card__meta` / `.blog-card__cat`, `.filter-bar` / `.filter-btn` / `.is-hidden`, `.cta-box`.
- Адаптив: `@media (max-width:900px)` и `@media (max-width:620px)`; мобильный док — на ≤620px.
- `prefers-reduced-motion` отключает анимации и переходы.
- Стили `details` в статьях (FAQ-аккордеон) — `.post__body details`.

---

## Контакты и данные компании

- **Название**: ООО «СтиланаБел» (бренд «СтиланаБел Сервис»)
- **УНП**: 192626415
- **Регистрация**: Мингорисполком, 29.03.2016
- **Телефон**: +375 44 783-37-25 (`tel:+375447833725`)
- **Email**: info@stilanabel.by
- **Viber**: `viber://chat?number=%2B375447833725`
- **Telegram**: https://t.me/StilanaBel
- **Город**: Минск
- **Сопутствующий сайт**: https://stilanabel.by/ (интернет-магазин)

## Цены

| Услуга | Цена с НДС |
|--------|-----------|
| Заправка ч/б картриджа | от 22 BYN |
| Заправка цветного картриджа | от 30 BYN |
| Диагностика и ремонт | от 35 BYN |
| Замена фотобарабана и ракеля с заправкой (кейс HP 85A) | 40 BYN |
| Каждая 7-я заправка (для организаций) | бесплатно |

## Бренды техники

HP, Canon, Brother, Samsung, Epson, Kyocera, Xerox, Ricoh.

---

## Правила работы с проектом

1. **Все изменения**, затрагивающие структуру, конфиг, деплой, технологии или правила, отражать в этом `AGENTS.md`.
2. **Тексты** — живой экспертный русский от первого лица, без канцелярита и ИИ-штампов; не дублировать контент магазина `stilanabel.by`.
3. **Новая статья**: создать `_posts/YYYY-MM-DD-slug.md` с полным фронтматтером → добавить ссылку в `llms.txt` → проверить сборку.
4. **Новый кейс**: `categories: [keysy]` + блок `case:` — карточка появится на `/cases/` и в статье.
5. **Пути к статике**: `/assets/img/...`, `/assets/css/style.css`, `/assets/js/main.js` (в Liquid можно `{{ '/assets/...' | relative_url }}`).
6. **`site.posts` уже отсортирован** от новых к старым — `reverse` не нужен. `site.categories.keysy` — кейсы.
7. **Селекторы/цели аналитики**: новые кнопки связи снабжать `data-goal="call|viber|telegram"` (в статьях и CTA) или `call_*` (на главной).
8. **Деплой**: `git add -A && git commit && git push origin main` → GitHub Actions → GitHub Pages. После деплоя новые URL отправить на индексацию в Google Search Console (sitemap `https://service.stilanabel.by/sitemap.xml`).
9. **Локальная сборка** (если установлен Ruby): `bundle install && bundle exec jekyll build`; проверка — `_site/`.

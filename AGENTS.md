# AGENTS.md — СтиланаБел Сервис (база знаний)

Проект: статический сайт — **инженерная база знаний по ремонту принтеров и обслуживанию печатной техники** сервисного центра «СтиланаБел» (Минск). Сайт дополняет основной `stilanabel.by` и **не дублирует** его коммерческий лендинг, прайс и общие статьи блога.
Домен: `service.stilanabel.by`
Корень Jekyll: `/` (папка `docs/` удалена, сайт собирается из корня репозитория).

---

## Концепция и границы с основным сайтом

- `service.stilanabel.by` = **база знаний**: разборы симптомов, диагностика по моделям, справочники по картриджам/расходникам, эксплуатация и реальные кейсы выездов.
- `stilanabel.by` = магазин + коммерческий лендинг услуг + общий блог. Заказ заправки, актуальные цены, каталог расходников — только там (`https://stilanabel.by/Groups_StilanaBel/pages/zapravka-kartridzhey.php`, каталог `https://stilanabel.by/catalog/7762.html` и `37953.html`).
- **Не дублировать на service-сайте**: коммерческие секции «Услуги / Цены / Как работаем / Бренды / Отзывы», пошаговые инструкции «как заправить картридж самостоятельно», общие статьи «принтер печатает полосами» без привязки к модели, «5 вредных привычек», «уборка в офисе». Цены указываем только в реальных кейсах (стоимость фактического выезда).
- Позиционирование в мета/схемах: «сервисная база знаний», не «сервис оргтехники».
- Тематики (категории постов): `diagnostika` — диагностика, `modeli` — модели и расходники, `kartridzhi` — картриджи и заправка, `profilaktika` — эксплуатация и уход, `keysy` — кейсы выездов.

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
├── index.html                    # Главная — хаб базы знаний (layout: default)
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
├── _posts/                       # 10 материалов: 7 статей + 3 кейса
├── blog/index.html               # База знаний: все материалы + фильтр по категориям + текстовый поиск
├── blog/<old-slug>/index.html    # 5 страниц-редиректов (meta refresh, noindex) со старых URL
├── cases/index.html              # Кейсы: вывод site.categories.keysy
└── assets/
    ├── css/style.css             # Все стили (один файл, CSS-переменные в :root)
    ├── js/main.js                # Год в футере, цели аналитики, бургер, фильтр + поиск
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

### `index.html` — Главная (хаб базы знаний)
- Jekyll layout: `default`, SEO-фронтматтер (title, description, keywords).
- Секции: Hero (с мини-листом «частые симптомы → разбор») → Факты → **Симптомы (`#symptoms`, `.symptom-grid`)** → **Неисправности по моделям (`#models`, `.model-grid` / `.model-card`)** → Свежие разборы (`#articles`, 4 последних не-кейса) → Кейсы выездов (`#cases`, 3 `case-teaser`) → Как пользоваться базой (`#how`, `.steps`) → Контакты (`#contacts`, `.contact__grid`, `.prep`).
- Коммерческих секций (прайс, услуги, бренды, отзывы) нет: только ссылка на основной сайт за заказом и ценами.
- JSON-LD `LocalBusiness` (без `makesOffer`) подключается через `_includes/schema.html`, инлайн-скрипта в `index.html` нет.
- `{{ content }}` вставляется в `<main id="main">` из `default.html` — свой `</main>` в страницах не писать.

### `_layouts/default.html`
- Подключает `head.html`, `schema.html`, `header.html`, `breadcrumbs.html`, `footer.html`, `dock.html`, `assets/js/main.js`.
- `lang` берётся из `page.lang` / `site.lang` (`ru`).

### `_layouts/post.html`
- Хедер статьи: бейдж «Кейс из практики» (если `categories` содержит `keysy`), дата `%d.%m.%Y`, h1, description.
- Для кейсов с фронтматтером `case:` выводит `.case-card` через `_includes/case-card.html`.
- После `{{ content }}`: `_includes/cta-box.html`, ссылка на `/blog/`, `.post-nav`.
- `.post-nav`: «Читайте также» — 3 самых новых поста с общей категорией, затем добор последними постами сайта (fallback, без дублей); «Полезные разделы» — `/#symptoms`, `/#models`, `/cases/`, `/blog/`, `/#contacts` и ссылка на цены/заказ основного сайта.

### `_includes/head.html`
- Уникальные `title`/`description` страницы (из фронтматтера, fallback — `site.title`/`site.description`), `keywords` при наличии.
- **Self-canonical**: `{{ site.url }}{{ page.url | replace: 'index.html', '' }}` (для главной — `https://service.stilanabel.by/`).
- OG/Twitter: `og:type=article` для `layout: post`, иначе `website`; `og:site_name` — «СтиланаБел — сервисная база знаний»; изображение `/assets/img/og-image.png` (1200×630).
- **Аналитика только здесь, один раз**: GA4 `G-ZDEPBV5P3Z` и Яндекс.Метрика `113988087` (с `noscript`). В `main.js` счётчики не дублируются — там только `YM_ID = 113988087` для отправки целей `reachGoal` по `[data-goal]`.

### `_includes/schema.html`
- Главная (`page.url == '/'`) — `LocalBusiness` (name «СтиланаБел — сервисная база знаний», legalName, url, image, logo, telephone, email, foundingDate, areaServed Минск, address, priceRange, `sameAs`, `knowsAbout`). `aggregateRating` и `makesOffer` не добавлять.
- Статья (`layout: post`) — `Article` (headline, description, image, datePublished, dateModified, author/publisher = ООО «СтиланаБел», mainEntityOfPage, articleSection, keywords). `articleSection` по категориям: `keysy` → Кейсы из практики, `diagnostika` → Диагностика, `modeli` → Модели и расходники, `kartridzhi` → Картриджи, `profilaktika` → Эксплуатация и уход.
- `blog/index.html` и `cases/index.html` — `CollectionPage`.
- Статьи с фронтматтером `faq:` (список `q`/`a`) — `FAQPage`; вопросы и ответы должны реально быть на странице (блок `<details>`).
- Все страницы с `breadcrumbs` — `BreadcrumbList` (последний пункт ведёт на `page.url`).

### `_includes/header.html`
- Логотип «СтиланаБел — сервисная база знаний», навигация: Главная, Симптомы (`/#symptoms`), Модели (`/#models`), База знаний (`/blog/`), Кейсы (`/cases/`), Контакты (`/#contacts`); телефон с `data-goal="call_header"`.
- Бургер (`.burger`, `aria-expanded`, `aria-controls="mobile-nav"`) + `.mobile-nav` (доп. ссылка `/#how` «Как пользоваться»).
- Skip-link `&lt;a class="skip" href="#main"&gt;` в начале `header.html`.

### `blog/index.html` — База знаний
- Выводит **все** посты (`site.posts` уже отсортирован от новых к старому, `reverse` не нужен).
- Поиск: `input[data-kb-search]` (фильтрует карточки по тексту `textContent`).
- Кнопки-фильтры `data-filter="all|diagnostika|modeli|kartridzhi|profilaktika|keysy"` внутри `[data-filter-bar]`, список `[data-filter-list]`, карточки с `data-cat="{{ post.categories | join: ' ' }}"`; JS переключает `.is-hidden` и `aria-pressed`, обновляет счётчик `[data-filter-count]` и блок «ничего не найдено» `[data-filter-empty]`.
- Бейдж категории: Кейс из практики / Диагностика / Модели / Картриджи / Эксплуатация.

### `cases/index.html`
- Отдельная коллекция не нужна: кейсы — обычные посты с `categories: [keysy]`, страница выводит `site.categories.keysy`.
- Каждая карточка `.case-teaser`: дата, бейдж, заголовок-ссылка, `.case-card` из `post.case`, описание, ссылка «Читать кейс полностью →».
- Внизу — `_includes/cta-box.html`.

### `assets/js/main.js`
- Год в футере (`#year`).
- Отправка целей в Метрику и GA4 по клику на `[data-goal]` (`YM_ID = 113988087`).
- Бургер-меню: открытие/закрытие, закрытие по Escape, скрытие при прокрутке >100px, сброс при ресайзе >900px.
- Фильтр и поиск по базе знаний: `data-filter` + `data-kb-search`, счётчик и пустое состояние.

---

## Материалы базы знаний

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
  - text: База знаний
    url: /blog/
  - text: Короткий заголовок
categories: [diagnostika]   # diagnostika | modeli | kartridzhi | profilaktika | keysy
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

### Текущие материалы (10)
1. `2026-11-03-chistka-printera.md` — «Чистка принтера своими руками: что можно протирать, а что убивает барабан» — `profilaktika`
2. `2026-11-12-zhurnal-printerov-v-ofise.md` — «Журнал принтеров в офисе: как вести учёт заправок и ловить износ до поломки» — `profilaktika`
3. `2026-11-15-kartridzh-posle-zapravki-ne-pechataet.md` — «Картридж после заправки не печатает: 6 причин…» — `kartridzhi` (+ `faq`)
4. `2026-11-20-kartridzh-dlya-hp-p1102.md` — «HP LaserJet P1102 и картридж 85A (CE285A): совместимость, ресурс…» — `modeli` (+ `faq`)
5. `2026-11-29-obzor-lazernykh-mfu-i-printserev-dlya-ofisa-2027.md` — «Лазерные МФУ для офиса 2027: Kyocera, Canon и Pantum…» — `modeli` (+ `faq`)
6. `2026-12-02-hp-p1102-blednaya-pechat-polosy.md` — «HP LaserJet P1102 печатает бледно или полосами: диагностика 85A» — `diagnostika` (+ `faq`)
7. `2026-12-06-kogda-menyat-kartridzh-ili-printer.md` — «Когда менять картридж, а когда принтер: 6 признаков и расчёт ресурса» — `kartridzhi`
8. `2026-12-10-keys-hp-p1102-ofis-nemiga.md` — «Кейс: HP LaserJet P1102 в офисе на Немиге…» — `keysy` (+ `case`)
9. `2026-12-15-keys-brother-dcp-1510r-zamyatie.md` — «Кейс: Brother DCP-1510R на Сурганова…» — `keysy` (+ `case`)
10. `2026-12-18-keys-epson-l3150-prostoj.md` — «Кейс: Epson L3150 после простоя…» — `keysy` (+ `case`)

### Редиректы со старых URL (meta refresh + `noindex, follow`, `sitemap: false`)
`blog/printer-privychki/` → `/blog/zhurnal-printerov-v-ofise/`; `blog/uborka-v-ofise/` → `/blog/chistka-printera/`; `blog/kak-zapravit-kartridzh-samostoyatelno/` → `/blog/kartridzh-posle-zapravki-ne-pechataet/`; `blog/printer-pechataet-bledno-polosy/` → `/blog/hp-p1102-blednaya-pechat-polosy/`; `blog/kartridzh-ili-novyj-printer-v-minske/` → `/blog/kogda-menyat-kartridzh-ili-printer/`.

### Правила для материалов
- Обязательный фронтматтер: `layout`, `title`, `date`, `description`, `keywords`, `breadcrumbs`, `categories`.
- Контент: вводный абзац, разделы `##`, конкретные модели/узлы/цифры, CTA в конце (общий `.cta-box` добавляется шаблоном — дублировать кнопки в тексте не нужно).
- В каждом материале — 1–3 контекстные внутренние ссылки на другие материалы и/или `/#symptoms`, `/#models`, `/#contacts`, `/cases/`.
- Изображения в markdown заменять на `<img src="/assets/img/..." alt="..." width="..." height="..." loading="lazy" decoding="async">` (реальные размеры, чтобы не было CLS).
- Вопросы FAQ оформлять `<details><summary><strong>…</strong></summary><p>…</p></details>` и дублировать в `faq:` фронтматтера.
- Кейсы помечать `categories: [keysy]` и заполнять `case:` — они попадают в `/cases/` и получают `.case-card`.
- Тему перед созданием статьи сверять с блогом `stilanabel.by`: новый материал должен быть **уже** и конкретнее (модель, симптом, узел, кейс), а не повторять общий пост основного сайта.
- Цены на заправку/ремонт в статьях не публиковать — только стоимость фактического выезда в `case.price`.

---

## SEO и перелинковка

- Self-canonical на всех страницах через `_includes/head.html`.
- Уникальные `title`/`description` у каждой страницы и статьи.
- JSON-LD: `LocalBusiness` (главная), `Article` + `FAQPage` + `BreadcrumbList` (статьи), `CollectionPage` + `BreadcrumbList` (блог, кейсы).
- Хлебные крошки всегда в `<div class="wrap">` внутри `.breadcrumbs` (см. `_includes/breadcrumbs.html`).
- `llms.txt` — актуальный список страниц и материалов для AI-агентов; обновлять при добавлении статей/разделов.
- `robots.txt` — `Allow: /` + `Sitemap: https://service.stilanabel.by/sitemap.xml`.
- Внутренние ссылки на статьи — относительные (`/blog/slug/`), на разделы главной — `/#symptoms`, `/#models`, `/#how`, `/#contacts`.
- Страницы-редиректы закрыты `noindex, follow` и исключены из sitemap (`sitemap: false`).

---

## CSS-компоненты (`assets/css/style.css`)
- Палитра CMYK в `:root`: `--c`, `--m`, `--y`, `--k`, `--ink`, `--paper`, `--muted`, `--line`, `--viber`, `--tg`.
- Базовые классы: `.wrap`, `.btn` (`--primary`, `--viber`, `--tg`, `--light`, `--ghost`), `.hero` / `.hero__grid` / `.sheet` (лист-иллюстрация), `.facts`, `.section`, `.section--tint`, `.item`, `.steps`, `.contact` / `.contact__grid` / `.prep`, `.dock`, `.breadcrumbs`, `.blog-list`, `.blog-card`, `.post`, `.post-nav`.
- Компоненты базы знаний (в конце файла): `.symptom-grid` / `.symptom-card`, `.model-grid` / `.model-card` / `.model-card__links`, `.kb-search`, `.filter-bar` / `.filter-btn` / `.filter-count` / `.filter-empty` / `.is-hidden`, `.diag-block` / `.diag-table` (адаптив: на ≤620px строки превращаются в карточки через `data-label`), `.case-badge`, `.case-card` / `.case-card__grid` / `.case-card__row`, `.case-teaser` / `.cases-list`, `.blog-card__meta` / `.blog-card__cat`, `.cta-box`.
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
- **Основной сайт**: https://stilanabel.by/ (магазин, заказ заправки и ремонт: https://stilanabel.by/Groups_StilanaBel/pages/zapravka-kartridzhey.php)

## Ориентиры по ценам основного сайта (для понимания контекста, на service-сайте не публикуются)

| Услуга | Цена с НДС |
|--------|-----------|
| Заправка ч/б картриджа | от 22 BYN |
| Заправка цветного картриджа | от 30 BYN |
| Диагностика и ремонт | от 35 BYN |
| Замена фотобарабана и ракеля с заправкой (кейс HP 85A) | 40 BYN |
| Каждая 7-я заправка (для организаций) | бесплатно |

## Бренды техники

HP, Canon, Brother, Samsung, Epson, Kyocera, Xerox, Ricoh, Pantum.

---

## Правила работы с проектом

1. **Все изменения**, затрагивающие структуру, конфиг, деплой, технологии или правила, отражать в этом `AGENTS.md`.
2. **Тексты** — живой экспертный русский от первого лица, без канцелярита и ИИ-штампов; не дублировать контент `stilanabel.by` (магазин, лендинг услуг, общий блог).
3. **Новая статья**: создать `_posts/YYYY-MM-DD-slug.md` с полным фронтматтером → добавить ссылку в `llms.txt` → проверить сборку. При переименовании слага — добавить редирект в `blog/<old>/index.html`.
4. **Новый кейс**: `categories: [keysy]` + блок `case:` — карточка появится на `/cases/`, в статье и на главной.
5. **Пути к статике**: `/assets/img/...`, `/assets/css/style.css`, `/assets/js/main.js` (в Liquid можно `{{ '/assets/...' | relative_url }}`).
6. **`site.posts` уже отсортирован** от новых к старым — `reverse` не нужен. `site.categories.keysy` — кейсы.
7. **Селекторы/цели аналитики**: новые кнопки связи снабжать `data-goal="call|viber|telegram"` (в статьях и CTA) или `call_*` (на главной).
8. **Деплой**: `git add -A && git commit && git push origin main` → GitHub Actions → GitHub Pages. После деплоя новые URL отправить на индексацию в Google Search Console (sitemap `https://service.stilanabel.by/sitemap.xml`).
9. **Локальная сборка** (если установлен Ruby): `bundle install && bundle exec jekyll build`; проверка — `_site/`.

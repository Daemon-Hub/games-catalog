# Каталог игр Daemon-Hub

Статический сайт для GitHub Pages (`https://daemon-hub.github.io/games-catalog/`). Каждая игра лежит в своей папке.

## Структура

```text
.
├── index.html                        # Главная страница со списком игр
├── assets/
│   ├── styles.css                    # Общие стили (светлая и темная темы)
│   ├── theme.js                      # Переключение темы с сохранением выбора
│   └── favicon.png
└── arrow-puzzle-3d/
    ├── index.html                    # Описание игры и важные ссылки
    ├── privacy-policy.html           # Политика конфиденциальности
    └── icon.png                      # Иконка 512x512
```

## Как добавить новую игру

1. Создайте папку `<slug>/` (например, `my-new-game/`) и положите в нее `icon.png`, `index.html` и `privacy-policy.html` (можно скопировать из `arrow-puzzle-3d/` и заменить данные).
2. Добавьте еще одну карточку `<article class="game-card">` внутри `<section class="games-grid">` в корневом `index.html`.
3. Сделайте `git push` в ветку `main`. GitHub Pages обновит сайт автоматически.

## Как включить ссылку на RuStore

После публикации игры в RuStore откройте `<slug>/index.html`, замените блок `<div class="store-slot" ...>` на закомментированную ссылку `<a class="link-item link-item--primary" href="...">Скачать в RuStore</a>` и запушьте изменение.

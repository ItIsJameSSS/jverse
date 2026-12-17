<p align="center">
  <img src="assets/logo.png" width="128" alt="JVerse logo">
</p>

# JVerse (обход цензуры Яндекс Музыки)

<p align="center">
  <b>Оригинальные версии зацензуренных треков и возвращение удалённых — для Android.</b>
</p>

<p align="center">
  <a href="https://github.com/ItIsJameSSS/jverse/releases/latest">
    <img alt="Скачать APK" src="https://img.shields.io/badge/скачать_APK-7C3AED?style=flat-square&logo=android&logoColor=white">
  </a>
  <a href="https://itisjamesss.github.io/jverse-site/">
    <img alt="Сайт" src="https://img.shields.io/badge/сайт-5B21B6?style=flat-square">
  </a>
  <a href="INSTALL.md">
    <img alt="Установка" src="https://img.shields.io/badge/установка-8B5CF6?style=flat-square">
  </a>
  <a href="CHANGELOG.md">
    <img alt="Что нового" src="https://img.shields.io/badge/что_нового-0EA5E9?style=flat-square">
  </a>
  <a href="README.en.md">
    <img alt="English" src="https://img.shields.io/badge/English-6B7280?style=flat-square">
  </a>
</p>

<p align="center">
  <img alt="треков" src="https://img.shields.io/badge/треков-4752-7C3AED?style=flat-square">
  <img alt="хранилищ" src="https://img.shields.io/badge/хранилищ-32-5B21B6?style=flat-square">
  <img alt="обложек" src="https://img.shields.io/badge/обложек-382-8B5CF6?style=flat-square">
  <img alt="текстов" src="https://img.shields.io/badge/текстов-1470-A78BFA?style=flat-square">
  <img alt="аудит" src="https://img.shields.io/github/actions/workflow/status/ItIsJameSSS/jverse/audit.yml?label=аудит_базы&style=flat-square">
</p>

---

Независимая база замен для Яндекс Музыки на Android. Возвращает оригинальные версии треков,
которые в стриминге заменены на «цензурные» или укороченные, а удалённые треки — обратно в каталог.

## Что умеет

- **Заменяет звук** — зацензуренные версии играют без запикивания и вырезанных куплетов.
- **Возвращает удалённое** — треки, исчезнувшие из каталога, снова открываются и играют.
- **Исправляет информацию** — названия, обложки, исполнителей и тексты песен.
- **Не требует постоянного приложения** — патч живёт внутри Яндекс Музыки; обработчик нужен только при установке.

## Как это работает

1. Приложение-патчер **JVerse** встраивает модуль `app.jverse.module` в Яндекс Музыку через [LSPatch](https://github.com/LSPosed/LSPatch).
2. При запуске модуль загружает [`list_v2.json`](list_v2.json) — список треков, альбомов, артистов и ссылок.
3. Когда Яндекс Музыка отдаёт подменённый трек, патчер находит его ID в списке.
4. Звук подменяется ссылкой на файл из хранилища `raw.githubusercontent.com/ItIsJameSSS/jverse-NN/...`, обложки и тексты — из папок `covers/` и `lyrics/`.

Список замен загружается автоматически при каждом запуске Яндекс Музыки и не зависит
от внешних сервисов (`fcensor-data`) — вся база лежит в репозиториях **ItIsJameSSS**.

## Установка

Пошаговая инструкция — в **[гайде по установке](INSTALL.md)**:
как поставить патчер, обработать Яндекс Музыку, включить Android Auto и что делать, если патч слетел.

## Поддерживаемые платформы

| Платформа | Статус |
| --- | --- |
| Android 9+ | ✅ (через LSPatch) |

## Структура базы

```text
jverse/
├── list_v2.json   # основной список: треки, альбомы, артисты и ссылки
├── covers/        # обложки альбомов
├── lyrics/        # тексты песен
├── tracks/        # несколько треков (основная масса — в хранилищах)
└── assets/        # логотип и прочие ассеты
```

Аудиофайлы разложены по 32 репозиториям-хранилищам `jverse-01`…`jverse-31` + основной `jverse`
(имя файла = числовой ID трека) — так удобнее обходить лимит размера репозитория GitHub.

## Контрольная сумма APK

Проверь целостность скачанного файла перед установкой:

| Файл | SHA-256 |
|---|---|
| `JVerse-1.1.0.apk` | `6BF7C6B09361DF519EA22114EB2B7E155CD7DCDFC7599705BA0DE371CACE7680` |

<details>
<summary>Как проверить</summary>

**Windows (PowerShell):**
```powershell
Get-FileHash .\JVerse-1.1.0.apk -Algorithm SHA256
```

**Linux / macOS:**
```bash
sha256sum JVerse-1.1.0.apk
```
</details>

## Правообладателям

Если в базе замен есть ваше произведение и вы против — [оставьте заявку](https://github.com/ItIsJameSSS/jverse/issues/new),
оно будет удалено из базы.

## Благодарности

- **[F_ckCensor](https://github.com/S4YN3X/F_ckCensor)** от **S4YN3X** — вдохновение и идея подмены треков и альбомов в Яндекс Музыке.
- **[FkCensorData](https://github.com/Hazzz895/FkCensorData)** от **Hazzz895** — исходная база замен.
- **[LSPatch](https://github.com/LSPosed/LSPatch)** — за движок патчинга.

## Дисклеймер

Права на музыку и обложки принадлежат их правообладателям. Репозиторий — личное зеркало данных
для работы приложения и не претендует на авторство контента. Проект создан в образовательных целях.
Используйте на свой страх и риск; проект не связан с Яндексом и не даёт пользоваться Яндекс Музыкой
без подписки Яндекс Плюс.

## Лицензия

Проект распространяется под лицензией MIT (см. [LICENSE](LICENSE)), как и исходный
[F_ckCensor](https://github.com/S4YN3X/F_ckCensor) © 2026 S4YN3X.

---

<p align="center"><i>JVerse · независимая база замен для Яндекс Музыки</i></p>

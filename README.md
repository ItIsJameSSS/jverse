<p align="center">
  <img src="assets/logo.png" width="128" alt="JVerse logo">
</p>

<h1 align="center">JVerse</h1>

<p align="center">
  <b>Своя база замен треков для Яндекс Музыки</b><br>
  Собственный список, обложки, тексты песен и аудио — полностью независимо от оригинального проекта.
</p>

<p align="center">
  <img alt="tracks" src="https://img.shields.io/badge/%D1%82%D1%80%D0%B5%D0%BA%D0%BE%D0%B2-3307-7c3aed?style=for-the-badge">
  <img alt="storage" src="https://img.shields.io/badge/%D1%85%D1%80%D0%B0%D0%BD%D0%B8%D0%BB%D0%B8%D1%89-23-5b21b6?style=for-the-badge">
  <img alt="covers" src="https://img.shields.io/badge/%D0%BE%D0%B1%D0%BB%D0%BE%D0%B6%D0%B5%D0%BA-32-8b5cf6?style=for-the-badge">
  <img alt="lyrics" src="https://img.shields.io/badge/%D1%82%D0%B5%D0%BA%D1%81%D1%82%D0%BE%D0%B2-1472-a78bfa?style=for-the-badge">
  <img alt="release" src="https://img.shields.io/badge/version-1.0.0-22c55e?style=for-the-badge">
  <img alt="audit" src="https://img.shields.io/github/actions/workflow/status/ItIsJameSSS/jverse/audit.yml?label=%D0%B0%D1%83%D0%B4%D0%B8%D1%82&style=for-the-badge">
</p>

<p align="center">
  <a href="https://github.com/ItIsJameSSS/jverse/releases/latest">
    <img alt="Скачать APK" src="https://img.shields.io/badge/%E2%AC%87%EF%B8%8F_%D0%A1%D0%BA%D0%B0%D1%87%D0%B0%D1%82%D1%8C_JVerse_1.0.0-7c3aed?style=for-the-badge">
  </a>
  <a href="https://itisjamesss.github.io/jverse-site/">
    <img alt="Сайт" src="https://img.shields.io/badge/%F0%9F%8C%90_%D0%A1%D0%B0%D0%B9%D1%82-jverse--site-5b21b6?style=for-the-badge">
  </a>
  <a href="INSTALL.md">
    <img alt="Инструкция" src="https://img.shields.io/badge/%F0%9F%93%96_%D0%98%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F-8b5cf6?style=for-the-badge">
  </a>
  <a href="CHANGELOG.md">
    <img alt="Что нового" src="https://img.shields.io/badge/%F0%9F%93%9D_%D0%A7%D1%82%D0%BE_%D0%BD%D0%BE%D0%B2%D0%BE%D0%B3%D0%BE-0ea5e9?style=for-the-badge">
  </a>
</p>

---

## 📖 Что это

**JVerse** — независимая база замен для приложения-патчера Яндекс Музыки. Она возвращает
оригинальные версии треков, которые в стриминге заменены на «цензурные» или укороченные.

Здесь лежит **основной список** (`list_v2.json`), **обложки** и **тексты песен**. Сами аудиофайлы
разложены по 23 репозиториям-хранилищам — так удобнее обходить лимит размера репозитория GitHub.

> Всё работает под аккаунтом **ItIsJameSSS** и не зависит от `fcensor-data`.

## ⚙️ Как это работает

1. Приложение **JVerse** загружает [`list_v2.json`](list_v2.json) — список треков, альбомов,
   артистов и ссылок.
2. Когда Яндекс Музыка отдаёт подменённый трек, патчер находит его ID в списке.
3. Если для трека есть замена, звук подменяется ссылкой на файл из хранилища
   `raw.githubusercontent.com/ItIsJameSSS/jverse-NN/...`.
4. Обложки и тексты подтягиваются из папок `covers/` и `lyrics/`.

## 📂 Структура

```text
jverse/
├── list_v2.json   # основной список: треки, альбомы, артисты и ссылки
├── covers/        # обложки альбомов
├── lyrics/        # тексты песен
├── tracks/        # несколько треков (основная масса — в хранилищах)
└── assets/        # логотип и прочие ассеты
```

## 💾 Хранилища треков

Каждая часть — отдельный репозиторий с mp3-файлами (имя файла = ID трека).

| # | Хранилище | Треков | # | Хранилище | Треков |
|:-:|-----------|-------:|:-:|-----------|-------:|
| 01 | [jverse-01](https://github.com/ItIsJameSSS/jverse-01) | 134 | 13 | [jverse-13](https://github.com/ItIsJameSSS/jverse-13) | 152 |
| 02 | [jverse-02](https://github.com/ItIsJameSSS/jverse-02) | 156 | 14 | [jverse-14](https://github.com/ItIsJameSSS/jverse-14) | 142 |
| 03 | [jverse-03](https://github.com/ItIsJameSSS/jverse-03) | 151 | 15 | [jverse-15](https://github.com/ItIsJameSSS/jverse-15) | 157 |
| 04 | [jverse-04](https://github.com/ItIsJameSSS/jverse-04) | 157 | 16 | [jverse-16](https://github.com/ItIsJameSSS/jverse-16) | 94 |
| 05 | [jverse-05](https://github.com/ItIsJameSSS/jverse-05) | 160 | 17 | [jverse-17](https://github.com/ItIsJameSSS/jverse-17) | 144 |
| 06 | [jverse-06](https://github.com/ItIsJameSSS/jverse-06) | 151 | 18 | [jverse-18](https://github.com/ItIsJameSSS/jverse-18) | 161 |
| 07 | [jverse-07](https://github.com/ItIsJameSSS/jverse-07) | 152 | 19 | [jverse-19](https://github.com/ItIsJameSSS/jverse-19) | 155 |
| 08 | [jverse-08](https://github.com/ItIsJameSSS/jverse-08) | 138 | 20 | [jverse-20](https://github.com/ItIsJameSSS/jverse-20) | 133 |
| 09 | [jverse-09](https://github.com/ItIsJameSSS/jverse-09) | 149 | 21 | [jverse-21](https://github.com/ItIsJameSSS/jverse-21) | 135 |
| 10 | [jverse-10](https://github.com/ItIsJameSSS/jverse-10) | 138 | 22 | [jverse-22](https://github.com/ItIsJameSSS/jverse-22) | 205 |
| 11 | [jverse-11](https://github.com/ItIsJameSSS/jverse-11) | 177 | 23 | [jverse-23](https://github.com/ItIsJameSSS/jverse-23) | 16 |
| 12 | [jverse-12](https://github.com/ItIsJameSSS/jverse-12) | 152 | | **Итого** | **3309** |

<sub>В таблице — количество файлов в хранилищах. В самом списке `list_v2.json` — 3307 треков;
пара файлов лежит в хранилищах «про запас», они не используются приложением.</sub>

## 📱 Приложение

Патчер **JVerse** (`app.jverse.android`) встраивает модуль `app.jverse.module` в Яндекс Музыку
через LSPatch:

1. Установите патчер.
2. Нажмите **«Обработать»** и подтвердите установку.
3. Откройте Яндекс Музыку — замены работают внутри неё, патчер можно закрыть.

## 🧩 Технические детали

- Формат ссылок в `list_v2.json`: `raw.githubusercontent.com/ItIsJameSSS/jverse-NN/refs/heads/main/tracks/<id>`
- Аудиофайлы без расширения, имя = числовой ID трека.
- Обложки: `covers/<albumId>.<png|jpg>`, тексты: `lyrics/<trackId>`.
- Синтетические ID: `600000001000000`…`600000002000000` (треки), `2000000xxx` (альбомы).

## 🔒 Контрольная сумма APK

Проверь целостность скачанного файла перед установкой:

| Файл | SHA-256 |
|---|---|
| `JVerse-1.0.0.apk` | `6BF7C6B09361DF519EA22114EB2B7E155CD7DCDFC7599705BA0DE371CACE7680` |

<details>
<summary>Как проверить</summary>

**Windows (PowerShell):**
```powershell
Get-FileHash .\JVerse-1.0.0.apk -Algorithm SHA256
```

**Linux / macOS:**
```bash
sha256sum JVerse-1.0.0.apk
```
</details>

## ⚠️ Дисклеймер

Права на музыку и обложки принадлежат их правообладателям. Репозиторий — личное зеркало
данных для работы приложения и не претендует на авторство контента. Используйте на свой страх
и риск; проект не связан с Яндексом.

## 🙏 Благодарности

- **[F_ckCensor](https://github.com/S4YN3X/F_ckCensor)** от **S4YN3X** — вдохновение и идея подмены треков и альбомов в Яндекс Музыке.
- **[FkCensorData](https://github.com/Hazzz895/FkCensorData)** от **Hazzz895** — исходная база замен.
- **LSPatch** — за движок патчинга.

## 📄 Лицензия

Проект распространяется под лицензией MIT (см. [LICENSE](LICENSE)), как и исходный
[F_ckCensor](https://github.com/S4YN3X/F_ckCensor) © 2026 S4YN3X.

---

<p align="center"><i>JVerse · личная независимая база замен</i></p>

---
name: build-and-test
description: Налаштовує складання JavaScript-проєкту та тест Jest BasicAddition.
---

# Вхід

Файл `src/hello.js`, назва проєкту та доступні Node.js і npm.

# Дії

1. Налаштуй `package.json` із командами `build` і `test`. Використовуй Jest.
2. Створи `scripts/build.js`, який копіює `src/hello.js` у `dist/hello.js`.
3. Створи функцію додавання у `src/add.js` і тест `BasicAddition` у `tests/basic.test.js`. Перевір, що додавання 2 і 3 повертає 5.
4. Підготуй `ci.sh` для Linux і macOS та `ci.bat` для Windows. Обидва скрипти мають послідовно встановити залежності, зібрати програму й запустити тести. При помилці поверни ненульовий код.
5. Переглянь наявні файли й збережи зміни користувача. Повторний запуск не дублює налаштування.

# Перевірка

На Linux або macOS виконай `bash ci.sh`, на Windows — `ci.bat`. Переконайся, що Jest показує `PASS` для `BasicAddition`, а `node dist/hello.js` виводить `Hello, World!`. Якщо команда не спрацювала або файл відсутній, зупинися й повідом назву кроку та причину.
# Тема 6: Об'єкти, деструктуризація та JSON

## Як запускати код

```bash
node назва_файлу.js
```

---

## Завдання

### \[x\] Завдання 2.1: Деструктуризація та безпечне оновлення

1. Створи об'єкт `sodiumMod` (`name`, `loader`, `version`, `isClientOnly`).
2. Через деструктуризацію дістань `name`, `loader` та `minRam = 4` (значення за замовчуванням).
3. За допомогою spread (`{ ... }`) створи новий об'єкт `updatedSodium` з оновленою версією `'1.21.4'` та новим полем `verified: true`.
4. Перевір, що `sodiumMod.version` не змінився.

### \[x\] Завдання 2.2: Функція з Optional Chaining (`?.`) та `??`

1. Створи два об'єкти модів: `sodium` (із вкладеним об'єктом `author: { nickname: 'jellysquid3', verified: true }`) та `customMod` (без поля `author`).
2. Напиши функцію `getModSummary(mod)`:
   * ранній вихід: якщо `!mod?.name` → повернути `'Invalid mod'`;
   * безпечно дістати нікнейм автора через `?.` і підставити `'Unknown author'` через `??`;
   * повернути рядок `'[Fabric] Sodium by jellysquid3'`.
3. Протестуй на `sodium`, `customMod`, `null` та `{}`.

### \[x\] Завдання 2.3: Конвертація в JSON і назад

1. Створи об'єкт збірки `modpack` (`title`, `loader`, масив `mods`).
2. Перетвори його в JSON-рядок через `JSON.stringify`, виведи рядок і його `typeof`.
3. Розпарси назад у `parsedPack` через `JSON.parse`, додай `'Zoomify'` у `parsedPack.mods` і перевір, що оригінальний `modpack.mods` не змінився.

### \[ \] Завдання 2.4: Оновлення моду з JSON-рядка (комбіноване)

Уяви, що з бази даних або API прилетів сирий JSON-рядок моду. Потрібно безпечно його розпарсити й підготувати оновлену версію об'єкта.

1. Створи два JSON-рядки:
   * `const rawModJson = '{"name":"Iris","loader":"Fabric","version":"1.21"}';`
   * `const brokenModJson = '{}';`
2. Напиши функцію `upgradeModFromJson(jsonString, newVersion)`:
   * Розпарси `jsonString` в об'єкт `mod`.
   * Через ранній вихід перевір `if (!mod?.name)` — якщо назви немає, поверни `null`.
   * Витягни через **деструктуризацію** `loader = 'Unknown'` (на випадок, якщо лоадера немає) та безпечно дістань `author` через `mod.author?.nickname ?? 'Community'`.
   * За допомогою **spread (`{ ... }`)** створи та поверни новий об'єкт на базі `mod`, де:
     * `loader` — витягнутий (або дефолтний) лоадер;
     * `version` — оновлена на `newVersion`;
     * `authorName` — витягнутий автор;
     * `isUpdated: true`.
3. Перевір у `console.log` два виклики:
   * `upgradeModFromJson(rawModJson, '1.21.4')` — має повернути готовий оновлений об'єкт.
   * `upgradeModFromJson(brokenModJson, '1.21.4')` — має повернути `null`.

---

## Головне з код-рев'ю

* **Деструктуризація не мутує об'єкт:** `const { minRam = 4 } = sodiumMod` створює окрему змінну `minRam`, але не додає це поле всередину `sodiumMod`.
* **Ранній вихід із `?.`:** `if (!mod?.name) return ...` одним рядком захищає від `null`, `undefined` та порожнього `{}` без падіння з `TypeError`.
* **JSON — це рядок (`'string'`):** зберігай результат `JSON.stringify(obj)` у змінну, щоб не викликати серіалізацію двічі.
* **Поверхнева vs глибока копія:** `{ ...obj }` копіює лише верхній рівень (вкладені масиви лишаються спільними), а прогін через `JSON.stringify` → `JSON.parse` (або `structuredClone`) створює повністю незалежну копію.
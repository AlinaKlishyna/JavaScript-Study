// navigator — объект, который браузер создаёт сам (в Node.js его нет).
// navigator.geolocation — встроенный Web API для получения координат устройства.

// getCurrentPosition — АСИНХРОННАЯ функция. Она не возвращает результат сразу,
// а только "запускает" запрос к GPS/Wi-Fi-геолокации в фоне и сама сразу
// завершается, не дожидаясь ответа.
// navigator.geolocation.getCurrentPosition(position => {
//     // Эта функция (callback) — НЕ выполняется сейчас же.
//     // Браузер вызовет её позже, когда реально получит координаты
//     // (и только если пользователь разрешил доступ к геолокации).
//     console.log(position) // объект с данными: широта, долгота, точность и т.д.
// })

// Проверка на случай, если файл запущен не в браузере (например, через Node),
// где navigator.geolocation не существует — выводим понятную причину,
// вместо непонятного "Cannot read properties of undefined".
if (typeof navigator === 'undefined' || !navigator.geolocation) {
    throw new Error(
        'navigator.geolocation доступен только в браузере. ' +
        'Открой geolocation.html в браузере, а не запускай index.js через Node.'
    );
}

const promise = new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(position => resolve(position), reject(error));
});

promise
    .then(position => console.log(position))
    .catch(error => console.error(error))
    .finally(() => console.log('done'));

// Эта строка выполнится СРАЗУ после вызова getCurrentPosition,
// не дожидаясь ответа от GPS — поэтому "done" в консоли появится РАНЬШЕ,
// чем объект position из callback'а выше.
// console.log('done');

// setTimeout()
// addEventListener()


// callbacks -> promises

// States of a promise: pending, fulfilled, rejected
// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => reject(Error('Promise failed.')), 1000);
// });
// promise
//     .then(value => console.log(value))
//     .catch(error => console.error(error))
//     .finally(() => console.log('done'));
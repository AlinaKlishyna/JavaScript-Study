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
    // второй аргумент — функция (а не вызов reject сразу!),
    // её браузер вызовет сам, если доступ к геолокации не дали или произошла ошибка
    navigator.geolocation.getCurrentPosition(
        position => resolve(position),
        error => reject(error)
    );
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



// API - Application Programming Interface: software to communicate with other software
// API - helpful service
// REST API

// CRUD 
// create POST
// read GET
// update PUT / PATCH
// delete DELETE

// http://jsonplaceholder.typicode.com/posts
// JSON - JavaScript Object Notation
// fetch(url)
// jsonplaceholder.typicode.com

// GET /posts/1 - single blog post
// POST /posts
const blogPost = { // пока нигде не используется — пригодится, когда дойдём до POST-запроса
    title: "Cool post",
    body: "lkajsdflkjasjlfda",
    userId: 1
}

fetch('https://jsonplaceholder.typicode.com/posts/1') // было опечатка: "pots" вместо "posts"
    .then(response => {
        if (!response.ok) {
            throw new Error(response.status); // прерываем цепочку, если сервер ответил с ошибкой (не 2xx)
        }
        return response.json(); // превращаем ответ сервера в обычный JS-объект
    })
    .then(data => console.log(data))
    .catch(error => console.error(error)) // сюда попадёт и throw выше, и сетевая ошибка

// https://github.com/public-apis/public-apis


// Challenge: 
// The JSON Placeholder API has /users endpoint, 
// just like the one we saw in the tutorial for /posts
// Get the user with ID 3 and log their name and company they work for.
// Handle errors if something does not quite work. 

// Here's the endpoint: https://jsonplaceholder.typicode.com/users/3

fetch("https://jsonplaceholder.typicode.com/users/3")
    .then(response => {
        if (!response.ok) {
            throw new Error(response.status);
        }
        return response.json(); // response.json() тоже асинхронный — возвращает промис
    })
    .then(person => {
        // person — уже готовый объект пользователя, можно сразу читать поля
        console.log(`${person.name} works for ${person.company.name}`);
    })
    .catch(err => console.log(err)); // сюда попадёт любая ошибка из цепочки выше

// const response = fetch('https://jsonplaceholder.typicode.com/posts/1');
//   .then(response => response.json())
//   .then(data => console.log(data));
async function getPost() {
    // await "разворачивает" промис — JS подождёт здесь ответ,
    // но сама страница при этом не блокируется (другой код продолжает работать)
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json(); // ждём, пока тело ответа распарсится в объект
    console.log(data);
}

getPost(); // вызов функции запускает всё, что внутри

// async function getBlogPost() {
//   const promise = new Promise((resolve, reject) => {
//     setTimeout(() => resolve('blog post'), 1000);
//   });

//   const result = await promise;
//   console.log(result);
//   console.log('done');
//     // .then(value => console.log(value))
//     // .finally(() => console.log('done'));
// }

// getBlogPost()





// async function runAsync() {
//   return await Promise.reject(Error('Oops')); 
// }

// runAsync().catch(error => console.error(error));

async function getGithubUser() {
    // try/catch — это аналог .then()/.catch() для async/await:
    // всё, что внутри try, выполняется как обычно,
    // а если что-то внутри "упадёт" (throw или отклонённый промис) — управление идёт в catch
    try {
        const response = await fetch('https://api.github.com/users/laksjdflasjfdlkjadfjk');
        if (!response.ok) {
            throw new Error(response.status); // этот throw и поймает catch ниже
        }
    } catch (error) {
        console.log('Could not fetch user, try resetting your connection');
        console.error(error);
    }
}
getGithubUser(); // имя пользователя специально неверное — чтобы проверить ветку catch

// Challenge: 
// Rewrite the GET API call from the previous challenge using async-await


// Challenge: 
// fetch('https://jsonplaceholder.typicode.com/users/3')
//   .then(response => {
//       if (!response.ok) {
//         throw new Error(response.status);  
//       }
      
//       return response.json()
//   })
//   .then(person => console.log(`${person.name} works for ${person.company.name}`))
//   .catch(err => console.error(err))
  
// то же самое, что фетч-цепочка выше, но переписано через async/await + try/catch
async function getUser() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/3');
    if (!response.ok) {
      throw new Error(response.status);
    }
    const person = await response.json(); // дожидаемся разбора JSON перед тем как читать поля
    console.log(person);
  }
    catch (error) {
      console.log(error); // сюда попадёт и throw выше, и любая сетевая ошибка
  }

}

getUser()
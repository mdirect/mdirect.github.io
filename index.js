const add = document.querySelector('.add')
const clear = document.querySelector('.clear')

const storage = JSON.parse(localStorage.getItem('users')) || {}

/**
 * Функция добавления слушателей на кнопки удаления и изменения
 * в карточке пользователя
 * @param {HTMLDivElement} userCard - карточка пользователя
 */
function setListeners(userCard) {
    const deleteBtn = userCard.querySelector('.delete')
    const changeBtn = userCard.querySelector('.change')

    const userEmail = deleteBtn.dataset.deleteUserEmail

    deleteBtn.addEventListener('click', () => {
        // 1. удалить из объекта storage
        delete storage[userEmail]
        // 2. обновить localStorage
        localStorage.setItem('users', JSON.stringify(storage))
        window.location.reload()
        // 3. удалить из DOM дерева
        userCard.remove()
    })

    changeBtn.addEventListener('click', () => {
        // 1. через querySelector получаете доступы к input-ам
        const upName = document.querySelector('#name')
        const upSecondName = document.querySelector('#secondName')
        const upEmail = document.querySelector('#email')
        const upLogin = document.querySelector('#login')

        // 2. получаете данные пользователя из объекта storage по email-у
        // 3. в input-ы через input.value записываете данные из объекта из пункта 2
        upName.value = storage[userEmail].name
        upSecondName.value = storage[userEmail].secondName
        upEmail.value = storage[userEmail].email
        upLogin.value = storage[userEmail].login

        // 4. проверка на email будет в функции addCard
    })
}

/**
 * Функция создания карточки пользователя
 * @param {Object} data - объект с данными пользователя
 * @param {string} data.name - имя пользователя
 * @param {string} data.secondName - фамилия пользователя
 * @param {string} data.email - email пользователя
 * @param {string} data.login - login пользователя
 * @returns {string} - возвращает строку с разметкой карточки пользователя
 */
function createCard({ name, secondName, email, login }) {
    return `
        <div data-user=${email} class="user-outer">
            <div class="user-info">
                <p>${name}</p>
                <p>${secondName}</p>
                <p class="email">${email}</p>
                <p>${login}</p>
            </div>
            <div class="menu">
                <button data-delete-user-email=${email} class="delete">Удалить</button>
                <button data-change-user-email=${email} class="change">Изменить</button>
            </div>
        </div>
    `
}

/**
 * Функция перерисовки карточек пользователей при загрузке страницы
 * @param {Object} storage - объект с данными пользователей
 */
function rerenderCards(storage) {
    const users = document.querySelector('.users')

    if (!storage) {
        console.log('localStorage пустой')
        return
    }

    users.innerHTML = ''

    Object.keys(storage).forEach((email) => {
        const userData = storage[email]
        const userCard = document.createElement('div')
        userCard.className = 'user'
        userCard.dataset.email = email
        userCard.innerHTML = createCard(userData)
        users.append(userCard)
        setListeners(userCard)
    })
}

/**
 * Функция добавления карточки пользователя в список пользователей и в localStorage
 * @param {Event} e - событие клика по кнопке добавления
 */
function addCard(e) {
    e.preventDefault()
    const newName = document.querySelector('#name')
    const newSecondName = document.querySelector('#secondName')
    const newEmail = document.querySelector('#email')
    const newLogin = document.querySelector('#login')

    const users = document.querySelector('.users')

    if (
        !newEmail.value ||
        !newName.value ||
        !newSecondName.value ||
        !newLogin.value
    ) {
        resetInputs(newName, newSecondName, newEmail, newLogin)
        return
    }

    const data = {
        name: newName.value,
        secondName: newSecondName.value,
        email: newEmail.value,
        login: newLogin.value,
    }

    // Новый элемент (новый email)
    if (storage[newEmail.value] === undefined) {
        storage[newEmail.value] = data

        const userCard = document.createElement('div')
        userCard.className = 'user'
        userCard.dataset.email = newEmail.value
        userCard.innerHTML = createCard(data)
        users.append(userCard)
        setListeners(userCard)

        // Добавление данных в localStorage
        localStorage.setItem('users', JSON.stringify(storage))
        resetInputs(newName, newSecondName, newEmail, newLogin)
    }
    // Если элемент существует - редактируем
    else {
        storage[newEmail.value].name = newName.value
        storage[newEmail.value].secondName = newSecondName.value
        storage[newEmail.value].login = newLogin.value

        localStorage.setItem('users', JSON.stringify(storage))
        resetInputs(newName, newSecondName, newEmail, newLogin)
        window.location.reload()
    }
}

/**
 * Функция очистки полей ввода
 * @param {HTMLInputElement} inputs
 */
function resetInputs(...inputs) {
    inputs.forEach((input) => {
        input.value = ''
    })
}

// Функция очистки localStorage
function clearLocalStorage() {
    localStorage.removeItem('users')
    window.location.reload()
}

// Добавление слушателей на кнопки добавления и очистки
add.addEventListener('click', addCard)
clear.addEventListener('click', clearLocalStorage)

// При загрузке страницы перерисовываются карточки пользователей
window.addEventListener('load', () => {
    rerenderCards(JSON.parse(localStorage.getItem('users')))
})

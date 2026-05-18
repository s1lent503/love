/**
 * Генератор комплиментов с защитой от повторений и встроенным "взрывом" эмодзи.
 * @param {string} textElementId - ID элемента, куда выводить текст комплимента.
 * @param {string} buttonElementId - ID кнопки-сердечка, от которой полетят частицы.
 */
function generateUniqueCompliment(textElementId, buttonElementId) {
    // 1. Моя база комплиментов и воспоминаний
    const compliments = [
        "Твоя улыбка — лучший момент моего дня 🥰",
        "Обожаю то, как ты мило смеешься над моими шутками.",
        "Помнишь нашу прогулку под дождем? Это было волшебно ✨",
        "Ты невероятно талантливая, и у тебя всё получится!",
        "Твои глаза красивее любого заката 🌅",
        "Мне так хорошо что ты есть в моей жизни. ❤️",
        "Ты — мое самое уютное место в мире 🧸",
        "Обожаю твой парфюм. И тебя. Но тебя больше! 😘",
        "Когда я с тобой рядом я чуствую себя счасливей",
        "каждый расвет хотел бы провести вместе с тобой",
        "твоя улыбка делает меня намного счасливие",
        "твои обьятия меня всегда успокаивают",
        "кажджое твое милое слово делает меня радостней",
        "твоя поддержка всенда помогает мне",
        "я таю от каждого твоего слова",
        "с тобой моя жизнь стала намного радостней",
        "самая милая девушка сейчас читает это сообщение",
        "ты очень милая когда злишься",
        "я люблю тебя также как и играть в игры",
        "Ты прекрасна, даже когда злишься или сонная 🤍"
    ];

    // 2. Инициализация пула доступных фраз (используем sessionStorage, чтобы не повторяться в рамках одной сессии)
    let availableIndexes = JSON.parse(sessionStorage.getItem('available_compliments'));

    // Если зашли первый раз или все комплименты уже были просмотрены — заполняем пул заново индексами [0, 1, 2...]
    if (!availableIndexes || availableIndexes.length === 0) {
        availableIndexes = compliments.map((_, index) => index);
    }

    // 3. Выбираем случайный индекс ИЗ ОСТАВШИХСЯ
    const randomPoolIndex = Math.floor(Math.random() * availableIndexes.length);
    const complimentIndex = availableIndexes[randomPoolIndex];
    const selectedCompliment = compliments[complimentIndex];

    // Удаляем использованный комплимент из пула доступных и сохраняем обновленный пул в память
    availableIndexes.splice(randomPoolIndex, 1);
    sessionStorage.setItem('available_compliments', JSON.stringify(availableIndexes));

    // 4. Выводим текст на экран смартфона
    const textElement = document.getElementById(textElementId);
    if (textElement) {
        textElement.innerText = selectedCompliment;
        // Сохраняем текущую фразу в глобальную переменную (нужно для функции "Добавить в избранное")
        window.currentCompliment = selectedCompliment; 
    }

    // 5. Физика взрыва частиц (сердечек) вокруг кнопки
    const btn = document.getElementById(buttonElementId);
    if (btn) {
        const rect = btn.getBoundingClientRect();
        const shapes = ['❤️', '💖', '✨', '🌸', '💕', '💫'];
        const particlesCount = 18; // Количество вылетающих сердечек

        for (let i = 0; i < particlesCount; i++) {
            const particle = document.createElement('div');
            
            // Задаем базовые стили частицы через JS (чтобы не прописывать их в CSS)
            particle.innerText = shapes[Math.floor(Math.random() * shapes.length)];
            particle.style.position = 'absolute';
            particle.style.pointerEvents = 'none';
            particle.style.fontSize = (15 + Math.random() * 15) + 'px'; // Разный размер сердечек
            particle.style.zIndex = '100';
            
            // Координаты старта — центр кнопки на экране телефона
            particle.style.left = (rect.left + rect.width / 2 + window.scrollX) + 'px';
            particle.style.top = (rect.top + rect.height / 2 + window.scrollY) + 'px';

            // Генерируем случайное направление (угол) и дальность разлета
            const angle = Math.random() * Math.PI * 2;
            const distance = 60 + Math.random() * 120;
            const destinationX = Math.cos(angle) * distance;
            const destinationY = Math.sin(angle) * distance;

            // Добавляем элемент на страницу
            document.body.appendChild(particle);

            // Плавная анимация разлета и исчезновения средствами Web Animations API
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${destinationX}px, ${destinationY}px) scale(0)`, opacity: 0 }
            ], {
                duration: 800 + Math.random() * 400, // Случайная скорость для каждого сердечка (от 0.8 до 1.2 сек)
                easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)', // Мягкое замедление в конце
                fill: 'forwards'
            });

            // Удаляем мусор из DOM после завершения анимации
            setTimeout(() => particle.remove(), 1200);
        }
    }
}

// ==========================================
// БЛОК УПРАВЛЕНИЯ И ЗАПУСКА
// ==========================================

// 1. Автоматический запуск функции сразу при открытии сайта
window.addEventListener('DOMContentLoaded', function() {
    generateUniqueCompliment('compliment-text', 'heart-button');
});

// 2. Привязка функции к клику на кнопку-сердечко
const myButton = document.getElementById('heart-button');
if (myButton) {
    myButton.addEventListener('click', function() {
        generateUniqueCompliment('compliment-text', 'heart-button');
    });
}
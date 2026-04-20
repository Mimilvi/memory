// script.js - Сайт памяти о ВАЗ-2105 и ИЖ Планета-5

// Данные о легендах
const carData = {
    name: "ВАЗ-2105",
    fullName: "ВАЗ-2105 «Жигули»",
    year: "1979-2010",
    engine: "1.3 л / 1.5 л / 1.6 л",
    power: "64-75 л.с.",
    drive: "Задний привод",
    transmission: "4-5 ст. механика",
    desc: "Классика советского автопрома. «Пятёрка» — надёжный, простой в ремонте автомобиль, который стал символом целой эпохи. Живучий мотор, характерный дизайн и бессмертная классика.",
    specs: "Расход: 7-9 л/100км | Макс. скорость: 145-155 км/ч",
    history: "ВАЗ-2105 — легендарная «пятёрка», выпускавшаяся с 1979 года. Миллионы водителей учились на ней. Простая, ремонтопригодная, неубиваемая — эти слова стали её визитной карточкой."
};

const bikeData = {
    name: "ИЖ Планета-5",
    fullName: "ИЖ Планета-5",
    year: "1985-2008",
    engine: "Двухтактный, 175 см³",
    power: "22 л.с.",
    type: "Дорожный",
    transmission: "4-ступенчатая",
    desc: "Легендарный советский мотоцикл. «Планета» — надёжный, тяговитый и неприхотливый. Характерный звук двухтактного двигателя узнаваем с первого раза.",
    specs: "Расход: 5-6 л/100км | Макс. скорость: 120 км/ч | Сухой вес: 145 кг",
    history: "ИЖ Планета-5 — самый массовый советский мотоцикл 80-90-х. Простой в обслуживании, с тяговитым мотором."
};

// Данные для галереи
const galleryItems = [
    { name: "ИЖ Планета-5", file: "1.jpg", icon: "fa-car-side" },
    { name: "ИЖ Планета-5", file: "2.jpg", icon: "fa-motorcycle" },
    { name: "Поездка на трассе", file: "3.jpg", icon: "fa-road" },
    { name: "Закат с мотоциклом", file: "4.jpg", icon: "fa-wrench" },
    { name: "Закат с мотоциклом", file: "5.jpg", icon: "fa-sun" },
    { name: "Классика", file: "6.jpg", icon: "fa-city" },
    { name: "Мой ВАЗ-2105 и ИЖ Планета-5", file: "7.jpg", icon: "fa-car-side" },
    { name: "ВАЗ-2105", file: "8.jpg", icon: "fa-motorcycle" },
    { name: "Поездка на трассе", file: "9.jpg", icon: "fa-road" },
    { name: "В гараже", file: "10.jpg", icon: "fa-wrench" },
    { name: "ВАЗ-2105", file: "20.jpg", icon: "fa-sun" },
    { name: "В гараже", file: "11.jpg", icon: "fa-city" },
     { name: "ВАЗ-2105", file: "12.jpg", icon: "fa-car-side" },
    { name: "Заправка", file: "13.jpg", icon: "fa-motorcycle" },
    { name: "Заправка", file: "14.jpg", icon: "fa-road" },
    { name: "ИЖ Планета-5", file: "15.jpg", icon: "fa-wrench" },
    { name: "Закат с мотоциклом", file: "16.jpg", icon: "fa-sun" },
     { name: "ИЖ Планета-5", file: "18.jpg", icon: "fa-car-side" },
    { name: "Мой ВАЗ-2105", file: "19.jpg", icon: "fa-motorcycle" },
    { name: "ВАЗ-2105", file: "21.jpg", icon: "fa-road" }
    // Добавляйте сколько угодно новых объектов
];

// Данные для хроники памяти
const memories = [
    { year: "2005", text: "Первый раз увидел ВАЗ-2105 у деда. С тех пор полюбил классику навсегда." },
    { year: "2010", text: "Знакомство с ИЖ Планета-5. Первые покатушки по посёлку — ветер в лицо и свобода." },
    { year: "2015", text: "Свой первый автомобиль — ВАЗ-2105. Своими руками восстанавливал, ремонтировал, вложил душу." },
    { year: "2018", text: "Путешествие на Планете через два региона. Незабываемые эмоции и настоящие друзья на трассе." },
    { year: "2022", text: "Последний раз выехал на «пятёрке»... Но память осталась навсегда." },
    { year: "2024", text: "Создание этого сайта — дань уважения железным коням, которые всегда остаются в сердце." }
];

// Вспомогательные функции для модалок
function openDetailModal(title, text) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');
    if(modalTitle && modalText) {
        modalTitle.innerText = title;
        modalText.innerText = text;
        modal.style.display = 'flex';
    }
}

function closeDetailModal() {
    document.getElementById('detailModal').style.display = 'none';
}

// Фото модалка
function openPhotoModal(imageUrl) {
    const modal = document.getElementById('photoViewModal');
    const img = document.getElementById('fullImageView');
    if(img && modal) {
        img.src = imageUrl;
        modal.style.display = 'flex';
    }
}

function closePhotoModal() {
    document.getElementById('photoViewModal').style.display = 'none';
}

// Рендер главной страницы
function renderHome() {
    return `
        <div class="hero">
            <div class="hero-content">
                <i class="fas fa-car"></i> <i class="fas fa-motorcycle"></i>
                <h1>ВАЗ-2105<br><span>&</span><br>ИЖ Планета-5</h1>
                <p>Две легенды советской техники. Железо, сталь и незабываемые воспоминания. Надёжные, простые, настоящие.</p>
                <button id="homeMemoryBtn" class="btn-primary"><i class="fas fa-crown"></i> В память о легендах</button>
            </div>
        </div>
        <div class="container">
            <div class="card">
                <h2><i class="fas fa-cog"></i> Две эпохи</h2>
                <div style="display: flex; gap: 2rem; flex-wrap: wrap; justify-content: center;">
                    <div style="text-align: center;"><i class="fas fa-car" style="font-size: 4rem; color: var(--accent-red);"></i><p style="margin-top: 0.5rem;">ВАЗ-2105<br>Классика автопрома</p></div>
                    <div style="text-align: center;"><i class="fas fa-motorcycle" style="font-size: 4rem; color: var(--accent-red);"></i><p style="margin-top: 0.5rem;">ИЖ Планета-5<br>Легенда на двух колёсах</p></div>
                </div>
                <p style="text-align: center; margin-top: 1.5rem;">Автомобиль и мотоцикл — не просто техника. Это часть души, свобода и воспоминания.</p>
            </div>
        </div>
    `;
}

// Рендер страницы с легендами
function renderLegends() {
    return `
        <div class="container">
            <div class="card">
                <h2><i class="fas fa-crown"></i> Железные легенды</h2>
                <div class="legend-grid">
                    <!-- ВАЗ-2105 -->
                    <div class="legend-card" data-detail-title="${carData.name}" data-detail-text="${carData.fullName}\nГоды выпуска: ${carData.year}\nДвигатель: ${carData.engine}\nМощность: ${carData.power}\nПривод: ${carData.drive}\nКПП: ${carData.transmission}\n${carData.specs}\n\n${carData.history}">
                        <div class="legend-image">
                            <i class="fas fa-car-side"></i>
                        </div>
                        <div class="legend-info">
                            <h3>${carData.name}</h3>
                            <p>${carData.year}</p>
                            <p>${carData.desc.substring(0, 100)}...</p>
                            <ul class="spec-list">
                                <li><i class="fas fa-tachometer-alt"></i> ${carData.power}</li>
                                <li><i class="fas fa-oil-can"></i> ${carData.engine}</li>
                                <li><i class="fas fa-gas-pump"></i> ${carData.specs.split('|')[0]}</li>
                            </ul>
                            <div class="spec-badge">Классика СССР</div>
                        </div>
                    </div>
                    <!-- ИЖ Планета-5 -->
                    <div class="legend-card" data-detail-title="${bikeData.name}" data-detail-text="${bikeData.fullName}\nГоды выпуска: ${bikeData.year}\nДвигатель: ${bikeData.engine}\nМощность: ${bikeData.power}\nТип: ${bikeData.type}\nКПП: ${bikeData.transmission}\n${bikeData.specs}\n\n${bikeData.history}">
                        <div class="legend-image">
                            <i class="fas fa-motorcycle"></i>
                        </div>
                        <div class="legend-info">
                            <h3>${bikeData.name}</h3>
                            <p>${bikeData.year}</p>
                            <p>${bikeData.desc.substring(0, 100)}...</p>
                            <ul class="spec-list">
                                <li><i class="fas fa-tachometer-alt"></i> ${bikeData.power}</li>
                                <li><i class="fas fa-oil-can"></i> ${bikeData.engine}</li>
                                <li><i class="fas fa-gas-pump"></i> ${bikeData.specs.split('|')[0]}</li>
                            </ul>
                            <div class="spec-badge">Легенда мотостроения</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Рендер галереи
function renderGallery() {
    return `
        <div class="container">
            <div class="card">
                <h2><i class="fas fa-images"></i> Фотогалерея воспоминаний</h2>
                <div class="photo-gallery">
                    ${galleryItems.map((item, idx) => `
                        <div class="gallery-item" data-photo="${item.file}">
                            <i class="fas ${item.icon}"></i>
                            <span>${item.name}</span>
                        </div>
                    `).join('')}
                </div>
                <p style="text-align: center; margin-top: 1rem; color: var(--text-muted);"><i class="fas fa-camera"></i> Нажми на изображение, чтобы открыть крупнее</p>
            </div>
        </div>
    `;
}

// Рендер страницы памяти
function renderMemory() {
    return `
        <div class="container">
            <div class="card">
                <h2><i class="fas fa-history"></i> Хроника воспоминаний</h2>
                <div class="memory-timeline">
                    ${memories.map(m => `
                        <div class="memory-item">
                            <div class="memory-year">${m.year}</div>
                            <div class="memory-text">${m.text}</div>
                        </div>
                    `).join('')}
                </div>
                <div style="text-align: center; margin-top: 1.5rem;">
                    <i class="fas fa-quote-left" style="color: var(--accent-red); font-size: 2rem;"></i>
                    <p style="font-style: italic; margin-top: 0.5rem;">«Железо не ржавеет в памяти — оно живёт в каждом заезде. ВАЗ-2105 и ИЖ Планета-5 навсегда в сердце.»</p>
                </div>
                <button id="memoryReminderBtn" class="btn-primary" style="display: block; margin: 1.5rem auto 0;"><i class="fas fa-memories"></i> Вспомнить всё</button>
            </div>
        </div>
    `;
}

// Навигация
let currentPage = 'home';

function setActiveNav(pageId) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        if(link.getAttribute('data-page') === pageId) link.classList.add('active');
        else link.classList.remove('active');
    });
}

function attachCardEvents() {
    document.querySelectorAll('.legend-card').forEach(card => {
        card.removeEventListener('click', cardClickHandler);
        card.addEventListener('click', cardClickHandler);
    });
}

function cardClickHandler(e) {
    const card = e.currentTarget;
    const title = card.getAttribute('data-detail-title');
    const text = card.getAttribute('data-detail-text');
    if(title && text) openDetailModal(title, text);
}

function attachGalleryEvents() {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.removeEventListener('click', galleryClickHandler);
        item.addEventListener('click', galleryClickHandler);
    });
}

function galleryClickHandler(e) {
    const item = e.currentTarget;
    const photoText = item.querySelector('span')?.innerText || 'Фото';
    const photoUrl = item.getAttribute('data-photo');
    if(photoUrl) openPhotoModal(photoUrl);
    else openPhotoModal(`https://via.placeholder.com/800/1a1a1a/8a8a8a?text=${encodeURIComponent(photoText)}`);
}

function attachEvents(page) {
    if(page === 'legends') {
        attachCardEvents();
    }
    if(page === 'gallery') {
        attachGalleryEvents();
    }
    if(page === 'home') {
        const btn = document.getElementById('homeMemoryBtn');
        if(btn) btn.addEventListener('click', () => {
            openDetailModal('Память о легендах', 'ВАЗ-2105 и ИЖ Планета-5 — это не просто транспорт. Это друзья, которые всегда были рядом. Спасибо за каждую поездку, за каждый рев мотора. Они навсегда в сердце.');
        });
    }
    if(page === 'memory') {
        const btn = document.getElementById('memoryReminderBtn');
        if(btn) btn.addEventListener('click', () => {
            openDetailModal('Навсегда в памяти', 'Каждая поездка на ВАЗ-2105 или ИЖ Планете — это история. Время идёт, но воспоминания остаются. Спасибо, что были.');
        });
    }
}

function loadPage(page) {
    currentPage = page;
    let content = '';
    if(page === 'home') content = renderHome();
    else if(page === 'legends') content = renderLegends();
    else if(page === 'gallery') content = renderGallery();
    else if(page === 'memory') content = renderMemory();
    else content = renderHome();
    
    const renderDiv = document.getElementById('page-render');
    if(renderDiv) {
        renderDiv.innerHTML = content;
        renderDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveNav(page);
    attachEvents(page);
}

// Закрытие модалок
document.getElementById('closeModalBtn')?.addEventListener('click', closeDetailModal);
document.getElementById('closePhotoModal')?.addEventListener('click', closePhotoModal);
window.addEventListener('click', (e) => {
    const detailModal = document.getElementById('detailModal');
    const photoModal = document.getElementById('photoViewModal');
    if(e.target === detailModal) closeDetailModal();
    if(e.target === photoModal) closePhotoModal();
});

// Навигация
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        if(page) loadPage(page);
    });
});

// Стартовая загрузка
loadPage('home');
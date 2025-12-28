// Основные переменные
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let products = JSON.parse(localStorage.getItem('products')) || getDefaultProducts();
let siteSettings = JSON.parse(localStorage.getItem('siteSettings')) || getDefaultSettings();
let users = JSON.parse(localStorage.getItem('users')) || getDefaultUsers();
let selectedOrders = []; // Для массового выделения заказов

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен');
    initSite();
    setupEventListeners();
    updateCart();
    updateDeliveryDates();
    createSnowflakes();
    checkUser();
    loadUsers(); // Загрузить пользователей
});

// Инициализация сайта
function initSite() {
    console.log('Инициализация сайта');
    
    // Применить настройки
    applySiteSettings();
    
    // Загрузить товары
    loadProductsToPage();
    
    // Показать главную страницу
    showSection('home');
}

// Функции по умолчанию
function getDefaultProducts() {
    return [
        {
            id: 1,
            name: "Камамбер",
            category: "cheese",
            description: "Мягкий сыр с благородной белой плесенью",
            weight: "200г",
            price: 450,
            image: ""
        },
        {
            id: 2,
            name: "Бри",
            category: "cheese",
            description: "Нежный французский сыр с плесенью",
            weight: "250г",
            price: 520,
            image: ""
        },
        {
            id: 3,
            name: "Чеддер",
            category: "cheese",
            description: "Твердый сыр с насыщенным вкусом",
            weight: "300г",
            price: 380,
            image: ""
        },
        {
            id: 4,
            name: "Копченый сыр",
            category: "cheese",
            description: "Сыр холодного копчения с ароматом дымка",
            weight: "250г",
            price: 420,
            image: ""
        },
        {
            id: 5,
            name: "Ветчина",
            category: "meat",
            description: "Свиная ветчина высшего сорта",
            weight: "500г",
            price: 680,
            image: ""
        },
        {
            id: 6,
            name: "Сервелат",
            category: "meat",
            description: "Колбаса сыровяленая премиум",
            weight: "400г",
            price: 750,
            image: ""
        },
        {
            id: 7,
            name: "Сырники",
            category: "dessert",
            description: "Творожные сырники с ванилью",
            weight: "300г",
            price: 280,
            image: ""
        },
        {
            id: 8,
            name: "Молоко",
            category: "dairy",
            description: "Фермерское молоко 3.2%",
            weight: "1л",
            price: 120,
            image: ""
        }
    ];
}

function getDefaultUsers() {
    return [
        {
            id: 1,
            name: "Администратор",
            email: "admin@sobko.ru",
            phone: "89523224585",
            password: "admin123",
            isAdmin: true,
            createdAt: new Date().toISOString()
        },
        {
            id: 2,
            name: "Ольга",
            email: "olga@sobko.ru",
            phone: "89523224585",
            password: "olga123",
            isAdmin: false,
            createdAt: new Date().toISOString()
        },
        {
            id: 3,
            name: "Владимир",
            email: "vladimir@sobko.ru",
            phone: "89026353303",
            password: "vladimir123",
            isAdmin: false,
            createdAt: new Date().toISOString()
        }
    ];
}

function getDefaultSettings() {
    return {
        siteName: "Сыроварня SOBKO",
        adminEmail: "admin@sobko.ru",
        emailNotifications: true,
        freeDeliveryMin: 2500,
        background: "snow",
        paymentMethods: ["cash", "qr", "card"], // Все способы оплаты
        content: {
            heroTitle: "Сыроварня SOBKO - Новогодняя сказка вкуса!",
            heroContent: "Сыроварня, по традиции всех нас с новой трудовой неделей! Пусть она пролетит незаметно, принося только приятные хлопоты и продуктивные моменты 😊<br><br>За окном уже вовсю хозяйничает зима – снежок идет, и чувствуется, что она пришла по-настоящему! Скоро будем наряжать елочки 🎄 собирать самые вкусные новогодние угощения и создавать праздничное настроение. ✨<br><br>Кстати, о новогодних приготовлениях! Информацию по доставке на Новый год мы отправим вам завтра. А сегодня хотим поделиться нашим ассортиментом на эту неделю, чтобы вы могли заранее спланировать свои вкусные покупки.",
            aboutTitle: "О Сыроварне SOBKO",
            aboutContent: "Сыроварня SOBKО́ - сыр и молочные продукты | Краснокамск-Пермь. Варим ремесленный сыр только из фермерского молока без использования химии и консервантов.<br><br><strong>Осторожно! Вкус натурального сыра незабываем, вызывает привыкание!</strong><br><br><h3>Наша философия</h3><p>Мы создаем продукты с любовью и заботой о вашем здоровье. Все наши сыры и молочные продукты производятся из натурального фермерского молока высочайшего качества.</p>",
            deliveryInfo: "📅 <strong>Доставка:</strong> заказывайте в любой день недели, доставляем только по пятницам!<br>🏪 <strong>Самовывоз:</strong> доступен каждый день по адресу: г. Краснокамск, ул. Геофизиков, 6 ТЦ Добрыня, павильонный ряд<br>🚚 <strong>Бесплатная доставка:</strong> при заказе от 2500 руб.",
            siteTitle: "Сыроварня SOBKO",
            siteSubtitle: "Новогодняя сказка вкуса"
        },
        colors: {
            primary: "#d32f2f",
            secondary: "#2e7d32",
            accent: "#ff9800"
        }
    };
}

// Загрузить пользователей
function loadUsers() {
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// Сохранить пользователей
function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}

// Проверить пользователя
function checkUser() {
    if (currentUser) {
        console.log('Текущий пользователь:', currentUser.name);
        updateUserInfo();
    }
}

// Обновить информацию о пользователе
function updateUserInfo() {
    const userName = document.getElementById('user-name');
    if (userName) {
        if (currentUser) {
            userName.textContent = currentUser.name || 'Профиль';
            // Показать/скрыть админ-ссылку
            const adminLink = document.querySelector('.admin-link');
            if (adminLink) {
                if (currentUser.isAdmin) {
                    adminLink.style.display = 'block';
                } else {
                    adminLink.style.display = 'none';
                }
            }
        } else {
            userName.textContent = 'Войти';
            const adminLink = document.querySelector('.admin-link');
            if (adminLink) adminLink.style.display = 'none';
        }
    }
}

// Применить настройки сайта
function applySiteSettings() {
    // Применить цвета
    if (siteSettings.colors) {
        document.documentElement.style.setProperty('--primary-color', siteSettings.colors.primary || '#d32f2f');
        document.documentElement.style.setProperty('--secondary-color', siteSettings.colors.secondary || '#2e7d32');
        document.documentElement.style.setProperty('--accent-color', siteSettings.colors.accent || '#ff9800');
    }
    
    // Применить контент
    if (siteSettings.content) {
        const elements = {
            'hero-title': siteSettings.content.heroTitle,
            'hero-content': siteSettings.content.heroContent,
            'about-title': siteSettings.content.aboutTitle,
            'about-content': siteSettings.content.aboutContent,
            'delivery-info': siteSettings.content.deliveryInfo,
            'site-title': siteSettings.content.siteTitle,
            'site-subtitle': siteSettings.content.siteSubtitle
        };
        
        for (const [id, content] of Object.entries(elements)) {
            const element = document.getElementById(id);
            if (element && content) {
                if (id.includes('content') || id.includes('info')) {
                    element.innerHTML = content;
                } else {
                    element.textContent = content;
                }
            }
        }
    }
    
    // Применить фон
    if (siteSettings.background) {
        changeBackgroundType(siteSettings.background);
    }
}

// Показать секцию
function showSection(sectionId) {
    console.log('Показ секции:', sectionId);
    
    // Скрыть все секции
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Скрыть все модальные окна
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    
    // Обновить активные ссылки в навигации
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Показать выбранную секцию
    const targetSection = document.getElementById(sectionId + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Обновить активную ссылку
        const activeLink = document.querySelector(`a[href="#${sectionId}"], a[data-section="${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
        
        // Особые действия для секций
        if (sectionId === 'products') {
            // Уже загружено при инициализации
        } else if (sectionId === 'orders') {
            loadOrderHistory();
        } else if (sectionId === 'admin') {
            // Проверка прав администратора
            if (!currentUser || !currentUser.isAdmin) {
                showNotification('Доступ только для администратора!', 'error');
                showLoginModal();
                showSection('home');
                return;
            }
            initAdminPanel();
        }
        
        // Прокрутить к началу
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Настройка обработчиков событий
function setupEventListeners() {
    console.log('Настройка обработчиков событий');
    
    // 1. Навигационные ссылки
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href')?.replace('#', '') || 
                             this.getAttribute('data-section');
            if (sectionId) {
                showSection(sectionId);
            }
        });
    });
    
    // 2. Кнопка корзины
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            console.log('Открытие корзины');
            updateCartModal();
            document.getElementById('cart-modal').classList.add('active');
        });
    }
    
    // 3. Кнопка входа
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            console.log('Кнопка входа нажата');
            if (currentUser) {
                logout();
            } else {
                showLoginModal();
            }
        });
    }
    
    // 4. Кнопка "Смотреть ассортимент"
    const viewProductsBtn = document.getElementById('view-products');
    if (viewProductsBtn) {
        viewProductsBtn.addEventListener('click', function() {
            console.log('Переход к товарам');
            showSection('products');
        });
    }
    
    // 5. Кнопки категорий
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            console.log('Выбрана категория:', category);
            filterProducts(category);
        });
    });
    
    // 6. Закрытие модальных окон
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // 7. Клик вне модального окна
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
    
    // 8. Кнопка "Продолжить покупки"
    const continueBtn = document.getElementById('continue-shopping-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', function() {
            document.getElementById('cart-modal').classList.remove('active');
        });
    }
    
    // 9. Кнопка "Оформить заказ"
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            checkout();
        });
    }
    
    console.log('Обработчики событий настроены');
}

// Фильтрация товаров по категории
function filterProducts(category) {
    console.log('Фильтрация товаров по категории:', category);
    
    // Обновить активную кнопку
    document.querySelectorAll('.category-btn').forEach(btn => {
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Показать товары
    showProducts(category);
}

// Загрузка товаров на страницу
function loadProductsToPage() {
    console.log('Загрузка товаров на страницу');
    showProducts('all');
}

// Показать товары
function showProducts(category = 'all') {
    const container = document.getElementById('products-container');
    if (!container) return;
    
    let filteredProducts = products;
    
    if (category !== 'all') {
        filteredProducts = products.filter(p => p.category === category);
    }
    
    container.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        container.innerHTML = '<p class="no-products">Товаров в этой категории пока нет</p>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

// Создание карточки товара
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-img">
            ${product.image ? 
                `<img src="${product.image}" alt="${product.name}" 
                     onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\"product-img-placeholder\"><i class=\"fas fa-cheese\"></i></div>'">` :
                `<div class="product-img-placeholder"><i class="fas fa-cheese"></i></div>`
            }
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-weight">Вес: ${product.weight}</div>
            <div class="product-price">${product.price} руб.</div>
            <button class="add-to-cart" data-id="${product.id}">
                <i class="fas fa-shopping-cart"></i> В корзину
            </button>
        </div>
    `;
    
    // Добавить обработчик для кнопки "В корзину"
    const addToCartBtn = card.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', function() {
        const productId = parseInt(this.getAttribute('data-id'));
        addToCart(productId);
    });
    
    return card;
}

// Добавить в корзину
function addToCart(productId) {
    console.log('Добавление в корзину товара ID:', productId);
    
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Товар не найден');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            weight: product.weight,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    showNotification(`${product.name} добавлен в корзину`);
}

// Обновить корзину
function updateCart() {
    // Обновить счетчик
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    // Обновить информацию о пользователе
    updateUserInfo();
}

// Обновить модальное окно корзины
function updateCartModal() {
    const container = document.getElementById('cart-items-container');
    const totalPrice = document.getElementById('cart-total-price');
    
    if (!container || !totalPrice) return;
    
    if (cart.length === 0) {
        container.innerHTML = '<p>Корзина пуста</p>';
        totalPrice.textContent = '0';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-weight">${item.weight}</div>
                    <div class="cart-item-price">${item.price} руб./шт</div>
                </div>
                <div class="cart-item-actions">
                    <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                    <span class="item-price">${itemTotal} руб.</span>
                    <button class="remove-btn" data-id="${item.id}">×</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    totalPrice.textContent = total;
    
    // Добавить обработчики для кнопок в корзине
    container.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const action = this.getAttribute('data-action');
            
            const item = cart.find(item => item.id === productId);
            if (item) {
                if (action === 'increase') {
                    item.quantity += 1;
                } else if (action === 'decrease') {
                    if (item.quantity > 1) {
                        item.quantity -= 1;
                    } else {
                        cart = cart.filter(item => item.id !== productId);
                    }
                }
                
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCart();
                updateCartModal();
            }
        });
    });
    
    container.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            cart = cart.filter(item => item.id !== productId);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCart();
            updateCartModal();
            showNotification('Товар удален из корзины');
        });
    });
}

// Оформление заказа
function checkout() {
    if (cart.length === 0) {
        showNotification('Корзина пуста', 'error');
        return;
    }
    
    // Проверить авторизацию
    if (!currentUser) {
        showNotification('Для оформления заказа необходимо войти в систему', 'error');
        showLoginModal();
        return;
    }
    
    // Закрыть корзину
    document.getElementById('cart-modal').classList.remove('active');
    
    // Показать форму заказа
    showOrderForm();
}

// Показать форму заказа
function showOrderForm() {
    const form = document.getElementById('order-form');
    if (!form) return;
    
    // Получить доступные способы оплаты из настроек
    const paymentMethods = siteSettings.paymentMethods || ["cash", "qr", "card"];
    
    form.innerHTML = `
        <div class="form-group">
            <label for="customer-name">Имя *</label>
            <input type="text" id="customer-name" required 
                   value="${currentUser?.name || ''}">
        </div>
        
        <div class="form-group">
            <label for="customer-phone">Телефон *</label>
            <input type="tel" id="customer-phone" required 
                   value="${currentUser?.phone || ''}">
        </div>
        
        <div class="form-group">
            <label>Способ получения *</label>
            <div class="delivery-options">
                <label class="delivery-option">
                    <input type="radio" name="delivery-type" value="pickup" checked> 
                    <div class="option-content">
                        <i class="fas fa-store"></i>
                        <span>Самовывоз</span>
                        <small>г. Краснокамск, ул. Геофизиков, 6 ТЦ Добрыня</small>
                    </div>
                </label>
                <label class="delivery-option">
                    <input type="radio" name="delivery-type" value="delivery"> 
                    <div class="option-content">
                        <i class="fas fa-truck"></i>
                        <span>Доставка</span>
                        <small>Только по пятницам</small>
                    </div>
                </label>
            </div>
        </div>
        
        <div class="form-group" id="delivery-address-group" style="display: none;">
            <label for="delivery-address">Адрес доставки *</label>
            <input type="text" id="delivery-address" placeholder="Улица, дом, квартира">
        </div>
        
        <div class="form-group">
            <label>Способ оплаты *</label>
            <div class="payment-options">
                ${paymentMethods.includes('cash') ? `
                <label class="payment-option">
                    <input type="radio" name="payment-method" value="cash" ${paymentMethods[0] === 'cash' ? 'checked' : ''}> 
                    <div class="option-content">
                        <i class="fas fa-money-bill-wave"></i>
                        <span>Наличные при получении</span>
                    </div>
                </label>
                ` : ''}
                
                ${paymentMethods.includes('qr') ? `
                <label class="payment-option">
                    <input type="radio" name="payment-method" value="qr" ${paymentMethods[0] === 'qr' ? 'checked' : ''}> 
                    <div class="option-content">
                        <i class="fas fa-qrcode"></i>
                        <span>QR-код при получении</span>
                    </div>
                </label>
                ` : ''}
                
                ${paymentMethods.includes('card') ? `
                <label class="payment-option">
                    <input type="radio" name="payment-method" value="card" ${paymentMethods[0] === 'card' ? 'checked' : ''}> 
                    <div class="option-content">
                        <i class="fas fa-credit-card"></i>
                        <span>Картой при получении</span>
                    </div>
                </label>
                ` : ''}
            </div>
        </div>
        
        <div class="form-group">
            <label for="delivery-date">Дата получения *</label>
            <select id="delivery-date" required>
                <option value="">Выберите дату</option>
                ${getDeliveryDatesOptions()}
            </select>
        </div>
        
        <div class="form-group">
            <label for="delivery-time">Время получения *</label>
            <select id="delivery-time" required>
                <option value="">Выберите время</option>
                <option value="10:00-12:00">10:00 - 12:00</option>
                <option value="12:00-14:00">12:00 - 14:00</option>
                <option value="14:00-16:00">14:00 - 16:00</option>
                <option value="16:00-18:00">16:00 - 18:00</option>
                <option value="18:00-20:00">18:00 - 20:00</option>
            </select>
        </div>
        
        <div class="form-group">
            <label for="comment">Комментарий к заказу</label>
            <textarea id="comment" rows="3" placeholder="Особые пожелания, инструкции для курьера и т.д."></textarea>
        </div>
        
        <div class="order-summary">
            <h4><i class="fas fa-receipt"></i> Ваш заказ:</h4>
            ${cart.map(item => `
                <div class="order-item-summary">
                    <span>${item.name} (${item.weight}) × ${item.quantity}</span>
                    <span>${item.price * item.quantity} руб.</span>
                </div>
            `).join('')}
            <div class="order-total-summary">
                <strong>Итого: ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)} руб.</strong>
                ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) >= siteSettings.freeDeliveryMin ? 
                    '<div class="free-delivery"><i class="fas fa-check-circle"></i> Бесплатная доставка!</div>' : 
                    `<div class="delivery-cost">Доставка: ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) >= siteSettings.freeDeliveryMin ? '0' : '300'} руб.</div>`
                }
            </div>
        </div>
        
        <div class="form-actions">
            <button type="button" class="btn btn-secondary" id="cancel-order-btn">
                <i class="fas fa-times"></i> Отмена
            </button>
            <button type="submit" class="btn btn-primary">
                <i class="fas fa-check"></i> Подтвердить заказ
            </button>
        </div>
    `;
    
    // Обработчик изменения способа получения
    const deliveryRadios = form.querySelectorAll('input[name="delivery-type"]');
    deliveryRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const addressGroup = document.getElementById('delivery-address-group');
            if (this.value === 'delivery') {
                addressGroup.style.display = 'block';
                addressGroup.querySelector('input').required = true;
            } else {
                addressGroup.style.display = 'none';
                addressGroup.querySelector('input').required = false;
            }
        });
    });
    
    // Обработчик отмены
    const cancelBtn = form.querySelector('#cancel-order-btn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            document.getElementById('order-modal').classList.remove('active');
        });
    }
    
    // Обработчик отправки формы
    form.onsubmit = function(e) {
        e.preventDefault();
        submitOrder();
    };
    
    // Показать модальное окно
    document.getElementById('order-modal').classList.add('active');
}

// Получить опции дат доставки
function getDeliveryDatesOptions() {
    const today = new Date();
    const options = [];
    
    // Найти ближайшие 4 пятницы для доставки
    for (let i = 0; i < 28; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        if (date.getDay() === 5) { // 5 = пятница
            const formattedDate = date.toLocaleDateString('ru-RU', {
                weekday: 'long',
                day: 'numeric',
                month: 'long'
            });
            options.push(`<option value="${date.toISOString().split('T')[0]}">${formattedDate}</option>`);
            if (options.length >= 4) break;
        }
    }
    
    return options.join('');
}

// Отправить заказ
function submitOrder() {
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const deliveryType = document.querySelector('input[name="delivery-type"]:checked').value;
    const deliveryAddress = deliveryType === 'delivery' ? 
        document.getElementById('delivery-address').value : 
        'г. Краснокамск, ул. Геофизиков, 6 ТЦ Добрыня, павильонный ряд';
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    const deliveryDate = document.getElementById('delivery-date').value;
    const deliveryTime = document.getElementById('delivery-time').value;
    const comment = document.getElementById('comment')?.value || '';
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryCost = subtotal >= siteSettings.freeDeliveryMin ? 0 : 300;
    const total = subtotal + deliveryCost;
    
    const order = {
        id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
        userId: currentUser.id,
        date: new Date().toISOString(),
        customerName: customerName,
        customerPhone: customerPhone,
        customerEmail: currentUser.email,
        deliveryType: deliveryType,
        deliveryAddress: deliveryAddress,
        deliveryDate: deliveryDate,
        deliveryTime: deliveryTime,
        paymentMethod: paymentMethod,
        paymentMethodText: getPaymentMethodText(paymentMethod),
        comment: comment,
        status: 'рассмотрен',
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            weight: item.weight,
            price: item.price,
            quantity: item.quantity
        })),
        subtotal: subtotal,
        deliveryCost: deliveryCost,
        total: total
    };
    
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Очистить корзину
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    
    // Закрыть модальные окна
    document.getElementById('order-modal').classList.remove('active');
    
    // Показать уведомление
    showNotification(`Заказ №${order.id} оформлен! Мы свяжемся с вами для подтверждения.`);
    
    // Обновить историю заказов
    if (document.getElementById('orders-section').classList.contains('active')) {
        loadOrderHistory();
    }
    
    // Отправить уведомление администратору (в реальном приложении)
    if (siteSettings.emailNotifications) {
        notifyAdminAboutNewOrder(order);
    }
}

// Получить текстовое описание способа оплаты
function getPaymentMethodText(method) {
    const methods = {
        'cash': 'Наличные при получении',
        'qr': 'QR-код при получении',
        'card': 'Картой при получении'
    };
    return methods[method] || method;
}

// Уведомить администратора о новом заказе
function notifyAdminAboutNewOrder(order) {
    console.log(`Новый заказ №${order.id} от ${order.customerName}`);
    // В реальном приложении здесь будет отправка email или push-уведомления
}

// Показать модальное окно входа
function showLoginModal() {
    const form = document.getElementById('login-form');
    if (form) {
        form.innerHTML = `
            <div class="demo-notice">
                <h4><i class="fas fa-info-circle"></i> Демо-доступы:</h4>
                <div class="demo-accounts">
                    <div class="demo-account">
                        <strong>Администратор:</strong><br>
                        Email: <code>admin@sobko.ru</code><br>
                        Пароль: <code>admin123</code>
                    </div>
                    <div class="demo-account">
                        <strong>Пользователь:</strong><br>
                        Email: <code>olga@sobko.ru</code><br>
                        Пароль: <code>olga123</code>
                    </div>
                </div>
            </div>
            
            <div class="form-group">
                <label for="login-email">Email *</label>
                <input type="email" id="login-email" required placeholder="Введите email">
            </div>
            
            <div class="form-group">
                <label for="login-password">Пароль *</label>
                <input type="password" id="login-password" required placeholder="Введите пароль">
            </div>
            
            <div class="form-group remember-me">
                <input type="checkbox" id="remember-me" checked>
                <label for="remember-me">Запомнить меня</label>
            </div>
            
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" id="cancel-login">
                    <i class="fas fa-times"></i> Отмена
                </button>
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-sign-in-alt"></i> Войти
                </button>
            </div>
            
            <div class="register-link">
                Нет аккаунта? <a href="#" id="show-register-link">Зарегистрироваться</a>
            </div>
        `;
        
        // Обработчик отмены
        const cancelBtn = form.querySelector('#cancel-login');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', function() {
                document.getElementById('login-modal').classList.remove('active');
            });
        }
        
        // Обработчик перехода к регистрации
        const registerLink = form.querySelector('#show-register-link');
        if (registerLink) {
            registerLink.addEventListener('click', function(e) {
                e.preventDefault();
                document.getElementById('login-modal').classList.remove('active');
                showRegisterModal();
            });
        }
        
        // Обработчик отправки формы
        form.onsubmit = function(e) {
            e.preventDefault();
            handleLogin();
        };
    }
    
    document.getElementById('login-modal').classList.add('active');
}

// Показать модальное окно регистрации
function showRegisterModal() {
    const form = document.getElementById('register-form');
    if (form) {
        form.innerHTML = `
            <div class="form-group">
                <label for="register-name">Имя *</label>
                <input type="text" id="register-name" required placeholder="Введите ваше имя">
            </div>
            
            <div class="form-group">
                <label for="register-email">Email *</label>
                <input type="email" id="register-email" required placeholder="example@email.com">
            </div>
            
            <div class="form-group">
                <label for="register-phone">Телефон *</label>
                <input type="tel" id="register-phone" required placeholder="+7 (999) 123-45-67">
            </div>
            
            <div class="form-group">
                <label for="register-password">Пароль *</label>
                <input type="password" id="register-password" required placeholder="Не менее 6 символов">
            </div>
            
            <div class="form-group">
                <label for="register-password-confirm">Подтвердите пароль *</label>
                <input type="password" id="register-password-confirm" required placeholder="Повторите пароль">
            </div>
            
            <div class="form-group agreement">
                <input type="checkbox" id="user-agreement" required>
                <label for="user-agreement">Я согласен с <a href="#" onclick="showUserAgreement()">правилами обработки данных</a></label>
            </div>
            
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" id="cancel-register">
                    <i class="fas fa-times"></i> Отмена
                </button>
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-user-plus"></i> Зарегистрироваться
                </button>
            </div>
            
            <div class="login-link">
                Уже есть аккаунт? <a href="#" id="show-login-link">Войти</a>
            </div>
        `;
        
        // Обработчик отмены
        const cancelBtn = form.querySelector('#cancel-register');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', function() {
                document.getElementById('register-modal').classList.remove('active');
            });
        }
        
        // Обработчик перехода ко входу
        const loginLink = form.querySelector('#show-login-link');
        if (loginLink) {
            loginLink.addEventListener('click', function(e) {
                e.preventDefault();
                document.getElementById('register-modal').classList.remove('active');
                showLoginModal();
            });
        }
        
        // Обработчик отправки формы
        form.onsubmit = function(e) {
            e.preventDefault();
            handleRegister();
        };
    }
    
    document.getElementById('register-modal').classList.add('active');
}

// Обработка входа
function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        showNotification('Заполните все поля', 'error');
        return;
    }
    
    // Поиск пользователя
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Не сохраняем пароль в currentUser
        const { password: _, ...userWithoutPassword } = user;
        currentUser = userWithoutPassword;
        
        // Сохраняем в localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Закрываем модальное окно
        document.getElementById('login-modal').classList.remove('active');
        
        // Обновляем интерфейс
        updateCart();
        updateUserInfo();
        
        // Показываем уведомление
        showNotification(`Добро пожаловать, ${user.name}!`);
        
        // Если пользователь админ и пытался зайти в админ-панель
        if (user.isAdmin && document.getElementById('admin-section').classList.contains('active')) {
            initAdminPanel();
        }
    } else {
        showNotification('Неверный email или пароль', 'error');
    }
}

// Обработка регистрации
function handleRegister() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-password-confirm').value;
    const agreement = document.getElementById('user-agreement').checked;
    
    // Валидация
    if (!name || !email || !phone || !password || !confirmPassword) {
        showNotification('Заполните все поля', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Пароли не совпадают', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Пароль должен быть не менее 6 символов', 'error');
        return;
    }
    
    if (!agreement) {
        showNotification('Необходимо согласие с правилами обработки данных', 'error');
        return;
    }
    
    // Проверка существования пользователя
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        showNotification('Пользователь с таким email уже существует', 'error');
        return;
    }
    
    // Создание нового пользователя
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: name,
        email: email,
        phone: phone,
        password: password, // В реальном приложении пароль должен быть хеширован!
        isAdmin: false,
        createdAt: new Date().toISOString()
    };
    
    // Добавление пользователя
    users.push(newUser);
    saveUsers();
    
    // Автоматический вход
    const { password: _, ...userWithoutPassword } = newUser;
    currentUser = userWithoutPassword;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Закрываем модальное окно
    document.getElementById('register-modal').classList.remove('active');
    
    // Обновляем интерфейс
    updateCart();
    updateUserInfo();
    
    // Показываем уведомление
    showNotification(`Регистрация успешна! Добро пожаловать, ${name}!`);
}

// Выход
function logout() {
    if (confirm('Вы уверены, что хотите выйти?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateCart();
        updateUserInfo();
        showSection('home');
        showNotification('Выход выполнен');
    }
}

// Загрузить историю заказов
function loadOrderHistory() {
    const container = document.getElementById('orders-content');
    if (!container) return;
    
    if (!currentUser) {
        container.innerHTML = `
            <div class="no-orders">
                <i class="fas fa-shopping-cart"></i>
                <h3>История заказов</h3>
                <p>Для просмотра истории заказов необходимо войти в систему</p>
                <button class="btn btn-primary" onclick="showLoginModal()">
                    <i class="fas fa-sign-in-alt"></i> Войти
                </button>
            </div>
        `;
        return;
    }
    
    // Фильтруем заказы текущего пользователя
    const userOrders = orders.filter(order => 
        order.userId === currentUser.id || 
        order.customerPhone === currentUser.phone
    );
    
    if (userOrders.length === 0) {
        container.innerHTML = `
            <div class="no-orders">
                <i class="fas fa-box-open"></i>
                <h3>Заказов пока нет</h3>
                <p>Сделайте свой первый заказ!</p>
                <button class="btn btn-primary" onclick="showSection('products')">
                    <i class="fas fa-shopping-basket"></i> К товарам
                </button>
            </div>
        `;
        return;
    }
    
    // Сортируем по дате (новые сверху)
    userOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let html = `
        <div class="orders-history-header">
            <h3><i class="fas fa-history"></i> История заказов</h3>
            <div class="orders-count">Всего заказов: ${userOrders.length}</div>
        </div>
    `;
    
    userOrders.forEach(order => {
        const date = new Date(order.date).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const deliveryDate = new Date(order.deliveryDate).toLocaleDateString('ru-RU', {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        });
        
        const statusText = getStatusText(order.status);
        const statusClass = getStatusClass(order.status);
        
        html += `
            <div class="order-history-item" data-order-id="${order.id}">
                <div class="order-history-header">
                    <div>
                        <h4>Заказ №${order.id}</h4>
                        <div class="order-meta">
                            <span class="order-date"><i class="far fa-calendar"></i> ${date}</span>
                            <span class="order-delivery-date"><i class="fas fa-truck"></i> ${deliveryDate}, ${order.deliveryTime}</span>
                            <span class="order-payment"><i class="fas fa-credit-card"></i> ${order.paymentMethodText}</span>
                        </div>
                    </div>
                    <div>
                        <span class="status-badge ${statusClass}">${statusText}</span>
                        <div class="order-total-badge">${order.total} руб.</div>
                    </div>
                </div>
                
                <div class="order-items-summary">
                    <h5><i class="fas fa-box"></i> Состав заказа:</h5>
                    <div class="order-items-list">
                        ${order.items.map(item => `
                            <div class="order-item-summary">
                                <span>${item.name} (${item.weight})</span>
                                <span>× ${item.quantity}</span>
                                <span>${item.price * item.quantity} руб.</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="order-details">
                    <div class="order-delivery-info">
                        <strong><i class="fas fa-map-marker-alt"></i> ${order.deliveryType === 'pickup' ? 'Самовывоз' : 'Доставка'}:</strong>
                        ${order.deliveryAddress}
                    </div>
                    
                    ${order.comment ? `
                    <div class="order-comment">
                        <strong><i class="far fa-comment"></i> Комментарий:</strong>
                        ${order.comment}
                    </div>
                    ` : ''}
                    
                    <div class="order-total-details">
                        <div class="total-row">
                            <span>Сумма заказа:</span>
                            <span>${order.subtotal} руб.</span>
                        </div>
                        <div class="total-row">
                            <span>Доставка:</span>
                            <span>${order.deliveryCost} руб.</span>
                        </div>
                        <div class="total-row total">
                            <strong>Итого:</strong>
                            <strong>${order.total} руб.</strong>
                        </div>
                    </div>
                </div>
                
                <div class="order-actions">
                    <button class="btn btn-small" onclick="repeatOrder(${order.id})">
                        <i class="fas fa-redo"></i> Повторить заказ
                    </button>
                    <button class="btn btn-small btn-secondary" onclick="contactAboutOrder(${order.id})">
                        <i class="fas fa-headset"></i> Связаться
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Повторить заказ
function repeatOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    // Очистить текущую корзину
    cart = [];
    
    // Добавить товары из заказа в корзину
    order.items.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                weight: item.weight,
                quantity: item.quantity
            });
        }
    });
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    showNotification('Товары из заказа добавлены в корзину');
    
    // Показать корзину
    updateCartModal();
    document.getElementById('cart-modal').classList.add('active');
}

// Связаться по поводу заказа
function contactAboutOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const phone = order.deliveryType === 'pickup' ? '8 (952) 322-45-85' : '8 (902) 635-33-03';
    const message = `Здравствуйте! У меня вопрос по заказу №${orderId}.`;
    
    showNotification(`Позвоните по телефону: ${phone}`, 'info');
}

// Функции для статусов
function getStatusText(status) {
    const statusMap = {
        'рассмотрен': 'Рассмотрен',
        'готовим': 'Готовим',
        'готов': 'Готов',
        'везём': 'Везём',
        'получите заказ': 'Можно получить',
        'выполнен': 'Выполнен',
        'отменен': 'Отменен'
    };
    return statusMap[status] || status;
}

function getStatusClass(status) {
    const classMap = {
        'рассмотрен': 'status-new',
        'готовим': 'status-processing',
        'готов': 'status-ready',
        'везём': 'status-delivering',
        'получите заказ': 'status-ready',
        'выполнен': 'status-completed',
        'отменен': 'status-cancelled'
    };
    return classMap[status] || 'status-new';
}

// Обновить даты доставки
function updateDeliveryDates() {
    const container = document.getElementById('delivery-dates');
    const cartContainer = document.getElementById('next-delivery-dates');
    
    const today = new Date();
    const dates = [];
    
    // Найти ближайшие 4 пятницы
    for (let i = 0; i < 28; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        if (date.getDay() === 5) { // 5 = пятница
            dates.push(new Date(date));
            if (dates.length >= 4) break;
        }
    }
    
    const datesHTML = dates.map(date => {
        const isToday = date.toDateString() === today.toDateString();
        const day = date.getDate();
        const month = date.toLocaleDateString('ru-RU', { month: 'long' });
        const weekday = date.toLocaleDateString('ru-RU', { weekday: 'long' });
        
        return `
            <div class="delivery-date ${isToday ? 'today' : ''}">
                <div class="day">${day}</div>
                <div class="month">${month}</div>
                <div class="weekday">${weekday}</div>
            </div>
        `;
    }).join('');
    
    if (container) {
        container.innerHTML = `
            <div class="delivery-dates-list">
                ${datesHTML}
            </div>
        `;
    }
    
    if (cartContainer && dates.length > 0) {
        const nextFriday = dates[0];
        const formattedDate = nextFriday.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            weekday: 'long'
        });
        cartContainer.innerHTML = `
            <p><strong>Ближайшая доставка:</strong> ${formattedDate}</p>
        `;
    }
}

// Создать снежинки
function createSnowflakes() {
    const snowContainer = document.getElementById('snow-background');
    if (!snowContainer) return;
    
    snowContainer.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        
        const size = Math.random() * 5 + 2;
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.left = `${Math.random() * 100}%`;
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        snowflake.style.animationDuration = `${Math.random() * 5 + 5}s`;
        snowflake.style.animationDelay = `${Math.random() * 5}s`;
        
        snowContainer.appendChild(snowflake);
    }
}

// Показать уведомление
function showNotification(message, type = 'success') {
    // Удалить старые уведомления
    const oldNotifications = document.querySelectorAll('.notification');
    oldNotifications.forEach(notification => notification.remove());
    
    // Создать новое уведомление
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Цвет в зависимости от типа
    if (type === 'error') {
        notification.style.backgroundColor = '#f44336';
    } else if (type === 'warning') {
        notification.style.backgroundColor = '#ff9800';
    } else if (type === 'info') {
        notification.style.backgroundColor = '#2196f3';
    }
    
    document.body.appendChild(notification);
    
    // Автоматическое удаление через 3 секунды
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// АДМИН-ПАНЕЛЬ //

// Инициализация админ-панели
function initAdminPanel() {
    console.log('Инициализация админ-панели');
    
    // Настроить вкладки
    setupAdminTabs();
    
    // Загрузить настройки дизайна
    loadDesignSettings();
    
    // Загрузить товары для админки
    loadAdminProductsList();
    
    // Загрузить заказы
    loadAdminOrders('all');
    
    // Загрузить настройки
    loadAdminSettings();
    
    // Загрузить контент
    loadAdminContent();
    
    // Настроить обработчики админки
    setupAdminEventListeners();
}

// Настроить вкладки админки
function setupAdminTabs() {
    const tabs = document.querySelectorAll('.admin-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            if (tabId) {
                showAdminTab(tabId);
            }
        });
    });
    
    // Показать первую вкладку
    showAdminTab('design');
}

// Показать вкладку админки
function showAdminTab(tabId) {
    // Скрыть все вкладки
    document.querySelectorAll('.admin-tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Скрыть все кнопки вкладок
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Показать выбранную вкладку
    const targetTab = document.getElementById(tabId + '-tab');
    const targetButton = document.querySelector(`.admin-tab[data-tab="${tabId}"]`);
    
    if (targetTab) {
        targetTab.classList.add('active');
        
        // Загрузить данные для вкладки
        if (tabId === 'products-admin') {
            loadAdminProductsList();
        } else if (tabId === 'orders-admin') {
            loadAdminOrders('all');
        } else if (tabId === 'analytics') {
            loadAnalytics();
        }
    }
    
    if (targetButton) {
        targetButton.classList.add('active');
    }
}

// Настроить обработчики админки
function setupAdminEventListeners() {
	
	const showProductionSummaryBtn = document.getElementById('show-production-summary');
if (showProductionSummaryBtn) {
    showProductionSummaryBtn.addEventListener('click', function() {
        showProductionSummary();
    });
}
    // Кнопка добавления товара
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', function() {
            showProductForm();
        });
    }
    
    // Кнопка сохранения контента
    const saveContentBtn = document.getElementById('save-content');
    if (saveContentBtn) {
        saveContentBtn.addEventListener('click', function() {
            saveAdminContent();
        });
    }
    
    // Кнопка сохранения настроек
    const saveSettingsBtn = document.getElementById('save-settings');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', function() {
            saveAdminSettings();
        });
    }
    
    // Кнопка применения дизайна
    const applyDesignBtn = document.getElementById('apply-design');
    if (applyDesignBtn) {
        applyDesignBtn.addEventListener('click', function() {
            applyAdminDesign();
        });
    }
    
    // Фильтр заказов
    const orderFilter = document.getElementById('order-filter');
    if (orderFilter) {
        orderFilter.addEventListener('change', function() {
            loadAdminOrders(this.value);
        });
    }
    
    // Кнопка экспорта заказов
    const exportOrdersBtn = document.getElementById('export-orders-btn');
    if (exportOrdersBtn) {
        exportOrdersBtn.addEventListener('click', function() {
            exportOrders();
        });
    }
    
    // Кнопка загрузки аналитики
    const loadAnalyticsBtn = document.getElementById('load-analytics-btn');
    if (loadAnalyticsBtn) {
        loadAnalyticsBtn.addEventListener('click', function() {
            loadAnalytics();
        });
    }
    
    // Кнопка показа всех товаров
    const showAllProductsBtn = document.getElementById('show-all-products-btn');
    if (showAllProductsBtn) {
        showAllProductsBtn.addEventListener('click', function() {
            showAllProductsSummary();
        });
    }
    
    // Цветовые схемы
    document.querySelectorAll('.color-scheme').forEach(scheme => {
        scheme.addEventListener('click', function() {
            selectColorScheme(this.getAttribute('data-scheme'));
        });
    });
    
    // Кнопки синхронизации
    document.querySelectorAll('.sync-option .btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const optionTitle = this.closest('.sync-option').querySelector('h4').textContent;
            showSyncInstructions(optionTitle);
        });
    });
}

// Загрузить настройки дизайна
function loadDesignSettings() {
    // Основные цвета
    const primaryColor = document.getElementById('primary-color');
    const secondaryColor = document.getElementById('secondary-color');
    const accentColor = document.getElementById('accent-color');
    
    if (primaryColor && siteSettings.colors?.primary) {
        primaryColor.value = siteSettings.colors.primary;
    }
    if (secondaryColor && siteSettings.colors?.secondary) {
        secondaryColor.value = siteSettings.colors.secondary;
    }
    if (accentColor && siteSettings.colors?.accent) {
        accentColor.value = siteSettings.colors.accent;
    }
    
    // Текст логотипа
    const logoTextInput = document.getElementById('logo-text-input');
    const logoSubtextInput = document.getElementById('logo-subtext-input');
    
    if (logoTextInput && siteSettings.content?.siteTitle) {
        logoTextInput.value = siteSettings.content.siteTitle;
    }
    if (logoSubtextInput && siteSettings.content?.siteSubtitle) {
        logoSubtextInput.value = siteSettings.content.siteSubtitle;
    }
    
    // Фон
    const backgroundType = document.getElementById('background-type');
    if (backgroundType && siteSettings.background) {
        backgroundType.value = siteSettings.background;
    }
    
    // Обновить предпросмотр
    updateCustomPreview();
}

// Выбрать цветовую схему
function selectColorScheme(schemeName) {
    // Убрать активный класс у всех схем
    document.querySelectorAll('.color-scheme').forEach(s => s.classList.remove('active'));
    
    // Добавить активный класс выбранной схеме
    const selectedScheme = document.querySelector(`.color-scheme[data-scheme="${schemeName}"]`);
    if (selectedScheme) {
        selectedScheme.classList.add('active');
    }
    
    let primary, secondary, accent;
    
    switch(schemeName) {
        case 'newyear':
            primary = '#d32f2f';
            secondary = '#2e7d32';
            accent = '#ff9800';
            break;
        case 'cheese':
            primary = '#ff9800';
            secondary = '#795548';
            accent = '#8d6e63';
            break;
        case 'green':
            primary = '#4caf50';
            secondary = '#2e7d32';
            accent = '#8bc34a';
            break;
        case 'custom':
            // Оставить текущие цвета
            return;
        default:
            primary = '#d32f2f';
            secondary = '#2e7d32';
            accent = '#ff9800';
    }
    
    // Установить цвета в пикеры
    const primaryColor = document.getElementById('primary-color');
    const secondaryColor = document.getElementById('secondary-color');
    const accentColor = document.getElementById('accent-color');
    
    if (primaryColor) primaryColor.value = primary;
    if (secondaryColor) secondaryColor.value = secondary;
    if (accentColor) accentColor.value = accent;
    
    // Обновить предпросмотр
    updateCustomPreview();
}

// Обновить предпросмотр кастомной схемы
function updateCustomPreview() {
    const primaryColor = document.getElementById('primary-color')?.value || '#d32f2f';
    const secondaryColor = document.getElementById('secondary-color')?.value || '#2e7d32';
    const accentColor = document.getElementById('accent-color')?.value || '#ff9800';
    
    const customPreview = document.getElementById('custom-color-preview');
    if (customPreview) {
        customPreview.style.background = `linear-gradient(135deg, ${primaryColor}, ${secondaryColor}, ${accentColor})`;
    }
}

// Применить дизайн
function applyAdminDesign() {
    const primaryColor = document.getElementById('primary-color').value;
    const secondaryColor = document.getElementById('secondary-color').value;
    const accentColor = document.getElementById('accent-color').value;
    const logoText = document.getElementById('logo-text-input').value;
    const logoSubtext = document.getElementById('logo-subtext-input').value;
    const backgroundType = document.getElementById('background-type').value;
    
    // Сохранить настройки
    siteSettings.colors = {
        primary: primaryColor,
        secondary: secondaryColor,
        accent: accentColor
    };
    
    if (!siteSettings.content) siteSettings.content = {};
    siteSettings.content.siteTitle = logoText;
    siteSettings.content.siteSubtitle = logoSubtext;
    
    siteSettings.background = backgroundType;
    
    // Сохранить в localStorage
    localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
    
    // Применить настройки
    applySiteSettings();
    
    // Изменить фон
    changeBackgroundType(backgroundType);
    
    showNotification('Дизайн успешно применен!');
}

// Изменить тип фона
function changeBackgroundType(type) {
    // Удалить предыдущие классы фона
    document.body.classList.remove('background-snow', 'background-cheese', 'background-none');
    
    // Добавить новый класс фона
    document.body.classList.add(`background-${type}`);
    
    // Обновить снежинки
    if (type === 'snow') {
        createSnowflakes();
    } else {
        const snowContainer = document.getElementById('snow-background');
        if (snowContainer) snowContainer.innerHTML = '';
    }
    
    // Обновить сырный фон
    if (type === 'cheese' && !document.querySelector('.cheese-background')) {
        const cheeseBg = document.createElement('div');
        cheeseBg.className = 'cheese-background';
        document.body.appendChild(cheeseBg);
    } else if (type !== 'cheese') {
        const cheeseBg = document.querySelector('.cheese-background');
        if (cheeseBg) cheeseBg.remove();
    }
}

// Загрузить список товаров для админки
function loadAdminProductsList() {
    const container = document.getElementById('products-list-admin');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (products.length === 0) {
        container.innerHTML = '<p>Товаров нет</p>';
        return;
    }
    
    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product-item-admin';
        productElement.innerHTML = `
            <div class="product-info-admin">
                <h4>${product.name}</h4>
                <div class="product-details">
                    <span class="product-category">${getCategoryName(product.category)}</span>
                    <span class="product-weight">${product.weight}</span>
                    <span class="product-price">${product.price} руб.</span>
                </div>
                ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
            </div>
            <div class="product-actions">
                <button class="edit-product" data-id="${product.id}">
                    <i class="fas fa-edit"></i> Изменить
                </button>
                <button class="delete-product" data-id="${product.id}">
                    <i class="fas fa-trash"></i> Удалить
                </button>
            </div>
        `;
        
        container.appendChild(productElement);
    });
    
    // Добавить обработчики для кнопок
    container.querySelectorAll('.edit-product').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            editProduct(productId);
        });
    });
    
    container.querySelectorAll('.delete-product').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            deleteProductAdmin(productId);
        });
    });
}

// Получить название категории
function getCategoryName(categoryKey) {
    const categories = {
        'cheese': 'Сыры',
        'meat': 'Мясная продукция',
        'dessert': 'Десерты',
        'dairy': 'Молочная продукция'
    };
    return categories[categoryKey] || categoryKey;
}

// Показать форму товара
function showProductForm(productId = null) {
    const isEdit = productId !== null;
    const product = isEdit ? products.find(p => p.id === productId) : null;
    
    document.getElementById('product-modal-title').textContent = 
        isEdit ? 'Редактировать товар' : 'Добавить товар';
    
    const form = document.getElementById('product-form');
    form.innerHTML = `
        <div class="form-group">
            <label for="product-name">Название товара *</label>
            <input type="text" id="product-name" value="${product?.name || ''}" required 
                   placeholder="Например: Камамбер">
        </div>
        
        <div class="form-group">
            <label for="product-category">Категория *</label>
            <select id="product-category" required>
                <option value="">Выберите категорию</option>
                <option value="cheese" ${product?.category === 'cheese' ? 'selected' : ''}>Сыры</option>
                <option value="meat" ${product?.category === 'meat' ? 'selected' : ''}>Мясная продукция</option>
                <option value="dessert" ${product?.category === 'dessert' ? 'selected' : ''}>Десерты</option>
                <option value="dairy" ${product?.category === 'dairy' ? 'selected' : ''}>Молочная продукция</option>
            </select>
        </div>
        
        <div class="form-group">
            <label for="product-description">Описание *</label>
            <textarea id="product-description" rows="3" required 
                      placeholder="Подробное описание товара">${product?.description || ''}</textarea>
        </div>
        
        <div class="form-group">
            <label for="product-weight">Вес/объем *</label>
            <input type="text" id="product-weight" value="${product?.weight || ''}" required 
                   placeholder="Например: 200г, 1л, 500г">
        </div>
        
        <div class="form-group">
            <label for="product-price">Цена (руб.) *</label>
            <input type="number" id="product-price" value="${product?.price || ''}" min="0" step="0.01" required 
                   placeholder="0.00">
        </div>
        
        <div class="form-group">
            <label for="product-image">URL изображения</label>
            <input type="text" id="product-image" value="${product?.image || ''}" 
                   placeholder="https://example.com/image.jpg">
            <small>Оставьте пустым, чтобы использовать иконку по умолчанию</small>
        </div>
        
        <div class="form-group">
            <label>Загрузить изображение</label>
            <input type="file" id="product-image-upload" accept="image/*">
            <div id="product-image-preview" class="image-preview-container">
                ${product?.image ? `<img src="${product.image}" alt="Preview" class="image-preview">` : ''}
            </div>
        </div>
        
        <input type="hidden" id="product-id" value="${productId || ''}">
        
        <div class="form-actions">
            <button type="button" class="btn btn-secondary" id="cancel-product">
                <i class="fas fa-times"></i> Отмена
            </button>
            <button type="submit" class="btn btn-primary">
                <i class="fas fa-save"></i> ${isEdit ? 'Сохранить' : 'Добавить'}
            </button>
        </div>
    `;
    
    // Обработчик отмены
    const cancelBtn = form.querySelector('#cancel-product');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            document.getElementById('product-modal').classList.remove('active');
        });
    }
    
    // Обработчик загрузки изображения
    const imageUpload = form.querySelector('#product-image-upload');
    if (imageUpload) {
        imageUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const preview = form.querySelector('#product-image-preview');
                    preview.innerHTML = `<img src="${event.target.result}" alt="Preview" class="image-preview">`;
                    
                    // Установить значение в поле URL
                    const imageUrlInput = form.querySelector('#product-image');
                    if (imageUrlInput) {
                        imageUrlInput.value = event.target.result;
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Обработчик отправки формы
    form.onsubmit = function(e) {
        e.preventDefault();
        saveProductAdmin(productId);
    };
    
    document.getElementById('product-modal').classList.add('active');
}

// Сохранить товар (админка)
function saveProductAdmin(productId = null) {
    const isEdit = productId !== null;
    
    const product = {
        id: isEdit ? productId : (products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1),
        name: document.getElementById('product-name').value,
        category: document.getElementById('product-category').value,
        description: document.getElementById('product-description').value,
        weight: document.getElementById('product-weight').value,
        price: parseFloat(document.getElementById('product-price').value),
        image: document.getElementById('product-image').value || ''
    };
    
    if (isEdit) {
        const index = products.findIndex(p => p.id === productId);
        if (index !== -1) {
            products[index] = product;
        }
    } else {
        products.push(product);
    }
    
    localStorage.setItem('products', JSON.stringify(products));
    document.getElementById('product-modal').classList.remove('active');
    
    // Обновить отображение
    if (document.getElementById('products-section').classList.contains('active')) {
        loadProductsToPage();
    }
    
    if (document.getElementById('products-admin-tab').classList.contains('active')) {
        loadAdminProductsList();
    }
    
    showNotification(`Товар "${product.name}" ${isEdit ? 'сохранен' : 'добавлен'}`);
}

// Редактировать товар
function editProduct(productId) {
    showProductForm(productId);
}

// Удалить товар (админка)
function deleteProductAdmin(productId) {
    if (confirm('Вы уверены, что хотите удалить этот товар?')) {
        products = products.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(products));
        
        // Обновить отображение
        if (document.getElementById('products-section').classList.contains('active')) {
            loadProductsToPage();
        }
        
        if (document.getElementById('products-admin-tab').classList.contains('active')) {
            loadAdminProductsList();
        }
        
        showNotification('Товар удален');
    }
}

// Загрузить заказы для админки
function loadAdminOrders(filter = 'all') {
    const container = document.getElementById('admin-orders-list');
    if (!container) return;
    
    let filteredOrders = [...orders];
    
    // Применить фильтр
    if (filter !== 'all') {
        const today = new Date();
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        
        switch(filter) {
            case 'today':
                filteredOrders = orders.filter(order => {
                    const orderDate = new Date(order.date);
                    return orderDate.toDateString() === today.toDateString();
                });
                break;
            case 'week':
                filteredOrders = orders.filter(order => {
                    const orderDate = new Date(order.date);
                    return orderDate >= weekAgo;
                });
                break;
            case 'new':
                filteredOrders = orders.filter(order => order.status === 'рассмотрен');
                break;
            case 'processing':
                filteredOrders = orders.filter(order => 
                    order.status === 'готовим' || order.status === 'готов'
                );
                break;
            case 'delivery':
                filteredOrders = orders.filter(order => order.status === 'везём');
                break;
            case 'completed':
                filteredOrders = orders.filter(order => 
                    order.status === 'получите заказ' || order.status === 'выполнен'
                );
                break;
        }
    }
    
    container.innerHTML = '';
    
    if (filteredOrders.length === 0) {
        container.innerHTML = '<p>Заказов нет</p>';
        return;
    }
    
    // Сортировка по дате (новые сверху)
    filteredOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Кнопки управления выделением
    const headerHTML = `
        <div class="orders-management-header">
            <div class="orders-count">
                <i class="fas fa-box"></i> Найдено заказов: ${filteredOrders.length}
            </div>
            <div class="bulk-actions" id="bulk-actions" style="display: none;">
                <button class="btn btn-small" onclick="showSelectedOrdersDetails()">
                    <i class="fas fa-chart-pie"></i> Сводка по выделенным
                </button>
                <button class="btn btn-small btn-secondary" onclick="changeSelectedOrdersStatus()">
                    <i class="fas fa-sync"></i> Изменить статус
                </button>
                <button class="btn btn-small btn-danger" onclick="clearSelection()">
                    <i class="fas fa-times"></i> Снять выделение
                </button>
            </div>
        </div>
    `;
    
    container.innerHTML = headerHTML;
    
    // Создаем контейнер для заказов
    const ordersContainer = document.createElement('div');
    ordersContainer.className = 'admin-orders-container';
    
    filteredOrders.forEach(order => {
        const orderDate = new Date(order.date);
        const deliveryDate = new Date(order.deliveryDate);
        
        const dateStr = orderDate.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const deliveryDateStr = deliveryDate.toLocaleDateString('ru-RU', {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        });
        
        const statusText = getStatusText(order.status);
        const statusClass = getStatusClass(order.status);
        
        const orderElement = document.createElement('div');
        orderElement.className = 'admin-order';
        orderElement.setAttribute('data-order-id', order.id);
        orderElement.innerHTML = `
            <div class="order-select">
                <input type="checkbox" class="order-checkbox" data-order-id="${order.id}" 
                       onchange="toggleOrderSelection(${order.id}, this.checked)">
            </div>
            
            <div class="order-main-info">
                <div class="order-header">
                    <div>
                        <h4>Заказ №${order.id}</h4>
                        <div class="order-meta">
                            <span class="order-date"><i class="far fa-calendar"></i> ${dateStr}</span>
                            <span class="customer-info">
                                <i class="fas fa-user"></i> ${order.customerName} 
                                <i class="fas fa-phone ml-2"></i> ${order.customerPhone}
                            </span>
                        </div>
                    </div>
                    <div class="order-status-control">
                        <select class="order-status-select" data-order-id="${order.id}" 
                                onchange="updateOrderStatus(${order.id}, this.value)">
                            <option value="рассмотрен" ${order.status === 'рассмотрен' ? 'selected' : ''}>Рассмотрен</option>
                            <option value="готовим" ${order.status === 'готовим' ? 'selected' : ''}>Готовим</option>
                            <option value="готов" ${order.status === 'готов' ? 'selected' : ''}>Готов</option>
                            <option value="везём" ${order.status === 'везём' ? 'selected' : ''}>Везём</option>
                            <option value="получите заказ" ${order.status === 'получите заказ' ? 'selected' : ''}>Можно получить</option>
                            <option value="выполнен" ${order.status === 'выполнен' ? 'selected' : ''}>Выполнен</option>
                            <option value="отменен" ${order.status === 'отменен' ? 'selected' : ''}>Отменен</option>
                        </select>
                        <span class="status-badge ${statusClass}">${statusText}</span>
                    </div>
                </div>
                
                <div class="order-details">
                    <div class="order-delivery-info">
                        <strong><i class="fas fa-shipping-fast"></i> ${order.deliveryType === 'pickup' ? 'Самовывоз' : 'Доставка'}:</strong>
                        ${order.deliveryAddress}
                        <br>
                        <strong><i class="far fa-calendar-check"></i> Дата получения:</strong>
                        ${deliveryDateStr}, ${order.deliveryTime}
                    </div>
                    
                    <div class="order-payment-info">
                        <strong><i class="fas fa-credit-card"></i> Оплата:</strong>
                        ${order.paymentMethodText}
                        <span class="order-total">${order.total} руб.</span>
                    </div>
                </div>
                
                <div class="order-items">
                    <h5><i class="fas fa-box-open"></i> Состав заказа:</h5>
                    <div class="order-items-list">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <span class="item-name">${item.name} (${item.weight})</span>
                                <span class="item-quantity">× ${item.quantity}</span>
                                <span class="item-price">${item.price * item.quantity} руб.</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                ${order.comment ? `
                <div class="order-comment">
                    <strong><i class="far fa-comment-dots"></i> Комментарий:</strong>
                    ${order.comment}
                </div>
                ` : ''}
                
                <div class="order-actions">
                    <button class="btn btn-small" onclick="contactCustomer(${order.id})">
                        <i class="fas fa-phone"></i> Позвонить
                    </button>
                    <button class="btn btn-small btn-secondary" onclick="viewOrderDetails(${order.id})">
                        <i class="fas fa-eye"></i> Подробнее
                    </button>
                    <button class="btn btn-small btn-danger" onclick="cancelOrder(${order.id})">
                        <i class="fas fa-times"></i> Отменить
                    </button>
                </div>
            </div>
        `;
        
        ordersContainer.appendChild(orderElement);
    });
    
    container.appendChild(ordersContainer);
}

// Переключить выделение заказа
function toggleOrderSelection(orderId, isSelected) {
    if (isSelected) {
        if (!selectedOrders.includes(orderId)) {
            selectedOrders.push(orderId);
        }
    } else {
        selectedOrders = selectedOrders.filter(id => id !== orderId);
    }
    
    // Показать/скрыть кнопки массовых действий
    const bulkActions = document.getElementById('bulk-actions');
    if (bulkActions) {
        if (selectedOrders.length > 0) {
            bulkActions.style.display = 'flex';
            bulkActions.innerHTML = `
                <div class="selected-count">
                    <i class="fas fa-check-circle"></i> Выбрано: ${selectedOrders.length}
                </div>
                <button class="btn btn-small" onclick="showSelectedOrdersDetails()">
                    <i class="fas fa-chart-pie"></i> Сводка по товарам
                </button>
                <button class="btn btn-small btn-secondary" onclick="changeSelectedOrdersStatus()">
                    <i class="fas fa-sync"></i> Изменить статус
                </button>
                <button class="btn btn-small btn-primary" onclick="printSelectedOrders()">
                    <i class="fas fa-print"></i> Печать
                </button>
                <button class="btn btn-small btn-danger" onclick="clearSelection()">
                    <i class="fas fa-times"></i> Снять выделение
                </button>
            `;
        } else {
            bulkActions.style.display = 'none';
        }
    }
}

// Показать детали выделенных заказов (сводка по товарам)
function showSelectedOrdersDetails() {
    if (selectedOrders.length === 0) {
        showNotification('Выберите заказы для просмотра сводки', 'warning');
        return;
    }
    
    // Получить выбранные заказы
    const selectedOrdersData = orders.filter(order => selectedOrders.includes(order.id));
    
    if (selectedOrdersData.length === 0) {
        showNotification('Заказы не найдены', 'error');
        return;
    }
    
    // Собрать статистику по товарам
    const productsSummary = {};
    
    selectedOrdersData.forEach(order => {
        order.items.forEach(item => {
            const key = `${item.name} (${item.weight})`;
            if (!productsSummary[key]) {
                productsSummary[key] = {
                    name: item.name,
                    weight: item.weight,
                    totalQuantity: 0,
                    ordersCount: 0,
                    totalRevenue: 0
                };
            }
            productsSummary[key].totalQuantity += item.quantity;
            productsSummary[key].ordersCount += 1;
            productsSummary[key].totalRevenue += item.price * item.quantity;
        });
    });
    
    // Создать HTML для сводки
    let html = `
        <div class="orders-summary-modal">
            <h3><i class="fas fa-chart-pie"></i> Сводка по ${selectedOrders.length} заказам</h3>
            
            <div class="summary-info">
                <div class="info-card">
                    <h4><i class="fas fa-boxes"></i> Общее количество товаров</h4>
                    <div class="info-value">${Object.values(productsSummary).reduce((sum, p) => sum + p.totalQuantity, 0)} шт.</div>
                </div>
                <div class="info-card">
                    <h4><i class="fas fa-shopping-cart"></i> Уникальных товаров</h4>
                    <div class="info-value">${Object.keys(productsSummary).length} наименований</div>
                </div>
                <div class="info-card">
                    <h4><i class="fas fa-money-bill-wave"></i> Общая сумма</h4>
                    <div class="info-value">${selectedOrdersData.reduce((sum, o) => sum + o.total, 0)} руб.</div>
                </div>
            </div>
            
            <div class="products-summary-table">
                <h4><i class="fas fa-list"></i> Детализация по товарам:</h4>
                <table>
                    <thead>
                        <tr>
                            <th>Товар</th>
                            <th>Вес/объем</th>
                            <th>Общее количество</th>
                            <th>Количество заказов</th>
                            <th>Общая стоимость</th>
                        </tr>
                    </thead>
                    <tbody>
    `;
    
    // Сортировка по количеству (по убыванию)
    const sortedProducts = Object.values(productsSummary).sort((a, b) => b.totalQuantity - a.totalQuantity);
    
    sortedProducts.forEach(product => {
        html += `
            <tr>
                <td><strong>${product.name}</strong></td>
                <td>${product.weight}</td>
                <td><span class="quantity-badge">${product.totalQuantity} шт.</span></td>
                <td>${product.ordersCount} заказ.</td>
                <td><span class="price-badge">${product.totalRevenue} руб.</span></td>
            </tr>
        `;
    });
    
    html += `
                    </tbody>
                </table>
            </div>
            
            <div class="selected-orders-list">
                <h4><i class="fas fa-clipboard-list"></i> Выбранные заказы:</h4>
                <div class="orders-mini-list">
                    ${selectedOrdersData.map(order => `
                        <div class="mini-order">
                            <span class="order-number">№${order.id}</span>
                            <span class="customer-name">${order.customerName}</span>
                            <span class="order-total">${order.total} руб.</span>
                            <span class="status-badge ${getStatusClass(order.status)}">${getStatusText(order.status)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="summary-actions">
                <button class="btn btn-secondary" onclick="printSummary()">
                    <i class="fas fa-print"></i> Печать сводки
                </button>
                <button class="btn btn-primary" onclick="exportSummaryToCSV()">
                    <i class="fas fa-file-export"></i> Экспорт в CSV
                </button>
                <button class="btn" onclick="closeSummaryModal()">
                    <i class="fas fa-times"></i> Закрыть
                </button>
            </div>
        </div>
    `;
    
    // Показать в модальном окне
    document.getElementById('analytics-details').innerHTML = html;
    document.getElementById('analytics-modal').classList.add('active');
}

// Изменить статус выделенных заказов
function changeSelectedOrdersStatus() {
    if (selectedOrders.length === 0) {
        showNotification('Выберите заказы для изменения статуса', 'warning');
        return;
    }
    
    const newStatus = prompt('Введите новый статус для выбранных заказов:\n\n' +
                           'рассмотрен - Рассмотрен\n' +
                           'готовим - Готовим\n' +
                           'готов - Готов\n' +
                           'везём - Везём\n' +
                           'получите заказ - Можно получить\n' +
                           'выполнен - Выполнен\n' +
                           'отменен - Отменен\n\n' +
                           'Текущий статус будет изменен у ' + selectedOrders.length + ' заказов.');
    
    if (!newStatus) return;
    
    const validStatuses = ['рассмотрен', 'готовим', 'готов', 'везём', 'получите заказ', 'выполнен', 'отменен'];
    
    if (!validStatuses.includes(newStatus)) {
        showNotification('Некорректный статус', 'error');
        return;
    }
    
    // Изменить статус у выбранных заказов
    selectedOrders.forEach(orderId => {
        updateOrderStatus(orderId, newStatus);
    });
    
    showNotification(`Статус изменен у ${selectedOrders.length} заказов`);
    clearSelection();
}

// Обновить статус заказа
function updateOrderStatus(orderId, newStatus) {
    const orderIndex = orders.findIndex(order => order.id === orderId);
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Обновить отображение, если страница открыта
        if (document.getElementById('orders-admin-tab').classList.contains('active')) {
            const currentFilter = document.getElementById('order-filter')?.value || 'all';
            loadAdminOrders(currentFilter);
        }
        
        if (document.getElementById('orders-section').classList.contains('active')) {
            loadOrderHistory();
        }
        
        // showNotification(`Статус заказа №${orderId} изменен на "${getStatusText(newStatus)}"`);
    }
}

// Очистить выделение
function clearSelection() {
    selectedOrders = [];
    
    // Снять галочки со всех чекбоксов
    document.querySelectorAll('.order-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Скрыть кнопки массовых действий
    const bulkActions = document.getElementById('bulk-actions');
    if (bulkActions) {
        bulkActions.style.display = 'none';
    }
}

// Позвонить клиенту
function contactCustomer(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        const phone = order.customerPhone.replace(/\D/g, '');
        showNotification(`Позвонить клиенту: ${order.customerName}, ${order.customerPhone}`, 'info');
        
        // В реальном приложении здесь будет звонок
        // window.location.href = `tel:${phone}`;
    }
}

// Просмотреть детали заказа
function viewOrderDetails(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const orderDate = new Date(order.date);
    const deliveryDate = new Date(order.deliveryDate);
    
    const detailsHTML = `
        <div class="order-details-modal">
            <h3><i class="fas fa-file-invoice"></i> Детали заказа №${order.id}</h3>
            
            <div class="order-info-grid">
                <div class="info-section">
                    <h4><i class="fas fa-user"></i> Информация о клиенте</h4>
                    <p><strong>Имя:</strong> ${order.customerName}</p>
                    <p><strong>Телефон:</strong> ${order.customerPhone}</p>
                    <p><strong>Email:</strong> ${order.customerEmail || 'Не указан'}</p>
                </div>
                
                <div class="info-section">
                    <h4><i class="fas fa-shipping-fast"></i> Доставка</h4>
                    <p><strong>Способ:</strong> ${order.deliveryType === 'pickup' ? 'Самовывоз' : 'Доставка'}</p>
                    <p><strong>Адрес:</strong> ${order.deliveryAddress}</p>
                    <p><strong>Дата:</strong> ${deliveryDate.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                    <p><strong>Время:</strong> ${order.deliveryTime}</p>
                </div>
                
                <div class="info-section">
                    <h4><i class="fas fa-credit-card"></i> Оплата</h4>
                    <p><strong>Способ:</strong> ${order.paymentMethodText}</p>
                    <p><strong>Статус:</strong> <span class="status-badge ${getStatusClass(order.status)}">${getStatusText(order.status)}</span></p>
                    <p><strong>Дата заказа:</strong> ${orderDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                </div>
            </div>
            
            <div class="order-items-detailed">
                <h4><i class="fas fa-box-open"></i> Состав заказа</h4>
                <table class="items-table">
                    <thead>
                        <tr>
                            <th>Товар</th>
                            <th>Вес/объем</th>
                            <th>Цена</th>
                            <th>Кол-во</th>
                            <th>Сумма</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${order.items.map(item => `
                            <tr>
                                <td>${item.name}</td>
                                <td>${item.weight}</td>
                                <td>${item.price} руб.</td>
                                <td>${item.quantity}</td>
                                <td>${item.price * item.quantity} руб.</td>
                            </tr>
                        `).join('')}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colspan="4"><strong>Итого:</strong></td>
                            <td><strong>${order.total} руб.</strong></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            
            ${order.comment ? `
            <div class="order-comment-detailed">
                <h4><i class="far fa-comment-dots"></i> Комментарий клиента</h4>
                <div class="comment-content">${order.comment}</div>
            </div>
            ` : ''}
            
            <div class="order-actions-detailed">
                <button class="btn btn-primary" onclick="printOrder(${order.id})">
                    <i class="fas fa-print"></i> Печать заказа
                </button>
                <button class="btn btn-secondary" onclick="contactCustomer(${order.id})">
                    <i class="fas fa-phone"></i> Позвонить клиенту
                </button>
                <button class="btn" onclick="closeOrderDetails()">
                    <i class="fas fa-times"></i> Закрыть
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('analytics-details').innerHTML = detailsHTML;
    document.getElementById('analytics-modal').classList.add('active');
}

// Закрыть детали заказа
function closeOrderDetails() {
    document.getElementById('analytics-modal').classList.remove('active');
}

// Отменить заказ
function cancelOrder(orderId) {
    if (confirm('Вы уверены, что хотите отменить этот заказ?')) {
        updateOrderStatus(orderId, 'отменен');
        showNotification('Заказ отменен');
    }
}

// Печать выбранных заказов
function printSelectedOrders() {
    if (selectedOrders.length === 0) {
        showNotification('Выберите заказы для печати', 'warning');
        return;
    }
    
    const selectedOrdersData = orders.filter(order => selectedOrders.includes(order.id));
    
    let printContent = `
        <html>
        <head>
            <title>Сводка по заказам - Сыроварня SOBKO</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #d32f2f; text-align: center; }
                .order { margin-bottom: 30px; padding: 15px; border: 1px solid #ddd; }
                .order-header { display: flex; justify-content: space-between; margin-bottom: 10px; }
                .order-number { font-weight: bold; font-size: 18px; }
                .customer-info { margin: 5px 0; }
                table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f5f5f5; }
                .total { font-weight: bold; text-align: right; }
                @media print {
                    body { margin: 0; }
                    button { display: none; }
                }
            </style>
        </head>
        <body>
            <h1>Сводка по заказам</h1>
            <p><strong>Дата печати:</strong> ${new Date().toLocaleDateString('ru-RU')}</p>
            <p><strong>Количество заказов:</strong> ${selectedOrdersData.length}</p>
            <hr>
    `;
    
    selectedOrdersData.forEach(order => {
        const orderDate = new Date(order.date);
        printContent += `
            <div class="order">
                <div class="order-header">
                    <div>
                        <div class="order-number">Заказ №${order.id}</div>
                        <div class="customer-info">
                            <strong>Клиент:</strong> ${order.customerName}<br>
                            <strong>Телефон:</strong> ${order.customerPhone}<br>
                            <strong>Дата заказа:</strong> ${orderDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                    <div>
                        <strong>Статус:</strong> ${getStatusText(order.status)}<br>
                        <strong>Способ получения:</strong> ${order.deliveryType === 'pickup' ? 'Самовывоз' : 'Доставка'}<br>
                        <strong>Оплата:</strong> ${order.paymentMethodText}
                    </div>
                </div>
                
                <table>
                    <thead>
                        <tr>
                            <th>Товар</th>
                            <th>Вес/объем</th>
                            <th>Цена</th>
                            <th>Кол-во</th>
                            <th>Сумма</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        order.items.forEach(item => {
            printContent += `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.weight}</td>
                    <td>${item.price} руб.</td>
                    <td>${item.quantity}</td>
                    <td>${item.price * item.quantity} руб.</td>
                </tr>
            `;
        });
        
        printContent += `
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colspan="4" class="total">Итого:</td>
                            <td class="total">${order.total} руб.</td>
                        </tr>
                    </tfoot>
                </table>
                
                ${order.comment ? `<p><strong>Комментарий:</strong> ${order.comment}</p>` : ''}
            </div>
            <hr>
        `;
    });
    
    printContent += `
            <div style="text-align: center; margin-top: 30px;">
                <p>Общая сумма: ${selectedOrdersData.reduce((sum, o) => sum + o.total, 0)} руб.</p>
                <p>Общее количество товаров: ${selectedOrdersData.reduce((sum, o) => sum + o.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0)} шт.</p>
            </div>
            
            <script>
                window.onload = function() {
                    window.print();
                    setTimeout(() => { window.close(); }, 500);
                };
            </script>
        </body>
        </html>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
}

// Экспортировать заказы
function exportOrders() {
    const csv = convertOrdersToCSV(orders);
    downloadCSV(csv, `заказы_${new Date().toISOString().split('T')[0]}.csv`);
    showNotification('Заказы экспортированы в CSV файл');
}

function convertOrdersToCSV(ordersList) {
    let csv = 'ID,Дата,Клиент,Телефон,Email,Способ получения,Адрес,Дата получения,Время получения,Способ оплаты,Статус,Товары,Общая сумма\n';
    
    ordersList.forEach(order => {
        const items = order.items.map(item => 
            `${item.name} (${item.weight}) x${item.quantity}`
        ).join('; ');
        
        const row = [
            order.id,
            new Date(order.date).toLocaleDateString('ru-RU'),
            `"${order.customerName}"`,
            order.customerPhone,
            order.customerEmail || '',
            order.deliveryType === 'pickup' ? 'Самовывоз' : 'Доставка',
            `"${order.deliveryAddress}"`,
            new Date(order.deliveryDate).toLocaleDateString('ru-RU'),
            order.deliveryTime,
            order.paymentMethodText,
            getStatusText(order.status),
            `"${items}"`,
            order.total.toFixed(2)
        ].join(',');
        
        csv += row + '\n';
    });
    
    return csv;
}

function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Экспортировать сводку в CSV
function exportSummaryToCSV() {
    const selectedOrdersData = orders.filter(order => selectedOrders.includes(order.id));
    const productsSummary = {};
    
    selectedOrdersData.forEach(order => {
        order.items.forEach(item => {
            const key = `${item.name} (${item.weight})`;
            if (!productsSummary[key]) {
                productsSummary[key] = {
                    name: item.name,
                    weight: item.weight,
                    totalQuantity: 0,
                    ordersCount: 0,
                    totalRevenue: 0
                };
            }
            productsSummary[key].totalQuantity += item.quantity;
            productsSummary[key].ordersCount += 1;
            productsSummary[key].totalRevenue += item.price * item.quantity;
        });
    });
    
    let csv = 'Товар,Вес/объем,Общее количество,Количество заказов,Общая стоимость\n';
    
    Object.values(productsSummary).forEach(product => {
        csv += `"${product.name}","${product.weight}",${product.totalQuantity},${product.ordersCount},${product.totalRevenue}\n`;
    });
    
    csv += `\nИтого заказов:,${selectedOrdersData.length}\n`;
    csv += `Общая сумма:,${selectedOrdersData.reduce((sum, o) => sum + o.total, 0)}\n`;
    
    downloadCSV(csv, `сводка_заказов_${new Date().toISOString().split('T')[0]}.csv`);
    showNotification('Сводка экспортирована в CSV файл');
}

// Печать сводки
function printSummary() {
    window.print();
}

// Закрыть модальное окно сводки
function closeSummaryModal() {
    document.getElementById('analytics-modal').classList.remove('active');
}

// Загрузить аналитику
function loadAnalytics() {
    // Установить даты по умолчанию
    const endDate = new Date();
    const startDate = new Date(endDate.getTime() - 30 * 24 * 60 * 60 * 1000); // 30 дней назад
    
    const startInput = document.getElementById('analytics-start');
    const endInput = document.getElementById('analytics-end');
    
    if (startInput) startInput.value = startDate.toISOString().split('T')[0];
    if (endInput) endInput.value = endDate.toISOString().split('T')[0];
    
    // Рассчитать аналитику
    calculateAnalytics(startDate, endDate);
}

// Рассчитать аналитику
function calculateAnalytics(startDate, endDate) {
    // Фильтровать заказы по дате
    const filteredOrders = orders.filter(order => {
        const orderDate = new Date(order.date);
        return orderDate >= startDate && orderDate <= endDate;
    });
    
    // Общая статистика
    const totalOrders = filteredOrders.length;
    const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.total, 0);
    
    // Уникальные клиенты
    const uniqueCustomers = [...new Set(filteredOrders.map(order => order.customerPhone))];
    
    // Статистика по товарам
    const productStats = {};
    let totalProductsSold = 0;
    
    filteredOrders.forEach(order => {
        order.items.forEach(item => {
            totalProductsSold += item.quantity;
            
            const key = `${item.name} (${item.weight})`;
            if (!productStats[key]) {
                productStats[key] = {
                    name: item.name,
                    weight: item.weight,
                    quantity: 0,
                    revenue: 0,
                    ordersCount: 0
                };
            }
            productStats[key].quantity += item.quantity;
            productStats[key].revenue += item.price * item.quantity;
            productStats[key].ordersCount += 1;
        });
    });
    
    // Статистика по дням
    const dailyStats = {};
    filteredOrders.forEach(order => {
        const date = new Date(order.date).toLocaleDateString('ru-RU');
        if (!dailyStats[date]) {
            dailyStats[date] = {
                date: date,
                orders: 0,
                revenue: 0,
                customers: new Set()
            };
        }
        dailyStats[date].orders++;
        dailyStats[date].revenue += order.total;
        dailyStats[date].customers.add(order.customerPhone);
    });
    
    // Статистика по клиентам
    const customerStats = {};
    filteredOrders.forEach(order => {
        const customerKey = `${order.customerName}|${order.customerPhone}`;
        if (!customerStats[customerKey]) {
            customerStats[customerKey] = {
                name: order.customerName,
                phone: order.customerPhone,
                orders: 0,
                total: 0,
                lastOrder: order.date,
                firstOrder: order.date
            };
        }
        customerStats[customerKey].orders++;
        customerStats[customerKey].total += order.total;
        if (new Date(order.date) > new Date(customerStats[customerKey].lastOrder)) {
            customerStats[customerKey].lastOrder = order.date;
        }
        if (new Date(order.date) < new Date(customerStats[customerKey].firstOrder)) {
            customerStats[customerKey].firstOrder = order.date;
        }
    });
    
    // Обновить интерфейс
    updateAnalyticsUI(totalOrders, totalRevenue, uniqueCustomers.length, totalProductsSold, productStats, dailyStats, customerStats);
}

// Обновить интерфейс аналитики
function updateAnalyticsUI(totalOrders, totalRevenue, uniqueCustomers, totalProductsSold, productStats, dailyStats, customerStats) {
    // Общая статистика
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('total-revenue').textContent = totalRevenue.toFixed(2) + ' руб';
    document.getElementById('total-customers').textContent = uniqueCustomers;
    document.getElementById('total-products').textContent = totalProductsSold;
    
    // Популярные товары
    const popularProducts = Object.values(productStats)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 10);
    
    const popularProductsHTML = popularProducts.map(product => `
        <div class="popular-item">
            <span class="name">${product.name}</span>
            <span class="details">${product.weight}</span>
            <span class="count">${product.quantity} шт</span>
            <span class="revenue">${product.revenue.toFixed(2)} руб</span>
        </div>
    `).join('');
    
    const popularContainer = document.getElementById('popular-products');
    if (popularContainer) {
        popularContainer.innerHTML = popularProductsHTML || '<p>Нет данных</p>';
    }
    
    // Статистика по дням
    const dailyStatsArray = Object.values(dailyStats)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 14); // Последние 14 дней
    
    const dailyStatsHTML = dailyStatsArray.map(stat => `
        <div class="daily-stat">
            <span class="day">${stat.date}</span>
            <span class="orders">${stat.orders} зак.</span>
            <span class="customers">${stat.customers.size} клиент.</span>
            <span class="amount">${stat.revenue.toFixed(2)} руб</span>
        </div>
    `).join('');
    
    const dailyContainer = document.getElementById('daily-stats');
    if (dailyContainer) {
        dailyContainer.innerHTML = dailyStatsHTML || '<p>Нет данных</p>';
    }
    
    // Сводка по клиентам
    const topCustomers = Object.values(customerStats)
        .sort((a, b) => b.total - a.total)
        .slice(0, 10);
    
    const customersHTML = topCustomers.map(customer => `
        <div class="customer-item">
            <div class="customer-header">
                <span class="customer-name">${customer.name}</span>
                <span class="customer-phone">${customer.phone}</span>
                <span class="customer-stats">
                    <span class="orders-count">${customer.orders} заказ.</span>
                    <span class="total-amount">${customer.total.toFixed(2)} руб</span>
                </span>
            </div>
            <div class="customer-details">
                <div>Первый заказ: ${new Date(customer.firstOrder).toLocaleDateString('ru-RU')}</div>
                <div>Последний заказ: ${new Date(customer.lastOrder).toLocaleDateString('ru-RU')}</div>
                <div>Средний чек: ${(customer.total / customer.orders).toFixed(2)} руб</div>
            </div>
        </div>
    `).join('');
    
    const customersContainer = document.getElementById('customers-summary');
    if (customersContainer) {
        customersContainer.innerHTML = customersHTML || '<p>Нет данных о клиентах</p>';
    }
    
    // Общая сводка по товарам
    const allProducts = Object.values(productStats)
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 15);
    
    const productsHTML = allProducts.map(product => `
        <div class="product-summary-item">
            <span class="name">${product.name}</span>
            <span class="weight">${product.weight}</span>
            <span class="quantity">${product.quantity} шт</span>
            <span class="revenue">${product.revenue.toFixed(2)} руб</span>
        </div>
    `).join('');
    
    const productsContainer = document.getElementById('products-summary');
    if (productsContainer) {
        productsContainer.innerHTML = productsHTML || '<p>Нет данных о товарах</p>';
    }
}

// Показать полную сводку по товарам
function showAllProductsSummary() {
    const productStats = {};
    
    orders.forEach(order => {
        order.items.forEach(item => {
            const key = `${item.name} (${item.weight})`;
            if (!productStats[key]) {
                productStats[key] = {
                    name: item.name,
                    weight: item.weight,
                    quantity: 0,
                    revenue: 0,
                    ordersCount: 0
                };
            }
            productStats[key].quantity += item.quantity;
            productStats[key].revenue += item.price * item.quantity;
            productStats[key].ordersCount += 1;
        });
    });
    
    const allProducts = Object.values(productStats)
        .sort((a, b) => b.revenue - a.revenue);
    
    const detailsHTML = `
        <div class="analytics-details">
            <h3><i class="fas fa-chart-bar"></i> Полная статистика по товарам</h3>
            
            <div class="summary-cards">
                <div class="summary-card">
                    <h4><i class="fas fa-box"></i> Всего товаров в базе</h4>
                    <div class="summary-value">${products.length}</div>
                </div>
                <div class="summary-card">
                    <h4><i class="fas fa-shopping-cart"></i> Товаров продано</h4>
                    <div class="summary-value">${allProducts.length}</div>
                </div>
                <div class="summary-card">
                    <h4><i class="fas fa-cubes"></i> Общее количество продаж</h4>
                    <div class="summary-value">${allProducts.reduce((sum, p) => sum + p.quantity, 0)} шт</div>
                </div>
                <div class="summary-card">
                    <h4><i class="fas fa-money-bill-wave"></i> Общая выручка</h4>
                    <div class="summary-value">${allProducts.reduce((sum, p) => sum + p.revenue, 0).toFixed(2)} руб</div>
                </div>
            </div>
            
            <div class="products-table-container">
                <h4><i class="fas fa-list"></i> Детальная статистика</h4>
                <div class="table-responsive">
                    <table class="products-table">
                        <thead>
                            <tr>
                                <th>Товар</th>
                                <th>Вес/объем</th>
                                <th>Продано, шт</th>
                                <th>Кол-во заказов</th>
                                <th>Выручка, руб</th>
                                <th>Средняя цена, руб</th>
                                <th>Ср. кол-во в заказе</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${allProducts.map(product => {
                                const avgPrice = product.revenue / product.quantity;
                                const avgPerOrder = product.quantity / product.ordersCount;
                                return `
                                    <tr>
                                        <td>${product.name}</td>
                                        <td>${product.weight}</td>
                                        <td>${product.quantity}</td>
                                        <td>${product.ordersCount}</td>
                                        <td>${product.revenue.toFixed(2)}</td>
                                        <td>${avgPrice.toFixed(2)}</td>
                                        <td>${avgPerOrder.toFixed(2)}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colspan="2"><strong>Итого:</strong></td>
                                <td><strong>${allProducts.reduce((sum, p) => sum + p.quantity, 0)}</strong></td>
                                <td><strong>${allProducts.length}</strong></td>
                                <td><strong>${allProducts.reduce((sum, p) => sum + p.revenue, 0).toFixed(2)}</strong></td>
                                <td colspan="2"></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
            
            <div class="action-buttons">
                <button class="btn btn-primary" onclick="exportAllProductsStats()">
                    <i class="fas fa-file-export"></i> Экспорт в CSV
                </button>
                <button class="btn btn-secondary" onclick="printAllProductsStats()">
                    <i class="fas fa-print"></i> Печать отчета
                </button>
                <button class="btn" onclick="closeSummaryModal()">
                    <i class="fas fa-times"></i> Закрыть
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('analytics-details').innerHTML = detailsHTML;
    document.getElementById('analytics-modal').classList.add('active');
}

// Экспортировать статистику всех товаров
function exportAllProductsStats() {
    const productStats = {};
    
    orders.forEach(order => {
        order.items.forEach(item => {
            const key = `${item.name} (${item.weight})`;
            if (!productStats[key]) {
                productStats[key] = {
                    name: item.name,
                    weight: item.weight,
                    quantity: 0,
                    revenue: 0,
                    ordersCount: 0
                };
            }
            productStats[key].quantity += item.quantity;
            productStats[key].revenue += item.price * item.quantity;
            productStats[key].ordersCount += 1;
        });
    });
    
    const allProducts = Object.values(productStats)
        .sort((a, b) => b.revenue - a.revenue);
    
    let csv = 'Товар,Вес/объем,Продано (шт),Количество заказов,Выручка (руб),Средняя цена (руб),Среднее количество в заказе\n';
    
    allProducts.forEach(product => {
        const avgPrice = product.revenue / product.quantity;
        const avgPerOrder = product.quantity / product.ordersCount;
        csv += `"${product.name}","${product.weight}",${product.quantity},${product.ordersCount},${product.revenue.toFixed(2)},${avgPrice.toFixed(2)},${avgPerOrder.toFixed(2)}\n`;
    });
    
    downloadCSV(csv, `статистика_товаров_${new Date().toISOString().split('T')[0]}.csv`);
    showNotification('Статистика товаров экспортирована в CSV файл');
}

// Печать статистики товаров
function printAllProductsStats() {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>Статистика товаров - Сыроварня SOBKO</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #d32f2f; text-align: center; }
                .summary { display: flex; justify-content: space-around; margin: 20px 0; }
                .summary-item { text-align: center; }
                .summary-value { font-size: 24px; font-weight: bold; color: #2e7d32; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f5f5f5; }
                .total { font-weight: bold; background-color: #f9f9f9; }
                @media print {
                    body { margin: 0; }
                    button { display: none; }
                }
            </style>
        </head>
        <body>
            <h1>Статистика товаров - Сыроварня SOBKO</h1>
            <p><strong>Дата отчета:</strong> ${new Date().toLocaleDateString('ru-RU')}</p>
            
            <div class="summary">
                <div class="summary-item">
                    <div>Всего товаров</div>
                    <div class="summary-value">${products.length}</div>
                </div>
                <div class="summary-item">
                    <div>Всего заказов</div>
                    <div class="summary-value">${orders.length}</div>
                </div>
                <div class="summary-item">
                    <div>Общая выручка</div>
                    <div class="summary-value">${orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)} руб</div>
                </div>
            </div>
            
            <h2>Статистика по товарам</h2>
    `);
    
    const productStats = {};
    orders.forEach(order => {
        order.items.forEach(item => {
            const key = `${item.name} (${item.weight})`;
            if (!productStats[key]) {
                productStats[key] = {
                    name: item.name,
                    weight: item.weight,
                    quantity: 0,
                    revenue: 0,
                    ordersCount: 0
                };
            }
            productStats[key].quantity += item.quantity;
            productStats[key].revenue += item.price * item.quantity;
            productStats[key].ordersCount += 1;
        });
    });
    
    const allProducts = Object.values(productStats)
        .sort((a, b) => b.revenue - a.revenue);
    
    printWindow.document.write(`
        <table>
            <thead>
                <tr>
                    <th>Товар</th>
                    <th>Вес/объем</th>
                    <th>Продано, шт</th>
                    <th>Заказов</th>
                    <th>Выручка, руб</th>
                    <th>Средняя цена, руб</th>
                </tr>
            </thead>
            <tbody>
    `);
    
    allProducts.forEach(product => {
        const avgPrice = product.revenue / product.quantity;
        printWindow.document.write(`
            <tr>
                <td>${product.name}</td>
                <td>${product.weight}</td>
                <td>${product.quantity}</td>
                <td>${product.ordersCount}</td>
                <td>${product.revenue.toFixed(2)}</td>
                <td>${avgPrice.toFixed(2)}</td>
            </tr>
        `);
    });
    
    const totalQuantity = allProducts.reduce((sum, p) => sum + p.quantity, 0);
    const totalRevenue = allProducts.reduce((sum, p) => sum + p.revenue, 0);
    
    printWindow.document.write(`
                <tr class="total">
                    <td colspan="2"><strong>ИТОГО:</strong></td>
                    <td><strong>${totalQuantity}</strong></td>
                    <td><strong>${allProducts.length}</strong></td>
                    <td><strong>${totalRevenue.toFixed(2)}</strong></td>
                    <td></td>
                </tr>
            </tbody>
        </table>
        
        <div style="text-align: center; margin-top: 30px;">
            <button onclick="window.print()">Печать</button>
            <button onclick="window.close()">Закрыть</button>
        </div>
        
        <script>
            window.onload = function() {
                // Автоматическая печать
                setTimeout(() => {
                    window.print();
                }, 500);
            };
        </script>
    </body>
    </html>
    `);
    
    printWindow.document.close();
}

// Загрузить контент для админки
function loadAdminContent() {
    const elements = {
        'edit-hero-title': siteSettings.content?.heroTitle || '',
        'edit-hero-content': siteSettings.content?.heroContent || '',
        'edit-about-title': siteSettings.content?.aboutTitle || '',
        'edit-about-content': siteSettings.content?.aboutContent || '',
        'edit-delivery-info': siteSettings.content?.deliveryInfo || ''
    };
    
    for (const [id, value] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.value = value || '';
        }
    }
}

// Сохранить контент админки
function saveAdminContent() {
    if (!siteSettings.content) siteSettings.content = {};
    
    siteSettings.content.heroTitle = document.getElementById('edit-hero-title').value;
    siteSettings.content.heroContent = document.getElementById('edit-hero-content').value;
    siteSettings.content.aboutTitle = document.getElementById('edit-about-title').value;
    siteSettings.content.aboutContent = document.getElementById('edit-about-content').value;
    siteSettings.content.deliveryInfo = document.getElementById('edit-delivery-info').value;
    
    localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
    applySiteSettings();
    
    showNotification('Контент сохранен');
}

// Загрузить настройки админки
function loadAdminSettings() {
    const elements = {
        'site-name': siteSettings.siteName || 'Сыроварня SOBKO',
        'admin-email': siteSettings.adminEmail || 'admin@sobko.ru',
        'free-delivery-min': siteSettings.freeDeliveryMin || 2500
    };
    
    for (const [id, value] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.value = value;
        }
    }
    
    // Уведомления
    const emailNotifications = document.getElementById('email-notifications');
    if (emailNotifications) {
        emailNotifications.checked = siteSettings.emailNotifications !== false;
    }
    
    // Способы оплаты
    const paymentMethods = siteSettings.paymentMethods || ["cash", "qr", "card"];
    document.querySelectorAll('input[name="payment-method"]').forEach(checkbox => {
        checkbox.checked = paymentMethods.includes(checkbox.value);
    });
    
    // Дни доставки
    const deliveryDays = siteSettings.deliveryDays || [5]; // По умолчанию пятница
    document.querySelectorAll('input[name="delivery-day"]').forEach(checkbox => {
        checkbox.checked = deliveryDays.includes(parseInt(checkbox.value));
    });
}

// Сохранить настройки админки
function saveAdminSettings() {
    siteSettings.siteName = document.getElementById('site-name').value;
    siteSettings.adminEmail = document.getElementById('admin-email').value;
    siteSettings.emailNotifications = document.getElementById('email-notifications').checked;
    siteSettings.freeDeliveryMin = parseFloat(document.getElementById('free-delivery-min').value);
    
    // Способы оплаты
    const paymentMethods = [];
    document.querySelectorAll('input[name="payment-method"]:checked').forEach(checkbox => {
        paymentMethods.push(checkbox.value);
    });
    siteSettings.paymentMethods = paymentMethods;
    
    // Дни доставки
    const deliveryDays = [];
    document.querySelectorAll('input[name="delivery-day"]:checked').forEach(checkbox => {
        deliveryDays.push(parseInt(checkbox.value));
    });
    siteSettings.deliveryDays = deliveryDays;
    
    localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
    
    showNotification('Настройки сохранены');
}

// Показать инструкции по синхронизации
function showSyncInstructions(option) {
    let content = '';
    
    if (option === 'Firebase (рекомендуется)') {
        content = `
            <div class="sync-instructions-content">
                <h3><i class="fab fa-google"></i> Настройка Firebase</h3>
                
                <div class="steps">
                    <div class="step">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h4>Создайте проект в Firebase</h4>
                            <p>Перейдите на <a href="https://console.firebase.google.com" target="_blank">console.firebase.google.com</a> и создайте новый проект.</p>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h4>Добавьте веб-приложение</h4>
                            <p>В настройках проекта добавьте новое веб-приложение и получите конфигурацию.</p>
                            <div class="code-block">
// Конфигурация Firebase<br>
const firebaseConfig = {<br>
&nbsp;&nbsp;apiKey: "ВАШ_API_KEY",<br>
&nbsp;&nbsp;authDomain: "ВАШ_ПРОЕКТ.firebaseapp.com",<br>
&nbsp;&nbsp;projectId: "ВАШ_ПРОЕКТ",<br>
&nbsp;&nbsp;storageBucket: "ВАШ_ПРОЕКТ.appspot.com",<br>
&nbsp;&nbsp;messagingSenderId: "ВАШ_SENDER_ID",<br>
&nbsp;&nbsp;appId: "ВАШ_APP_ID"<br>
};
                            </div>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h4>Настройте базу данных Firestore</h4>
                            <p>В разделе Firestore создайте базу данных и настройте правила:</p>
                            <div class="code-block">
// Правила Firestore<br>
rules_version = '2';<br>
service cloud.firestore {<br>
&nbsp;&nbsp;match /databases/{database}/documents {<br>
&nbsp;&nbsp;&nbsp;&nbsp;match /{document=**} {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;allow read, write: if true; // Для теста<br>
&nbsp;&nbsp;&nbsp;&nbsp;}<br>
&nbsp;&nbsp;}<br>
}
                            </div>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h4>Настройте аутентификацию</h4>
                            <p>В разделе Authentication включите метод входа по email/пароль.</p>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">5</div>
                        <div class="step-content">
                            <h4>Создайте коллекции</h4>
                            <p>Создайте следующие коллекции в Firestore:</p>
                            <ul>
                                <li><strong>products</strong> - товары</li>
                                <li><strong>orders</strong> - заказы</li>
                                <li><strong>users</strong> - пользователи</li>
                                <li><strong>settings</strong> - настройки сайта</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="config-form">
                    <h4>Настройка конфигурации</h4>
                    <div class="form-group">
                        <label>API Key:</label>
                        <input type="text" id="firebase-api-key" placeholder="AIzaSyD...">
                    </div>
                    <div class="form-group">
                        <label>Project ID:</label>
                        <input type="text" id="firebase-project-id" placeholder="sobko-cheese">
                    </div>
                    <div class="form-group">
                        <label>App ID:</label>
                        <input type="text" id="firebase-app-id" placeholder="1:1234567890:web:abc123">
                    </div>
                    <button class="btn btn-primary" onclick="saveFirebaseConfig()">
                        <i class="fas fa-save"></i> Сохранить конфигурацию
                    </button>
                </div>
                
                <div class="note">
                    <strong>Примечание:</strong> После настройки Firebase данные будут автоматически синхронизироваться между всеми устройствами.
                </div>
            </div>
        `;
    } else if (option === 'Свой сервер') {
        content = `
            <div class="sync-instructions-content">
                <h3><i class="fas fa-server"></i> Настройка собственного сервера</h3>
                
                <div class="steps">
                    <div class="step">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h4>Требования к серверу</h4>
                            <ul>
                                <li>Хостинг с поддержкой PHP 7.4+ или Node.js 14+</li>
                                <li>База данных MySQL 5.7+ или PostgreSQL</li>
                                <li>Доступ по FTP/SSH</li>
                                <li>SSL сертификат (рекомендуется)</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h4>Структура базы данных</h4>
                            <div class="code-block">
-- Таблица товаров<br>
CREATE TABLE products (<br>
&nbsp;&nbsp;id INT PRIMARY KEY AUTO_INCREMENT,<br>
&nbsp;&nbsp;name VARCHAR(255) NOT NULL,<br>
&nbsp;&nbsp;category VARCHAR(50),<br>
&nbsp;&nbsp;description TEXT,<br>
&nbsp;&nbsp;weight VARCHAR(50),<br>
&nbsp;&nbsp;price DECIMAL(10,2),<br>
&nbsp;&nbsp;image TEXT,<br>
&nbsp;&nbsp;created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP<br>
);<br><br>
-- Таблица заказов<br>
CREATE TABLE orders (<br>
&nbsp;&nbsp;id INT PRIMARY KEY AUTO_INCREMENT,<br>
&nbsp;&nbsp;customer_name VARCHAR(255),<br>
&nbsp;&nbsp;customer_phone VARCHAR(20),<br>
&nbsp;&nbsp;customer_email VARCHAR(255),<br>
&nbsp;&nbsp;delivery_type VARCHAR(50),<br>
&nbsp;&nbsp;delivery_address TEXT,<br>
&nbsp;&nbsp;payment_method VARCHAR(50),<br>
&nbsp;&nbsp;status VARCHAR(50) DEFAULT 'рассмотрен',<br>
&nbsp;&nbsp;total DECIMAL(10,2),<br>
&nbsp;&nbsp;created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP<br>
);
                            </div>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h4>API Endpoints</h4>
                            <p>Создайте следующие API endpoints:</p>
                            <ul>
                                <li><code>GET /api/products</code> - получение товаров</li>
                                <li><code>POST /api/orders</code> - создание заказа</li>
                                <li><code>GET /api/orders</code> - получение заказов</li>
                                <li><code>PUT /api/orders/{id}</code> - обновление статуса</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="config-form">
                    <h4>Настройка подключения</h4>
                    <div class="form-group">
                        <label>URL сервера:</label>
                        <input type="text" id="server-url" placeholder="https://api.yourserver.com">
                    </div>
                    <div class="form-group">
                        <label>API Key:</label>
                        <input type="text" id="server-api-key" placeholder="Ваш секретный ключ">
                    </div>
                    <button class="btn btn-primary" onclick="saveServerConfig()">
                        <i class="fas fa-save"></i> Сохранить настройки
                    </button>
                </div>
            </div>
        `;
    } else if (option === 'Облачное хранилище') {
        content = `
            <div class="sync-instructions-content">
                <h3><i class="fas fa-cloud"></i> Настройка облачной синхронизации</h3>
                
                <div class="steps">
                    <div class="step">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h4>Google Drive API</h4>
                            <ol>
                                <li>Перейдите в <a href="https://console.cloud.google.com" target="_blank">Google Cloud Console</a></li>
                                <li>Создайте новый проект</li>
                                <li>Включите Google Drive API</li>
                                <li>Создайте OAuth 2.0 Client ID</li>
                                <li>Скачайте credentials.json</li>
                            </ol>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h4>Пример кода для синхронизации</h4>
                            <div class="code-block">
// Авторизация в Google Drive<br>
async function authorizeGoogleDrive() {<br>
&nbsp;&nbsp;const client = google.auth.getClient({<br>
&nbsp;&nbsp;&nbsp;&nbsp;keyFile: 'credentials.json',<br>
&nbsp;&nbsp;&nbsp;&nbsp;scopes: ['https://www.googleapis.com/auth/drive']<br>
&nbsp;&nbsp;});<br>
&nbsp;&nbsp;<br>
&nbsp;&nbsp;const drive = google.drive({ version: 'v3', auth: client });<br>
&nbsp;&nbsp;return drive;<br>
}<br><br>
// Загрузка данных в Google Drive<br>
async function uploadToGoogleDrive(data, filename) {<br>
&nbsp;&nbsp;const drive = await authorizeGoogleDrive();<br>
&nbsp;&nbsp;const fileMetadata = {<br>
&nbsp;&nbsp;&nbsp;&nbsp;name: filename,<br>
&nbsp;&nbsp;&nbsp;&nbsp;parents: ['folderId']<br>
&nbsp;&nbsp;};<br>
&nbsp;&nbsp;<br>
&nbsp;&nbsp;const media = {<br>
&nbsp;&nbsp;&nbsp;&nbsp;mimeType: 'application/json',<br>
&nbsp;&nbsp;&nbsp;&nbsp;body: JSON.stringify(data)<br>
&nbsp;&nbsp;};<br>
&nbsp;&nbsp;<br>
&nbsp;&nbsp;const file = await drive.files.create({<br>
&nbsp;&nbsp;&nbsp;&nbsp;resource: fileMetadata,<br>
&nbsp;&nbsp;&nbsp;&nbsp;media: media,<br>
&nbsp;&nbsp;&nbsp;&nbsp;fields: 'id'<br>
&nbsp;&nbsp;});<br>
&nbsp;&nbsp;<br>
&nbsp;&nbsp;return file.data.id;<br>
}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="note">
                    <strong>Примечание:</strong> Облачная синхронизация требует настройки OAuth 2.0 и может быть сложной для реализации.
                </div>
            </div>
        `;
    }
    
    const instructionsContainer = document.getElementById('sync-instructions');
    if (instructionsContainer) {
        instructionsContainer.innerHTML = content;
    }
}

// Сохранить конфигурацию Firebase
function saveFirebaseConfig() {
    const apiKey = document.getElementById('firebase-api-key')?.value;
    const projectId = document.getElementById('firebase-project-id')?.value;
    const appId = document.getElementById('firebase-app-id')?.value;
    
    if (!apiKey || !projectId || !appId) {
        showNotification('Заполните все поля конфигурации', 'error');
        return;
    }
    
    // В реальном приложении здесь будет сохранение в localStorage или отправка на сервер
    const firebaseConfig = {
        apiKey: apiKey,
        projectId: projectId,
        appId: appId,
        configured: true,
        configuredAt: new Date().toISOString()
    };
    
    if (!siteSettings.integrations) siteSettings.integrations = {};
    siteSettings.integrations.firebase = firebaseConfig;
    
    localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
    
    showNotification('Конфигурация Firebase сохранена');
}

// Сохранить конфигурацию сервера
function saveServerConfig() {
    const serverUrl = document.getElementById('server-url')?.value;
    const apiKey = document.getElementById('server-api-key')?.value;
    
    if (!serverUrl || !apiKey) {
        showNotification('Заполните все поля конфигурации', 'error');
        return;
    }
    
    // В реальном приложении здесь будет сохранение в localStorage или отправка на сервер
    const serverConfig = {
        url: serverUrl,
        apiKey: apiKey,
        configured: true,
        configuredAt: new Date().toISOString()
    };
    
    if (!siteSettings.integrations) siteSettings.integrations = {};
    siteSettings.integrations.server = serverConfig;
    
    localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
    
    showNotification('Конфигурация сервера сохранена');
}

// Показать пользовательское соглашение
function showUserAgreement() {
    const agreement = `
        <div class="agreement-modal">
            <h3><i class="fas fa-file-contract"></i> Пользовательское соглашение</h3>
            
            <div class="agreement-content">
                <h4>1. Общие положения</h4>
                <p>1.1. Настоящее Пользовательское соглашение (далее — Соглашение) регулирует отношения между ИП "Сыроварня SOBKO" (далее — Продавец) и пользователем (далее — Пользователь) при использовании сайта и услуг Продавца.</p>
                
                <h4>2. Регистрация и учетная запись</h4>
                <p>2.1. Для оформления заказа Пользователю необходимо пройти регистрацию, предоставив достоверные и актуальные данные.</p>
                <p>2.2. Пользователь несет ответственность за сохранность своих учетных данных.</p>
                
                <h4>3. Оформление и оплата заказов</h4>
                <p>3.1. Заказ считается оформленным после подтверждения Продавцом.</p>
                <p>3.2. Оплата осуществляется наличными при получении или QR-кодом.</p>
                
                <h4>4. Доставка</h4>
                <p>4.1. Доставка осуществляется только по пятницам.</p>
                <p>4.2. Бесплатная доставка предоставляется при заказе от 2500 рублей.</p>
                
                <h4>5. Обработка персональных данных</h4>
                <p>5.1. Регистрируясь на сайте, Пользователь дает согласие на обработку своих персональных данных в соответствии с Федеральным законом №152-ФЗ "О персональных данных".</p>
                <p>5.2. Продавец обязуется использовать персональные данные Пользователя исключительно для целей обработки заказов и информирования о статусе заказа.</p>
                
                <h4>6. Контактная информация</h4>
                <p>ИП "Сыроварня SOBKO"<br>
                Адрес: г. Краснокамск, ул. Геофизиков, 6 ТЦ Добрыня<br>
                Телефон: 8 (952) 322-45-85 (Ольга)<br>
                Email: admin@sobko.ru</p>
            </div>
            
            <div class="agreement-actions">
                <button class="btn btn-primary" onclick="closeAgreementModal()">
                    <i class="fas fa-check"></i> Принимаю условия
                </button>
            </div>
        </div>
    `;
    
    // Создаем модальное окно для соглашения
    let agreementModal = document.getElementById('agreement-modal');
    if (!agreementModal) {
        agreementModal = document.createElement('div');
        agreementModal.id = 'agreement-modal';
        agreementModal.className = 'modal';
        document.body.appendChild(agreementModal);
    }
    
    agreementModal.innerHTML = `
        <div class="modal-content" style="max-width: 800px; max-height: 80vh; overflow-y: auto;">
            <span class="close-modal" onclick="closeAgreementModal()">&times;</span>
            ${agreement}
        </div>
    `;
    
    agreementModal.classList.add('active');
}

// Закрыть окно пользовательского соглашения
function closeAgreementModal() {
    const agreementModal = document.getElementById('agreement-modal');
    if (agreementModal) {
        agreementModal.classList.remove('active');
    }
}

// Показать общую сводку по товарам для приготовления
function showProductionSummary() {
    // Получить все заказы со статусами "рассмотрен" и "готовим"
    const activeOrders = orders.filter(order => 
        order.status === 'рассмотрен' || order.status === 'готовим'
    );
    
    if (activeOrders.length === 0) {
        showNotification('Нет активных заказов для приготовления', 'info');
        return;
    }
    
    // Собрать статистику по товарам
    const productsSummary = {};
    let totalOrdersValue = 0;
    
    activeOrders.forEach(order => {
        totalOrdersValue += order.total;
        
        order.items.forEach(item => {
            const key = `${item.name} (${item.weight})`;
            if (!productsSummary[key]) {
                productsSummary[key] = {
                    name: item.name,
                    weight: item.weight,
                    totalQuantity: 0,
                    ordersCount: 0,
                    totalRevenue: 0
                };
            }
            productsSummary[key].totalQuantity += item.quantity;
            productsSummary[key].ordersCount += 1;
            productsSummary[key].totalRevenue += item.price * item.quantity;
        });
    });
    
    // Сортировка по количеству (по убыванию)
    const sortedProducts = Object.values(productsSummary).sort((a, b) => b.totalQuantity - a.totalQuantity);
    
    // Создать HTML для сводки
    const html = `
        <div class="production-summary-modal">
            <h3><i class="fas fa-utensils"></i> Сводка для приготовления</h3>
            
            <div class="summary-header">
                <div class="header-card">
                    <h4><i class="fas fa-clipboard-list"></i> Активных заказов</h4>
                    <div class="header-value">${activeOrders.length}</div>
                </div>
                <div class="header-card">
                    <h4><i class="fas fa-boxes"></i> Всего товаров</h4>
                    <div class="header-value">${sortedProducts.reduce((sum, p) => sum + p.totalQuantity, 0)} шт.</div>
                </div>
                <div class="header-card">
                    <h4><i class="fas fa-money-bill-wave"></i> Общая сумма</h4>
                    <div class="header-value">${totalOrdersValue.toFixed(2)} руб.</div>
                </div>
                <div class="header-card">
                    <h4><i class="fas fa-clock"></i> Дата</h4>
                    <div class="header-value">${new Date().toLocaleDateString('ru-RU')}</div>
                </div>
            </div>
            
            <div class="production-table">
                <h4><i class="fas fa-list-ol"></i> Список товаров для приготовления:</h4>
                <table>
                    <thead>
                        <tr>
                            <th>№</th>
                            <th>Товар</th>
                            <th>Вес/объем</th>
                            <th>Количество</th>
                            <th>Заказов</th>
                            <th>Приоритет</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${sortedProducts.map((product, index) => {
                            let priority = 'Средний';
                            if (product.totalQuantity >= 10) priority = 'Высокий';
                            if (product.totalQuantity <= 2) priority = 'Низкий';
                            
                            return `
                                <tr>
                                    <td>${index + 1}</td>
                                    <td><strong>${product.name}</strong></td>
                                    <td>${product.weight}</td>
                                    <td><span class="quantity-badge">${product.totalQuantity} шт.</span></td>
                                    <td>${product.ordersCount}</td>
                                    <td><span class="priority-badge priority-${priority.toLowerCase()}">${priority}</span></td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
            
            <div class="active-orders-list">
                <h4><i class="fas fa-shopping-cart"></i> Активные заказы (${activeOrders.length}):</h4>
                <div class="orders-grid">
                    ${activeOrders.map(order => {
                        const orderDate = new Date(order.date);
                        const deliveryDate = new Date(order.deliveryDate);
                        
                        return `
                            <div class="order-card">
                                <div class="order-card-header">
                                    <span class="order-number">Заказ №${order.id}</span>
                                    <span class="order-status ${getStatusClass(order.status)}">${getStatusText(order.status)}</span>
                                </div>
                                <div class="order-card-body">
                                    <p><i class="fas fa-user"></i> ${order.customerName}</p>
                                    <p><i class="fas fa-phone"></i> ${order.customerPhone}</p>
                                    <p><i class="far fa-calendar"></i> ${deliveryDate.toLocaleDateString('ru-RU')}, ${order.deliveryTime}</p>
                                    <p><i class="fas fa-map-marker-alt"></i> ${order.deliveryType === 'pickup' ? 'Самовывоз' : 'Доставка'}</p>
                                    <div class="order-items-count">
                                        <i class="fas fa-box-open"></i> ${order.items.length} товаров
                                    </div>
                                </div>
                                <div class="order-card-footer">
                                    <span class="order-total">${order.total} руб.</span>
                                    <button class="btn btn-small" onclick="viewOrderDetails(${order.id})">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            
            <div class="summary-actions">
                <button class="btn btn-primary" onclick="printProductionSummary()">
                    <i class="fas fa-print"></i> Печать списка
                </button>
                <button class="btn btn-secondary" onclick="exportProductionSummary()">
                    <i class="fas fa-file-export"></i> Экспорт в Excel
                </button>
                <button class="btn" onclick="closeProductionSummary()">
                    <i class="fas fa-times"></i> Закрыть
                </button>
            </div>
        </div>
    `;
    
    // Показать в модальном окне
    document.getElementById('analytics-details').innerHTML = html;
    document.getElementById('analytics-modal').classList.add('active');
}

// Печать сводки для приготовления
function printProductionSummary() {
    const activeOrders = orders.filter(order => 
        order.status === 'рассмотрен' || order.status === 'готовим'
    );
    
    const productsSummary = {};
    activeOrders.forEach(order => {
        order.items.forEach(item => {
            const key = `${item.name} (${item.weight})`;
            if (!productsSummary[key]) {
                productsSummary[key] = {
                    name: item.name,
                    weight: item.weight,
                    totalQuantity: 0
                };
            }
            productsSummary[key].totalQuantity += item.quantity;
        });
    });
    
    const sortedProducts = Object.values(productsSummary).sort((a, b) => b.totalQuantity - a.totalQuantity);
    
    let printContent = `
        <html>
        <head>
            <title>Список для приготовления - Сыроварня SOBKO</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #d32f2f; text-align: center; }
                .header { display: flex; justify-content: space-between; margin: 20px 0; }
                .header-item { text-align: center; }
                .header-value { font-size: 24px; font-weight: bold; color: #2e7d32; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                th { background-color: #f5f5f5; }
                .quantity { text-align: center; }
                .priority-high { color: #d32f2f; font-weight: bold; }
                .priority-medium { color: #ff9800; }
                .priority-low { color: #4caf50; }
                @media print {
                    body { margin: 0; }
                    button { display: none; }
                }
            </style>
        </head>
        <body>
            <h1>Список товаров для приготовления</h1>
            <p><strong>Дата:</strong> ${new Date().toLocaleDateString('ru-RU')}</p>
            <p><strong>Время:</strong> ${new Date().toLocaleTimeString('ru-RU')}</p>
            
            <div class="header">
                <div class="header-item">
                    <div>Активных заказов</div>
                    <div class="header-value">${activeOrders.length}</div>
                </div>
                <div class="header-item">
                    <div>Всего товаров</div>
                    <div class="header-value">${sortedProducts.reduce((sum, p) => sum + p.totalQuantity, 0)} шт.</div>
                </div>
                <div class="header-item">
                    <div>Сотрудник</div>
                    <div class="header-value">________________</div>
                </div>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>№</th>
                        <th>Товар</th>
                        <th>Вес/объем</th>
                        <th>Количество</th>
                        <th>Приоритет</th>
                        <th>Отметка о готовности</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    sortedProducts.forEach((product, index) => {
        let priority = 'Средний';
        if (product.totalQuantity >= 10) priority = 'Высокий';
        if (product.totalQuantity <= 2) priority = 'Низкий';
        
        printContent += `
            <tr>
                <td>${index + 1}</td>
                <td>${product.name}</td>
                <td>${product.weight}</td>
                <td class="quantity">${product.totalQuantity} шт.</td>
                <td class="priority-${priority.toLowerCase()}">${priority}</td>
                <td>__________</td>
            </tr>
        `;
    });
    
    printContent += `
                </tbody>
            </table>
            
            <div style="margin-top: 30px;">
                <p><strong>Подпись повара:</strong> ______________________</p>
                <p><strong>Дата приготовления:</strong> ______________________</p>
            </div>
            
            <script>
                window.onload = function() {
                    window.print();
                    setTimeout(() => { window.close(); }, 500);
                };
            </script>
        </body>
        </html>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
}

// Экспорт сводки для приготовления
function exportProductionSummary() {
    const activeOrders = orders.filter(order => 
        order.status === 'рассмотрен' || order.status === 'готовим'
    );
    
    const productsSummary = {};
    activeOrders.forEach(order => {
        order.items.forEach(item => {
            const key = `${item.name} (${item.weight})`;
            if (!productsSummary[key]) {
                productsSummary[key] = {
                    name: item.name,
                    weight: item.weight,
                    totalQuantity: 0
                };
            }
            productsSummary[key].totalQuantity += item.quantity;
        });
    });
    
    const sortedProducts = Object.values(productsSummary).sort((a, b) => b.totalQuantity - a.totalQuantity);
    
    let csv = 'Товар,Вес/объем,Количество,Приоритет\n';
    
    sortedProducts.forEach(product => {
        let priority = 'Средний';
        if (product.totalQuantity >= 10) priority = 'Высокий';
        if (product.totalQuantity <= 2) priority = 'Низкий';
        
        csv += `"${product.name}","${product.weight}",${product.totalQuantity},${priority}\n`;
    });
    
    csv += `\nИтого заказов:,${activeOrders.length}\n`;
    csv += `Всего товаров:,${sortedProducts.reduce((sum, p) => sum + p.totalQuantity, 0)}\n`;
    csv += `Дата:,${new Date().toLocaleDateString('ru-RU')}\n`;
    
    downloadCSV(csv, `список_для_приготовления_${new Date().toISOString().split('T')[0]}.csv`);
    showNotification('Список экспортирован в CSV файл');
}

// Закрыть сводку для приготовления
function closeProductionSummary() {
    document.getElementById('analytics-modal').classList.remove('active');
}

// Экспортировать функции для использования в HTML
window.showSection = showSection;
window.showLoginModal = showLoginModal;
window.showRegisterModal = showRegisterModal;
window.logout = logout;
window.checkout = checkout;
window.closeAgreementModal = closeAgreementModal;
window.showUserAgreement = showUserAgreement;
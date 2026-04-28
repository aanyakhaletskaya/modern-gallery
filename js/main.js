// Бургер-меню и все функции после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // Бургер-меню
    const burger = document.querySelector('.burger');
    const mobileNav = document.querySelector('.nav-mobile');
    
    if (burger && mobileNav) {
        console.log('Бургер и меню найдены');
        
        burger.addEventListener('click', function(e) {
            e.stopPropagation();
            mobileNav.classList.toggle('open');
            burger.classList.toggle('active');
            
            if (mobileNav.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        const mobileLinks = document.querySelectorAll('.nav-mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileNav.classList.remove('open');
                burger.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        mobileNav.addEventListener('click', function(e) {
            if (e.target === mobileNav) {
                mobileNav.classList.remove('open');
                burger.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // КНОПКА НАВЕРХ
    const goTopBtn = document.getElementById('goTopBtn');
    
    if (goTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                goTopBtn.classList.add('show');
            } else {
                goTopBtn.classList.remove('show');
            }
        });
        
        goTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ПЛАВНЫЙ ПЕРЕХОД К ПОДВАЛУ ДЛЯ МОБИЛЬНОГО МЕНЮ
    const mobileContactsLink = document.querySelector('.nav-mobile-link[href="#contacts"]');
    
    if (mobileContactsLink) {
        mobileContactsLink.addEventListener('click', function() {
            // Закрываем мобильное меню
            if (mobileNav && burger) {
                mobileNav.classList.remove('open');
                burger.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Подсветка активной страницы
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.nav-mobile-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref && (currentPage === linkHref || (currentPage === '' && linkHref === 'index.html'))) {
            link.classList.add('active');
        }
    });
    
    mobileNavLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref && (currentPage === linkHref || (currentPage === '' && linkHref === 'index.html'))) {
            link.classList.add('active');
        }
    });
});


// КОРЗИНА С ПОДСЧЁТОМ ИТОГА
document.addEventListener('DOMContentLoaded', function() {
    
    // Функция обновления итоговой суммы
    function updateSummary() {
        let ticketCount = 0;
        let paintingCount = 0;
        let paintingTotal = 0;
        
        document.querySelectorAll('.cart-item').forEach(item => {
            const countSpan = item.querySelector('.quantity-count');
            const priceElement = item.querySelector('.cart-total-price');
            const typeElement = item.querySelector('.cart-item-type');
            
            if (countSpan && priceElement) {
                const count = parseInt(countSpan.textContent);
                const priceText = priceElement.textContent;
                const price = parseInt(priceText.replace(/\s/g, '').replace('₽', ''));
                
                // Определяем по типу товара
                if (typeElement && typeElement.textContent.includes('РАБОТА')) {
                    paintingCount = count;
                    paintingTotal = price;
                } else {
                    ticketCount = count;
                }
            }
        });
        
        const ticketPrice = 500;
        const deliveryPrice = (paintingCount > 0) ? 500 : 0;
        const ticketTotal = ticketCount * ticketPrice;
        const total = ticketTotal + paintingTotal + deliveryPrice;
        
        const ticketLine = document.getElementById('ticket-line');
        const paintingLine = document.getElementById('painting-line');
        const deliveryLine = document.getElementById('delivery-line');
        const totalPriceElement = document.getElementById('total-price');
        
        if (ticketLine) {
            document.getElementById('ticket-count').textContent = ticketCount;
            document.getElementById('ticket-total').textContent = ticketTotal.toLocaleString('ru-RU') + ' ₽';
        }
        
        if (paintingLine) {
            if (paintingCount > 0) {
                paintingLine.style.display = 'flex';
                deliveryLine.style.display = 'flex';
                document.getElementById('painting-count').textContent = paintingCount;
                document.getElementById('painting-total').textContent = paintingTotal.toLocaleString('ru-RU') + ' ₽';
            } else {
                paintingLine.style.display = 'none';
                deliveryLine.style.display = 'none';
            }
        }
        
        if (totalPriceElement) {
            totalPriceElement.textContent = total.toLocaleString('ru-RU') + ' ₽';
        }
    }
    
    // Настройка счётчиков для каждой карточки
    document.querySelectorAll('.cart-item').forEach(item => {
        const minusBtn = item.querySelector('.minus');
        const plusBtn = item.querySelector('.plus');
        const countSpan = item.querySelector('.quantity-count');
        const removeBtn = item.querySelector('.cart-remove-btn');
        const priceElement = item.querySelector('.cart-total-price');
        const typeElement = item.querySelector('.cart-item-type');
        
        // Определяем базовую цену за 1 шт
        let basePrice = 0;
        if (typeElement && typeElement.textContent.includes('РАБОТА')) {
            basePrice = 25000;  // Цена картины
        } else {
            basePrice = 500;     // Цена билета
        }
        
        // Устанавливаем начальную цену
        if (priceElement && basePrice > 0) {
            let initialCount = parseInt(countSpan.textContent);
            priceElement.textContent = (basePrice * initialCount).toLocaleString('ru-RU') + ' ₽';
        }
        
        // Функция обновления цены товара
        function updateItemPrice() {
            if (priceElement && basePrice > 0) {
                let count = parseInt(countSpan.textContent);
                let totalPrice = basePrice * count;
                priceElement.textContent = totalPrice.toLocaleString('ru-RU') + ' ₽';
            }
            updateSummary();
        }
        
        // Кнопка +
        if (plusBtn && countSpan) {
            plusBtn.addEventListener('click', () => {
                let count = parseInt(countSpan.textContent);
                if (count < 10) {
                    count++;
                    countSpan.textContent = count;
                    updateItemPrice();
                }
            });
        }
        
        // Кнопка -
        if (minusBtn && countSpan) {
            minusBtn.addEventListener('click', () => {
                let count = parseInt(countSpan.textContent);
                if (count > 1) {
                    count--;
                    countSpan.textContent = count;
                    updateItemPrice();
                }
            });
        }
        
        // Кнопка удаления
        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                item.remove();
                updateSummary();
            });
        }
    });
    
    // Первоначальный расчёт
    updateSummary();
});
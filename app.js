// Глобальні змінні
let currentSlide = 1;
const totalSlides = 11;

// Ініціалізація після завантаження DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM завантажено, ініціалізуємо презентацію...');
    
    // Ініціалізація highlight.js
    if (typeof hljs !== 'undefined') {
        hljs.highlightAll();
        console.log('✅ Highlight.js ініціалізовано');
    } else {
        console.warn('⚠️ Highlight.js не завантажено');
    }
    
    // Отримуємо елементи
    const slides = document.querySelectorAll('.slide');
    const progressBar = document.getElementById('progressBar');
    const slideCounter = document.getElementById('slideCounter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    console.log('Знайдено слайдів:', slides.length);
    
    // Функція для оновлення відображення слайду
    function updateSlide() {
        console.log('Оновлюємо слайд до:', currentSlide);
        
        // Приховуємо всі слайди
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            slide.style.display = 'none';
        });
        
        // Показуємо поточний слайд
        const currentSlideElement = slides[currentSlide - 1];
        if (currentSlideElement) {
            currentSlideElement.classList.add('active');
            currentSlideElement.style.display = 'block';
        }
        
        // Оновлюємо лічільник
        slideCounter.textContent = `${currentSlide} / ${totalSlides}`;
        
        // Оновлюємо прогрес-бар
        const progress = (currentSlide / totalSlides) * 100;
        progressBar.style.width = `${progress}%`;
        
        // Оновлюємо стан кнопок
        prevBtn.disabled = currentSlide === 1;
        nextBtn.disabled = currentSlide === totalSlides;
        
        prevBtn.style.opacity = currentSlide === 1 ? '0.5' : '1';
        nextBtn.style.opacity = currentSlide === totalSlides ? '0.5' : '1';
        
        // Прокручуємо до верху
        window.scrollTo(0, 0);
        
        // Повторно ініціалізуємо highlight.js для нових елементів
        if (typeof hljs !== 'undefined') {
            setTimeout(() => {
                hljs.highlightAll();
            }, 100);
        }
    }
    
    // Функція для переходу до наступного слайду
    function nextSlide() {
        console.log('Наступний слайд');
        if (currentSlide < totalSlides) {
            currentSlide++;
            updateSlide();
        }
    }
    
    // Функція для переходу до попереднього слайду
    function previousSlide() {
        console.log('Попередній слайд');
        if (currentSlide > 1) {
            currentSlide--;
            updateSlide();
        }
    }
    
    // Функція для переходу до конкретного слайду
    function goToSlide(slideNumber) {
        console.log('Перехід до слайду:', slideNumber);
        if (slideNumber >= 1 && slideNumber <= totalSlides) {
            currentSlide = slideNumber;
            updateSlide();
        }
    }
    
    // Event listeners для кнопок навігації
    prevBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Клік попередній');
        previousSlide();
    });
    
    nextBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Клік наступний');
        nextSlide();
    });
    
    // Клавіатурна навігація
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case 'ArrowLeft':
            case 'ArrowUp':
                e.preventDefault();
                previousSlide();
                break;
            case 'ArrowRight':
            case 'ArrowDown':
            case ' ': // пробіл
                e.preventDefault();
                nextSlide();
                break;
            case 'Home':
                e.preventDefault();
                goToSlide(1);
                break;
            case 'End':
                e.preventDefault();
                goToSlide(totalSlides);
                break;
        }
        
        // Числові клавіші 1-9 для прямого переходу
        if (e.key >= '1' && e.key <= '9') {
            const slideNum = parseInt(e.key);
            if (slideNum <= totalSlides) {
                goToSlide(slideNum);
            }
        }
    });
    
    // Функціональність показу/приховування коду
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    console.log('Знайдено кнопок переключення коду:', toggleButtons.length);
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('Переключення коду');
            const preElement = button.nextElementSibling;
            
            if (preElement && preElement.tagName === 'PRE') {
                const isHidden = preElement.classList.contains('hidden');
                
                if (isHidden) {
                    preElement.classList.remove('hidden');
                    button.textContent = 'Сховати код';
                    
                    // Підсвічуємо синтаксис після показу
                    if (typeof hljs !== 'undefined') {
                        const codeElement = preElement.querySelector('code');
                        if (codeElement) {
                            hljs.highlightElement(codeElement);
                        }
                    }
                } else {
                    preElement.classList.add('hidden');
                    button.textContent = 'Показати код';
                }
            }
        });
    });
    
    // Функціональність квізів
    const quizOptions = document.querySelectorAll('.quiz-option');
    console.log('Знайдено опцій квізу:', quizOptions.length);
    
    quizOptions.forEach(option => {
        option.addEventListener('click', function() {
            console.log('Клік по опції квізу');
            const isCorrect = option.getAttribute('data-correct') === 'true';
            const question = option.closest('.quiz-question');
            const feedback = question.querySelector('.quiz-feedback');
            const allOptions = question.querySelectorAll('.quiz-option');
            
            // Вимикаємо всі опції
            allOptions.forEach(opt => {
                opt.disabled = true;
                opt.style.pointerEvents = 'none';
            });
            
            // Позначаємо правильну/неправильну відповідь
            if (isCorrect) {
                option.classList.add('correct');
                feedback.innerHTML = '<strong>✓ Правильно!</strong> ' + getQuizExplanation(question.id);
                feedback.style.color = 'var(--color-success)';
            } else {
                option.classList.add('incorrect');
                // Знаходимо і виділяємо правильну відповідь
                allOptions.forEach(opt => {
                    if (opt.getAttribute('data-correct') === 'true') {
                        opt.classList.add('correct');
                    }
                });
                feedback.innerHTML = '<strong>✗ Неправильно.</strong> ' + getQuizExplanation(question.id);
                feedback.style.color = 'var(--color-error)';
            }
            
            feedback.classList.remove('hidden');
        });
    });
    
    // Підказки для свайпів на мобільних пристроях
    let touchStartX = 0;
    let touchStartY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });
    
    document.addEventListener('touchend', function(e) {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        
        const diffX = touchStartX - touchEndX;
        const diffY = touchStartY - touchEndY;
        
        // Перевіряємо, чи це горизонтальний свайп
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                // Свайп вліво - наступний слайд
                nextSlide();
            } else {
                // Свайп вправо - попередній слайд
                previousSlide();
            }
        }
    }, { passive: true });
    
    // Ініціальне оновлення
    updateSlide();
    
    console.log('✅ Презентація ініціалізована успішно!');
    console.log('Поточний слайд:', currentSlide);
    console.log('Всього слайдів:', totalSlides);
    
    // Глобальні функції для доступу
    window.goToSlide = function(slideNumber) {
        console.log('Глобальний виклик goToSlide:', slideNumber);
        if (slideNumber >= 1 && slideNumber <= totalSlides) {
            currentSlide = slideNumber;
            updateSlide();
        }
    };
    
    window.getCurrentSlide = function() {
        return currentSlide;
    };
    
    window.getTotalSlides = function() {
        return totalSlides;
    };
    
    window.debugPresentationState = function() {
        console.log('=== DEBUG PRESENTATION STATE ===');
        console.log('Поточний слайд:', currentSlide);
        console.log('Всього слайдів:', totalSlides);
        console.log('Активний слайд DOM:', document.querySelector('.slide.active'));
        console.log('Всі слайди DOM:', document.querySelectorAll('.slide'));
        console.log('Кнопки навігації:', {
            prev: document.getElementById('prevBtn'),
            next: document.getElementById('nextBtn')
        });
        console.log('Кнопки переключення коду:', document.querySelectorAll('.toggle-btn'));
        console.log('================================');
    };
});

// Функція отримання пояснень для квізів
function getQuizExplanation(questionId) {
    const explanations = {
        'quiz1': 'range(3) генерує числа від 0 до 2 включно (3 не включається)',
        'quiz2': 'match-case ідеально підходить для точного співставлення декількох варіантів і є більш читабельним за багато if-elif конструкцій'
    };
    
    return explanations[questionId] || 'Дякуємо за відповідь!';
}

// Функція для повторної ініціалізації highlight.js (може знадобитися)
function reinitializeHighlighting() {
    if (typeof hljs !== 'undefined') {
        // Видаляємо попереднє підсвічування
        document.querySelectorAll('pre code').forEach(block => {
            if (block.classList.length > 1) {
                // Зберігаємо тільки language-* класи
                const languageClass = Array.from(block.classList).find(cls => cls.startsWith('language-'));
                block.className = languageClass || '';
            }
        });
        
        // Повторно підсвічуємо
        hljs.highlightAll();
        console.log('🔄 Highlight.js повторно ініціалізовано');
    }
}

// Перевіряємо статус highlight.js
window.addEventListener('load', function() {
    setTimeout(function() {
        if (typeof hljs !== 'undefined') {
            console.log('✅ Highlight.js статус: завантажено і готово');
            reinitializeHighlighting();
        } else {
            console.error('❌ Помилка: Highlight.js не завантажено');
        }
    }, 500);
});

// Логування завершення завантаження скрипту
console.log('✅ app.js завантажено повністю');
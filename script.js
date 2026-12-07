// Ждем загрузки DOM
document.addEventListener("DOMContentLoaded", () => {
    
    const cards = document.querySelectorAll('.tilt');

    cards.forEach(card => {
        card.addEventListener('mousemove', handleMove);
        card.addEventListener('mouseleave', handleLeave);
    });

    function handleMove(e) {
        const card = this;
        const rect = card.getBoundingClientRect();
        
        // Вычисляем позицию курсора относительно карточки
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Центр карточки
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Вычисляем угол наклона (максимум 15 градусов)
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;
        
        // Применяем трансформацию
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    }

    function handleLeave() {
        const card = this;
        // Возвращаем в исходное положение
        card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
    }
});
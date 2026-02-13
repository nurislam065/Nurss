// Создание эффекта сердец
function createHearts() {
    const hearts = document.querySelector('.hearts');
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    hearts.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

setInterval(createHearts, 300);

// Функция перемещения кнопки "Нет"
function moveButton(button) {
    const x = Math.random() * (window.innerWidth - button.offsetWidth);
    const y = Math.random() * (window.innerHeight - button.offsetHeight);
    
    button.style.position = 'absolute';
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
}

// Функции навигации
function goToStep2() {
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
    triggerConfetti();
}

function goToStep3() {
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.add('active');
    triggerConfetti();
}

function finalStep() {
    // Hide any active step
    const steps = document.querySelectorAll('.step');
    steps.forEach(s => s.classList.remove('active'));

    // Show final
    document.querySelector('.final-message').style.display = 'block';
    document.querySelector('.facebook-btn').style.display = 'inline-block';
    triggerConfetti();

    // Additional confetti bursts
    setTimeout(() => triggerConfetti(), 500);
    setTimeout(() => triggerConfetti(), 1000);
    setTimeout(() => triggerConfetti(), 1500);
}

function goToStep4() {
    document.getElementById('step3').classList.remove('active');
    document.getElementById('step4').classList.add('active');
    triggerConfetti();
}

function goToStep5() {
    document.getElementById('step4').classList.remove('active');
    document.getElementById('step5').classList.add('active');
    triggerConfetti();
}

function goToStep6() {
    document.getElementById('step5').classList.remove('active');
    document.getElementById('step6').classList.add('active');
    triggerConfetti();
}

function triggerConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}
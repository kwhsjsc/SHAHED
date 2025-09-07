document.addEventListener('DOMContentLoaded', function() {
    const playBtn = document.getElementById('play-btn');
    const audio = document.getElementById('birthday-audio');

    // تغيير نص الزر عند تحميل الصفحة
    playBtn.textContent = 'تشغيل أغنية عيد الميلاد';

    // إضافة تأثير عند مرور الماوس فوق الزر
    playBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });

    playBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });

    // تشغيل أو إيقاف الأغنية عند النقر على الزر
    playBtn.addEventListener('click', function() {
        if (audio.paused) {
            // تشغيل الأغنية
            audio.play()
                .then(() => {
                    playBtn.textContent = 'إيقاف الأغنية';
                    // إضافة تأثير البثلة عند التشغيل
                    createConfetti();
                })
                .catch(error => {
                    console.error('Error playing audio:', error);
                    // رسالة خطأ أكثر تفصيلاً
                    const errorMessage = error.message.includes('NotAllowedError') 
                        ? 'الرجاء السماح بتشغيل الأغنية من متصفحك' 
                        : 'لم يتم العثور على ملف الأغنية. الرجاء التأكد من وجود ملف happy-birthday.mp3 في نفس المجلد';

                    // إنشاء رسالة خطأ أنيقة
                    const errorDiv = document.createElement('div');
                    errorDiv.style.position = 'fixed';
                    errorDiv.style.top = '20px';
                    errorDiv.style.left = '50%';
                    errorDiv.style.transform = 'translateX(-50%)';
                    errorDiv.style.backgroundColor = '#ff5252';
                    errorDiv.style.color = 'white';
                    errorDiv.style.padding = '15px 25px';
                    errorDiv.style.borderRadius = '8px';
                    errorDiv.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                    errorDiv.style.zIndex = '10000';
                    errorDiv.style.textAlign = 'center';
                    errorDiv.style.fontSize = '1.1rem';
                    errorDiv.style.maxWidth = '80%';
                    errorDiv.textContent = errorMessage;

                    document.body.appendChild(errorDiv);

                    // إخفاء الرسالة بعد 5 ثوانٍ
                    setTimeout(() => {
                        errorDiv.style.transition = 'opacity 0.5s';
                        errorDiv.style.opacity = '0';
                        setTimeout(() => errorDiv.remove(), 500);
                    }, 5000);
                });
        } else {
            // إيقاف الأغنية
            audio.pause();
            audio.currentTime = 0;
            playBtn.textContent = 'تشغيل أغنية عيد الميلاد';
        }
    });

    // إعادة تعيين نص الزر عند انتهاء الأغنية
    audio.addEventListener('ended', function() {
        playBtn.textContent = 'تشغيل أغنية عيد الميلاد';
    });

    // دالة لإنشاء تأثير البثلة
    function createConfetti() {
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
        const confettiCount = 100;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.opacity = Math.random();
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';

            document.body.appendChild(confetti);

            // حركة البثلة
            const duration = Math.random() * 3 + 2; // مدة بين 2 و 5 ثوانٍ
            const horizontalMovement = (Math.random() - 0.5) * 200; // حركة أفقية عشوائية

            confetti.animate([
                { 
                    transform: `translateY(0) rotate(0deg)`,
                    opacity: confetti.style.opacity
                },
                { 
                    transform: `translateY(${window.innerHeight + 20}px) translateX(${horizontalMovement}px) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0, .9, .57, 1)',
                fill: 'forwards'
            }).onfinish = () => {
                confetti.remove();
            };
        }
    }

    // إضافة تأثير النقر على البطاقة
    const card = document.querySelector('.card');
    card.addEventListener('click', function(e) {
        // إنشاء دائرة متوسعة عند النقر
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});
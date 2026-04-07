let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let vision = document.querySelector('.vision');
let header = document.querySelector('header');

// القائمة المنسدلة للموبايل
let menuToggle = document.getElementById('menu-toggle');
let navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// إغلاق القائمة عند الضغط على رابط
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

window.onscroll = function() {
    let value = this.scrollY;
    
    // حركة النجوم (أفقي)
    stars.style.left = value * 0.5 + 'px';
    
    // حركة القمر (عمودي)
    moon.style.top = value * 3.5 + 'px';
    
    // حركة الجبال والنهر والقارب
    mountains3.style.top = value * 0.8 + 'px';
    river.style.top = value * 0.7 + 'px';
    boat.style.left = value * 2.5 + 'px';
    
    // تغيير حجم كلمة "vision"
    if (value <= 67) {
        vision.style.fontSize = value + 'px';
        vision.style.position = 'relative';
        vision.style.display = 'block';
    } else {
        vision.style.fontSize = '67px';
        vision.style.position = 'fixed';
        
        if (value >= 478) {
            vision.style.display = 'none';
        } else {
            vision.style.display = 'block';
        }
    }
    
    // إخفاء وإظهار الناف بار (header) - يختفي عند نفس النقطة التي تختفي عندها كلمة vision
    if (value >= 478) {
        header.style.display = 'none';   // الناف بار يختفي بعد النزول
    } else {
        header.style.display = 'flex';   // الناف بار يظهر في البداية
    }
    
    // تغيير لون خلفية القسم الرئيسي عند التمرير
    if (value >= 127) {
        document.querySelector('.main').style.background = 'linear-gradient(#376281, #10001f)';
    } else {
        document.querySelector('.main').style.background = 'linear-gradient(#200016, #10001f)';
    }
}
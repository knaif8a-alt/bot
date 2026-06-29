const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// إعداد محرك القوالب EJS (بناءً على مجلد views لديك)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// تمرير الملفات الساكنة (CSS, JS) من مجلد public
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// المسار الرئيسي لتشغيل لوحة التحكم
app.get('/', (req, res) => {
    // سيقوم بالبحث عن ملف login.ejs داخل مجلد views
    res.render('login'); 
});

// بدء تشغيل السيرفر
app.listen(PORT, () => {
    console.log(`Server is running perfectly on port ${PORT}`);
});
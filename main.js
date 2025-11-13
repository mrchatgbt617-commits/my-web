/*
  ملف main.js
  -----------
  - غيّر قيمة PRICE_DEFAULT لتحديث السعر في كل مكان.
  - يحتوي الملف على نموذج بسيط للسلة (cart) مع دوال إضافة/إزالة.
  - تم استخدام IntersectionObserver لإظهار العناصر المتحركة عند التمرير.
*/

// =============================
// الإعدادات الأساسية
// =============================
const PRICE_DEFAULT = "250 جنيه / لتر"; // ← عدّل السعر هنا
const productPriceEl = document.getElementById("productPrice");
const footerPriceEl = document.getElementById("footerPrice");

// تأكد من تحديث السعر في الواجهة بمجرد تحميل الصفحة
productPriceEl.textContent = PRICE_DEFAULT;
footerPriceEl.textContent = PRICE_DEFAULT;

// =============================
// نموذج سلة بسيطة للمبتدئين
// =============================
const cart = {
  items: 0,
  add(amount = 1) {
    this.items += amount;
    console.log(`العناصر في السلة الآن: ${this.items}`);
  },
  remove(amount = 1) {
    this.items = Math.max(0, this.items - amount);
    console.log(`العناصر في السلة الآن: ${this.items}`);
  }
};

// =============================
// ربط الأزرار بالسلة
// =============================
const buttons = document.querySelectorAll("[data-action]");

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const action = event.currentTarget.dataset.action;

    if (action === "add-cart") {
      cart.add(1);
      alert("تمت إضافة المنتج إلى السلة ✅");
    }

    if (action === "buy-now") {
      alert("شكراً لاختيارك زيتان! سنواصل معك لإتمام الطلب.");
    }
  });
});

// =============================
// تحريك العناصر عند الظهور (IntersectionObserver)
// =============================
const observerOptions = {
  threshold: 0.2
};

const fadeElements = document.querySelectorAll(".fade-in");

const fadeInObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      // هذا يضمن عدم تشغيل الأنيمشن مرة أخرى
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeElements.forEach((element) => fadeInObserver.observe(element));

/*
  ملاحظات للنسخة الإنجليزية:
  --------------------------
  - يمكنك إضافة السمة data-en="English text" على أي عنصر نصي.
  - عند التبديل بين اللغات، اقرأ السمة data-en أو استبدل textContent يدويًا.
*/
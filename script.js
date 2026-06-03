// الحصول على شاشة العرض
const display = document.getElementById('display');

// وظيفة لإضافة الأرقام أو العمليات للشاشة عند الكبس
function appendValue(value) {
    display.value += value;
}

// وظيفة لمسح الشاشة بالكامل عند كبس زر C
function clearDisplay() {
    display.value = '';
}

// وظيفة لحساب العملية الحسابية عند كبس زر =
function calculate() {
    try {
        // eval هي وظيفة جاهزة بتحسب النص الرياضي المكتوب
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error'; // إذا كتب المستخدم شي غلط
    }
}
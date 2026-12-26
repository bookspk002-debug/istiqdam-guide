
/* ============================================================
   CONFIG — قناة التواصل (تُربط لاحقاً بتعديل واحد هنا فقط)
   ضع رقم واتساب بصيغة دولية بدون + (مثال: 9665xxxxxxxx)
   أو بريداً إلكترونياً، وسيظهر زر الإرسال تلقائياً في النموذج.
   ============================================================ */
const LEAD_CONFIG = {
  whatsappNumber: "",   // TODO: رقم واتساب استقبال الطلبات
  email: ""             // TODO: بريد استقبال الطلبات
};

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("lead-form");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var lines = [
      "طلب استقدام جديد من موقع دليل الاستقدام",
      "الاسم: " + (d.get("name") || "-"),
      "رقم الجوال: " + (d.get("phone") || "-"),
      "المدينة: " + (d.get("city") || "-"),
      "الجنسية المطلوبة: " + (d.get("nationality") || "-"),
      "المهنة: " + (d.get("profession") || "-"),
      "موعد البدء المطلوب: " + (d.get("timeframe") || "-"),
      "ملاحظات: " + (d.get("notes") || "-")
    ];
    var text = lines.join("\n");
    var box = document.getElementById("lead-result");
    var actions = "";
    if (LEAD_CONFIG.whatsappNumber) {
      actions += '<p><a class="cta green" target="_blank" rel="noopener" href="https://wa.me/' +
        LEAD_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text) +
        '">إرسال الطلب عبر واتساب</a></p>';
    }
    if (LEAD_CONFIG.email) {
      actions += '<p><a class="cta green" href="mailto:' + LEAD_CONFIG.email +
        '?subject=' + encodeURIComponent("طلب استقدام") + '&body=' +
        encodeURIComponent(text) + '">إرسال الطلب بالبريد</a></p>';
    }
    if (!actions) {
      actions = "<p><strong>قناة إرسال الطلبات ستُفعَّل قريباً.</strong> " +
        "انسخ نص طلبك التالي واحتفظ به، وسنعلن وسيلة التواصل هنا فور تفعيلها. " +
        "لم يُرسل طلبك إلى أي مكتب بعد.</p>";
    }
    box.innerHTML = actions + "<div id='lead-text'>" +
      text.replace(/</g, "&lt;") + "</div>" +
      '<p style="margin-top:12px"><button type="button" class="cta" id="lead-copy">نسخ نص الطلب</button></p>';
    box.style.display = "block";
    box.scrollIntoView({ behavior: "smooth", block: "center" });
    document.getElementById("lead-copy").addEventListener("click", function () {
      if (navigator.clipboard) navigator.clipboard.writeText(text);
      this.textContent = "تم النسخ ✓";
    });
  });
});

import type { FlowContent } from "../en/flow";

const flow: FlowContent = {
  reviewed: false,
  steps: [
    { name: "الاستيراد", text: "تصل الحاوية. يُضاف الشحن والجمارك والتخليص إلى تكلفة كل كرتون.", module: "imports-landed-cost" },
    { name: "المستودع", text: "تُستلم البضاعة مع رقم الدفعة وتاريخ الصلاحية. تُباع الدفعة الأقدم أولاً.", module: "stock-batch-expiry" },
    { name: "الطلب", text: "يطلب العميل بالهاتف أو بأمر شراء LPO. تُستخدم قائمة أسعاره الخاصة.", module: "sales-tax-invoices" },
    { name: "التوصيل بالسيارة", text: "تُحمّل السيارة. يسلّم المندوب البضاعة ويصدر الفاتورة من هاتفه.", module: "van-sales" },
    { name: "الفاتورة الضريبية", text: "كل فاتورة ضريبية تذهب إلى مزوّد الخدمة المعتمد كفاتورة إلكترونية.", module: "e-invoicing" },
    { name: "التحصيل", text: "يُسجّل النقد والشيكات. شيكات هذا الأسبوع كلها في تقويم واحد.", module: "credit-cheques" },
    { name: "الحسابات وVAT", text: "كل شيء يُرحّل إلى الحسابات. إقرار VAT جاهز خانةً بخانة.", module: "accounts-vat" },
    { name: "الرواتب", text: "تُحسب الرواتب مع الإضافي والسلف. ملف WPS جاهز لبنكك.", module: "payroll-staff" },
  ],
  open: "شاهد كيف يعمل",
};

export default flow;

import type { KnowledgeAnswer } from "@/types";

export const sampleQuestions = [
  "من أرض الغذاء؟",
  "ما مجال أرض الغذاء؟",
  "كيف يعمل محرّك طلبات جملة؟",
  "ماذا نعرف من الموقع فقط؟",
];

export const knowledgeAnswers: KnowledgeAnswer[] = [
  {
    id: "k1",
    question: "من أرض الغذاء؟",
    answer: "أرض الغذاء — أرض الغذاء. المجال المعلن: صناعات غذائية حسب البطاقة. المصدر: https://foodandjoe.com",
    citations: [{ title: "foodandjoe.com", note: "صفحة عامة / من نحن كما فُحصت" }],
  },
  {
    id: "k2",
    question: "ما مجال أرض الغذاء؟",
    answer: "صناعات غذائية حسب البطاقة — طلب جملة من واتساب — لا سعر قبل اعتماد المدير",
    citations: [{ title: "foodandjoe.com", note: "مجال معلن كما فُحص" }],
  },
  {
    id: "k3",
    question: "كيف يعمل محرّك طلبات جملة؟",
    answer: "الاقتراح يظهر في اللوح. التنفيذ (سعر، عرض، زيارة) لا يتم إلا باعتماد مدير المبيعات. طلب جملة من واتساب — لا سعر قبل اعتماد المدير",
    citations: [{ title: "هذا التصور", note: "صفحة المحرّك — بيانات تجريبية" }],
  },
  {
    id: "k4",
    question: "ماذا نعرف من الموقع فقط؟",
    answer: "لا توثيق عام قوي يربط الاسم بالنطاق. لا نخلط مع غذاء السعودية ولا أرض الريان. أرقام اللوح تجريبية.",
    citations: [{ title: "foodandjoe.com", note: "ما هو منشور فقط" }],
  },
];

export const fallbackKnowledgeAnswer: KnowledgeAnswer = {
  id: "fallback",
  question: "",
  answer: "لا إجابة من مصدر معتمد داخل هذا التصور. نعتذر بدل الاختراع. اسأل المبيعات أو راجع الموقع.",
  citations: [{ title: "قاعدة الصدق", note: "المصدر أو الاعتذار" }],
};

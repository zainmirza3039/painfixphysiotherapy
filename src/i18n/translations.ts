// Bilingual (English / Urdu) content dictionary.
// `en` and `ur` share the exact same shape so components stay type-safe.

export type Lang = "en" | "ur";

export const en = {
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    conditions: "Conditions",
    homeVisit: "Home Visit",
    gallery: "Gallery",
    testimonials: "Testimonials",
    faq: "FAQ",
    contact: "Contact",
  },
  actions: {
    book: "Book Appointment",
    whatsapp: "WhatsApp",
    whatsappNow: "WhatsApp Now",
    callNow: "Call Now",
    bookHomeVisit: "Book a Home Visit",
    requestVisit: "Request Home Visit",
    getDirections: "Get Directions",
    submit: "Submit Request",
    submitting: "Submitting…",
    sendMessage: "Send Message",
    sending: "Sending…",
    learnMore: "Learn More",
  },
  hero: {
    badge: "Trusted Physiotherapy in Multan",
    titleLines: ["Move Better.", "Recover Faster.", "Live Pain-Free."],
    desc: "PainFix Physiotherapy Clinic provides evidence-based physiotherapy and rehabilitation to help patients overcome pain, recover from injuries, and restore movement through personalized treatment plans.",
  },
  homePhysio: {
    eyebrow: "Home Physiotherapy",
    title: "Home Physiotherapy in Multan",
    subtitle:
      "PainFix provides DPT-led home physiotherapy in Multan for people who cannot easily travel to the clinic. Every visit starts with an individual assessment and a plan shaped around the patient's condition and goals.",
    serviceNote:
      "Home visits may support older adults, people recovering after surgery, stroke survivors and patients with mobility limitations. Tell us your area so we can confirm travel coverage and clinician availability before booking.",
    intro:
      "Receive professional physiotherapy treatment in the comfort of your home. Our experienced physiotherapists provide personalized assessment, treatment, and rehabilitation for patients who are unable to visit the clinic or prefer treatment at home.",
    suitableTitle: "Ideal for",
    suitable: [
      "Elderly patients",
      "Stroke rehabilitation",
      "Post-surgical rehabilitation",
      "Neurological rehabilitation",
      "Orthopedic conditions",
      "Chronic pain",
      "Sports injury recovery",
      "Mobility limitations",
    ],
    highlights: [
      "Elderly mobility support",
      "Stroke rehabilitation",
      "Post-operative rehabilitation",
      "Mobility-related conditions",
    ],
    requestButton: "Request a Home Visit",
    askFirst: "Prefer to ask first? Message the team about home-visit availability.",
  },
  homeVisit: {
    metaTitle: "Book a Home Visit — Home Physiotherapy in Multan | PainFix",
    metaDesc:
      "Premium home physiotherapy in Multan. Licensed physiotherapists provide personalized assessment, treatment and rehabilitation at your home. Request a home visit today.",
    hero: {
      badge: "Premium Home Healthcare",
      title: "Home Physiotherapy in Multan",
      subtitle:
        "Request a home physiotherapy visit in Multan. We confirm your address, treatment needs and clinician availability before scheduling an assessment-led session at home.",
    },
    intro: {
      title: "A home visit shaped around your needs",
      body: "Your physiotherapist begins by assessing the concerns relevant to you, such as pain, movement, strength, balance and everyday activities. Treatment and a rehabilitation plan are then adapted to your goals, home environment and clinical findings.",
    },
    suitableTitle: "Who may benefit from a home visit?",
    how: {
      title: "How Home Visits Work",
      subtitle:
        "Share your condition and Multan location. The team checks clinical suitability, travel coverage and appointment availability before confirming a visit.",
      steps: [
        {
          title: "Submit a Request",
          desc: "Submit a Home Visit Request through the website or WhatsApp.",
        },
        {
          title: "We Contact You",
          desc: "Our team will contact you to understand your condition and confirm your location.",
        },
        {
          title: "Schedule a Time",
          desc: "A suitable appointment date and time will be scheduled.",
        },
        {
          title: "Physiotherapist Visits",
          desc: "A licensed physiotherapist will visit your home with the required equipment.",
        },
        {
          title: "Assessment & Treatment",
          desc: "A personalized assessment and treatment session will be performed.",
        },
        {
          title: "Rehabilitation Plan",
          desc: "A customized rehabilitation plan and follow-up schedule will be provided.",
        },
      ],
    },
    areas: {
      title: "Service Areas",
      body: "Home physiotherapy visits are offered across Multan. Contact us with your area or full address so we can check physiotherapist availability at your location. Coverage includes Royal Orchard, DHA Multan, Bosan Road, MDA Chowk, Nagana Chowk, Wapda Town, Shalimar Colony and surrounding neighbourhoods.",
      note: "Availability depends on your location and appointment schedule.",
    },
    scheduling: {
      title: "Appointment Scheduling",
      subtitle: "Patients can schedule a home visit by:",
      ways: ["WhatsApp", "Phone Call", "Website Appointment Form"],
    },
    pricing: {
      title: "Home visit fee",
      subtitle: "The confirmed fee for a home visit in Multan.",
      label: "Home visit fee",
      inclusions: "Includes one treatment session and travel.",
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          q: "How much does a home physiotherapy visit cost in Multan?",
          a: "The listed home-visit fee is PKR 2,500. It includes one treatment session and travel. The team confirms availability for your address before scheduling.",
        },
        {
          q: "Which areas in Multan can request a home visit?",
          a: "Requests are considered from areas including Shalimar Colony, DHA Multan, Bosan Road, Royal Orchard, MDA Chowk, Nagana Chowk and Wapda Town. Share your full address so the team can confirm travel coverage and clinician availability.",
        },
        {
          q: "How do I book a physiotherapist to visit my home?",
          a: "Use the home-visit request form or contact PainFix by WhatsApp or phone. Share the patient's main concern, Multan address and preferred date and time. The team will contact you to confirm the details.",
        },
        {
          q: "How long is one home session?",
          a: "A typical home physiotherapy session lasts around 45–60 minutes, depending on your condition and treatment plan.",
        },
        {
          q: "Who can benefit from home physiotherapy?",
          a: "Elderly patients, stroke and post-surgical patients, neurological and orthopedic cases, chronic pain sufferers, and anyone with mobility limitations.",
        },
        {
          q: "What equipment will the physiotherapist bring?",
          a: "Our physiotherapists carry the essential portable equipment needed for assessment, mobilization, and rehabilitation exercises.",
        },
        {
          q: "Can family members attend the session?",
          a: "Yes. We encourage family involvement so caregivers can learn how to support ongoing recovery at home.",
        },
        {
          q: "How do I reschedule an appointment?",
          a: "Simply contact us on WhatsApp or by phone and we'll arrange a new date and time that suits you.",
        },
      ],
    },
    form: {
      title: "Request a Home Visit",
      subtitle: "Fill in the details below and our team will contact you to confirm.",
      fullName: "Patient Name",
      phone: "WhatsApp or Contact Number",
      address: "Area or Location in Multan",
      addressHint: "Area or nearby landmark (for example, Shalimar Colony)",
      condition: "Main Condition or Reason for Physiotherapy",
      date: "Preferred Visit Date",
      time: "Preferred Visit Time",
      notes: "Additional Information (optional)",
      success: "Request received! Our team will contact you shortly.",
      error: "Something went wrong. Please try again or reach us on WhatsApp.",
      required: "Please complete all required fields.",
      phoneInvalid: "Enter a valid contact number.",
      dateInvalid: "Choose today or a future date.",
      ageInvalid: "Enter a whole-number patient age from 0 to 120.",
      fieldTooLong: "One or more fields exceed the allowed length. Please shorten your entries.",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Visit us in Multan",
    subtitle: "We're here to answer your questions and get your recovery started.",
    address: "Address",
    phone: "Phone",
    whatsapp: "WhatsApp",
    follow: "Follow Us",
    formTitle: "Send us a message",
    formSubtitle: "We'll get back to you as soon as possible.",
    name: "Your Name",
    email: "Email (optional)",
    phoneField: "Phone",
    message: "Message",
    bookTitle: "Book Your Appointment",
    bookSubtitle: "Pick a time that works for you and schedule instantly — no calls needed.",
    success: "Message sent! We'll be in touch soon.",
    error: "Couldn't send your message. Please try again.",
    required: "Please add your name, phone and a message.",
  },
  cta: {
    title: "Ready to Begin Your Recovery?",
    subtitle:
      "Take the first step toward a stronger, pain-free life. Our team is ready to help you move better.",
  },
  footer: {
    tagline:
      "Evidence-based physiotherapy and rehabilitation in Multan, helping you move better and live pain-free.",
    quickLinks: "Quick Links",
    contact: "Contact",
    rights: "All rights reserved.",
  },
};

export type Dict = typeof en;

export const ur: Dict = {
  nav: {
    home: "ہوم",
    about: "ہمارے بارے میں",
    services: "خدمات",
    conditions: "امراض",
    homeVisit: "گھر پر وزٹ",
    gallery: "گیلری",
    testimonials: "آراء",
    faq: "سوالات",
    contact: "رابطہ",
  },
  actions: {
    book: "اپائنٹمنٹ بک کریں",
    whatsapp: "واٹس ایپ",
    whatsappNow: "واٹس ایپ کریں",
    callNow: "ابھی کال کریں",
    bookHomeVisit: "گھر پر وزٹ بک کریں",
    requestVisit: "گھر وزٹ کی درخواست",
    getDirections: "راستہ دیکھیں",
    submit: "درخواست بھیجیں",
    submitting: "بھیجا جا رہا ہے…",
    sendMessage: "پیغام بھیجیں",
    sending: "بھیجا جا رہا ہے…",
    learnMore: "مزید جانیں",
  },
  hero: {
    badge: "ملتان میں قابلِ اعتماد فزیوتھراپی",
    titleLines: ["بہتر حرکت کریں۔", "تیزی سے صحتیاب ہوں۔", "درد سے پاک زندگی۔"],
    desc: "پین فکس فزیوتھراپی کلینک شواہد پر مبنی فزیوتھراپی اور بحالی فراہم کرتا ہے تاکہ مریض درد پر قابو پا سکیں، چوٹوں سے صحتیاب ہوں اور ذاتی نوعیت کے علاج کے ذریعے اپنی حرکت بحال کر سکیں۔",
  },
  homePhysio: {
    eyebrow: "گھر پر فزیوتھراپی",
    title: "ملتان میں گھر پر فزیوتھراپی",
    subtitle:
      "اگر کلینک آنا مشکل ہو تو PainFix کی DPT تربیت یافتہ ٹیم ملتان میں گھر پر فزیوتھراپی فراہم کرتی ہے۔ ہر وزٹ کا آغاز انفرادی تشخیص سے ہوتا ہے، جس کے بعد مریض کی کیفیت اور اہداف کے مطابق علاج کا منصوبہ بنایا جاتا ہے۔",
    serviceNote:
      "گھر پر وزٹ بزرگ افراد، آپریشن کے بعد بحالی، فالج کے مریضوں اور حرکت میں دشواری رکھنے والے افراد کے لیے مددگار ہو سکتے ہیں۔ بکنگ سے پہلے اپنا علاقہ بتائیں تاکہ ہم سفری کوریج اور فزیوتھراپسٹ کی دستیابی کی تصدیق کر سکیں۔",
    intro:
      "اپنے گھر کے آرام میں پیشہ ورانہ فزیوتھراپی علاج حاصل کریں۔ ہمارے تجربہ کار فزیوتھراپسٹ ان مریضوں کے لیے ذاتی تشخیص، علاج اور بحالی فراہم کرتے ہیں جو کلینک نہیں آ سکتے یا گھر پر علاج کو ترجیح دیتے ہیں۔",
    suitableTitle: "گھر پر وزٹ کن افراد کے لیے مفید ہو سکتا ہے؟",
    suitable: [
      "بزرگ مریض",
      "فالج کی بحالی",
      "آپریشن کے بعد کی بحالی",
      "اعصابی بحالی",
      "ہڈیوں و جوڑوں کے امراض",
      "دائمی درد",
      "کھیل کی چوٹ کی بحالی",
      "حرکت میں محدودیت",
    ],
    highlights: [
      "بزرگوں کی نقل و حرکت میں مدد",
      "فالج کے بعد بحالی",
      "آپریشن کے بعد بحالی",
      "حرکت سے متعلق مسائل",
    ],
    requestButton: "گھر وزٹ کی درخواست دیں",
    askFirst: "پہلے پوچھنا چاہتے ہیں؟ گھر وزٹ کی دستیابی کے بارے میں ٹیم کو پیغام بھیجیں۔",
  },
  homeVisit: {
    metaTitle: "گھر پر وزٹ بک کریں — ملتان میں گھر پر فزیوتھراپی | پین فکس",
    metaDesc:
      "ملتان میں معیاری گھریلو فزیوتھراپی۔ لائسنس یافتہ فزیوتھراپسٹ آپ کے گھر پر ذاتی تشخیص، علاج اور بحالی فراہم کرتے ہیں۔ آج ہی گھر وزٹ کی درخواست دیں۔",
    hero: {
      badge: "معیاری گھریلو ہیلتھ کیئر",
      title: "ملتان میں گھر پر فزیوتھراپی",
      subtitle:
        "ملتان میں گھر پر فزیوتھراپی وزٹ کی درخواست دیں۔ وقت طے کرنے سے پہلے ہم آپ کا پتہ، علاج کی ضرورت اور فزیوتھراپسٹ کی دستیابی کی تصدیق کرتے ہیں۔",
    },
    intro: {
      title: "آپ کی ضرورت کے مطابق گھر پر فزیوتھراپی",
      body: "فزیوتھراپسٹ آپ کی ضرورت کے مطابق درد، حرکت، طاقت، توازن اور روزمرہ سرگرمیوں کا جائزہ لیتا ہے۔ اس کے بعد علاج اور بحالی کا منصوبہ آپ کے اہداف، گھر کے ماحول اور تشخیصی نتائج کے مطابق بنایا جاتا ہے۔",
    },
    suitableTitle: "کن کے لیے موزوں ہے",
    how: {
      title: "گھر وزٹ کیسے کام کرتا ہے",
      subtitle:
        "اپنی کیفیت اور ملتان میں مقام بتائیں۔ وزٹ کی تصدیق سے پہلے ٹیم طبی موزونیت، سفری کوریج اور اپائنٹمنٹ کی دستیابی چیک کرتی ہے۔",
      steps: [
        {
          title: "درخواست جمع کروائیں",
          desc: "ویب سائٹ یا واٹس ایپ کے ذریعے گھر وزٹ کی درخواست دیں۔",
        },
        {
          title: "ہم رابطہ کریں گے",
          desc: "ہماری ٹیم آپ کی حالت سمجھنے اور مقام کی تصدیق کے لیے آپ سے رابطہ کرے گی۔",
        },
        { title: "وقت طے کریں", desc: "ایک موزوں اپائنٹمنٹ تاریخ اور وقت طے کیا جائے گا۔" },
        {
          title: "فزیوتھراپسٹ کی آمد",
          desc: "لائسنس یافتہ فزیوتھراپسٹ ضروری آلات کے ساتھ آپ کے گھر آئے گا۔",
        },
        { title: "تشخیص و علاج", desc: "ذاتی تشخیص اور علاج کا سیشن کیا جائے گا۔" },
        { title: "بحالی پلان", desc: "ذاتی بحالی پلان اور فالو اپ شیڈول فراہم کیا جائے گا۔" },
      ],
    },
    areas: {
      title: "سروس کے علاقے",
      body: "گھر پر فزیوتھراپی کے وزٹس پورے ملتان میں فراہم کیے جاتے ہیں۔ اپنے علاقے یا مکمل پتے کے ساتھ رابطہ کریں تاکہ آپ کے مقام پر فزیوتھراپسٹ کی دستیابی چیک کی جا سکے۔ اس میں رائل آرچرڈ، ڈی ایچ اے ملتان، بوسن روڈ، ایم ڈی اے چوک، نگانہ چوک، واپڈا ٹاؤن، شالیمار کالونی اور آس پاس کے علاقے شامل ہیں۔",
      note: "ہر وزٹ کی تصدیق آپ کے پتے اور اپائنٹمنٹ کی دستیابی کے مطابق کی جائے گی۔",
    },
    scheduling: {
      title: "اپائنٹمنٹ شیڈول",
      subtitle: "مریض گھر وزٹ درج ذیل طریقوں سے طے کر سکتے ہیں:",
      ways: ["واٹس ایپ", "فون کال", "ویب سائٹ اپائنٹمنٹ فارم"],
    },
    pricing: {
      title: "گھر وزٹ فیس",
      subtitle: "ملتان میں گھر وزٹ کی تصدیق شدہ فیس۔",
      label: "گھر وزٹ فیس",
      inclusions: "اس فیس میں ایک علاج کا سیشن اور سفر شامل ہے۔",
    },
    faq: {
      title: "اکثر پوچھے جانے والے سوالات",
      items: [
        {
          q: "ملتان میں گھر پر فزیوتھراپی وزٹ کی فیس کتنی ہے؟",
          a: "گھر وزٹ کی درج شدہ فیس 2,500 روپے ہے، جس میں ایک علاج کا سیشن اور سفر شامل ہے۔ وقت طے کرنے سے پہلے ٹیم آپ کے پتے کے لیے دستیابی کی تصدیق کرتی ہے۔",
        },
        {
          q: "ملتان کے کن علاقوں میں گھر پر وزٹ کی درخواست دی جا سکتی ہے؟",
          a: "شالیمار کالونی، ڈی ایچ اے ملتان، بوسن روڈ، رائل آرچرڈ، ایم ڈی اے چوک، نگانہ چوک اور واپڈا ٹاؤن سمیت مختلف علاقوں سے درخواست دی جا سکتی ہے۔ سفری کوریج اور فزیوتھراپسٹ کی دستیابی کی تصدیق کے لیے اپنا مکمل پتہ بتائیں۔",
        },
        {
          q: "گھر پر فزیوتھراپسٹ بلوانے کا طریقہ کیا ہے؟",
          a: "گھر وزٹ کا فارم استعمال کریں یا واٹس ایپ اور فون کے ذریعے PainFix سے رابطہ کریں۔ مریض کی بنیادی کیفیت، ملتان کا پتہ اور اپنی ترجیحی تاریخ اور وقت بتائیں۔ ٹیم تفصیلات کی تصدیق کے لیے رابطہ کرے گی۔",
        },
        {
          q: "ایک گھر سیشن کتنا طویل ہوتا ہے؟",
          a: "عام گھریلو فزیوتھراپی سیشن آپ کی حالت اور علاج پلان کے مطابق تقریباً 45 تا 60 منٹ ہوتا ہے۔",
        },
        {
          q: "گھر پر فزیوتھراپی سے کون فائدہ اٹھا سکتا ہے؟",
          a: "بزرگ مریض، فالج اور آپریشن کے بعد کے مریض، اعصابی و ہڈی جوڑ کے کیسز، دائمی درد کے مریض، اور حرکت میں محدودیت والے افراد۔",
        },
        {
          q: "فزیوتھراپسٹ کون سے آلات لائے گا؟",
          a: "ہمارے فزیوتھراپسٹ تشخیص، حرکت اور بحالی کی ورزشوں کے لیے ضروری پورٹیبل آلات ساتھ لاتے ہیں۔",
        },
        {
          q: "کیا اہلِ خانہ سیشن میں شریک ہو سکتے ہیں؟",
          a: "جی ہاں۔ ہم اہلِ خانہ کی شرکت کی حوصلہ افزائی کرتے ہیں تاکہ وہ گھر پر بحالی میں مدد کرنا سیکھ سکیں۔",
        },
        {
          q: "میں اپائنٹمنٹ دوبارہ کیسے شیڈول کروں؟",
          a: "بس واٹس ایپ یا فون پر ہم سے رابطہ کریں، ہم آپ کے لیے موزوں نئی تاریخ اور وقت طے کر دیں گے۔",
        },
      ],
    },
    form: {
      title: "گھر وزٹ کی درخواست",
      subtitle: "نیچے تفصیلات بھریں، ہماری ٹیم تصدیق کے لیے آپ سے رابطہ کرے گی۔",
      fullName: "مریض کا نام",
      phone: "واٹس ایپ یا رابطہ نمبر",
      address: "ملتان میں علاقہ یا مقام",
      addressHint: "علاقہ یا قریبی نشانی (مثلاً شالیمار کالونی)",
      condition: "فزیوتھراپی کی بنیادی وجہ یا حالت",
      date: "وزٹ کی ترجیحی تاریخ",
      time: "وزٹ کا ترجیحی وقت",
      notes: "اضافی معلومات (اختیاری)",
      success: "درخواست موصول ہو گئی! ہماری ٹیم جلد رابطہ کرے گی۔",
      error: "کچھ غلط ہو گیا۔ دوبارہ کوشش کریں یا واٹس ایپ پر رابطہ کریں۔",
      required: "براہِ کرم تمام ضروری خانے مکمل کریں۔",
      phoneInvalid: "براہِ کرم درست رابطہ نمبر درج کریں۔",
      dateInvalid: "آج یا مستقبل کی تاریخ منتخب کریں۔",
      ageInvalid: "مریض کی عمر 0 سے 120 کے درمیان مکمل عدد میں درج کریں۔",
      fieldTooLong: "ایک یا زیادہ خانے حد سے زیادہ طویل ہیں۔ براہِ کرم عبارت مختصر کریں۔",
    },
  },
  contact: {
    eyebrow: "رابطہ",
    title: "ملتان میں ہم سے ملیں",
    subtitle: "ہم آپ کے سوالات کے جواب دینے اور آپ کی بحالی شروع کرنے کے لیے حاضر ہیں۔",
    address: "پتہ",
    phone: "فون",
    whatsapp: "واٹس ایپ",
    follow: "ہمیں فالو کریں",
    formTitle: "ہمیں پیغام بھیجیں",
    formSubtitle: "ہم جلد از جلد آپ سے رابطہ کریں گے۔",
    name: "آپ کا نام",
    email: "ای میل (اختیاری)",
    phoneField: "فون",
    message: "پیغام",
    bookTitle: "اپنی اپائنٹمنٹ بک کریں",
    bookSubtitle: "اپنے لیے موزوں وقت منتخب کریں اور فوراً شیڈول کریں — کال کی ضرورت نہیں۔",
    success: "پیغام بھیج دیا گیا! ہم جلد رابطہ کریں گے۔",
    error: "پیغام نہیں بھیجا جا سکا۔ دوبارہ کوشش کریں۔",
    required: "براہِ کرم اپنا نام، فون اور پیغام درج کریں۔",
  },
  cta: {
    title: "اپنی بحالی شروع کرنے کے لیے تیار ہیں؟",
    subtitle:
      "مضبوط، درد سے پاک زندگی کی طرف پہلا قدم اٹھائیں۔ ہماری ٹیم آپ کی بہتر حرکت میں مدد کے لیے تیار ہے۔",
  },
  footer: {
    tagline:
      "ملتان میں شواہد پر مبنی فزیوتھراپی اور بحالی، جو آپ کو بہتر حرکت اور درد سے پاک زندگی میں مدد دیتی ہے۔",
    quickLinks: "فوری لنکس",
    contact: "رابطہ",
    rights: "جملہ حقوق محفوظ ہیں۔",
  },
};

export const translations: Record<Lang, Dict> = { en, ur };

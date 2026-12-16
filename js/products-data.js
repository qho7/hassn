const PRODUCTS_DATA = [
  {
    id: 1,
    name: "iPhone 16 Pro Max 256GB",
    category: "أجهزة",
    brand: "Apple",
    oldPrice: 1932000,
    price: 1680000,
    icon: "📱",
    description: "شاشة Super Retina XDR قياس 6.9 إنش، معالج A18 Pro، كاميرا 48MP"
  },
  {
    id: 2,
    name: "iPhone 16 Pro 128GB",
    category: "أجهزة",
    brand: "Apple",
    price: 1490000,
    icon: "📱",
    description: "هيكل تيتانيوم، زر التحكم بالكاميرا، تصوير فيديو 4K 120fps"
  },
  {
    id: 3,
    name: "iPhone 16 128GB",
    category: "أجهزة",
    brand: "Apple",
    price: 1150000,
    icon: "📱",
    description: "معالج A18، شاشة OLED ساطعة، زر الإجراءات الذكي"
  },
  {
    id: 4,
    name: "iPhone 15 Pro Max 256GB",
    category: "أجهزة",
    brand: "Apple",
    oldPrice: 1633000,
    price: 1420000,
    icon: "📱",
    description: "تيتانيوم طبيعي، تقريب بصري 5x، منفذ USB-C سريع"
  },
  {
    id: 5,
    name: "iPhone 15 128GB",
    category: "أجهزة",
    brand: "Apple",
    price: 960000,
    icon: "📱",
    description: "الجزيرة التفاعلية Dynamic Island، كاميرا رئيسية 48MP"
  },
  {
    id: 6,
    name: "iPhone 14 128GB",
    category: "أجهزة",
    brand: "Apple",
    price: 810000,
    icon: "📱",
    description: "أداء مستقر مع معالج A15 Bionic وبطارية تدوم طوال اليوم"
  },
  {
    id: 7,
    name: "iPhone 13 128GB",
    category: "أجهزة",
    brand: "Apple",
    price: 690000,
    icon: "📱",
    description: "شاشة Super Retina XDR، نظام كاميرات مزدوج متطور"
  },
  {
    id: 8,
    name: "Samsung Galaxy S24 Ultra 512GB",
    category: "أجهزة",
    brand: "Samsung",
    oldPrice: 1748000,
    price: 1520000,
    icon: "📱",
    description: "إطار تيتانيوم، قلم S Pen مدمج، مزايا Galaxy AI وكاميرا 200MP"
  },
  {
    id: 9,
    name: "Samsung Galaxy S24 Ultra 256GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 1390000,
    icon: "📱",
    description: "معالج Snapdragon 8 Gen 3، شاشة مضادة للانعكاس 6.8 إنش"
  },
  {
    id: 10,
    name: "Samsung Galaxy S24+ 256GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 1120000,
    icon: "📱",
    description: "شاشة QHD+ بتردد 120Hz وبطارية 4900mAh"
  },
  {
    id: 11,
    name: "Samsung Galaxy S24 256GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 940000,
    icon: "📱",
    description: "تصميم مدمج وأنيق مع ذكاء اصطناعي متكامل"
  },
  {
    id: 12,
    name: "Samsung Galaxy S23 Ultra 256GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 1140000,
    icon: "📱",
    description: "كاميرا تقريب 100x، قلم S Pen، أداء فائق للألعاب"
  },
  {
    id: 13,
    name: "Samsung Galaxy Z Fold 6 512GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 2150000,
    icon: "📱",
    description: "هاتف قابل للطي بشاشة داخلية 7.6 إنش وتعدد مهام احترافي"
  },
  {
    id: 14,
    name: "Samsung Galaxy Z Flip 6 256GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 1280000,
    icon: "📱",
    description: "تصميم قابل للطي مدمج مع شاشة خارجية تفاعلية"
  },
  {
    id: 15,
    name: "Samsung Galaxy A55 5G 256GB",
    category: "أجهزة",
    brand: "Samsung",
    oldPrice: 586500,
    price: 510000,
    icon: "📱",
    description: "إطار معدني، مقاومة ماء IP67، شاشة Super AMOLED 120Hz"
  },
  {
    id: 16,
    name: "Samsung Galaxy A35 5G 256GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 415000,
    icon: "📱",
    description: "كاميرا 50MP مع مثبت بصري OIS وبطارية 5000mAh"
  },
  {
    id: 17,
    name: "Samsung Galaxy A25 5G 128GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 310000,
    icon: "📱",
    description: "شاشة AMOLED ساطعة 1000 شمعة وصوت ستيريو"
  },
  {
    id: 18,
    name: "Samsung Galaxy A15 128GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 225000,
    icon: "📱",
    description: "شاشة Super AMOLED 90Hz، بطارية 5000mAh وشحن 25W"
  },
  {
    id: 19,
    name: "Xiaomi 14 Ultra 512GB",
    category: "أجهزة",
    brand: "Xiaomi",
    price: 1480000,
    icon: "📱",
    description: "عدسات Leica احترافية، مستشعر 1 إنش، شحن فائق 90W"
  },
  {
    id: 20,
    name: "Xiaomi 14 512GB",
    category: "أجهزة",
    brand: "Xiaomi",
    price: 1050000,
    icon: "📱",
    description: "حجم مدمج بشاشة LTPO OLED وكاميرات لايكا الثلاثية"
  },
  {
    id: 21,
    name: "Redmi Note 13 Pro+ 5G 512GB",
    category: "أجهزة",
    brand: "Xiaomi",
    oldPrice: 569250,
    price: 495000,
    icon: "📱",
    description: "كاميرا 200MP، شحن سريع جداً 120W، شاشة منحنية 1.5K"
  },
  {
    id: 22,
    name: "Redmi Note 13 Pro 256GB",
    category: "أجهزة",
    brand: "Xiaomi",
    price: 365000,
    icon: "📱",
    description: "شاشة AMOLED 120Hz، بطارية 5100mAh وشاحن 67W"
  },
  {
    id: 23,
    name: "Redmi Note 13 256GB",
    category: "أجهزة",
    brand: "Xiaomi",
    price: 255000,
    icon: "📱",
    description: "حواف نحيفة جداً، كاميرا 108MP، معالج Snapdragon"
  },
  {
    id: 24,
    name: "POCO F6 Pro 512GB",
    category: "أجهزة",
    brand: "Xiaomi",
    price: 640000,
    icon: "📱",
    description: "معالج Snapdragon 8 Gen 2، شاشة WQHD+، شحن 120W"
  },
  {
    id: 25,
    name: "POCO X6 Pro 5G 512GB",
    category: "أجهزة",
    brand: "Xiaomi",
    price: 445000,
    icon: "📱",
    description: "أداء قوي للألعاب بمعالج Dimensity 8300-Ultra"
  },
  {
    id: 26,
    name: "Honor Magic 6 Pro 512GB",
    category: "أجهزة",
    brand: "Honor",
    price: 1360000,
    icon: "📱",
    description: "بطارية سيليكون كربون 5600mAh، زجاج مقاوم للكسر، كاميرا بيريسكوب"
  },
  {
    id: 27,
    name: "Honor 200 Pro 512GB",
    category: "أجهزة",
    brand: "Honor",
    oldPrice: 851000,
    price: 740000,
    icon: "📱",
    description: "تصوير بورتريه احترافي بالتعاون مع استوديو Harcourt"
  },
  {
    id: 28,
    name: "Honor X9b 5G 256GB",
    category: "أجهزة",
    brand: "Honor",
    price: 420000,
    icon: "📱",
    description: "شاشة فائقة المتانة ضد الصدمات بزاوية 360 درجة"
  },
  {
    id: 29,
    name: "Google Pixel 9 Pro XL 256GB",
    category: "أجهزة",
    brand: "Google",
    price: 1590000,
    icon: "📱",
    description: "معالج Tensor G4، تجربة أندرويد خام وتصوير ليلي مذهل"
  },
  {
    id: 30,
    name: "Google Pixel 8 Pro 256GB",
    category: "أجهزة",
    brand: "Google",
    price: 1120000,
    icon: "📱",
    description: "تحرير صور بالذكاء الاصطناعي وشاشة Super Actua"
  },
  {
    id: 31,
    name: "OnePlus 12 512GB",
    category: "أجهزة",
    brand: "OnePlus",
    price: 1180000,
    icon: "📱",
    description: "كاميرات Hasselblad، شحن 100W، تبريد مزدوج للألعاب"
  },
  {
    id: 32,
    name: "Realme 12 Pro+ 5G 512GB",
    category: "أجهزة",
    brand: "Realme",
    price: 520000,
    icon: "📱",
    description: "تصميم جلد فاخر، عدسة بيريسكوب للتقريب البصري"
  },
  {
    id: 33,
    name: "Infinix GT 20 Pro 256GB",
    category: "أجهزة",
    brand: "Infinix",
    oldPrice: 454250,
    price: 395000,
    icon: "📱",
    description: "هاتف ألعاب بإضاءة RGB وشاشة 144Hz ومعالج مخصص"
  },
  {
    id: 34,
    name: "Tecno Camon 30 Premier 512GB",
    category: "أجهزة",
    brand: "Tecno",
    price: 540000,
    icon: "📱",
    description: "معالج تصوير Sony مخصص وذاكرة 12GB RAM"
  },
  {
    id: 35,
    name: "iPad Air M2 11-inch 128GB",
    category: "أجهزة",
    brand: "Apple",
    price: 890000,
    icon: "📱",
    description: "شريحة Apple M2 القوية للدراسة والتصميم والأعمال"
  },
  {
    id: 36,
    name: "Samsung Galaxy Tab S9 FE 128GB",
    category: "أجهزة",
    brand: "Samsung",
    price: 560000,
    icon: "📱",
    description: "شاشة 10.9 إنش مع قلم S Pen مقاوم للماء والغبار"
  },
  {
    id: 37,
    name: "شاحن Apple الأصلي 20W USB-C",
    category: "إكسسوارات",
    brand: "Apple",
    price: 32000,
    icon: "🔌",
    description: "شحن سريع وآمن لجميع هواتف آيفون وآيباد"
  },
  {
    id: 38,
    name: "شاحن Samsung الأصلي 45W مع كيبل",
    category: "إكسسوارات",
    brand: "Samsung",
    price: 42000,
    icon: "🔌",
    description: "تقنية Super Fast Charging 2.0 مع كيبل 5A"
  },
  {
    id: 39,
    name: "شاحن Anker Nano 3 بقوة 30W GaN",
    category: "إكسسوارات",
    brand: "Anker",
    price: 35000,
    icon: "🔌",
    description: "حجم فائق الصغر بتقنية نيتريد الغاليوم وحماية حرارية"
  },
  {
    id: 40,
    name: "شاحن Anker Prime 67W ثلاثي المنافذ",
    category: "إكسسوارات",
    brand: "Anker",
    oldPrice: 78200,
    price: 68000,
    icon: "🔌",
    description: "يشحن اللابتوب والهاتف والسماعة في وقت واحد بكفاءة عالية"
  },
  {
    id: 41,
    name: "شاحن سيارة UGREEN 69W سريع",
    category: "إكسسوارات",
    brand: "UGREEN",
    price: 28000,
    icon: "🔌",
    description: "منفذين USB-C ومنفذ USB-A مع شاشة فولتية رقمية"
  },
  {
    id: 42,
    name: "باور بانك Anker 20000mAh 30W",
    category: "إكسسوارات",
    brand: "Anker",
    price: 75000,
    icon: "🔋",
    description: "سعة كبيرة تكفي لشحن الهاتف 4 مرات مع شحن سريع ثنائي الاتجاه"
  },
  {
    id: 43,
    name: "باور بانك MagSafe لاسلكي 10000mAh",
    category: "إكسسوارات",
    brand: "Baseus",
    price: 55000,
    icon: "🔋",
    description: "تثبيت مغناطيسي قوي لهواتف آيفون مع شحن سلكي 20W"
  },
  {
    id: 44,
    name: "باور بانك Xiaomi 10000mAh نحيف",
    category: "إكسسوارات",
    brand: "Xiaomi",
    price: 34000,
    icon: "🔋",
    description: "هيكل معدني أنيق ومنافذ USB-C و USB-A"
  },
  {
    id: 45,
    name: "سماعة Apple AirPods Pro 2 (USB-C)",
    category: "إكسسوارات",
    brand: "Apple",
    price: 315000,
    icon: "🎧",
    description: "عزل ضوضاء نشط مضاعف وصوت مكاني تكيفي"
  },
  {
    id: 46,
    name: "سماعة Apple AirPods 4",
    category: "إكسسوارات",
    brand: "Apple",
    price: 210000,
    icon: "🎧",
    description: "تصميم مريح جديد مع شريحة H2 وصوت نقي"
  },
  {
    id: 47,
    name: "سماعة Samsung Galaxy Buds 3 Pro",
    category: "إكسسوارات",
    brand: "Samsung",
    price: 245000,
    icon: "🎧",
    description: "صوت فائق الدقة 24-bit وعزل ضوضاء ذكي"
  },
  {
    id: 48,
    name: "سماعة Anker Soundcore Liberty 4 NC",
    category: "إكسسوارات",
    brand: "Anker",
    oldPrice: 132250,
    price: 115000,
    icon: "🎧",
    description: "عزل ضوضاء بنسبة 98.5% وبطارية تدوم 50 ساعة"
  },
  {
    id: 49,
    name: "سماعة رأس Sony WH-1000XM5",
    category: "إكسسوارات",
    brand: "Sony",
    price: 390000,
    icon: "🎧",
    description: "أفضل عزل ضوضاء في فئتها مع 8 ميكروفونات للمكالمات"
  },
  {
    id: 50,
    name: "سماعة سلكية Apple EarPods Type-C",
    category: "إكسسوارات",
    brand: "Apple",
    price: 29000,
    icon: "🎧",
    description: "ميكروفون عالي الوضوح ومتوافقة مع iPhone 15/16 وأندرويد"
  },
  {
    id: 51,
    name: "ساعة Apple Watch Series 10 46mm",
    category: "إكسسوارات",
    brand: "Apple",
    price: 595000,
    icon: "⌚",
    description: "أنحف تصميم، شاشة أكبر وأسطع، تتبع صحي شامل"
  },
  {
    id: 52,
    name: "ساعة Samsung Galaxy Watch 7 44mm",
    category: "إكسسوارات",
    brand: "Samsung",
    price: 360000,
    icon: "⌚",
    description: "مستشعر BioActive مطور، GPS مزدوج التردد"
  },
  {
    id: 53,
    name: "ساعة Huawei Watch GT 5 46mm",
    category: "إكسسوارات",
    brand: "Huawei",
    price: 295000,
    icon: "⌚",
    description: "بطارية تدوم حتى 14 يوماً وتصميم كلاسيكي فاخر"
  },
  {
    id: 54,
    name: "سوار رياضي Xiaomi Smart Band 9",
    category: "إكسسوارات",
    brand: "Xiaomi",
    price: 58000,
    icon: "⌚",
    description: "شاشة AMOLED 60Hz، أكثر من 150 وضعاً رياضياً"
  },
  {
    id: 55,
    name: "كيبل Anker PowerLine III USB-C إلى Lightning",
    category: "إكسسوارات",
    brand: "Anker",
    price: 22000,
    icon: "🔗",
    description: "معتمد من آبل MFi ومقاوم للانحناء حتى 25,000 مرة"
  },
  {
    id: 56,
    name: "كيبل Baseus Type-C إلى Type-C بقوة 100W",
    category: "إكسسوارات",
    brand: "Baseus",
    oldPrice: 20700,
    price: 18000,
    icon: "🔗",
    description: "مضفر بالنايلون مع شاشة رقمية تعرض واطية الشحن"
  },
  {
    id: 57,
    name: "كيبل UGREEN HDMI 2.1 دقة 8K",
    category: "إكسسوارات",
    brand: "UGREEN",
    price: 24000,
    icon: "🔗",
    description: "لنقل الصورة فائقة الوضوح للألعاب والشاشات"
  },
  {
    id: 58,
    name: "كفر حماية Spigen Ultra Hybrid iPhone 16 Pro Max",
    category: "إكسسوارات",
    brand: "Spigen",
    price: 32000,
    icon: "🛡️",
    description: "شفاف مقاوم للاصفرار مع حماية زوايا بتقنية الوسائد الهوائية"
  },
  {
    id: 59,
    name: "كفر حماية UAG Monarch Pro S24 Ultra",
    category: "إكسسوارات",
    brand: "UAG",
    price: 65000,
    icon: "🛡️",
    description: "حماية عسكرية 5 طبقات مع دعم الشحن المغناطيسي"
  },
  {
    id: 60,
    name: "كفر سيليكون MagSafe ألوان متعددة",
    category: "إكسسوارات",
    brand: "Apple",
    price: 25000,
    icon: "🛡️",
    description: "بطانة داخلية من المايكروفايبر الناعم لحماية ظهر الجهاز"
  },
  {
    id: 61,
    name: "لاصق حماية شاشة Spigen Glas.tR EZ Fit",
    category: "إكسسوارات",
    brand: "Spigen",
    price: 24000,
    icon: "🛡️",
    description: "زجاج مقوى 9H مع إطار تركيب ذاتي دقيق بدون فقاعات"
  },
  {
    id: 62,
    name: "لاصق حماية خصوصية (Privacy Glass)",
    category: "إكسسوارات",
    brand: "Baseus",
    price: 18000,
    icon: "🛡️",
    description: "يمنع الرؤية الجانبية للشاشة لحماية خصوصيتك في الأماكن العامة"
  },
  {
    id: 63,
    name: "حماية عدسات كاميرا حلقات معدنية",
    category: "إكسسوارات",
    brand: "ESR",
    oldPrice: 17250,
    price: 15000,
    icon: "🛡️",
    description: "زجاج ياقوتي مقاوم للخدش يحافظ على نقاء التصوير"
  },
  {
    id: 64,
    name: "حامل هاتف مغناطيسي للسيارة Magsafe",
    category: "إكسسوارات",
    brand: "Baseus",
    price: 29000,
    icon: "🚗",
    description: "تثبيت محكم على فتحة التهوية أو الطبلون مع دوران 360 درجة"
  },
  {
    id: 65,
    name: "قاعدة شحن لاسلكي 3 في 1 (هاتف + ساعة + سماعة)",
    category: "إكسسوارات",
    brand: "Anker",
    price: 95000,
    icon: "⚡",
    description: "تنظيم مثالي للمكتب وشحن لاسلكي سريع للأجهزة الثلاثة"
  },
  {
    id: 66,
    name: "مبرد هاتف للألعاب مع إضاءة RGB",
    category: "إكسسوارات",
    brand: "Black Shark",
    price: 45000,
    icon: "❄️",
    description: "تبريد فوري بتقنية أشباه الموصلات لمنع هبوط الفريمات"
  },
  {
    id: 67,
    name: "يد تحكم ألعاب للموبايل Razer Kishi V2",
    category: "إكسسوارات",
    brand: "Razer",
    price: 135000,
    icon: "🎮",
    description: "تحويل الهاتف إلى منصة ألعاب محمولة باستجابة فورية"
  },
  {
    id: 68,
    name: "فلاش ميموري SanDisk Dual Drive 128GB Type-C",
    category: "إكسسوارات",
    brand: "SanDisk",
    price: 26000,
    icon: "💾",
    description: "نقل الملفات والصور مباشرة بين الهاتف والكمبيوتر"
  },
  {
    id: 69,
    name: "كرت ذاكرة Samsung EVO Plus 256GB",
    category: "إكسسوارات",
    brand: "Samsung",
    price: 35000,
    icon: "💾",
    description: "سرعة قراءة 160MB/s مثالي للكاميرات والهواتف"
  },
  {
    id: 70,
    name: "محول صوت UGREEN Type-C إلى 3.5mm AUX",
    category: "إكسسوارات",
    brand: "UGREEN",
    oldPrice: 18400,
    price: 16000,
    icon: "🎵",
    description: "شريحة DAC مدمجة لنقاء صوتي عالٍ بدون تشويش"
  },
  {
    id: 71,
    name: "ميكروفون لاسلكي مزدوج للتصوير وصناع المحتوى",
    category: "إكسسوارات",
    brand: "Boya",
    price: 72000,
    icon: "🎙️",
    description: "عزل ضوضاء ذكي ومدى اتصال يصل إلى 100 متر"
  },
  {
    id: 72,
    name: "رينج لايت مكتبي مع حامل موبايل للتصوير",
    category: "إكسسوارات",
    brand: "Generic",
    price: 28000,
    icon: "💡",
    description: "3 درجات إضاءة مختلفة لتصوير الفيديو والبث المباشر"
  },
  {
    id: 73,
    name: "قلم لمس نشط لأجهزة iPad والتابلت",
    category: "إكسسوارات",
    brand: "Baseus",
    price: 48000,
    icon: "✏️",
    description: "حساسية ميلان ورفض راحة اليد للكتابة والرسم"
  },
  {
    id: 74,
    name: "حقيبة تنظيم إلكترونيات وشواحن مقاومة للماء",
    category: "إكسسوارات",
    brand: "UGREEN",
    price: 27000,
    icon: "🎒",
    description: "جيوب متعددة لحفظ الكيبلات والباور بانك والفلاشات أثناء السفر"
  }
];

﻿// ====================== TRANSLATION SYSTEM ======================
const translations = {
  ar: {
    "Menu": "القائمة",
    "About": "اعرف أكتر عننا",
    "Our Signature Menu": "المنيو بتاعنا",
    "Handcrafted drinks and bites, each made with passion and premium ingredients.": "منيو واضح ولذيذ ومتحضر بأعلى جودة ممكنة",
    "All": "الكل",
    "Hot Drinks": "مشروبات ساخنة",
    "Cold Drinks": "مشروبات باردة",
    "Sandwiches": "ساندويتشات",
    "Salads": "سلطات",
    "Bakery": "مخبوزات",
    "Desserts": "حلويات",
    "Contact": "تواصل معنا",
    "Follow Us": "تابعنا",
    "Facebook": "فيسبوك",
    "Instagram": "إنستجرام",
    "Twitter": "تويتر",
    "Email Us": "راسلنا",
    "Phone: +20 1111 940 967": "الهاتف: +20 1111 940 967",
    "Hours: Open Daily 7AM-1AM": "المواعيد: يومياً من 7 صباحاً إلى 1 صباحاً",
    "CANVAS Coffee": "كافيه كانفاس",
    "Every Cup Is A Canvas": "كل كوب فن",
    "Espresso": "إسبريسو",
    "Rich, bold and tasty espresso shot.": "إسبريسو غني وقوي وشهي.",
    "Latte": "لاتيه",
    "Smooth espresso with steamed milk and a light foam.": "إسبريسو ناعم مع حليب مبخر وزبد خفيف.",
    "Cappuccino": "كابتشينو",
    "Perfect balance of espresso, steamed milk, and thick foam.": "توازن مثالي بين الإسبريسو والحليب المبخر والزبد السميك.",
    "Americano": "أمريكانو",
    "Espresso with hot water for a smooth, full-bodied taste.": "إسبريسو مع ماء ساخن لطعم ناعم وغني.",
    "Mocha": "موكا",
    "Espresso with chocolate syrup and steamed milk, topped with whipped cream.": "إسبريسو مع شراب الشوكولاتة والحليب المبخر مع كريمة مخفوقة.",
    "Cold Brew": "قهوة باردة",
    "Slow-steeped cold brew coffee, smooth and less acidic.": "قهوة مخمرة ببطء، ناعمة وأقل حموضة.",
    "Iced Latte": "لاتيه بارد",
    "Espresso over ice with chilled milk.": "إسبريسو على الثلج مع حليب بارد.",
    "Iced Americano": "أمريكانو بارد",
    "Espresso over ice with cold water.": "إسبريسو على الثلج مع ماء بارد.",
    "Frappe": "فرابيه",
    "Blended iced coffee with milk and a touch of sweetness.": "قهوة مثلجة ممزوجة مع الحليب وقليل من الحلاوة.",
    "Iced Matcha Latte": "لاتيه ماتشا بارد",
    "Matcha green tea with chilled milk over ice.": "شاي ماتشا الأخضر مع حليب بارد على الثلج.",
    "Lemonade": "عصير ليمون",
    "Freshly squeezed lemonade with a mint twist.": "عصير ليمون طازج مع نعناع.",
    "Turkey & Avocado Sandwich": "ساندويتش ديك رومي وأفوكادو",
    "Roasted turkey, avocado, lettuce, and tomato on multigrain bread.": "ديك رومي مشوي وأفوكادو وخس وطماطم على خبز متعدد الحبوب.",
    "Chicken Pesto Panini": "بانيني دجاج بالبيستو",
    "Grilled chicken, basil pesto, mozzarella, and sun-dried tomatoes.": "دجاج مشوي وبيستو ريحان وموتزاريلا وطماطم مجففة.",
    "Veggie Club": "ساندويتش الخضار",
    "Grilled vegetables, hummus, sprouts, and greens on focaccia.": "خضار مشوية وحمص وبراعم وأوراق على فوكاتشيا.",
    "Tuna Melt": "تونة مذابة",
    "Tuna salad with cheddar, grilled to perfection.": "سلطة تونة مع جبنة تشيدر مشوية بشكل مثالي.",
    "Caesar Salad": "سلطة سيزر",
    "Crisp romaine, parmesan, croutons, and creamy Caesar dressing.": "خس روماني طازج وبارميزان وخبز محمص وصوص سيزر كريمي.",
    "Greek Salad": "سلطة يونانية",
    "Cucumber, tomato, olives, feta, and red onion with vinaigrette.": "خيار وطماطم وزيتون وجبنة فيتا وبصل أحمر مع الخل.",
    "Quinoa & Kale Salad": "سلطة الكينوا والكيل",
    "Quinoa, kale, cherry tomatoes, almonds, and lemon dressing.": "كينوا وكيل وطماطم شيري واللوز وصوص ليمون.",
    "Croissant": "كرواسان",
    "Buttery, flaky French croissant baked fresh daily.": "كرواسان فرنسي زبدة وهش وطازج يومياً.",
    "Chocolate Muffin": "كيك الشوكولاتة",
    "Rich chocolate muffin with a soft, moist center.": "كيك شوكولاتة غني مع وسط ناعم ورطب.",
    "Blueberry Scone": "سكون التوت الأزرق",
    "Classic scone with juicy blueberries and a crumbly top.": "سكون كلاسيكي مع توت أزرق عصاري وسطح مفتت.",
    "Cinnamon Roll": "رول القرفة",
    "Warm, gooey cinnamon roll with cream cheese icing.": "رول قرفة دافئ وطري مع جليز جبنة كريمية.",
    "Cheesecake": "تشيز كيك",
    "Creamy New York-style cheesecake with berry topping.": "تشيز كيك كريمي بأسلوب نيويورك مع توت.",
    "Brownie": "براونيز",
    "Fudgy chocolate brownie with walnuts.": "براونيز شوكولاتة غني مع جوز.",
    "Fruit Tart": "تارت الفاكهة",
    "Buttery tart shell filled with pastry cream and fresh fruit.": "قشرة تارت زبدة مملوءة بكريمة المعجنات والفواكه الطازجة.",
    "About Us": "من نحن",
    "Your Journey to a Healthier Life Starts Here": "رحلتك نحو حياة أكثر صحة تبدأ من هنا",
    "Our Story": "قصتنا",
    "Happy Diners": "عملاء سعداء",
    "Signature Dishes": "أطباق مميزة",
    "Satisfaction Rate": "معدل الرضا",
    "Personalized": "مخصص",
    "Our Core Values": "قيمنا الأساسية",
    "Culinary Excellence": "التميز في الطهي",
    "Personalization": "التخصيص",
    "Guest-Centric": "يركز على الضيف",
    "Innovation": "الابتكار",
    "Our Mission": "مهمتنا",
    "Our Vision": "رؤيتنا",
    "The Story Behind the Brand Name": "قصة اسم العلامة التجارية",
    "My Story": "قصتي",
    "MR. MOHAMED SALAH": "السيد محمد صلاح",
    "To create a welcoming coffee experience where every cup is crafted with care, quality, and heartfelt hospitality.": "خلق تجربة قهوة دافئة حيث يُحضّر كل كوب بعناية وجودة واهتمام حار بالضيافة.",
    "To become a beloved destination where coffee lovers find comfort, craftsmanship, and memorable moments in every visit.": "أن نصبح وجهة محبوبة يجد فيها محبو القهوة الراحة والحرفية واللحظات التي لا تُنسى في كل زيارة.",
    "The name CANVAS was chosen to reflect the idea that every cup is a blank canvas, shaped by passion, precision, and personality. It represents the art of coffee and the story we create with every guest.": "تم اختيار اسم CANVAS ليعكس فكرة أن كل كوب هو لوحةٌ جديدة تُرسم بالشغف والدقة والشخصية. وهو يمثل فن القهوة والقصة التي نخلقها مع كل ضيف.",
    "My journey began with a simple passion for coffee. Over the years, I learned, practiced, and worked as a professional barista, turning that passion into a craft. Coffee became more than a drink to me—it became an experience, a lifestyle, and the inspiration behind my own brand. Today, I aim to create memorable coffee moments filled with warmth, quality, and attention to detail.": "بدأت رحلتي بشغف بسيط للقهوة. على مر السنين، تعلمت ومارست وعملت كـ باريستا محترف، وحولت هذا الشغف إلى مهارة. أصبحت القهوة بالنسبة لي أكثر من مشروب—بل أصبحت تجربة ونمط حياة وإلهاماً لعلامتي التجارية الخاصة. اليوم، أسعى إلى خلق لحظات قهوة لا تُنسى مليئة بالدفء والجودة والتركيز على التفاصيل.",
    "Why Choose Better Health Way?": "لماذا تختار كانفاس كافيه؟",
    "Personalized Menu Recommendations": "توصيات قائمة مخصصة",
    "Award-Winning Chefs": "شيفات حائزون على جوائز",
    "Premium Ingredients": "مكونات متميزة",
    "Exceptional Service": "خدمة استثنائية",
    "Dietary Customization": "تخصيص غذائي",
    "Unique Atmosphere": "جو فريد",
    "Ready to start your health journey?": "هل أنت مستعد لبدء رحلتك الصحية؟",
    "Every dish is crafted by talented chefs using premium ingredients and innovative cooking techniques.": "يتم تحضير كل طبق بعناية من قبل شيفين مبدعين باستخدام مكونات متميزة وتقنيات طهي مبتكرة.",
    "Your dining experience is uniquely tailored to your preferences, dietary needs, and lifestyle choices.": "تُصمم تجربة الطهي الخاصة بك بشكل فريد وفقاً لتفضيلاتك واحتياجاتك الغذائية ونمط حياتك.",
    "We listen to you. Every suggestion and recommendation is based on understanding who you are.": "نحن نستمع إليك. كل اقتراح وتوصية مبنية على فهمك الفريد.",
    "We blend traditional culinary arts with modern technology to create unforgettable dining moments.": "نمزج بين فنون الطهي التقليدية والتكنولوجيا الحديثة لخلق لحظات طعام لا تُنسى.",
    "Mr. Mohamed Salah": "السيد محمد صلاح",
    "CEO & Founder": "المدير التنفيذي والمؤسس",
    "Professional Barista specializing in specialty coffee preparation, food safety, and nutrition, and the founder of Breath Cafe & Restaurant.": "باريستا محترف متخصص في تحضير القهوة المتخصصة وسلامة الغذاء والتغذية، ومؤسس كافيه رستوار برث.",
    "Mr. Islam Alaa": "السيد إسلام علاء",
    "Restaurant Manager": "مدير المطعم",
    "Hospitality professional dedicated to ensuring every guest receives exceptional service and personalized recommendations.": "محترف في الضيافة ملتزم بضمان تلقي كل ضيف خدمة استثنائية وتوصيات مخصصة.",
    "Chef Kamel Fathy": "الشيف كامل فتحي",
    "Executive Chef": "الشيف التنفيذي",
    "Internationally trained chef with 20+ years of experience creating innovative, health-conscious cuisine across the Middle East.": "شيف مدرب دولياً بخبرة تزيد عن 20 عاماً في إعداد أطباق مبتكرة وصحية عبر منطقة الشرق الأوسط.",
    "Chef Shaimaa El-kholy": "الشيف شيماء الخولي",
    "Head Chef - Personalization": "رئيس الطهاة - التخصيص",
    "Culinary expert specializing in creating customized dishes that match individual tastes and dietary preferences perfectly.": "خبير طهي متخصص في إعداد أطباق مخصصة تتناسب تماماً مع الأذواق والاحتياجات الغذائية.",
    "Our intelligent system analyzes your preferences and suggests dishes perfectly suited to your taste.": "تحلل أنظمتنا الذكية تفضيلاتك وتقترح أطباقاً تتناسب تماماً مع ذوقك.",
    "Our culinary team brings international expertise and innovation to every plate.": "يجلب فريقنا الطهي خبرة دولية وابتكاراً إلى كل طبق.",
    "We source only the finest, freshest ingredients to ensure exceptional quality in every dish.": "نحن نُحضر أفضل وأ freshest المكونات لضمان جودة استثنائية في كل طبق.",
    "Our hospitality team is trained to anticipate your needs and exceed your expectations.": "تم تدريب فريق الضيافة لدينا على توقع احتياجاتك وتجاوز توقعاتك.",
    "Whether vegetarian, vegan, gluten-free, or with allergies—we create dishes perfectly for you.": "سواء كنت نباتياً أو نباتياً بالكامل أو بدون غلوتين أو لديك حساسية، فإننا نجهز أطباقاً مثالية لك.",
    "A modern, welcoming environment designed for an unforgettable dining experience.": "بيئة حديثة وداعمة مصممة لتجربة طعام لا تُنسى.",
    "I've never experienced dining like this! The restaurant suggested dishes perfectly tailored to my taste and dietary preferences. Every bite was pure delight!": "لم أختبر طعاماً مثل هذا من قبل! اقترح المطعم أطباقاً مصممة تماماً لذوقي واحتياجاتي الغذائية. كل لقمة كانت لذة بامتياز!",
    "The personalized recommendations made my dining experience unforgettable. They understood exactly what I was looking for without me even asking. Highly recommend!": "جعلت التوصيات المخصصة تجربتي في الطعام لا تُنسى. فهموا بالضبط ما أبحث عنه دون أن أطلبه. أوصي بها بشدة!",
    "Finally a restaurant that treats you like an individual! The food is exquisite and the service is incredible. Best dining experience I've ever had!": "أخيراً مطعم يعاملك وكأنك فرد فريد! الطعام رائع والخدمة لا تُصدق. أفضل تجربة طعام مرت عليّ!",
    "- Waleed Ezzat, El-Shiekh Zayed": "- وليد عزت، الشيخ زايد",
    "- Ahmed Rashid, 6th October": "- أحمد رشيد، 6 أكتوبر",
    "- Layla, Maadi": "- ليلى، المعادي",
    "To revolutionize the dining experience by creating a restaurant where technology and culinary artistry combine to deliver personalized, memorable meals that delight every guest. We believe every diner deserves a unique experience crafted specifically for them.": "إعادة تشكيل تجربة الطعام من خلال إنشاء مطعم يجمع بين التكنولوجيا والفن الطهوي لتقديم وجبات مخصصة ولا تُنسى تُبهج كل ضيف. نحن نؤمن أن كل زائر يستحق تجربة فريدة مصممة خصيصاً له.",
    "© 2026 CANVAS Coffee. All rights reserved.": "© 2026 كانفاس كافيه. جميع الحقوق محفوظة.",
    "Toggle Menu": "فتح/إغلاق القائمة",
    "Toggle language": "تبديل اللغة",
    "Explore Our Menu": "استكشف قائمة الطعام",
    "Quick Links": "روابط سريعة",
    "Home Page": "الصفحة الرئيسية",
    "Premium personalized dining experience": "تجربة طعام مخصصة ومتميزة",
    "Calories": "السعرات",
    "Calories:": "السعرات:",
    "Protein": "البروتين",
    "Protein:": "البروتين:",
    "Carbs": "الكربوهيدرات",
    "Carbs:": "الكربوهيدرات:",
    "Fat": "الدهون",
    "Fat:": "الدهون:",
    "Ingredients": "المكونات",
    "Ingredients:": "المكونات:",
    "Arabica beans, fresh milk, house syrup.": "حبوب أرابيكا، حليب طازج، شراب منزلي.",
    "Fresh coffee, chilled milk, natural sweetness.": "قهوة طازجة، حليب بارد، حلاوة طبيعية.",
    "Fresh bread, premium fillings, herbs.": "خبز طازج، حشوات مميزة، أعشاب.",
    "Leaf greens, vegetables, dressing.": "أوراق خضراء، خضروات، صوص.",
    "Butter, flour, fresh toppings.": "زبدة، دقيق، طبقات طازجة.",
    "Cream, chocolate, fresh fruit.": "كريمة، شوكولاتة، فواكه طازجة."
    ,"Make Your Own Sandwich": "اصنع ساندويتشك"
    ,"Make Your Own": "اصنع ساندويتشك"
    ,"Live Sandwich Preview": "معاينة الساندويتش المباشرة"
    ,"Bread": "الخبز"
    ,"Sauce": "الصلصة"
    ,"Filling": "الحشوة"
    ,"Cheese": "الجبنة"
    ,"Vegetables": "الخضروات"
    ,"None": "لا شيء"
    ,"White Panini": "بانيني أبيض"
    ,"Brown Panini": "بانيني أسمر"
    ,"Bagel": "بيغل"
    ,"Sourdough": "سوردو"
    ,"Mayonnaise": "مايونيز"
    ,"Spicy Mayo": "مايونيز حار"
    ,"Caesar Dressing": "صوص سيزر"
    ,"Black Olive Tapenade": "تابناد زيتون أسود"
    ,"Grilled Chicken": "دجاج مشوي"
    ,"Smoked Turkey": "ديك رومي مدخن"
    ,"Roast Beef": "لحم بقري مشوي"
    ,"Smoked Salmon": "سلمون مدخن"
    ,"Mozzarella": "موتزاريلا"
    ,"American Cheese": "جبنة أمريكية"
    ,"Cream Cheese": "جبنة كريمية"
    ,"Lettuce": "خس"
    ,"Tomato": "طماطم"
    ,"Pickled Cucumber": "خيار مخلل"
    ,"Black Olives": "زيتون أسود"
  }
};

let currentLanguage = 'en';
let appInitialized = false;
const pageTitleMap = {
  index: { en: 'CANVAS Coffee', ar: 'كانفاس كافيه' },
  about: { en: 'About Us | CANVAS Coffee', ar: 'من نحن | كانفاس كافيه' }
};

// ===================== SANDWICH ASSETS =====================
const sandwichAssets = {
  bread: {
    white: { top: 'assets/sandwich/breads/white-top.png', bottom: 'assets/sandwich/breads/white-bottom.png' },
    brown: { top: 'assets/sandwich/breads/brown-top.png', bottom: 'assets/sandwich/breads/brown-bottom.png' },
    bagel: { top: 'assets/sandwich/breads/bagel-top.png', bottom: 'assets/sandwich/breads/bagel-bottom.png' },
    sourdough: { top: 'assets/sandwich/breads/sourdough-top.png', bottom: 'assets/sandwich/breads/sourdough-bottom.png' }
  },
  sauces: {
    mayonnaise: 'assets/sandwich/sauces/mayonnaise.png',
    'spicy-mayo': 'assets/sandwich/sauces/spicy-mayo.png',
    caesar: 'assets/sandwich/sauces/caesar.png',
    'olive-tapenade': 'assets/sandwich/sauces/olive-tapenade.png'
  },
  fillings: {
    'grilled-chicken': 'assets/sandwich/fillings/grilled-chicken.png',
    'smoked-turkey': 'assets/sandwich/fillings/smoked-turkey.png',
    'roast-beef': 'assets/sandwich/fillings/roast-beef.png',
    'smoked-salmon': 'assets/sandwich/fillings/smoked-salmon.png'
  },
  cheese: {
    mozzarella: 'assets/sandwich/cheese/mozzarella.png',
    american: 'assets/sandwich/cheese/american.png',
    'cream-cheese': 'assets/sandwich/cheese/cream-cheese.png'
  },
  vegetables: {
    lettuce: 'assets/sandwich/vegetables/lettuce.png',
    tomato: 'assets/sandwich/vegetables/tomato.png',
    'pickled-cucumber': 'assets/sandwich/vegetables/pickled-cucumber.png',
    'black-olives': 'assets/sandwich/vegetables/black-olives.png'
  }
};

const productNutritionData = {
  Espresso: { ingredients_ar: 'حبوب أرابيكا، حليب طازج، شراب منزلي.', ingredients_en: 'Arabica beans, fresh milk, house syrup.', protein_ar: '0 جم', protein_en: '0g', carbs_ar: '1 جم', carbs_en: '1g', fat_ar: '0 جم', fat_en: '0g' },
  Latte: { ingredients_ar: 'حبوب أرابيكا، حليب مبخر، رغوة خفيفة.', ingredients_en: 'Arabica beans, steamed milk, light foam.', protein_ar: '13 جم', protein_en: '13g', carbs_ar: '17 جم', carbs_en: '17g', fat_ar: '4 جم', fat_en: '4g' },
  Cappuccino: { ingredients_ar: 'حبوب أرابيكا، حليب مبخر، رغوة سميكة.', ingredients_en: 'Arabica beans, steamed milk, thick foam.', protein_ar: '10 جم', protein_en: '10g', carbs_ar: '12 جم', carbs_en: '12g', fat_ar: '3 جم', fat_en: '3g' },
  Americano: { ingredients_ar: 'حبوب أرابيكا، ماء ساخن، نكهة ناعمة.', ingredients_en: 'Arabica beans, hot water, smooth flavor.', protein_ar: '1 جم', protein_en: '1g', carbs_ar: '2 جم', carbs_en: '2g', fat_ar: '0 جم', fat_en: '0g' },
  Mocha: { ingredients_ar: 'حبوب أرابيكا، شوكولاتة، حليب مبخر، كريمة.', ingredients_en: 'Arabica beans, chocolate, steamed milk, cream.', protein_ar: '12 جم', protein_en: '12g', carbs_ar: '38 جم', carbs_en: '38g', fat_ar: '9 جم', fat_en: '9g' },
  'Cold Brew': { ingredients_ar: 'قهوة طازجة، حليب بارد، حلاوة طبيعية.', ingredients_en: 'Fresh coffee, cold milk, natural sweetener.', protein_ar: '1 جم', protein_en: '1g', carbs_ar: '3 جم', carbs_en: '3g', fat_ar: '0 جم', fat_en: '0g' },
  'Iced Latte': { ingredients_ar: 'إسبريسو بارد، حليب بارد، ثلج.', ingredients_en: 'Iced espresso, cold milk, ice.', protein_ar: '12 جم', protein_en: '12g', carbs_ar: '15 جم', carbs_en: '15g', fat_ar: '3 جم', fat_en: '3g' },
  'Iced Americano': { ingredients_ar: 'إسبريسو بارد، ماء بارد، ثلج.', ingredients_en: 'Iced espresso, cold water, ice.', protein_ar: '1 جم', protein_en: '1g', carbs_ar: '1 جم', carbs_en: '1g', fat_ar: '0 جم', fat_en: '0g' },
  Frappe: { ingredients_ar: 'قهوة مثلجة، حليب، حلاوة خفيفة.', ingredients_en: 'Iced coffee, milk, light sweetness.', protein_ar: '8 جم', protein_en: '8g', carbs_ar: '32 جم', carbs_en: '32g', fat_ar: '6 جم', fat_en: '6g' },
  'Iced Matcha Latte': { ingredients_ar: 'ماتشا، حليب بارد، ثلج.', ingredients_en: 'Matcha, cold milk, ice.', protein_ar: '9 جم', protein_en: '9g', carbs_ar: '12 جم', carbs_en: '12g', fat_ar: '3 جم', fat_en: '3g' },
  Lemonade: { ingredients_ar: 'ليمون طازج، نعناع، سكر.', ingredients_en: 'Fresh lemon, mint, sugar.', protein_ar: '0 جم', protein_en: '0g', carbs_ar: '25 جم', carbs_en: '25g', fat_ar: '0 جم', fat_en: '0g' },
  'Turkey & Avocado Sandwich': { ingredients_ar: 'خبز طازج، ديك رومي، أفوكادو، خس.', ingredients_en: 'Fresh bread, turkey, avocado, lettuce.', protein_ar: '28 جم', protein_en: '28g', carbs_ar: '35 جم', carbs_en: '35g', fat_ar: '14 جم', fat_en: '14g' },
  'Chicken Pesto Panini': { ingredients_ar: 'خبز، دجاج مشوي، بيستو، موتزاريلا.', ingredients_en: 'Bread, grilled chicken, pesto, mozzarella.', protein_ar: '32 جم', protein_en: '32g', carbs_ar: '38 جم', carbs_en: '38g', fat_ar: '16 جم', fat_en: '16g' },
  'Veggie Club': { ingredients_ar: 'خبز، خضار مشوية، حمص، براعم.', ingredients_en: 'Bread, grilled vegetables, hummus, sprouts.', protein_ar: '14 جم', protein_en: '14g', carbs_ar: '42 جم', carbs_en: '42g', fat_ar: '10 جم', fat_en: '10g' },
  'Tuna Melt': { ingredients_ar: 'خبز، تونة، جبنة تشيدر، خبز محمص.', ingredients_en: 'Bread, tuna, cheddar, toasted bread.', protein_ar: '35 جم', protein_en: '35g', carbs_ar: '32 جم', carbs_en: '32g', fat_ar: '18 جم', fat_en: '18g' },
  'Caesar Salad': { ingredients_ar: 'خس روماني، بارميزان، خبز محمص.', ingredients_en: 'Romaine lettuce, parmesan, croutons.', protein_ar: '18 جم', protein_en: '18g', carbs_ar: '24 جم', carbs_en: '24g', fat_ar: '14 جم', fat_en: '14g' },
  'Greek Salad': { ingredients_ar: 'خيار، طماطم، زيتون، فيتا، بصل.', ingredients_en: 'Cucumber, tomato, olives, feta, onion.', protein_ar: '12 جم', protein_en: '12g', carbs_ar: '18 جم', carbs_en: '18g', fat_ar: '12 جم', fat_en: '12g' },
  'Quinoa & Kale Salad': { ingredients_ar: 'كينوا، كيل، طماطم شيري، لوز.', ingredients_en: 'Quinoa, kale, cherry tomatoes, almonds.', protein_ar: '14 جم', protein_en: '14g', carbs_ar: '32 جم', carbs_en: '32g', fat_ar: '12 جم', fat_en: '12g' },
  Croissant: { ingredients_ar: 'دقيق، زبدة، خبز فرنسي.', ingredients_en: 'Flour, butter, French dough.', protein_ar: '5 جم', protein_en: '5g', carbs_ar: '28 جم', carbs_en: '28g', fat_ar: '14 جم', fat_en: '14g' },
  'Chocolate Muffin': { ingredients_ar: 'دقيق، شوكولاتة، زبدة، سكر.', ingredients_en: 'Flour, chocolate, butter, sugar.', protein_ar: '4 جم', protein_en: '4g', carbs_ar: '38 جم', carbs_en: '38g', fat_ar: '10 جم', fat_en: '10g' },
  'Blueberry Scone': { ingredients_ar: 'دقيق، توت أزرق، زبدة.', ingredients_en: 'Flour, blueberries, butter.', protein_ar: '5 جم', protein_en: '5g', carbs_ar: '30 جم', carbs_en: '30g', fat_ar: '12 جم', fat_en: '12g' },
  'Cinnamon Roll': { ingredients_ar: 'دقيق، قرفة، زبدة، سكر.', ingredients_en: 'Flour, cinnamon, butter, sugar.', protein_ar: '6 جم', protein_en: '6g', carbs_ar: '40 جم', carbs_en: '40g', fat_ar: '11 جم', fat_en: '11g' },
  Cheesecake: { ingredients_ar: 'جبن كريمي، سكر، توت.', ingredients_en: 'Cream cheese, sugar, berries.', protein_ar: '7 جم', protein_en: '7g', carbs_ar: '34 جم', carbs_en: '34g', fat_ar: '19 جم', fat_en: '19g' },
  Brownie: { ingredients_ar: 'شوكولاتة، دقيق، جوز.', ingredients_en: 'Chocolate, flour, walnuts.', protein_ar: '4 جم', protein_en: '4g', carbs_ar: '32 جم', carbs_en: '32g', fat_ar: '12 جم', fat_en: '12g' },
  'Fruit Tart': { ingredients_ar: 'قشرة تارت، كريمة، فواكه.', ingredients_en: 'Tart shell, cream, fruit.', protein_ar: '3 جم', protein_en: '3g', carbs_ar: '30 جم', carbs_en: '30g', fat_ar: '13 جم', fat_en: '13g' }
};

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function translateText(text, replacements = {}) {
  const key = normalizeText(text);
  if (!key) return key;

  let translated = key;
  if (currentLanguage === 'ar') {
    if (translations.ar[key]) {
      translated = translations.ar[key];
    } else {
      const strippedKey = key.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').replace(/\s+/g, ' ').trim();
      if (strippedKey && strippedKey !== key && translations.ar[strippedKey]) {
        translated = translations.ar[strippedKey];
      }
    }
  }

  if (!Object.keys(replacements).length) return translated;

  return Object.entries(replacements).reduce((result, [placeholder, value]) => {
    return result.replace(new RegExp(`\\{${placeholder}\\}`, 'g'), String(value));
  }, translated);
}

function applyLanguage(lang) {
  currentLanguage = lang;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");

  const pageKey = window.location.pathname.toLowerCase().includes('about') ? 'about' : 'index';
  document.title = lang === 'ar' ? pageTitleMap[pageKey].ar : pageTitleMap[pageKey].en;

  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    const defaultDescription = descriptionMeta.dataset.originalDescription || descriptionMeta.getAttribute('content');
    if (!descriptionMeta.dataset.originalDescription) {
      descriptionMeta.dataset.originalDescription = defaultDescription;
    }
    descriptionMeta.setAttribute('content', lang === 'ar' ? translateText(defaultDescription) : defaultDescription);
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (!el.dataset.original && el.dataset.i18n) {
      el.dataset.original = el.dataset.i18n;
    }

    const key = el.dataset.original || el.dataset.i18n;
    if (el.children.length === 0) {
      el.textContent = lang === 'ar' ? translateText(key) : key;
    }
  });

  document.querySelectorAll('[aria-label],[title],[alt],[placeholder]').forEach(el => {
    if (el.hasAttribute('aria-label')) {
      const original = el.dataset.originalAriaLabel || el.getAttribute('aria-label');
      if (!el.dataset.originalAriaLabel) el.dataset.originalAriaLabel = original;
      el.setAttribute('aria-label', lang === 'ar' ? translateText(original) : original);
    }

    if (el.hasAttribute('title')) {
      const original = el.dataset.originalTitle || el.getAttribute('title');
      if (!el.dataset.originalTitle) el.dataset.originalTitle = original;
      el.setAttribute('title', lang === 'ar' ? translateText(original) : original);
    }

    if (el.hasAttribute('alt')) {
      const original = el.dataset.originalAlt || el.getAttribute('alt');
      if (!el.dataset.originalAlt) el.dataset.originalAlt = original;
      el.setAttribute('alt', lang === 'ar' ? translateText(original) : original);
    }

    if (el.hasAttribute('placeholder')) {
      const original = el.dataset.originalPlaceholder || el.getAttribute('placeholder');
      if (!el.dataset.originalPlaceholder) el.dataset.originalPlaceholder = original;
      el.setAttribute('placeholder', lang === 'ar' ? translateText(original) : original);
    }
  });

  const btn = document.querySelector('.lang-toggle');
  if (btn) {
    btn.innerHTML = lang === 'ar' ? '🌐 English' : '🌐 عربي';
  }

  ensureCardDetails();
  updateNutritionLabels();
  renderNutritionRows();
  localStorage.setItem('bhw_language', lang);
}

function toggleLanguage() {
  const current = localStorage.getItem('bhw_language') || 'en';
  applyLanguage(current === 'en' ? 'ar' : 'en');
}

// ====================== SIDEBAR + OVERLAY ======================
function isDesktopViewport() {
  return window.matchMedia('(min-width: 1024px)').matches;
}

function setMenuOpen(isOpen) {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const btn = document.querySelector('.menu-btn');
  if (!sidebar) return;

  const shouldOpen = !!isOpen && !isDesktopViewport();
  sidebar.classList.toggle('active', shouldOpen);
  if (overlay) overlay.classList.toggle('active', shouldOpen);
  document.body.classList.toggle('no-scroll', shouldOpen);
  if (btn) btn.classList.toggle('active', shouldOpen);
}

function closeMenu() {
  setMenuOpen(false);
}

function toggleMenu() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;
  setMenuOpen(!sidebar.classList.contains('active'));
}

// ====================== CATEGORY FILTERING ======================
function initCategoryFilters() {
  const buttons = document.querySelectorAll('.category-filter-btn');
  const cards = document.querySelectorAll('.menu-card');
  const headers = document.querySelectorAll('.menu-category-header');
  const wrapperRows = document.querySelectorAll('.make-your-own-row[data-menu-category]');

  if (!buttons.length || !cards.length) return;
  if (buttons[0]?.dataset.filtersBound === 'true') return;

  const applyFilter = (targetCategory) => {
    cards.forEach(card => {
      const cardCategory = card.dataset.menuCategory;
      const shouldShow = targetCategory === 'All' || cardCategory === targetCategory;
      card.style.display = shouldShow ? '' : 'none';
    });

    headers.forEach(header => {
      const headerCategory = header.dataset.menuCategory;
      const shouldShow = targetCategory === 'All' || headerCategory === targetCategory;
      header.style.display = shouldShow ? '' : 'none';
    });

    wrapperRows.forEach(row => {
      const rowCategory = row.dataset.menuCategory;
      const shouldShow = targetCategory === 'All' || rowCategory === targetCategory;
      row.style.display = shouldShow ? '' : 'none';
    });
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.category || btn.textContent.trim());
    });
  });

  buttons[0].dataset.filtersBound = 'true';
  buttons[0].click();
}

function getProductNutritionData(productName) {
  return productNutritionData[productName] || {
    ingredients_ar: 'مكونات طازجة مختارة بعناية.',
    ingredients_en: 'Fresh ingredients selected with care.',
    protein_ar: '0 جم',
    protein_en: '0g',
    carbs_ar: '0 جم',
    carbs_en: '0g',
    fat_ar: '0 جم',
    fat_en: '0g'
  };
}

function ensureCardDetails() {
  document.querySelectorAll('.menu-card').forEach(card => {
    const titleEl = card.querySelector('h3');
    const productName = titleEl ? (titleEl.dataset.original || titleEl.textContent.trim()) : '';
    const data = getProductNutritionData(productName);
    const cardInfo = card.querySelector('.card-info');

    if (!cardInfo) return;

    let ingredientEl = card.querySelector('.ingredients');
    if (!ingredientEl) {
      ingredientEl = document.createElement('p');
      ingredientEl.className = 'ingredients';
      cardInfo.appendChild(ingredientEl);
    }

    const label = currentLanguage === 'ar' ? 'المكونات:' : 'Ingredients:';
    ingredientEl.innerHTML = `<strong>${label}</strong> ${currentLanguage === 'ar' ? data.ingredients_ar : data.ingredients_en}`;
  });
}

function updateNutritionLabels() {
  document.querySelectorAll('.nutrition-badge').forEach(badge => {
    const calories = badge.querySelector('.calories');
    if (calories) {
      const label = currentLanguage === 'ar' ? 'السعرات' : 'Calories';
      calories.textContent = `${label}:`;
    }

    const titleEl = badge.closest('.menu-card')?.querySelector('h3');
    const productName = titleEl ? (titleEl.dataset.original || titleEl.textContent.trim()) : '';
    const data = getProductNutritionData(productName);

    badge.querySelectorAll('.macro').forEach(span => {
      const text = span.textContent.trim();
      let macroKey = null;

      if (/^(P|Protein|بروتين)\b/i.test(text)) {
        macroKey = 'P';
      } else if (/^(C|Carbs|كربوهيدرات)\b/i.test(text)) {
        macroKey = 'C';
      } else if (/^(F|Fat|دهون)\b/i.test(text)) {
        macroKey = 'F';
      }

      if (!macroKey) return;

      const labels = currentLanguage === 'ar'
        ? { P: 'بروتين', C: 'كربوهيدرات', F: 'دهون' }
        : { P: 'Protein', C: 'Carbs', F: 'Fat' };
      const values = currentLanguage === 'ar'
        ? { P: data.protein_ar, C: data.carbs_ar, F: data.fat_ar }
        : { P: data.protein_en, C: data.carbs_en, F: data.fat_en };
      const formattedValue = currentLanguage === 'ar'
        ? values[macroKey]
        : values[macroKey].replace(/g$/i, ' g');
      span.textContent = `${labels[macroKey]}: ${formattedValue}`;
    });
  });
}

function renderNutritionRows() {
  document.querySelectorAll('.nutrition-badge').forEach(badge => {
    if (badge.dataset.nutritionRendered === 'true') return;

    const caloriesSpan = badge.querySelector('.calories');
    const macroSpans = Array.from(badge.querySelectorAll('.macro'));
    if (!caloriesSpan || macroSpans.length === 0) return;

    const caloriesItem = document.createElement('div');
    caloriesItem.className = 'nutrition-item calories-item';

    const caloriesIcon = document.createElement('span');
    caloriesIcon.className = 'nutrition-icon';
    caloriesIcon.textContent = '🔥';

    const caloriesText = document.createElement('span');
    caloriesText.className = 'nutrition-text';
    const caloriesValueNode = Array.from(badge.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    if (caloriesValueNode) {
      caloriesText.textContent = `${caloriesValueNode.textContent.trim()} `;
      caloriesValueNode.remove();
    }
    caloriesText.appendChild(caloriesSpan);

    caloriesItem.appendChild(caloriesIcon);
    caloriesItem.appendChild(caloriesText);
    badge.appendChild(caloriesItem);

    const iconMap = {
      protein: '💪',
      carbs: '🍚',
      fat: '🥑',
      بروتين: '💪',
      كربوهيدرات: '🍚',
      دهون: '🥑'
    };

    macroSpans.forEach(span => {
      const rawText = span.textContent.trim();
      const [keyRaw] = rawText.split(':').map(part => part.trim());
      const key = keyRaw.toLowerCase();
      const classKey = keyRaw.replace(/[^a-zA-Z0-9\u0600-\u06FF]+/g, '-').toLowerCase();

      const item = document.createElement('div');
      item.className = `nutrition-item ${classKey}-item`;

      const icon = document.createElement('span');
      icon.className = 'nutrition-icon';
      icon.textContent = iconMap[key] || '⚡';

      const text = document.createElement('span');
      text.className = 'nutrition-text';
      text.appendChild(span);

      item.appendChild(icon);
      item.appendChild(text);
      badge.appendChild(item);
    });

    badge.dataset.nutritionRendered = 'true';
  });
}

// ====================== IMAGE FALLBACKS ======================
function setupImageFallbacks() {
  document.querySelectorAll('img').forEach(img => {
    if (img.dataset.fallbackBound === 'true') return;
    img.dataset.fallbackBound = 'true';

    img.addEventListener('error', function() {
      if (this.dataset.fallbackApplied === 'true') return;
      this.dataset.fallbackApplied = 'true';

      const fallback = getPreviewFallbackForImage(this) || 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'300\'%3E%3Crect fill=\'%23ddd\' width=\'400\' height=\'300\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\' fill=\'%23999\' font-size=\'16\'%3EImage not found%3C/text%3E%3C/svg%3E';
      this.src = fallback;
      this.style.display = 'block';
      this.style.visibility = 'visible';
      this.classList.add('visible');
    });

    img.addEventListener('load', function() {
      this.classList.add('visible');
      this.style.visibility = 'visible';
      this.style.display = 'block';
    });
  });
}

// ====================== INITIALIZE ON PAGE LOAD ======================
function handleResize() {
  if (isDesktopViewport()) {
    setMenuOpen(false);
  }
}

function initializeApp() {
  if (appInitialized) return;
  appInitialized = true;

  const savedLang = localStorage.getItem('bhw_language') || 'en';
  applyLanguage(savedLang);
  initCategoryFilters();
  ensureCardDetails();
  updateNutritionLabels();
  renderNutritionRows();
  setupImageFallbacks();
  initSandwichBuilder();
  // initialize the preview manager (preload + animations)
  if (typeof PreviewManager !== 'undefined' && PreviewManager && PreviewManager.init) {
    PreviewManager.init();
  }

  const menuBtn = document.querySelector('.menu-btn');
  const overlay = document.getElementById('overlay');
  const sidebar = document.getElementById('sidebar');
  const langToggle = document.querySelector('.lang-toggle');

  if (menuBtn && menuBtn.dataset.bound !== 'true') {
    menuBtn.addEventListener('click', toggleMenu);
    menuBtn.dataset.bound = 'true';
  }

  if (overlay && overlay.dataset.bound !== 'true') {
    overlay.addEventListener('click', closeMenu);
    overlay.dataset.bound = 'true';
  }

  if (sidebar && sidebar.dataset.bound !== 'true') {
    sidebar.addEventListener('click', (event) => {
      if (event.target.classList.contains('sidebar') && !isDesktopViewport()) {
        closeMenu();
      }
    });
    sidebar.dataset.bound = 'true';
  }

  if (langToggle && langToggle.dataset.bound !== 'true') {
    langToggle.addEventListener('click', toggleLanguage);
    langToggle.dataset.bound = 'true';
  }

  document.querySelectorAll('.sidebar .link').forEach(link => {
    if (link.dataset.bound === 'true') return;
    link.addEventListener('click', closeMenu);
    link.dataset.bound = 'true';
  });
}

document.addEventListener('DOMContentLoaded', initializeApp);
window.addEventListener('resize', handleResize);

// ===================== SANDWICH BUILDER LOGIC =====================
function readSelectedValue(name) {
  const el = document.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : '';
}

function readSelectedCheckboxes(name) {
  return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(i => i.value);
}

function setLayerImage(element, src) {
  if (!element) return;
  if (src) {
    element.src = src;
    element.classList.add('visible');
    element.style.display = 'block';
    element.style.visibility = 'visible';
    element.style.opacity = '1';
  } else {
    element.removeAttribute('src');
    element.classList.remove('visible');
    element.style.display = 'none';
    element.style.visibility = 'hidden';
    element.style.opacity = '0';
  }
}

function clearVegetableLayers() {
  const sandwichContainer = document.querySelector('.sandwich');
  if (!sandwichContainer) return;
  sandwichContainer.querySelectorAll('.vegetable-layer').forEach(item => item.remove());
}

function createVegetableLayer(src, vegetableName) {
  const img = document.createElement('img');
  img.className = 'vegetable-layer visible';
  img.dataset.layerType = vegetableName;
  img.src = src;
  img.alt = `${vegetableName} layer`;
  img.style.display = 'block';
  img.style.visibility = 'visible';
  img.style.opacity = '1';
  img.addEventListener('load', () => {
    img.classList.add('visible');
    img.style.display = 'block';
    img.style.visibility = 'visible';
    img.style.opacity = '1';
  });
  img.addEventListener('error', () => {
    const fallback = getPreviewFallbackForImage(img);
    if (fallback) {
      img.src = fallback;
      img.classList.add('visible');
      img.style.display = 'block';
      img.style.visibility = 'visible';
      img.style.opacity = '1';
    }
  });
  return img;
}

function createPreviewFallbackSvg(label, fill = '#f8f0d7', textColor = '#3E391B') {
  const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="100%" height="100%" fill="${fill}" rx="20" ry="20"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="${textColor}">${label}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getPreviewFallbackForImage(img) {
  if (!img) return null;
  const layerType = img.id || img.dataset.layerType;
  if (!layerType) return null;
  switch (layerType) {
    case 'bread-bottom':
    case 'bread-top':
      return createPreviewFallbackSvg(layerType === 'bread-top' ? 'Bread Top' : 'Bread Bottom', '#f3d29f');
    case 'sauce-layer':
      return createPreviewFallbackSvg('Sauce', '#d99b78');
    case 'filling-layer':
      return createPreviewFallbackSvg('Filling', '#cfa07a');
    case 'cheese-layer':
      return createPreviewFallbackSvg('Cheese', '#f7d47f');
    case 'vegetables-layer':
      return createPreviewFallbackSvg('Vegetables', '#9ccf8c');
    default:
      return createPreviewFallbackSvg(layerType.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()), '#ddd');
  }
}

function updateSandwichPreview() {
  // Read selections
  const selectedBread = readSelectedValue('bread');
  const selectedSauce = readSelectedValue('sauce');
  const selectedFilling = readSelectedValue('filling');
  const selectedCheese = readSelectedValue('cheese');
  const selectedVegetables = readSelectedCheckboxes('vegetables');

  // Store variables for later use or integration with pricing/nutrition logic
  const sandwichSelection = {
    bread: selectedBread || null,
    sauce: selectedSauce || null,
    filling: selectedFilling || null,
    cheese: selectedCheese || null,
    vegetables: selectedVegetables
  };

  const elSandwich = document.querySelector('.sandwich');
  const elBreadBottom = document.getElementById('bread-bottom');
  const elSauce = document.getElementById('sauce-layer');
  const elFilling = document.getElementById('filling-layer');
  const elCheese = document.getElementById('cheese-layer');
  const elVegetablesPlaceholder = document.getElementById('vegetables-layer');
  const elBreadTop = document.getElementById('bread-top');

  const hasBread = !!selectedBread && sandwichAssets.bread[selectedBread];
  const hasSauce = !!selectedSauce && sandwichAssets.sauces[selectedSauce];
  const hasFilling = !!selectedFilling && sandwichAssets.fillings[selectedFilling];
  const hasCheese = !!selectedCheese && sandwichAssets.cheese[selectedCheese];
  const hasVegetables = selectedVegetables.length > 0;
  const hasIngredients = hasSauce || hasFilling || hasCheese || hasVegetables;

  // Reset dynamic vegetable layers
  clearVegetableLayers();

  // Bread layers
  if (hasBread) {
    setLayerImage(elBreadBottom, sandwichAssets.bread[selectedBread].bottom);
    setLayerImage(elBreadTop, sandwichAssets.bread[selectedBread].top);
  } else {
    setLayerImage(elBreadBottom, '');
    setLayerImage(elBreadTop, '');
  }

  // Sauce layer
  setLayerImage(elSauce, hasSauce ? sandwichAssets.sauces[selectedSauce] : '');

  // Filling layer
  setLayerImage(elFilling, hasFilling ? sandwichAssets.fillings[selectedFilling] : '');

  // Cheese layer
  setLayerImage(elCheese, hasCheese ? sandwichAssets.cheese[selectedCheese] : '');

  // Vegetables are rendered as separate stacked images
  if (hasVegetables && elSandwich && elBreadTop) {
    selectedVegetables.forEach(vegetable => {
      const vegSrc = sandwichAssets.vegetables[vegetable];
      if (vegSrc) {
        const vegImg = createVegetableLayer(vegSrc, vegetable);
        elSandwich.insertBefore(vegImg, elBreadTop);
      }
    });
  }

  // Hide the placeholder vegetables layer image if we use dynamic vegetable layers
  if (elVegetablesPlaceholder) {
    setLayerImage(elVegetablesPlaceholder, '');
  }

  // Hide all layers if no bread selected to avoid floating ingredients
  if (!hasBread) {
    [elSauce, elFilling, elCheese].forEach(el => setLayerImage(el, ''));
    clearVegetableLayers();
  }

  // Store selection for possible external integration
  const preview = document.getElementById('live-sandwich-preview');
  if (preview) preview.dataset.selection = JSON.stringify(sandwichSelection);

  return sandwichSelection;
}

function initSandwichBuilder() {
  const form = document.getElementById('builderControls');
  if (!form) return;

  form.addEventListener('change', () => {
    const sel = updateSandwichPreview();
    // Integrate with existing calculation system as needed; selection stored in dataset
    // Example hook: trigger recalculation using existing functions (do not duplicate logic)
    // recalculateNutritionFromSelection(sel);
  });

  // Initial render
  updateSandwichPreview();
}

/* ===================== PREVIEW MANAGER ===================== */
const PreviewManager = (function() {
  const cache = new Map();
  let initialized = false;

  function preloadImage(src) {
    if (!src) return Promise.resolve(null);
    if (cache.has(src)) return Promise.resolve(cache.get(src));
    return new Promise((resolve) => {
      const img = new Image();
      img.src = src;
      img.onload = () => { cache.set(src, img); resolve(img); };
      img.onerror = () => { cache.set(src, null); resolve(null); };
    });
  }

  async function preloadAll() {
    const promises = [];
    Object.keys(sandwichAssets).forEach(category => {
      const group = sandwichAssets[category];
      Object.keys(group).forEach(key => {
        const val = group[key];
        if (typeof val === 'string') {
          promises.push(preloadImage(val));
        } else if (val && typeof val === 'object') {
          Object.keys(val).forEach(k2 => promises.push(preloadImage(val[k2])));
        }
      });
    });
    await Promise.all(promises);
  }

  function setHasBreadFlag(hasBread) {
    const preview = document.getElementById('live-sandwich-preview');
    if (!preview) return;
    preview.classList.toggle('has-bread', !!hasBread);
  }

  function animateLayerOnChange(el) {
    if (!el) return;
    const id = el.id || el.dataset.layerType || '';
    // remove existing anim classes
    el.classList.remove('anim-protein','anim-cheese','anim-veg','anim-sauce','anim-bread-top');
    // pick animation based on layer
    let cls = null;
    if (id === 'filling-layer') cls = 'anim-protein';
    else if (id === 'cheese-layer') cls = 'anim-cheese';
    else if (id === 'sauce-layer') cls = 'anim-sauce';
    else if (id === 'bread-top') cls = 'anim-bread-top';
    if (cls) {
      // ensure animation restarts
      void el.offsetWidth;
      el.classList.add(cls);
    }
  }

  function observe() {
    const targets = ['bread-bottom','filling-layer','cheese-layer','sauce-layer','bread-top'];
    const obsTargets = targets.map(id => document.getElementById(id)).filter(Boolean);

    const attrObserver = new MutationObserver(muts => {
      muts.forEach(m => {
        if (m.type === 'attributes' && m.attributeName === 'src') {
          const el = m.target;
          // animate and ensure visible class
          if (el.getAttribute('src')) {
            el.classList.add('visible');
            animateLayerOnChange(el);
            if (el.id === 'bread-bottom') setHasBreadFlag(true);
          } else {
            el.classList.remove('visible');
            if (el.id === 'bread-bottom') setHasBreadFlag(false);
          }
        }
      });
    });

    obsTargets.forEach(el => attrObserver.observe(el, { attributes: true }));

    // observe vegetable insertions/removals
    const sandwichEl = document.querySelector('.sandwich');
    if (sandwichEl) {
      const listObserver = new MutationObserver(muts => {
        muts.forEach(m => {
          if (m.type === 'childList') {
            m.addedNodes.forEach(node => {
              if (node.nodeType === 1 && node.classList.contains('vegetable-layer')) {
                // animate veg
                void node.offsetWidth;
                node.classList.add('visible','anim-veg');
                // remove anim class after timeout
                setTimeout(() => node.classList.remove('anim-veg'), 400);
              }
            });
            m.removedNodes.forEach(node => {
              // nothing special required; removed from DOM
            });
          }
        });
      });
      listObserver.observe(sandwichEl, { childList: true });
    }
  }

  function attachInitialVisibility() {
    // if elements already have srcs from updateSandwichPreview initial render, ensure visible and flags
    const breadBottom = document.getElementById('bread-bottom');
    if (breadBottom && breadBottom.getAttribute('src')) setHasBreadFlag(true);
    ['filling-layer','cheese-layer','sauce-layer','bread-top'].forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getAttribute('src')) el.classList.add('visible');
    });
    // vegetable-layer elements
    document.querySelectorAll('.vegetable-layer').forEach(v => v.classList.add('visible'));
  }

  return {
    init: async function() {
      if (initialized) return;
      initialized = true;
      // preload all images but don't block UI
      preloadAll().catch(() => {});
      attachInitialVisibility();
      observe();
    },
    preloadAll
  };
})();

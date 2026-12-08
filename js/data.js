/* حقيبة عبور التدريبية - بيانات الحقيبة (قابلة للتعديل من لوحة تحكم الأخصائي) */
window.OBOUR_DEFAULT_PACKAGE = {
  packageId: "obour-demo-week-01",
  version: 3,
  center: "عبور للرعاية والتأهيل",
  branch: "فرع شباب شمال أبها",
  pageTitle: "حقيبتي التدريبية الأسبوعية",
  week: "الأسبوع الأول",
  tagline: "معاً نواصل رحلة التعلم أينما كنا",
  demo: true,
  beneficiary: { firstName: "خالد", fullName: "", token: "demo-9x2kq7f3" },
  colors: [
    {id:"red",name:"أحمر",hex:"#e53935"},{id:"yellow",name:"أصفر",hex:"#fdd835"},
    {id:"blue",name:"أزرق",hex:"#1e88e5"},{id:"green",name:"أخضر",hex:"#43a047"},
    {id:"white",name:"أبيض",hex:"#f5f5f5"},{id:"black",name:"أسود",hex:"#212121"},
    {id:"orange",name:"برتقالي",hex:"#fb8c00"},{id:"purple",name:"بنفسجي",hex:"#8e24aa"}
  ],
  digits: ["١","٢","٣","٤","٥","٦","٧","٨","٩"],
  animals: [
    {id:"cow",name:"بقرة",habitat:"farm",img:"cow.jpg",sound:"cow.mp3"},
    {id:"horse",name:"حصان",habitat:"farm",img:"horse.jpg",sound:null},
    {id:"chicken",name:"دجاجة",habitat:"farm",img:"chicken.jpg",sound:null},
    {id:"sheep",name:"خروف",habitat:"farm",img:"sheep.jpg",sound:null},
    {id:"duck",name:"بطة",habitat:"farm",img:"duck.jpg",sound:"duck.mp3"},
    {id:"lion",name:"أسد",habitat:"forest",img:"lion.jpg",sound:"lion.mp3"},
    {id:"elephant",name:"فيل",habitat:"forest",img:"elephant.jpg",sound:null},
    {id:"giraffe",name:"زرافة",habitat:"forest",img:"giraffe.jpg",sound:null},
    {id:"monkey",name:"قرد",habitat:"forest",img:"monkey.jpg",sound:null},
    {id:"fish",name:"سمكة",habitat:"sea",img:"fish.jpg",sound:null},
    {id:"dolphin",name:"دولفين",habitat:"sea",img:"dolphin.jpg",sound:null},
    {id:"turtle",name:"سلحفاة بحرية",habitat:"sea",img:"turtle.jpg",sound:null},
    {id:"shark",name:"قرش",habitat:"sea",img:"shark.jpg",sound:null}
  ],
  habitats: [
    {id:"farm",name:"المزرعة",icon:"home"},{id:"forest",name:"الغابة",icon:"tree"},{id:"sea",name:"البحر",icon:"wave"}
  ],
  tools: [
    {id:"spoon",name:"ملعقة",place:"kitchen",use:"الأكل",img:"spoon.jpg"},
    {id:"plate",name:"صحن",place:"kitchen",use:"الأكل",img:"plate.jpg"},
    {id:"cup",name:"كوب",place:"kitchen",use:"شرب الماء",img:"cup.jpg"},
    {id:"fork",name:"شوكة",place:"kitchen",use:"الأكل",img:"fork.jpg"},
    {id:"pot",name:"قدر",place:"kitchen",use:"الطبخ",img:"pot.jpg"},
    {id:"toothbrush",name:"فرشاة الأسنان",place:"bathroom",use:"تنظيف الأسنان",img:"toothbrush.jpg"},
    {id:"toothpaste",name:"معجون الأسنان",place:"bathroom",use:"تنظيف الأسنان",img:"toothpaste.jpg"},
    {id:"comb",name:"مشط",place:"bathroom",use:"ترتيب الشعر",img:"comb.jpg"},
    {id:"towel",name:"منشفة",place:"bathroom",use:"التجفيف",img:"towel.jpg"},
    {id:"soap",name:"صابون",place:"bathroom",use:"الغسيل والتنظيف",img:"soap.jpg"},
    {id:"shampoo",name:"شامبو",place:"bathroom",use:"غسل الشعر",img:"shampoo.jpg"},
    {id:"pillow",name:"وسادة",place:"bedroom",use:"النوم",img:"pillow.jpg"}
  ],
  places: [
    {id:"kitchen",name:"المطبخ",icon:"plate"},{id:"bathroom",name:"الحمام",icon:"bath"}
  ],
  objects: [
    {id:"red-apple",name:"تفاحة حمراء",color:"red",img:"red-apple.jpg"},
    {id:"green-apple",name:"تفاحة خضراء",color:"green",img:"green-apple.jpg"},
    {id:"banana",name:"موزة صفراء",color:"yellow",img:"banana.jpg"},
    {id:"grapes",name:"عنقود عنب بنفسجي",color:"purple",img:"grapes.jpg"},
    {id:"orange",name:"برتقالة",color:"orange",img:"orange.jpg"},
    {id:"blue-ball",name:"كرة زرقاء",color:"blue",img:"blue-ball.jpg"},
    {id:"red-ball",name:"كرة حمراء",color:"red",img:"red-ball.jpg"},
    {id:"blue-cup",name:"كوب أزرق",color:"blue",img:"cup.jpg"},
    {id:"white-plate",name:"صحن أبيض",color:"white",img:"plate.jpg"}
  ],
  assessmentOptions: [
    "أدى المهارة باستقلالية",
    "أدى المهارة بمساعدة لفظية",
    "أدى المهارة بمساعدة إشارية",
    "أدى المهارة بمساعدة جسدية جزئية",
    "أدى المهارة بمساعدة جسدية كاملة",
    "لم يتمكن من أداء المهارة",
    "لم يتم التدريب على المهارة"
  ],
  goals: [
    {
      id: "g1", title: "التعرف على الأرقام من ١ إلى ٩", icon:"digits", color: "#0d9488",
      intro: "goal-1-intro",
      guidance: {
        why: "التعرف على الأرقام أساس العد والحساب والتعامل مع المواقف اليومية مثل الوقت والنقود وأرقام الجوال.",
        home: "درّب المستفيد على الأرقام أثناء الروتين اليومي: عدّ الأطباق أثناء ترتيب السفرة، وعدّ الخطوات على الدرج، وأشر إلى الأرقام على الساعة والريموت.",
        tools: "أطباق، أكواب، ألعاب صغيرة، بطاقات أرقام ورقية (اختياري).",
        help: "ابدأ بالإشارة معاً للإجابة، ثم اكتفِ بالتلميح اللفظي، ثم اتركه يجيب وحده. قلّل المساعدة تدريجياً ولا تستعجل.",
        praise: "عزّز كل محاولة وليس الإجابة الصحيحة فقط: عبّر عن فرحك، صفّق معه، واستخدم كلمات المدح التي يحبها.",
        examples: "عدّ التفاح في السلة، اختر رقم الشقة في المصعد، ابحث عن رقم ٥ على لوحة سيارة.",
        note: "الأنشطة الإلكترونية وسيلة مساندة للتدريب العملي داخل المنزل وليست بديلاً عنه."
      },
      activities: [
        {id:"g1-a01",type:"choose",ins:"ins-g1-01",diff:1,kind:"digit",target:"١",choices:["١","٢","٣"]},
        {id:"g1-a02",type:"choose",ins:"ins-g1-02",diff:1,kind:"digit",target:"٣",choices:["٣","٥","٧"]},
        {id:"g1-a03",type:"choose",ins:"ins-g1-03",diff:2,kind:"digit",target:"٧",choices:["٤","٦","٧","٩"]},
        {id:"g1-a04",type:"choose",ins:"ins-g1-04",diff:3,kind:"digit",target:"٩",choices:["١","٣","٥","٦","٧","٩"]},
        {id:"g1-a05",type:"match-ref",ins:"ins-g1-05",diff:2,kind:"digit",target:"٤",choices:["٢","٤","٦","٨"]},
        {id:"g1-a06",type:"match-ref",ins:"ins-g1-06",diff:2,kind:"digit",target:"٨",choices:["٣","٥","٨","٩"]},
        {id:"g1-a07",type:"count",ins:"ins-g1-07",diff:1,obj:"red-apple",n:2,choices:["١","٢","٣"]},
        {id:"g1-a08",type:"count",ins:"ins-g1-08",diff:2,obj:"banana",n:5,choices:["٤","٥","٦"]},
        {id:"g1-a09",type:"count",ins:"ins-g1-09",diff:3,obj:"blue-ball",n:8,choices:["٦","٧","٨","٩"]},
        {id:"g1-a10",type:"match-pairs",ins:"ins-g1-10",diff:3,kind:"num-qty",pairs:[{a:"٣",b:{obj:"red-apple",n:3}},{a:"٥",b:{obj:"banana",n:5}},{a:"٧",b:{obj:"blue-ball",n:7}}]},
        {id:"g1-a11",type:"place",ins:"ins-g1-11",diff:3,kind:"digit-to-group",target:"٦",groups:[{obj:"red-apple",n:4},{obj:"red-apple",n:6},{obj:"red-apple",n:8}],correct:1},
        {id:"g1-a12",type:"sequence",ins:"ins-g1-12",diff:2,items:["٢","٤","٦","٨"]},
        {id:"g1-a13",type:"missing",ins:"ins-g1-13",diff:2,seq:["١","٢","٣","?","٥","٦"],answer:"٤",choices:["٤","٧","٢"]},
        {id:"g1-a14",type:"choose",ins:"ins-g1-14",diff:3,kind:"digit",target:"٦",choices:["٦","٩","٣","٨"]},
        {id:"g1-a15",type:"choose",ins:"ins-g1-15",diff:2,kind:"scene",scene:"bus",target:"٥",choices:["٥","٢","٨"]}
      ]
    },
    {
      id: "g2", title: "التعرف على الألوان وتمييزها", icon:"palette", color: "#b8860b",
      intro: "goal-2-intro",
      guidance: {
        why: "تمييز الألوان مهارة إدراكية أساسية تساعد المستفيد على وصف الأشياء واختيار ملابسه وفهم التعليمات اليومية.",
        home: "سمِّ الألوان أثناء اليوم: لون الطبق، لون الملابس، لون الفواكه. اطلب منه إحضار شيء بلون معين من الغرفة.",
        tools: "ملابس بألوان مختلفة، فواكه، أكواب ملونة، أوراق ملونة.",
        help: "ابدأ بلونين فقط ثم زد العدد تدريجياً. إذا أخطأ، أرِه اللون الصحيح وسمِّه بوضوح ثم أعد المحاولة لاحقاً.",
        praise: "اربط التعزيز باللون نفسه: أحسنت! هذا أحمر فعلاً. كرر اسم اللون أثناء المدح.",
        examples: "رتب الجوارب حسب اللون، اختر التفاحة الحمراء من السلة، صنف أغطية الأواني حسب ألوانها.",
        note: "الأنشطة الإلكترونية وسيلة مساندة للتدريب العملي داخل المنزل وليست بديلاً عنه."
      },
      activities: [
        {id:"g2-a01",type:"choose",ins:"ins-g2-01",diff:1,kind:"color",target:"red",choices:["red","yellow","blue"]},
        {id:"g2-a02",type:"choose",ins:"ins-g2-02",diff:1,kind:"color",target:"yellow",choices:["yellow","green","orange"]},
        {id:"g2-a03",type:"choose",ins:"ins-g2-03",diff:2,kind:"color",target:"blue",choices:["blue","purple","green","black"]},
        {id:"g2-a04",type:"choose",ins:"ins-g2-04",diff:2,kind:"color",target:"green",choices:["red","yellow","blue","green","orange","purple"]},
        {id:"g2-a05",type:"match-ref",ins:"ins-g2-05",diff:2,kind:"color",target:"purple",choices:["blue","purple","green"]},
        {id:"g2-a06",type:"sort",ins:"ins-g2-06",diff:3,bins:["red","yellow","blue"],items:["red-apple","banana","blue-ball","blue-cup"],kind:"color-obj"},
        {id:"g2-a07",type:"choose",ins:"ins-g2-07",diff:1,kind:"object",target:"red-apple",choices:["red-apple","banana","blue-ball"]},
        {id:"g2-a08",type:"choose",ins:"ins-g2-08",diff:1,kind:"object",target:"green-apple",choices:["green-apple","orange","red-apple"]},
        {id:"g2-a09",type:"sort",ins:"ins-g2-09",diff:3,bins:["red","blue"],items:["red-apple","red-ball","blue-ball","blue-cup"],kind:"color-obj"},
        {id:"g2-a10",type:"choose",ins:"ins-g2-10",diff:3,kind:"color",target:"orange",choices:["red","orange","yellow"]},
        {id:"g2-a11",type:"choose",ins:"ins-g2-11",diff:3,kind:"color",target:"purple",choices:["blue","purple","green"]},
        {id:"g2-a12",type:"choose",ins:"ins-g2-12",diff:2,kind:"color-name",photo:"white-plate",target:"white",choices:["white","black","red"]},
        {id:"g2-a13",type:"choose",ins:"ins-g2-13",diff:2,kind:"color-name",photo:"banana",target:"yellow",choices:["yellow","green","orange"]},
        {id:"g2-a14",type:"pattern",ins:"ins-g2-14",diff:2,seq:["red","yellow","red","yellow","?"],answer:"red",choices:["red","yellow","blue"]},
        {id:"g2-a15",type:"choose",ins:"ins-g2-15",diff:2,kind:"color",target:"black",choices:["black","white","purple","orange"]}
      ]
    },
    {
      id: "g3", title: "تصنيف الحيوانات حسب بيئتها", icon:"paw", color: "#0f766e",
      intro: "goal-3-intro",
      guidance: {
        why: "تصنيف الحيوانات حسب بيئتها ينمي التفكير المنطقي والتصنيف، ويربط المعرفة بالعالم من حول المستفيد.",
        home: "شاهدا معاً مقاطع قصيرة عن حيوانات المزرعة والغابة والبحر، واسأله: وين يعيش هذا؟ استخدم مجسمات أو كتب صور إن وجدت.",
        tools: "صور أو مجسمات حيوانات، كتاب مصور عن الحيوانات (اختياري).",
        help: "إذا أخطأ، لا تقل خطأ؛ قل: خلنا نشوف وين يعيش. أرِه صورة البيئة واربط الحيوان بها.",
        praise: "عزّز بالربط: برافو! البقرة تعيش في المزرعة. التكرار يرسخ المعلومة.",
        examples: "في السوق: السمك وين يعيش؟ عند زيارة مزرعة أو حديقة حيوانات: صنفوا ما ترونه معاً.",
        note: "الأنشطة الإلكترونية وسيلة مساندة للتدريب العملي داخل المنزل وليست بديلاً عنه."
      },
      activities: [
        {id:"g3-a01",type:"choose",ins:"ins-g3-01",diff:1,kind:"animal",target:"cow",choices:["cow","lion","fish"]},
        {id:"g3-a02",type:"choose",ins:"ins-g3-02",diff:1,kind:"animal",target:"horse",choices:["horse","duck","elephant","dolphin"]},
        {id:"g3-a03",type:"choose",ins:"ins-g3-03",diff:1,kind:"animal",target:"fish",choices:["fish","chicken","giraffe"]},
        {id:"g3-a04",type:"choose",ins:"ins-g3-04",diff:2,kind:"animal",target:"lion",choices:["sheep","lion","turtle","monkey"]},
        {id:"g3-a05",type:"sort",ins:"ins-g3-05",diff:2,bins:["farm","sea"],items:["cow","chicken","fish","shark"],kind:"animal-habitat"},
        {id:"g3-a06",type:"choose-multi",ins:"ins-g3-06",diff:3,kind:"animal",targets:["cow","sheep","horse"],choices:["cow","sheep","lion","fish","horse","shark"]},
        {id:"g3-a07",type:"sort",ins:"ins-g3-07",diff:3,bins:["forest","farm"],items:["lion","monkey","cow","duck"],kind:"animal-habitat"},
        {id:"g3-a08",type:"choose-multi",ins:"ins-g3-08",diff:3,kind:"animal",targets:["fish","dolphin","turtle"],choices:["fish","dolphin","horse","turtle","chicken","elephant"]},
        {id:"g3-a09",type:"match-pairs",ins:"ins-g3-09",diff:3,kind:"animal-habitat",pairs:[{a:"elephant",b:"forest"},{a:"duck",b:"farm"},{a:"dolphin",b:"sea"}]},
        {id:"g3-a10",type:"choose",ins:"ins-g3-10",diff:2,kind:"habitat",photo:"dolphin",target:"sea",choices:["farm","forest","sea"]},
        {id:"g3-a11",type:"place",ins:"ins-g3-11",diff:2,kind:"animal-to-habitat",target:"sheep",groups:["farm","forest","sea"],correct:0},
        {id:"g3-a12",type:"choose",ins:"ins-g3-12",diff:2,kind:"animal",target:"giraffe",choices:["giraffe","fish","duck"]},
        {id:"g3-a13",type:"odd-one-out",ins:"ins-g3-13",diff:3,items:["cow","horse","sheep","shark"],answer:"shark",kind:"animal"},
        {id:"g3-a14",type:"odd-one-out",ins:"ins-g3-14",diff:3,items:["fish","dolphin","turtle","lion"],answer:"lion",kind:"animal"},
        {id:"g3-a15",type:"sound-choose",ins:"ins-g3-15",diff:2,sound:"cow.mp3",target:"cow",choices:["cow","duck","lion"],kind:"animal"}
      ]
    },
    {
      id: "g4", title: "التعرف على أدوات المنزل واستخداماتها", icon:"home", color: "#115e59",
      intro: "goal-4-intro",
      guidance: {
        why: "التعرف على أدوات المنزل واستخداماتها يبني استقلالية المستفيد في حياته اليومية: الأكل والنظافة الشخصية وترتيب أغراضه.",
        home: "أشرك المستفيد في الروتين: أعطه الملعقة وسمِّها، اطلب منه إحضار المنشفة، ودرّبه على غسل يديه بالصابون خطوة بخطوة.",
        tools: "أدوات المطبخ الآمنة (ملعقة، صحن، كوب بلاستيكي)، فرشاة ومعجون أسنان، مشط، منشفة، صابون.",
        help: "درّب على الأداة الحقيقية قبل صورتها. أمسك يده بلطف عند الحاجة ثم قلّل المساعدة حتى يؤديها وحده.",
        praise: "عزّز الاستخدام العملي: ما شاء الله، غسلت يديك بنفسك! التعزيز المرتبط بالفعل أقوى أثراً.",
        examples: "ترتيب أدوات السفرة معاً، تجهيز أدوات النظافة الصباحية، إرجاع كل أداة لمكانها بعد الاستخدام.",
        note: "الأنشطة الإلكترونية وسيلة مساندة للتدريب العملي داخل المنزل وليست بديلاً عنه."
      },
      activities: [
        {id:"g4-a01",type:"choose",ins:"ins-g4-01",diff:1,kind:"tool",target:"spoon",choices:["spoon","toothbrush","pillow"]},
        {id:"g4-a02",type:"choose",ins:"ins-g4-02",diff:1,kind:"tool",target:"plate",choices:["plate","towel","pot"]},
        {id:"g4-a03",type:"choose",ins:"ins-g4-03",diff:2,kind:"tool",target:"toothbrush",choices:["toothbrush","comb","cup","fork"]},
        {id:"g4-a04",type:"choose",ins:"ins-g4-04",diff:2,kind:"tool",target:"comb",choices:["comb","soap","spoon","shampoo"]},
        {id:"g4-a05",type:"choose",ins:"ins-g4-05",diff:2,kind:"tool",target:"towel",choices:["towel","plate","toothpaste","pot"]},
        {id:"g4-a06",type:"choose",ins:"ins-g4-06",diff:2,kind:"tool",target:"toothbrush",choices:["toothbrush","spoon","towel"]},
        {id:"g4-a07",type:"choose",ins:"ins-g4-07",diff:1,kind:"tool",target:"cup",choices:["cup","plate","comb"]},
        {id:"g4-a08",type:"choose",ins:"ins-g4-08",diff:1,kind:"tool",target:"spoon",choices:["spoon","shampoo","pillow"]},
        {id:"g4-a09",type:"match-pairs",ins:"ins-g4-09",diff:3,kind:"tool-use",pairs:[{a:"spoon",b:"الأكل"},{a:"toothbrush",b:"تنظيف الأسنان"},{a:"towel",b:"التجفيف"}]},
        {id:"g4-a10",type:"sort",ins:"ins-g4-10",diff:3,bins:["kitchen","bathroom"],items:["pot","cup","soap","comb"],kind:"tool-place"},
        {id:"g4-a11",type:"place",ins:"ins-g4-11",diff:2,kind:"tool-to-place",target:"fork",groups:["kitchen","bathroom"],correct:0},
        {id:"g4-a12",type:"choose",ins:"ins-g4-12",diff:2,kind:"tool",target:"comb",choices:["comb","fork","soap"]},
        {id:"g4-a13",type:"choose",ins:"ins-g4-13",diff:2,kind:"tool",target:"soap",choices:["soap","cup","pillow"]},
        {id:"g4-a14",type:"match-ref",ins:"ins-g4-14",diff:2,kind:"tool",target:"shampoo",choices:["shampoo","soap","toothpaste"]},
        {id:"g4-a15",type:"choose",ins:"ins-g4-15",diff:2,kind:"tool",target:"soap",choices:["soap","pot","plate","pillow"]}
      ]
    }
  ]
};

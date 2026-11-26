import type { Locale } from "./site"

/**
 * All copy and per-language styling for the home page.
 * Class strings live here (not in components) because badge positions and
 * font sizes are hand-tuned per language; Tailwind scans this file too.
 */

/** A heading/paragraph with an optional rotated "sticker" badge inside it. */
export interface Head {
  cls: string
  pre?: string
  badge: string
  post?: string
  badgeCls: string
  /** Second line, rendered after a <br />. */
  br?: string
  /** Render the badge after `br` instead of between `pre` and `post`. */
  badgeLast?: boolean
}

export interface Feature {
  outer: string
  imageFirst: boolean
  wrap: string
  box: string
  images: { src: string; cls: string }[]
  titleColor: string
  cta: string
  ctaText: string
  title: string
  body: string
}

export interface Review {
  text: string
  name: string
  stars: number
  /** Review is written in Arabic even on the English page. */
  rtl?: boolean
}

export interface Content {
  meta: { title: string; description: string }
  nav: {
    linkCls: string
    home: string
    about: string
    products: string
    order: string
    langLeft: string
    langRight: string
    langCls: string
  }
  hero: { bg: string; btnCls: string; cta: string; h1d: Head; pd: Head; h1m: Head; pm: Head }
  about: { hd: Head; hm: Head; paras: string[]; videoWrap: string; video: string; col: string }
  products: {
    hd: Head
    hm: Head
    pillsCls: string
    pillCls: string
    pills: string[]
    orderText: string
    overlay: string
    anim: string
    titleCls: string
    items: { image: string; title: string }[]
  }
  featureText: { titleCls: string; bodyCls: string }
  features: Feature[]
  instagram: { title: string; titleCls: string; anim: string }
  testimonials: {
    title: string
    titleCls: string
    cardCls: string
    starsCls: string
    scrollerCls: string
    padSide: "paddingLeft" | "paddingRight"
    /** Arabic puts the Google label first (RTL); English puts the name first. */
    flip: boolean
    label: string
    arrows: { dir: "left" | "right"; by: number }[]
    reviews: Review[]
  }
  team: { title: string; titleCls: string; boxCls: string; paras: string[]; name: string; nameCls: string }
  footer: { links: { text: string; href: string }[] }
}

const PILL_COLORS = [
  "text-[#371659] hover:bg-[#e3d0fb] bg-[#E0C8FD]",
  "text-[#9A3C0E] hover:bg-[#fccfbb] bg-[#FFCAB3]",
  "text-[#1C727E] hover:bg-[#a8dce2] bg-[#A3CDD3]",
]

const PRODUCT_IMAGES = ["/mangocake.png", "/specialcake.png", "/cookiebox.png", "/sancake.png", "/5thcake.png"]

const FOOTER_HREFS = ["#products", "#products", "#products", "#products", "#aboutus", "https://wa.me/message/PPKFUFEXJHIWJ1"]

const OUTER = {
  meet: "flex flex-col-reverse items-center bg-[#E0C8FD] w-full rounded-[72px] md:flex-row md:h-full",
  dream: "flex flex-col items-center bg-[#FDE8BF] w-full rounded-[72px] md:flex-row md:h-full md:justify-between",
  sweet: "flex flex-col-reverse items-center bg-[#FCC7E0] w-full rounded-[72px] md:flex-row md:h-full",
  celebrate: "flex flex-col items-center bg-[#FFCAB3] w-full rounded-[72px] md:flex-row md:h-full md:justify-between",
}

const HALF = "relative h-100 w-full md:w-1/2 md:h-full"
const SIDE = "relative h-100 w-full md:w-[45%] md:h-full md:mr-[5%]"

const MEET_IMG = "object-bottom w-full h-full"
const SWEET_IMG = "object-bottom w-full h-full"

const ar: Content = {
  meta: {
    title: "Krumbs - توّه طالع من الفرن خصيصًا لك",
    description: "كوكيز فاخرة وكيكات مميّزة نوصلها لك وهي دافية لين باب بيتك.",
  },
  nav: {
    linkCls: "text-lg font-medium hover:text-gray-600",
    home: "الرئيسية",
    about: "حول",
    products: "منتجات",
    order: "اطلب الآن",
    langLeft: "EN",
    langRight: "العربية",
    langCls: "text-lg font-extrabold",
  },
  hero: {
    bg: "md:bg-[url('/heroarabic.png')] bg-[url('/heromobile.png')]",
    btnCls: "font-bold",
    cta: "اطلب الحين",
    h1d: {
      cls: "text-[96px] text-[#411D13] font-bold mb-6 leading-tight relative hidden md:block",
      pre: "توّه طالع ",
      badge: "طري",
      post: " من الفرن",
      br: "خصيصًا لك",
      badgeCls: "w-21 h-7.5 bg-[#F97D46] text-[20px] rounded-2xl text-white font-bold absolute right-[25%] top-[30%] -rotate-20 text-center pt-0.5",
    },
    pd: {
      cls: "text-[40px] font-bold text-[#411D13] mb-8 max-w-150 relative hidden md:block",
      pre: "كوكيز فاخرة وكيكات مميّزة نوصلها لك وهي دافية لين باب بيتك.",
      badge: "طازج",
      badgeCls: "w-21 h-7.5 bg-[#80003C] text-[20px] rounded-2xl text-white font-bold rotate-20 absolute right-[77%] bottom-[15%] text-center pt-0.5",
    },
    h1m: {
      cls: "text-[40px] text-[#411D13] font-black mb-6 leading-tight block relative md:hidden",
      pre: "توّه طالع من الفرن",
      br: "خصيصًا لك ",
      badge: "طري",
      badgeLast: true,
      badgeCls: "w-17 h-6 bg-[#F97D46] text-sm rounded-2xl text-white font-bold -rotate-20 text-center pt-0.5 inline-block max-[405px]:hidden absolute left-[20%] bottom-[20%]",
    },
    pm: {
      cls: "text-[20px] font-bold text-[#411D13] mb-8 max-w-150 block md:hidden",
      pre: "كوكيز فاخرة وكيكات مميّزة نوصلها لك وهي دافية لين باب بيتك.",
      badge: "طازج",
      badgeCls: "w-17 h-6 bg-[#80003C] rounded-2xl text-white text-[12px] rotate-15 text-center pt-0.5 inline-block max-[405px]:hidden",
    },
  },
  about: {
    hd: {
      cls: "text-[64px] text-[#411D13] font-black mb-6 relative hidden md:block",
      pre: "قصتنا ",
      badge: "منو إحنا",
      post: " بإختصار",
      badgeCls: "w-26 h-8.5 bg-[#F5DF23] text-[20px] rounded-2xl text-[#411D13] font-semibold rotate-11 absolute right-[17.5%] -top-[10%] text-center pt-0.5",
    },
    hm: {
      cls: "text-[40px] text-[#411D13] font-black mb-6 relative block md:hidden",
      badge: "منو إحنا",
      post: "قصتنا بإختصار",
      badgeCls: "w-20 h-6 bg-[#F5DF23] text-[12px] rounded-2xl text-[#411D13] font-bold rotate-15 absolute -top-4 left-[35%] text-center pt-0.5",
    },
    paras: [
      "بدت حكايتنا بمطبخ صغير، بإمكانات بسيطة لكن بشغف كبير وحب صادق للخبز. كنا نجرب وصفات كوكيز بيتية، نعدّل ونطوّر لين وصلنا لطعم يخلّي أول قضمة تفرّح القلب وتطلب الثانية بدون تفكير.",
      "مع الوقت، صارت هالتجارب وصفاتنا الخاصة، وكل كوكيز صارت تنخبز بعناية وكأنها معمولة لشخص نعرفه. ومن أول مرة شفنا فيها ابتسامة بسبب كوكيز، عرفنا إن الموضوع أكبر من حلى. هو إحساس، وذكرى، ولحظة حلوة.",
      "واليوم، مهما كبرنا وتطوّرنا، لسّه نخبز بنفس الحب ونفس الشغف. نختار مكوناتنا بعناية، ونخبز طازج يوميًا، علشان نوصل لك تجربة دافية، صادقة، وطعم ما ينسى.",
    ],
    videoWrap: "md:w-[45%] h-110.5",
    video: "rounded-3xl h-110.5 object-cover w-full mt-5 md:mt-0",
    col: "md:w-[49%] flex flex-col",
  },
  products: {
    hd: {
      cls: "text-[64px] w-87.5 text-[#411D13] font-black mb-6 relative hidden md:block",
      badge: "منتجاتنا",
      post: " شنو نخبز؟",
      badgeCls: "w-30 h-8.5 bg-[#F97D46] text-[20px] rounded-2xl text-white font-normal -rotate-15 absolute -top-4 left-[15%] text-center pt-0.5",
    },
    hm: {
      cls: "text-[64px] w-87.5 text-[#411D13] font-black mb-6 relative block md:hidden",
      badge: "منتجاتنا",
      post: " شنو نخبز؟",
      badgeCls: "w-30 h-8.5 bg-[#F97D46] text-[20px] rounded-2xl text-white font-normal -rotate-15 absolute -top-4 left-[13%] text-center pt-0.5",
    },
    pillsCls: "md:mr-auto",
    pillCls: "cursor-pointer md:text-[32px] font-semibold text-[20px] rounded-full md:px-6.25 py-1.5 px-4",
    pills: ["كوكيز", "براونيز", "ميني كيك"],
    orderText: "اريد ان اطلب ",
    overlay: "اطلب الحين",
    anim: "animate-infinite-scroll-ar",
    titleCls: "text-center md:text-[23px] text-[#371659] md:font-bold mt-5",
    items: [
      { image: PRODUCT_IMAGES[0], title: "كيك المانجو" },
      { image: PRODUCT_IMAGES[1], title: "كيك خاص حسب الطلب" },
      { image: PRODUCT_IMAGES[2], title: "بوكس كوكيز" },
      { image: PRODUCT_IMAGES[3], title: "كيك سان سباستيان" },
      { image: PRODUCT_IMAGES[4], title: "كوكيز" },
    ],
  },
  featureText: {
    titleCls: "md:text-[48px] text-[40px] leading-none font-bold mb-6",
    bodyCls: "text-[#411D13] mb-8 text-[20px] leading-relaxed",
  },
  features: [
    {
      outer: OUTER.meet,
      imageFirst: true,
      wrap: HALF,
      box: "bg-white rounded-[72px] p-12 m-3 md:p-16 md:my-3 md:ml-3 md:w-1/2 md:h-[95%] md:flex md:flex-col md:items-start md:justify-center",
      images: [
        { src: "/meetpic.png", cls: `${MEET_IMG} md:hidden block rounded-b-[72px]` },
        { src: "/meetpicdesk.png", cls: `${MEET_IMG} md:block hidden rounded-t-[72px] transform scale-x-[-1]` },
      ],
      titleColor: "text-[#361659]",
      cta: "bg-[#361659] hover:bg-[#6b3fa0]",
      ctaText: "جرّب كوكيزنا المميّزة",
      title: "جرّب كوكيز ما ذقتها قبل",
      body: "في  Krumbs (كرمبز)، كل كوكيز نسويها بوصفاتنا السرّية والبيتية. نخلطها، نجرّبها، ونضبطها بإيدينا مقرمشة، سايحة، تذوب بالفم. كل قضمة مغامرة حلوة من مطبخنا. 🍪",
    },
    {
      outer: `${OUTER.dream} overflow-hidden`,
      imageFirst: false,
      wrap: SIDE,
      box: "bg-[#FEF8F1] rounded-[72px] p-12 m-3 md:p-16 md:my-3 md:mr-3 md:ml-0 md:w-[45%] md:h-[95%] md:flex md:flex-col md:justify-center md:items-start z-10",
      images: [{ src: "/Dreempic.png", cls: "w-full md:w-auto mx-auto h-full" }],
      titleColor: "text-[#468B4D]",
      cta: "bg-[#468B4D] hover:bg-[#54945a]",
      ctaText: "صمّم كيكك",
      title: "كيكة على قد خيالك",
      body: "في Krumbs نحول أفكارك المجنونة لواقع. ألوان، شخصيات، أسماء، ثيمات, خلك جريء، إحنا نحب هالشي. مناسبتك تستاهل كيك بنفس روحك وحلاوتك.",
    },
    {
      outer: OUTER.sweet,
      imageFirst: true,
      wrap: HALF,
      box: "bg-white rounded-[72px] p-12 m-3 md:p-16 md:my-3 md:ml-3 md:mr-0 md:w-1/2 md:h-[95%] md:flex md:flex-col md:items-start md:justify-center",
      images: [
        { src: "/Sweetpic.png", cls: `${SWEET_IMG} md:hidden block rounded-b-[72px]` },
        { src: "/Sweetpic.png", cls: `${SWEET_IMG} md:block hidden rounded-t-[72px]` },
      ],
      titleColor: "text-[#80003C]",
      cta: "bg-[#80003C] hover:bg-[#a80350]",
      ctaText: "ارسل بوكس السعادة",
      title: "رسالة اهتمام ما تنسى",
      body: "مع بوكسات Krumbs، الفرح يصير له طعم. تشكيلة كوكيز، كيك، وحلويات لذيذة، تنحط في بوكس واحد مليان إحساس وحب. مثالية للمفاجآت الصغيرة اللي معناها كبير، وللناس اللي دايم يضيفون شي حلو لحياتك وتحب ترد لهم الجميل.",
    },
    {
      outer: OUTER.celebrate,
      imageFirst: false,
      wrap: SIDE,
      box: "bg-[#FEF8F1] rounded-[72px] p-12 m-3 md:my-3 md:mr-5 md:ml-0 md:w-[45%] md:flex md:flex-col md:justify-center md:items-start md:p-20 md:h-auto",
      images: [{ src: "/celeberate.png", cls: "w-full mx-auto h-full object-cover md:object-contain" }],
      titleColor: "text-[#B45425]",
      cta: "bg-[#B45425] hover:bg-[#c76534]",
      ctaText: "خلّنا نرتّب حفلتك",
      title: "احتفل وإحنا نشيلها عنك",
      body: "من كيكات بثيمات، لطاولات حلويات، لترتيبات كيوت. Krumbs تتكفّل بكل الأشياء الحلوة، وانت استمتع بالحفلة نخلّي مناسبتك شكلها يفتح النفس وطعمها أروع.",
    },
  ],
  instagram: {
    title: "تابعونا على الانستغرام",
    titleCls: "md:text-[64px] text-[32px] text-[#411D13] font-bold mb-12 text-center",
    anim: "animate-infinite-scroll-ar",
  },
  testimonials: {
    title: "القصص اللي ورا كل قضمة",
    titleCls: "md:text-[64px] text-[32px] font-bold text-[#80003C]",
    cardCls: "shadow-[3px_4px_0px_#000000]",
    starsCls: "justify-end",
    scrollerCls: "py-2.5",
    padSide: "paddingRight",
    flip: true,
    label: "تقييمات جوجل",
    arrows: [
      { dir: "right", by: 400 },
      { dir: "left", by: -400 },
    ],
    reviews: [
      { text: "''طلبت كيك عيد ميلاد حسب الطلب، ووااو! Krumbs سوّوه نفس صورة البنترست بالضبط. ويمكن أحلى بعد.''", name: "هدير محمد", stars: 5 },
      { text: "''أهديت بوكس من Krumbs لصديقتي، وصج تأثرت. البوكس مرتب وطعمه شي يبرد القلب.''", name: "غدير سلطان", stars: 5, rtl: true },
      { text: "''ريحة الكوكيز أول ما تفتح البوكس؟ سعادة فورية… العلم لازم يدرس هالشي''", name: "مؤمن سالم", stars: 4 },
      { text: "''لا أشعر بالقلق أبداً عندما أحاول العثور على كعكة أو حلوى لأحضرها إلى تجمعات عائلتي، فشركة krumbs لديها أفضل أنواع البسكويت!''", name: "سمرين سلطانة", stars: 5 },
      { text: "''طلبناها لفعالية خاصة بالشركة، وقد نالت إعجاب الجميع. تغليف احترافي وحلويات لذيذة!''", name: "أحمد حسن", stars: 5 },
    ],
  },
  team: {
    title: "تعرف على فريقنا",
    titleCls: "md:text-[64px] text-[40px] leading-none font-bold mb-6 text-[#80003C]",
    boxCls: "bg-white rounded-[72px] p-12 m-3 md:my-3 md:mr-4 md:ml-0 md:w-[45%] md:p-12.5 md:h-auto",
    paras: [
      "أنا سلمان، مهندس كويتي، والطبخ ما كان مجرد هواية بالنسبة لي، كان مساحة هدوء في فترة صعبة من بعد ما ابتعدت عن السوشال ميديا، وجدت نفسي أرجع للمطبخ، أشتغل بهدوء وأركز على التفاصيل. من هنا بدأت فكرة الكوكيز مشروع بسيط كبر خطوة",
      "خلال سنة واحدة، بعت أكثر من 10,000 كوكيز من غير ما أحد يعرف من هو صاحب البراند. اليوم قررت أطلع للعلن، وأطور المشروع بشكل أوضح وأضيف عالم الكيك بنفس الروح.",
    ],
    name: "سلمان العتيبي",
    nameCls: "text-[#80003C] font-bold text-[24px]",
  },
  footer: {
    links: ["بوكسات كوكيز", "براونيز", "ميني كيك", "كيك خاص حسب الطلب", "منو إحنا", "تواصل ويانا"].map((text, i) => ({
      text,
      href: FOOTER_HREFS[i],
    })),
  },
}

const en: Content = {
  meta: {
    title: "Krumbs - Freshly Baked Just For You",
    description: "Premium cookies and special cakes delivered warm to your doorstep.",
  },
  nav: {
    linkCls: "text-sm font-medium hover:text-gray-600",
    home: "Home",
    about: "About",
    products: "Products",
    order: "Order Now",
    langLeft: "Ar",
    langRight: "EN",
    langCls: "text-lg",
  },
  hero: {
    bg: "md:bg-[url('/herobg.png')] bg-[url('/heromobile.png')]",
    btnCls: "",
    cta: "Order Now",
    h1d: {
      cls: "md:text-[128px] text-[40px] text-[#411D13] font-black mb-6 leading-tight relative hidden md:block",
      pre: "FRESHLY ",
      badge: "GOOEY",
      post: " BAKED",
      br: "JUST FOR YOU",
      badgeCls: "md:w-21 w-17 h-7.5 bg-[#F97D46] md:text-[20px] text-sm rounded-2xl text-white md:font-normal font-bold md:rotate-20 absolute md:left-87.5 md:top-22.5 right-[10%] bottom-[20%] -rotate-20 text-center pt-0.5",
    },
    pd: {
      cls: "md:text-[40px] text-[#411D13] mb-8 max-w-150 relative hidden md:block",
      pre: "PREMIUM COOKIES AND SPECIAL CAKES DELIVERED WARM TO YOUR DOOR.",
      badge: "FRESH",
      badgeCls: "md:w-21 w-17 h-7.5 bg-[#80003C] md:text-[20px] text-sm rounded-2xl text-white md:font-normal font-bold md:-rotate-20 rotate-20 absolute md:-right-1 md:top-17.5 -bottom-2 right-[33%] text-center pt-0.5",
    },
    h1m: {
      cls: "text-[40px] text-[#411D13] font-black mb-6 leading-tight block md:hidden",
      pre: "FRESHLY BAKED",
      br: "JUST FOR YOU ",
      badge: "GOOEY",
      badgeLast: true,
      badgeCls: "w-17 h-7.5 bg-[#F97D46] text-sm rounded-2xl text-white font-bold rotate-20 text-center pt-0.5 inline-block max-[405px]:hidden",
    },
    pm: {
      cls: "text-[16px] text-[#411D13] mb-8 max-w-150 block md:hidden",
      pre: "PREMIUM COOKIES AND SPECIAL CAKES DELIVERED WARM TO YOUR DOOR.",
      badge: "FRESH",
      badgeCls: "w-17 h-7.5 bg-[#80003C] rounded-2xl text-white font-bold -rotate-15 text-center pt-0.5 inline-block max-[405px]:hidden",
    },
  },
  about: {
    hd: {
      cls: "md:text-[64px] text-[40px] text-[#411D13] font-black mb-6 relative hidden md:block",
      pre: "OUR",
      badge: "ABOUT US",
      post: " PASSION FOR BAKING",
      badgeCls: "w-26 h-8.5 bg-[#F5DF23] text-[20px] rounded-2xl text-[#411D13] font-normal md:rotate-11 -rotate-20 absolute md:left-11.5 md:top-0 bottom-7 left-[35%] text-center pt-0.5",
    },
    hm: {
      cls: "text-[40px] text-[#411D13] font-black mb-6 relative block md:hidden",
      badge: "ABOUT US",
      post: " OUR PASSION FOR BAKING",
      badgeCls: "w-26 h-8.5 bg-[#F5DF23] text-[20px] rounded-2xl text-[#411D13] font-normal rotate-20 absolute -top-6 left-0 text-center pt-0.5",
    },
    paras: [
      "Our story began in a small kitchen where we chased a simple passion, creating cookies that tasted like pure joy. What started as homemade experiments soon became our signature recipes, each crafted with heart. After seeing how one cookie could spark a smile, we knew we wanted to share that happiness with everyone. Today, we bake with that same purpose: spreading joy, one cookie at a time.",
    ],
    videoWrap: "md:w-[45%] h-105.5",
    video: "rounded-3xl h-105.5 object-cover w-full mt-5 md:mt-0",
    col: "md:w-[49%] flex flex-col md:justify-center",
  },
  products: {
    hd: {
      cls: "text-[64px] text-[#411D13] font-black relative hidden md:block",
      pre: "SIGNATURES",
      badge: "OUR PRODUCTS",
      post: " WE BAKE",
      badgeCls: "w-40 h-8.5 bg-[#F97D46] text-[20px] rounded-2xl text-white font-normal -rotate-11 absolute top-0 left-65 text-center pt-0.5",
    },
    hm: {
      cls: "text-[40px] w-87.5 text-[#411D13] font-black mb-6 relative block md:hidden",
      badge: "OUR PRODUCTS",
      post: " SIGNATURES WE BAKE",
      badgeCls: "w-40 h-8.5 bg-[#F97D46] text-[20px] rounded-2xl text-white font-normal rotate-15 absolute -top-6 right-0 text-center pt-0.5",
    },
    pillsCls: "md:ml-auto",
    pillCls: "cursor-pointer md:text-[25px] text-[16px] rounded-full md:px-6.25 px-3.5",
    pills: ["COOKIES", "BROWNIES'", "MINI CAKES"],
    orderText: "I want to order ",
    overlay: "Order Now",
    anim: "animate-infinite-scroll",
    titleCls: "text-center md:text-[23px] text-[#371659] md:font-normal mt-5",
    items: [
      { image: PRODUCT_IMAGES[0], title: "MANGO CAKE" },
      { image: PRODUCT_IMAGES[1], title: "SPECIAL CAKE" },
      { image: PRODUCT_IMAGES[2], title: "COOKIES BOX" },
      { image: PRODUCT_IMAGES[3], title: "SAN SEBASTIAN CAKE" },
      { image: PRODUCT_IMAGES[4], title: "COOKIES" },
    ],
  },
  featureText: {
    titleCls: "md:text-[64px] text-[40px] leading-none font-normal mb-6",
    bodyCls: "text-[#411D13] mb-8 leading-relaxed",
  },
  features: [
    {
      outer: OUTER.meet,
      imageFirst: true,
      wrap: HALF,
      box: "bg-white rounded-[72px] p-12 m-3 md:p-16 md:my-3 md:mr-3 md:ml-0 md:w-1/2 md:h-[95%] md:flex md:flex-col md:items-start md:justify-center",
      images: [
        { src: "/meetpic.png", cls: `${MEET_IMG} md:hidden block rounded-b-[72px]` },
        { src: "/meetpicdesk.png", cls: `${MEET_IMG} md:block hidden rounded-t-[72px]` },
      ],
      titleColor: "text-[#361659]",
      cta: "bg-[#361659] hover:bg-[#5a3486]",
      ctaText: "Try Fresh Cookies",
      title: "MEET COOKIES YOU'VE NEVER TASTED BEFORE!",
      body: "At Krumbs, every cookie comes from our secret, proudly homemade recipes. mixed, tested, and perfected by us! Crunchy, gooey, chunky, melty... every bite is an adventure created in our kitchen. 🍪",
    },
    {
      outer: OUTER.dream,
      imageFirst: false,
      wrap: SIDE,
      box: "bg-[#FEF8F1] rounded-[72px] p-12 m-3 md:p-16 md:my-3 md:ml-3 md:mr-0 md:w-[45%] md:h-[95%] md:flex md:flex-col md:justify-center md:items-start",
      images: [{ src: "/Dreempic.png", cls: "w-full md:w-auto mx-auto h-full" }],
      titleColor: "text-[#468B4D]",
      cta: "bg-[#468B4D] hover:bg-[#54945a]",
      ctaText: "Design My Cake",
      title: "IF YOU CAN DREAM IT, WE CAN BAKE IT!",
      body: "At Krumbs, your wildest cake ideas come to life. colors, characters, names, themes… go crazy, we love it! Your celebration deserves a cake as fun as YOU.",
    },
    {
      outer: OUTER.sweet,
      imageFirst: true,
      wrap: HALF,
      box: "bg-white rounded-[72px] p-12 m-3 md:p-16 md:my-3 md:mr-3 md:ml-0 md:w-1/2 md:h-[95%] md:flex md:flex-col md:items-start md:justify-center",
      images: [
        { src: "/Sweetpic.png", cls: `${SWEET_IMG} md:hidden block rounded-b-[72px]` },
        { src: "/Sweetpic.png", cls: `${SWEET_IMG} md:block hidden rounded-t-[72px]` },
      ],
      titleColor: "text-[#80003C]",
      cta: "bg-[#80003C] hover:bg-[#a80350]",
      ctaText: "Send a Happy Box",
      title: "THE SWEETEST WAY TO SAY YOU CARE!",
      body: "Our Krumbs Gift Boxes are stuffed with joy—cookies, cakes, treats, and smiles! Perfect for surprising the people who make your life sweeter.",
    },
    {
      outer: OUTER.celebrate,
      imageFirst: false,
      wrap: SIDE,
      box: "bg-[#FEF8F1] rounded-[72px] p-12 m-3 md:my-3 md:ml-3 md:mr-0 md:w-[45%] md:flex md:flex-col md:justify-center md:items-start md:p-15 md:h-auto",
      images: [{ src: "/celeberate.png", cls: "w-full mx-auto h-full object-cover md:object-contain" }],
      titleColor: "text-[#B45425]",
      cta: "bg-[#B45425] hover:bg-[#c76534]",
      ctaText: "Design My Cake",
      title: "CELEBRATE WITHOUT THE STRESS!",
      body: "From themed cakes to dessert tables to cute setups. Krumbs handles all the fun stuff, so you can actually enjoy your party. We make your event look good, and taste even better.",
    },
  ],
  instagram: {
    title: "FOLLOW US ON INSTAGRAM",
    titleCls: "md:text-[64px] text-[32px] font-normal mb-12 text-center text-[#411D13]",
    anim: "animate-infinite-scroll",
  },
  testimonials: {
    title: "THE STORIES BEHIND EVERY BITE.",
    titleCls: "md:text-[64px] text-[32px] font-normal text-[#80003C]",
    cardCls: "",
    starsCls: "",
    scrollerCls: "",
    padSide: "paddingLeft",
    flip: false,
    label: "Google Reviews",
    arrows: [
      { dir: "left", by: -400 },
      { dir: "right", by: 400 },
    ],
    reviews: [
      { text: "'' I ordered a custom birthday cake and WOW, Krumbs made it look exactly like the Pinterest picture but even better. ''", name: "Hadeer Mohamed", stars: 5 },
      { text: "''أهديت بوكس من Krumbs لصديقتي، ومش تأثرت. البوكس مرتب وطعمه شي يبرد القلب.''", name: "Ghadeer Sultan", stars: 5, rtl: true },
      { text: "'' The smell when you open the box is instant happiness. Science should study this. ''", name: "Momen Salem", stars: 4 },
      { text: "''I'm never worried when trying to find cake or treat to bring to my family gatherings, Krumbs has THE BEST cookies!''", name: "Samreen Sultana", stars: 5 },
      { text: "''Ordered for a corporate event and everyone was impressed. Professional packaging and delicious treats!''", name: "Ahmed Hassan", stars: 5 },
    ],
  },
  team: {
    title: "MEET OUR TEAM",
    titleCls: "md:text-[64px] text-[40px] leading-none font-normal mb-6 text-[#80003C]",
    boxCls: "bg-white rounded-[72px] p-12 m-3 md:my-3 md:ml-3 md:mr-0 md:w-[45%] md:p-12.5 md:h-auto",
    paras: [
      "I'm Salman, a Kuwaiti engineer. Cooking became my quiet space during a challenging time, and after stepping away from social media, I returned to the kitchen—where this cookie project began. Within one year, I sold over 10,000 cookies anonymously. Today, I'm stepping forward to grow the brand openly and expand into cakes, with the same spirit that started it all.",
    ],
    name: "SALMAN AL OTAIBI",
    nameCls: "text-[#80003C] text-[24px]",
  },
  footer: {
    links: ["Cookies Boxes", "Brownies", "Mini Cakes", "Special Cakes", "About", "Contact"].map((text, i) => ({
      text,
      href: FOOTER_HREFS[i],
    })),
  },
}

export const PILL_STYLES = PILL_COLORS

export const content: Record<Locale, Content> = { ar, en }

// Armenian fishes data — content sourced from student project by Միքայել Հովակիմյան
// All content in Armenian (hy) and English (en)

const FISH_DATA = [
  {
    id: "sevan-trout",
    slug: "ishkhan",
    number: "01",
    hy: { name: "Սևանի իշխան", status: "Էնդեմիկ · Վտանգված" },
    en: { name: "Sevan Trout", status: "Endemic · Endangered" },
    latin: "Salmo ischchan",
    img: "ishxan.png",
    accent: "#d97757",
    size: "30–90 cm",
    diet: "Piscivore",
    habitat: "Lake Sevan",
    statusKey: "endangered",
    details: {
      hy: {
        bio: "Սևանա լճի ամենահայտնի և արժեքավոր էնդեմիկ ձկնատեսակներից է։ Սառը, թթվածնով հարուստ ջրերի գիշատիչ ձուկ է։ Ունի երկարավուն մարմին, մուգ և երբեմն կարմրավուն պուտեր։ Պատմականորեն իշխանի որոշ ձևեր հասել են մեծ չափերի, սակայն ներկայում վայրի պոպուլյացիաները զգալիորեն նվազել են։",
        habitat: "Սևանա լիճ, լիճ թափվող գետեր և սառը, թթվածնով հարուստ ջրեր։ Ձվադրման համար կարևոր են գետերի մաքուր հուները, անցանելիությունը և բնական քարքարոտ հատակը։",
        history: "Սևանի իշխանը հայկական բնության խորհրդանիշներից է։ Լճի մակարդակի արհեստական իջեցումը, գերշահագործումը, ապօրինի որսը և ձվադրավայրերի փոփոխությունը հանգեցրել են տեսակի կտրուկ անկման։",
        ecology: "Վերին տրոֆիկ մակարդակի գիշատիչ է և լճի էկոհամակարգի առողջության ցուցանիշ։ Տեսակի կորուստը կնշանակի Սևանի եզակի կենսաբազմազանության կորուստ։",
        cuisine: "Պատմականորեն համարվել է բարձրարժեք ձուկ՝ խորոված, թխած կամ շոգեխաշած։ Այսօր վայրի իշխանի օգտագործումը պետք է բացառել․ կարելի է խոսել միայն օրինական ձկնաբուծական արտադրանքի մասին։"
      },
      en: {
        bio: "One of the most famous and valuable endemic fish of Lake Sevan. A predator of cold, oxygen-rich waters with an elongated body and dark, sometimes reddish, spots. Historically some forms grew to great size, but wild populations have declined sharply.",
        habitat: "Lake Sevan, its tributary rivers, and other cold oxygen-rich waters. Spawning requires clean riverbeds, free passage, and natural rocky bottoms.",
        history: "The Sevan trout is a symbol of Armenian nature. The artificial lowering of the lake level, overfishing, poaching, and destruction of spawning grounds caused a dramatic collapse of the species.",
        ecology: "A top-trophic predator and an indicator of the lake ecosystem's health. Its loss would mean the loss of Sevan's unique biodiversity.",
        cuisine: "Historically considered a prized fish — grilled, baked, or steamed. Today wild ishkhan should not be consumed; only legally farmed fish is acceptable."
      }
    }
  },
  {
    id: "whitefish",
    slug: "sig",
    number: "02",
    hy: { name: "Սիգ", status: "Ներմուծված · Արդյունագործական" },
    en: { name: "Whitefish (Sig)", status: "Introduced · Commercial" },
    latin: "Coregonus lavaretus",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Coregonus%20lavaretus.jpg",
    accent: "#6ba3c9",
    size: "25–50 cm",
    diet: "Planktivore",
    habitat: "Open lake waters",
    statusKey: "introduced",
    details: {
      hy: {
        bio: "Արծաթափայլ, սլացիկ մարմնով սաղմոնազգի ձուկ է։ Սնվում է հիմնականում զոոպլանկտոնով, մանր խեցգետնակերպերով և ջրային մանր օրգանիզմներով։",
        habitat: "Սևանա լճի բաց ջրային տարածքներ, տարբեր խորություններ, ձվադրման շրջանում՝ ափամերձ և համապատասխան հատակային գոտիներ։",
        history: "Սիգը Սևան է ներմուծվել 20-րդ դարում և աստիճանաբար դարձել լճի հիմնական արդյունագործական ձուկը, հատկապես իշխանի պաշարների նվազումից հետո։",
        ecology: "Ունի մեծ տնտեսական նշանակություն, բայց պաշարները զգայուն են գերշահագործման նկատմամբ։ Պետք է կառավարվի գիտական մոնիթորինգի հիման վրա։",
        cuisine: "Հայաստանում ամենատարածված ձկներից է․ հաճախ պատրաստվում է տապակած, ապխտած, չորացրած կամ խորոված ձևով։"
      },
      en: {
        bio: "A silvery, slim-bodied salmonid. Feeds mainly on zooplankton, small crustaceans, and tiny aquatic organisms.",
        habitat: "Open waters of Lake Sevan at various depths; during spawning moves to coastal and suitable bottom zones.",
        history: "Introduced to Sevan in the 20th century and gradually became the lake's main commercial fish, especially after the decline of the ishkhan stocks.",
        ecology: "Of great economic importance, but stocks are sensitive to overfishing. Should be managed on the basis of scientific monitoring.",
        cuisine: "One of the most common fish in Armenia — often pan-fried, smoked, dried, or grilled."
      }
    }
  },
  {
    id: "sevan-koghak",
    slug: "koghak",
    number: "03",
    hy: { name: "Սևանի կողակ", status: "Բնիկ · Վտանգված" },
    en: { name: "Sevan Koghak", status: "Native · Endangered" },
    latin: "Capoeta sevangi",
    img: "koxak.png",
    accent: "#b8a06a",
    size: "20–40 cm",
    diet: "Algae grazer",
    habitat: "Rocky shores",
    statusKey: "endangered",
    details: {
      hy: {
        bio: "Մերձհատակային կենսակերպ ունեցող ծածանազգի ձուկ է։ Սնվում է ջրիմուռներով, դետրիտով և հատակային մանր օրգանիզմներով։ Բերանի կառուցվածքը հարմարեցված է հատակից սնունդ քերելուն։",
        habitat: "Սևանա լճի քարքարոտ, ավազային և մերձհատակային գոտիներ, ինչպես նաև լիճ թափվող գետեր։",
        history: "Նախկինում եղել է Սևանի ձկնաշխարհի կարևոր տեսակներից մեկը։ Պաշարները նվազել են ջրի մակարդակի փոփոխության, ձվադրավայրերի կորստի և որսի հետևանքով։",
        ecology: "Կարևոր է ջրիմուռների վերահսկման և հատակային էկոհամակարգի հավասարակշռության համար։",
        cuisine: "Պատմականորեն օգտագործվել է սննդի մեջ, բայց ներկայում պահպանության կարիք ունի, ուստի որպես ուտեստ ներկայացնելիս պետք է նշել պաշտպանական սահմանափակումները։"
      },
      en: {
        bio: "A bottom-dwelling cyprinid. Feeds on algae, detritus, and small bottom organisms. Its mouth is adapted to scrape food from the substrate.",
        habitat: "Rocky, sandy, and near-bottom zones of Lake Sevan, as well as its tributary rivers.",
        history: "Historically one of the important species of Sevan's fish fauna. Stocks declined due to water level changes, loss of spawning grounds, and fishing pressure.",
        ecology: "Important for controlling algae and maintaining the balance of the benthic ecosystem.",
        cuisine: "Historically used as food, but today it is a species in need of protection — any culinary mention should note conservation restrictions."
      }
    }
  },
  {
    id: "sevan-barbel",
    slug: "beghlou",
    number: "04",
    hy: { name: "Սևանի բեղլու", status: "Բնիկ · Վտանգված" },
    en: { name: "Sevan Barbel", status: "Native · Endangered" },
    latin: "Barbus lacerta sevangi",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Barbus%20barbus.jpg",
    accent: "#9c8354",
    size: "20–60 cm",
    diet: "Omnivore",
    habitat: "River mouths",
    statusKey: "endangered",
    details: {
      hy: {
        bio: "Բեղիկավոր մերձհատակային ձկնատեսակ է։ Սնվում է միջատների թրթուրներով, խեցգետնակերպերով, փափկամարմիններով և երբեմն բուսական նյութերով։",
        habitat: "Սևանա լիճ, գետաբերաններ, լիճ թափվող գետեր և հոսող ջրային միջավայրեր։",
        history: "Նախկինում ունեցել է արդյունագործական նշանակություն, սակայն պոպուլյացիան նվազել է ձվադրավայրերի վնասման, որսի և էկոլոգիական փոփոխությունների պատճառով։",
        ecology: "Նպաստում է հատակային սննդային շղթայի կայունությանը և ծառայում է որպես միջանկյալ օղակ ջրային էկոհամակարգում։",
        cuisine: "Նախկինում օգտագործվել է որպես սննդային ձուկ, բայց ներկայում անհրաժեշտ է ընդգծել պահպանության կարևորությունը։"
      },
      en: {
        bio: "A barbel-mouthed, bottom-dwelling species. Feeds on insect larvae, crustaceans, mollusks, and occasionally plant matter.",
        habitat: "Lake Sevan, river mouths, tributary rivers, and other flowing waters.",
        history: "Historically of commercial significance, but populations declined due to damage to spawning grounds, fishing, and ecological change.",
        ecology: "Supports the stability of the benthic food chain and serves as an intermediate link in the aquatic ecosystem.",
        cuisine: "Previously used as a food fish; today conservation should be emphasized."
      }
    }
  },
  {
    id: "crucian-carp",
    slug: "lchatsatsan",
    number: "05",
    hy: { name: "Լճածածան", status: "Ներմուծված · Մրցակից" },
    en: { name: "Prussian Carp", status: "Introduced · Competitor" },
    latin: "Carassius gibelio",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Carassius%20gibelio.jpg",
    accent: "#a88540",
    size: "15–45 cm",
    diet: "Omnivore",
    habitat: "Shallow waters",
    statusKey: "invasive",
    details: {
      hy: {
        bio: "Շատ հարմարվող, արագ բազմացող և դիմացկուն ձուկ է։ Կարող է ապրել նաև թթվածնով համեմատաբար աղքատ ջրերում։ Ամենակեր է։",
        habitat: "Ծանծաղ ափամերձ գոտիներ, լճեր, գետաբերաններ, ջրամբարներ և դանդաղահոս ջրեր։",
        history: "Սևանա լճում լայն տարածում է ստացել 1980-ականներից։ Արագ բազմացման շնորհիվ դարձել է նկատելի մրցակից որոշ տեղական տեսակների համար։",
        ecology: "Կարող է մրցակցել տեղական ձկների հետ սննդի և բնակավայրերի համար, երբեմն բացասաբար ազդելով կենսաբազմազանության վրա։",
        cuisine: "Մատչելի և տարածված ձուկ է․ օգտագործվում է տապակած, ապուրների կամ տեղական պարզ ուտեստների մեջ։"
      },
      en: {
        bio: "A highly adaptable, fast-reproducing, and resilient fish. Can survive in relatively low-oxygen waters. Omnivorous.",
        habitat: "Shallow coastal zones, lakes, river mouths, reservoirs, and slow-flowing waters.",
        history: "Spread widely through Lake Sevan from the 1980s onward. Thanks to fast reproduction, it became a notable competitor to some local species.",
        ecology: "Can compete with local fish for food and habitat, sometimes adversely affecting biodiversity.",
        cuisine: "Affordable and widespread; used pan-fried, in soups, or in simple local dishes."
      }
    }
  },
  {
    id: "common-carp",
    slug: "karp",
    number: "06",
    hy: { name: "Կարպ", status: "Ֆերմային · Ներմուծված" },
    en: { name: "Common Carp", status: "Farmed · Introduced" },
    latin: "Cyprinus carpio",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Cyprinus%20carpio.jpg",
    accent: "#c28a3b",
    size: "40–100 cm",
    diet: "Omnivore",
    habitat: "Ponds, reservoirs",
    statusKey: "farmed",
    details: {
      hy: {
        bio: "Մեծ չափերի հասնող ամենակեր ձուկ է։ Արագ աճում է, լավ հարմարվում է տարբեր պայմաններին և լայնորեն բուծվում է ձկնաբուծարաններում։",
        habitat: "Ձկնաբուծարաններ, ջրամբարներ, լճակներ և դանդաղահոս ջրեր։ Նախընտրում է տաք, սննդանյութերով հարուստ միջավայրեր։",
        history: "Տարածաշրջանում լայնորեն օգտագործվում է ակվակուլտուրայում և ունի տնտեսական նշանակություն։",
        ecology: "Ֆերմային պայմաններում կարևոր արտադրական տեսակ է, բայց բնական միջավայրում կարող է խառնել հատակային նստվածքները և փոխել ջրի պղտորությունը։",
        cuisine: "Հաճախ պատրաստվում է թխած, խորոված, լցոնված կամ տոնական ամբողջական ձկան ուտեստների ձևով։"
      },
      en: {
        bio: "A large-growing omnivorous fish. Grows quickly, adapts to diverse conditions, and is widely farmed in aquaculture.",
        habitat: "Fish farms, reservoirs, ponds, and slow-flowing waters. Prefers warm, nutrient-rich environments.",
        history: "Widely used in the region's aquaculture and of significant economic importance.",
        ecology: "A key species in farming; in the wild it can stir up bottom sediments and change water turbidity.",
        cuisine: "Often baked, grilled, stuffed, or served whole for festive dishes."
      }
    }
  },
  {
    id: "catfish",
    slug: "som",
    number: "07",
    hy: { name: "Սոմ", status: "Խոշոր գիշատիչ" },
    en: { name: "Wels Catfish", status: "Apex Predator" },
    latin: "Silurus glanis",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Silurus%20glanis.jpg",
    accent: "#5a6b55",
    size: "up to 3 m",
    diet: "Piscivore",
    habitat: "Deep rivers",
    statusKey: "predator",
    details: {
      hy: {
        bio: "Խոշոր, բեղիկավոր գիշատիչ ձուկ է։ Ունի լայն գլուխ, երկար բեղիկներ և կարող է հասնել մեծ չափերի։ Սնվում է ձկներով, գորտերով և այլ ջրային կենդանիներով։",
        habitat: "Մեծ գետեր, ջրամբարներ, խոր և դանդաղահոս ջրային հատվածներ, հատկապես տաք և սննդառատ միջավայրեր։",
        history: "Հայտնի է տարածաշրջանի գետային ձկնաշխարհում որպես խոշոր գիշատիչ և ավանդական որսային տեսակ։",
        ecology: "Կարգավորում է ձկների և այլ ջրային կենդանիների պոպուլյացիաները, բայց չափազանց մեծ խտության դեպքում կարող է ճնշել մանր տեսակներին։",
        cuisine: "Ունի յուղոտ և հագեցած միս․ օգտագործվում է խորովածի, շոգեխաշած ուտեստների, ապուրների և ձկան կոտլետի մեջ։"
      },
      en: {
        bio: "A large whiskered predator with a broad head and long barbels; can reach enormous sizes. Feeds on fish, frogs, and other aquatic animals.",
        habitat: "Large rivers, reservoirs, deep and slow-flowing waters — especially warm, nutrient-rich environments.",
        history: "Well known in the region's river fauna as a big predator and a traditional game fish.",
        ecology: "Regulates fish and other aquatic animal populations; at very high densities can suppress smaller species.",
        cuisine: "Has fatty, rich meat — used in grills, stews, soups, and fish cutlets."
      }
    }
  },
  {
    id: "zander",
    slug: "sudak",
    number: "08",
    hy: { name: "Շուկա / Սուդակ", status: "Գիշատիչ · Տնտեսական" },
    en: { name: "Zander", status: "Predator · Commercial" },
    latin: "Sander lucioperca",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Sander%20lucioperca.jpg",
    accent: "#7a8c6c",
    size: "40–80 cm",
    diet: "Piscivore",
    habitat: "Open reservoirs",
    statusKey: "predator",
    details: {
      hy: {
        bio: "Սլացիկ, արագաշարժ գիշատիչ ձուկ է։ Ունի սուր ատամներ, երկարավուն մարմին և արժեքավոր սպիտակ միս։",
        habitat: "Ջրամբարներ, լճեր և համեմատաբար մաքուր, թթվածնով հարուստ ջրեր։ Նախընտրում է ավելի բաց ջրային տարածքներ։",
        history: "Տարածաշրջանում օգտագործվել է ձկնային պաշարների հարստացման և արդյունագործական ձկնաբուծության համար։",
        ecology: "Կարող է ազդել մանր ձկների պոպուլյացիաների վրա, ուստի դրա տարածումը պետք է դիտարկել էկոհամակարգային հավասարակշռության տեսանկյունից։",
        cuisine: "Գնահատվում է նուրբ, սպիտակ և քիչ յուղոտ մսի համար․ հաճախ օգտագործվում է ռեստորանային խոհանոցում։"
      },
      en: {
        bio: "A slim, fast-moving predator with sharp teeth, an elongated body, and prized white meat.",
        habitat: "Reservoirs, lakes, and relatively clean oxygen-rich waters. Prefers more open zones.",
        history: "Used in the region for stock enhancement and commercial fisheries.",
        ecology: "Can affect populations of smaller fish; its introduction must be considered from an ecosystem-balance perspective.",
        cuisine: "Valued for its delicate, white, low-fat meat — often used in restaurant kitchens."
      }
    }
  },
  {
    id: "pike",
    slug: "gaylatzuk",
    number: "09",
    hy: { name: "Գայլաձուկ", status: "Գիշատիչ" },
    en: { name: "Northern Pike", status: "Predator" },
    latin: "Esox lucius",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Esox%20lucius.jpg",
    accent: "#6f8762",
    size: "40–130 cm",
    diet: "Ambush predator",
    habitat: "Weedy lakes",
    statusKey: "predator",
    details: {
      hy: {
        bio: "Երկարավուն մարմնով, արագ հարձակվող գիշատիչ ձուկ է։ Որսում է դարանակալման միջոցով և ունի սուր ատամներ։",
        habitat: "Լճեր, դանդաղահոս գետեր, բուսականությամբ հարուստ ծանծաղ ջրային հատվածներ։",
        history: "Հայտնի է Եվրասիայի քաղցրահամ ջրերում որպես դասական գիշատիչ ձուկ։",
        ecology: "Կարգավորում է մանր ձկների քանակը և նպաստում բնական ընտրությանը՝ հեռացնելով թույլ առանձնյակներին։",
        cuisine: "Օգտագործվում է տապակած, լցոնված կամ կոտլետի ձևով։ Միսը համեղ է, բայց բավական ոսկրոտ։"
      },
      en: {
        bio: "An elongated, fast-striking predator. Hunts by ambush and has sharp teeth.",
        habitat: "Lakes, slow rivers, and weedy shallow zones.",
        history: "Well known across Eurasian freshwaters as a classic predatory fish.",
        ecology: "Regulates small fish populations and contributes to natural selection by removing weaker individuals.",
        cuisine: "Used pan-fried, stuffed, or in cutlets. Tasty meat, but quite bony."
      }
    }
  },
  {
    id: "tench",
    slug: "tench",
    number: "10",
    hy: { name: "Թենչ", status: "Քաղցրահամ" },
    en: { name: "Tench", status: "Freshwater" },
    latin: "Tinca tinca",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tinca%20tinca.jpg",
    accent: "#7d8a3b",
    size: "20–50 cm",
    diet: "Bottom feeder",
    habitat: "Muddy ponds",
    statusKey: "native",
    details: {
      hy: {
        bio: "Դանդաղաշարժ, հաստ մարմնով ձուկ է։ Մաշկը լորձապատ է, գույնը՝ կանաչավուն կամ դեղնաշագանակագույն։ Սնվում է հատակային անողնաշարավորներով և բուսական նյութերով։",
        habitat: "Լճակներ, ջրամբարներ, տաք և բուսականությամբ հարուստ դանդաղահոս կամ կանգուն ջրեր, հաճախ ցեխոտ հատակով։",
        history: "Եվրոպական և կովկասյան քաղցրահամ ջրերում հայտնի ձկնատեսակ է, որոշ վայրերում ունի տեղական սննդային արժեք։",
        ecology: "Մասնակցում է հատակային օրգանական նյութերի շրջանառությանը և սննդային շղթայի միջին օղակ է։",
        cuisine: "Ունի նուրբ, բայց յուրահատուկ համ։ Հայկական խոհանոցում ավելի քիչ տարածված է, սակայն կարող է օգտագործվել տապակած կամ թխած ձևով։"
      },
      en: {
        bio: "A slow-moving, thick-bodied fish with slimy skin in greenish or yellow-brown shades. Feeds on benthic invertebrates and plant matter.",
        habitat: "Ponds, reservoirs, warm weedy slow or still waters, often with muddy bottoms.",
        history: "A well-known species across European and Caucasian freshwaters; has local culinary value in some regions.",
        ecology: "Participates in the cycling of benthic organic matter and acts as a mid-chain link.",
        cuisine: "Has a delicate but distinctive flavor. Less common in Armenian cuisine, though it can be pan-fried or baked."
      }
    }
  }
];

const TIMELINE = [
  { year: "1933", hy: "Սկսվում է Սևանի ջրերի արհեստական արտահոսքը ոռոգման նպատակով", en: "Artificial draining of Lake Sevan begins for irrigation" },
  { year: "1949", hy: "Լճի մակարդակը սկսում է կտրուկ իջնել — մոտ 19 մ հետագա տարիների ընթացքում", en: "Lake level begins its steep fall — roughly 19 m over the following decades" },
  { year: "1950s", hy: "Սիգը ներմուծվում է Սևան — դառնում է նոր արդյունագործական տեսակ", en: "Whitefish introduced into Sevan — becomes the new commercial species" },
  { year: "1960s", hy: "Սևանի իշխանի վայրի պոպուլյացիաները կտրուկ նվազում են", en: "Wild Sevan trout populations collapse" },
  { year: "1981", hy: "Արփա–Սևան թունելի բացումը սկսում է վերականգնել ջրի մակարդակը", en: "Arpa–Sevan tunnel opens and begins restoring the lake level" },
  { year: "1980s", hy: "Լճածածանը տարածվում է Սևանում՝ մրցակցելով տեղական տեսակների հետ", en: "Prussian carp spreads across Sevan, competing with native species" },
  { year: "2000s", hy: "Սկսվում են իշխանի արհեստական վերարտադրության ծրագրերը", en: "Artificial breeding programs for ishkhan launched" },
  { year: "2020s", hy: "Ջրիմուռների ծաղկում և թթվածնի նվազում — նոր էկոլոգիական մարտահրավեր", en: "Algal blooms and falling oxygen levels — a new ecological challenge" }
];

const STATS = [
  { value: "1 240 km²", hy: "Սևանա լճի մակերեսը", en: "Lake Sevan surface area" },
  { value: "~83 m", hy: "Առավելագույն խորություն", en: "Maximum depth" },
  { value: "~19 m", hy: "Ջրի մակարդակի անկումը 20-րդ դարում", en: "Water level drop in the 20th century" },
  { value: "10+", hy: "Ձկնատեսակներ՝ բնիկ և ներմուծված", en: "Fish species — native and introduced" },
  { value: "3", hy: "Էնդեմիկ ենթատեսակներ (իշխան)", en: "Endemic sub-species (ishkhan)" },
  { value: "1 900 m", hy: "Բարձրությունը ծովի մակարդակից", en: "Altitude above sea level" }
];

const GLOSSARY = [
  { term: "Էնդեմիկ / Endemic", hy: "Տեսակ, որը բնականորեն հանդիպում է միայն մեկ որոշակի տարածքում", en: "A species found naturally only in one specific region" },
  { term: "Ձվադրավայր / Spawning ground", hy: "Այն վայրը, որտեղ ձկները դնում են ձու և բազմանում", en: "The place where fish lay eggs and reproduce" },
  { term: "Գիշատիչ / Predator", hy: "Կենդանի, որը որսում և սնվում է այլ կենդանիներով", en: "An animal that hunts and feeds on other animals" },
  { term: "Ամենակեր / Omnivore", hy: "Օրգանիզմ, որը սնվում է և՛ բույսերով, և՛ կենդանիներով", en: "An organism that eats both plants and animals" },
  { term: "Պլանկտոն / Plankton", hy: "Ջրում լողացող մանր օրգանիզմներ — ջրային շատ տեսակների հիմնական սնունդը", en: "Tiny organisms drifting in water — the base food for many aquatic species" },
  { term: "Մերձհատակային / Benthic", hy: "Ապրող ջրի հատակին կամ դրա մոտ", en: "Living on or near the bottom of a body of water" },
  { term: "Ակվակուլտուրա / Aquaculture", hy: "Ջրային օրգանիզմների վերահսկվող բուծումը", en: "The controlled farming of aquatic organisms" },
  { term: "Տրոֆիկ մակարդակ / Trophic level", hy: "Սննդային շղթայում օրգանիզմի դիրքը", en: "An organism's position in the food chain" }
];

const SOURCES = [
  { title: "Aghasyan, A., Kalashyan, M. (2010). Red Data Book of the Republic of Armenia — Animals.", url: "http://www.mnp.am" },
  { title: "Gabrielyan, B. K. (2001). An Annotated Checklist of Freshwater Fishes of Armenia. Naga, ICLARM Quarterly.", url: "https://hdl.handle.net/20.500.12348/3041" },
  { title: "FAO (2018). Lake Sevan — Experience and Lessons Learned Brief.", url: "https://www.fao.org" },
  { title: "Wikimedia Commons — Fish species photographs (CC licensed).", url: "https://commons.wikimedia.org" },
  { title: "Pipoyan, S. Kh. (2012). Fishes of Armenia. Yerevan State University Press.", url: "#" }
];

Object.assign(window, { FISH_DATA, TIMELINE, STATS, GLOSSARY, SOURCES });

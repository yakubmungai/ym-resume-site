export const translations = {
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      web: "Web",
      about: "About",
      resume: "Resume",
      hire: "Hire Me",
      swe: "View resume",
      eng_focus: "PDF"
    },
    hero: {
      role: "Software Engineer (AI-native)",
      intro: "UF Computer Science grad (Dec 2025) building AI-native apps for real clients. I write the spec, review and test the code, and ship it. Looking for new-grad software engineering, AI engineering and forward deployed roles.",
      cta: "Get in touch"
    },
    web: {
      title: "Client Sites",
      section: "SECTION 02",
      promo_h3: "Need a website?",
      promo_p: "Under the name jacs.ai, I build websites for small businesses, nonprofits and creatives: fast, bilingual where it helps, and easy for you to update.",
      cta: "Get Started",
      subtitle: "Sites I've built for paying clients."
    },
    projects: {
      title: "Featured Work",
      section: "SECTION 01",
      visit: "Visit Site",
      live: "Live Project",
      view_all: "View all on GitHub",
      private: "Private"
    },
    about: {
      title: "About Me",
      section: "SECTION 03",
      location: "Location",
      graduation: "Graduation",
      university: "University",
      interests_h3: "Beyond the Code",
      interests_p: "When I'm not building software, I'm usually found exploring these passions.",
      bio_1: "I'm originally from Tanzania and came to the U.S. as a UWC Davis Scholar at the University of Florida. Making that move on my own taught me that \"luck\" mostly comes from showing up every day with curiosity and grit, so I'd rather build the moment than wait for it. Right now I'm also researching how fintechs in Tanzania verify customers and businesses.",
      bio_2: "Outside of the professional grind, I'm a big sports fan. Whether I'm analyzing the strategy of a UFC card, watching the NBA, or competing in NBA2K, I'm drawn to the discipline it takes to win.",
      bio_3: "I'm also a self-proclaimed foodie with a very specific weakness: if there's a ribeye or lobster mac and cheese on the menu, I'm there.",
      seeking: "Open to new-grad SWE, AI engineering and forward deployed roles, plus freelance web work",
      cta: "Get in touch"
    },
    footer: {
      back_to_top: "Back to top",
      source_code: "Source Code"
    }
  },
  sw: {
    nav: {
      home: "Mwanzo",
      projects: "Miradi",
      web: "Tovuti",
      about: "Kuhusu",
      resume: "Wasifu",
      hire: "Tufanye Kazi",
      swe: "Angalia wasifu",
      eng_focus: "PDF"
    },
    hero: {
      role: "Mhandisi wa Programu (AI)",
      intro: "Mhitimu wa Sayansi ya Kompyuta, Chuo Kikuu cha Florida (Desemba 2025). Natengeneza programu zinazotumia AI kwa wateja halisi: naandika mahitaji, nakagua na kupima msimbo, kisha nauzindua. Natafuta nafasi za kazi za uhandisi wa programu na AI.",
      cta: "Wasiliana nami"
    },
    web: {
      title: "Tovuti za Wateja",
      section: "SEHEMU YA 02",
      promo_h3: "Unahitaji tovuti?",
      promo_p: "Kwa jina la jacs.ai, natengeneza tovuti kwa biashara ndogo, taasisi zisizo za kiserikali na wabunifu: zenye kasi, za lugha mbili inapohitajika, na rahisi kwako kusasisha.",
      cta: "Tuanze Sasa",
      subtitle: "Tovuti nilizotengeneza kwa wateja."
    },
    projects: {
      title: "Kazi Zangu",
      section: "SEHEMU YA 01",
      visit: "Tembelea",
      live: "Ipo Hewani",
      view_all: "Ona zote kwenye GitHub",
      private: "Binafsi"
    },
    about: {
      title: "Kuhusu Mimi",
      section: "SEHEMU YA 03",
      location: "Mahali",
      graduation: "Mahafali",
      university: "Chuo Kikuu",
      interests_h3: "Nje ya Kazi",
      interests_p: "Wakati sipo kwenye kompyuta, mara nyingi huwa najishughulisha na mambo haya yanayonipa hamasa.",
      bio_1: "Nimetokea Tanzania na nilikuja Marekani kama mwanafunzi wa ufadhili wa UWC Davis katika Chuo Kikuu cha Florida. Kuhamia ugenini peke yangu kulinifundisha kwamba \"bahati\" mara nyingi hutokana na kujituma kila siku kwa shauku na bidii, kwa hiyo napendelea kutengeneza nafasi kuliko kuisubiri. Kwa sasa pia natafiti jinsi kampuni za fintech Tanzania zinavyothibitisha utambulisho wa wateja na biashara.",
      bio_2: "Nje ya masuala ya kikazi, mimi ni mpenzi mkubwa wa michezo. Iwe ni kuchambua mbinu za UFC, kutazama NBA, au kucheza NBA2K, navutiwa sana na nidhamu inayohitajika ili kushinda.",
      bio_3: "Pia, napenda sana chakula kizuri, hasa kikiwa ni ribeye au lobster mac and cheese.",
      seeking: "Natafuta kazi za uhandisi wa programu na AI, pamoja na kazi za kutengeneza tovuti",
      cta: "Wasiliana nami"
    },
    footer: {
      back_to_top: "Rudi Juu",
      source_code: "Msimbo wa Chanzo"
    }
  }
};

export type Language = 'en' | 'sw';
export type TranslationKeys = typeof translations.en;

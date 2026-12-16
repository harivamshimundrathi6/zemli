export type Lang = 'en' | 'te';

export const translations = {
  en: {
    brandSub: 'Seed-to-Market Platform',
    nav: {
      threeLayer: 'Three-Layer Model',
      farmerModels: 'Farmer Models',
      projectDharitri: 'Project Dharitri',
      seedToMarket: 'Seed-to-Market',
      contact: 'Contact',
      cta: 'Partner With Us',
    },
    hero: {
      badge: 'PROJECT DHARITRI • SEED-TO-MARKET OPERATING PLATFORM',
      title: 'End-to-End Agritech & Market Linkage for Smallholder Farmers.',
      subtitle:
        'Connecting farm infrastructure, smart soil & crop intelligence, quality seeds and bio inputs, and transparent buyback—starting with 50 women farmers in Andhra Pradesh.',
      exploreBtn: 'Explore the Platform',
      dharitriBtn: 'View Project Dharitri',
      stat1Label: 'Women Farmers (Launch)',
      stat2Label: 'Scale Target (Mandals)',
      stat3Label: 'Bilingual Support',
      ecoTitle: 'Seed-to-Market Ecosystem',
      ecoBadge: 'Andhra Pradesh',
      ecoSteps: [
        { tag: '01 • ONBOARD', label: 'Farmer Network' },
        { tag: '02 • EQUIP', label: 'Infrastructure' },
        { tag: '03 • SUPPORT', label: 'Crop Advisory' },
        { tag: '04 • MARKET', label: 'Market Linkage' },
      ],
    },
    dharitri: {
      badge: 'FLAGSHIP FIELD INITIATIVE',
      bilingual: 'Telugu & English Bilingual',
      titleLine1: 'Project Dharitri',
      titleLine2: 'Andhra Pradesh',
      descBefore: 'Rooted in',
      descBold1: 'Agiripalli Mandal, Eluru District, Andhra Pradesh',
      descMid: ', Project Dharitri launches with',
      descMid2: 'women farmers and is architected to scale to',
      descAfter:
        'farmers across multiple mandals and districts with full Telugu & English bilingual workflows.',
      locLabel: 'LOCATION',
      locVal: 'Agiripalli Mandal, Eluru',
      cohortLabel: 'LAUNCH COHORT',
      cohortVal: '50 Women Farmers',
      scaleLabel: 'SCALE READINESS',
      scaleVal: '100+ Farmers & Mandals',
      cards: [
        {
          title: 'Geo-Tagged Farm Profiles',
          desc: 'Digital farm profiles that help connect smallholder plots with tailored agronomy and market opportunities.',
          footerLeft: 'Field Mapping',
          footerRight: 'Active',
        },
        {
          title: 'Smart Crop Advisory',
          desc: 'Early crop stress and disease insights paired with expert agronomist guidance to protect yields.',
          badge: 'Agronomist-Backed Insights',
        },
        {
          title: 'Soil & Field Intelligence',
          desc: 'Modern soil and moisture monitoring designed to support data-driven irrigation and nutrition decisions.',
          badge: 'Pilot-Ready Architecture',
        },
      ],
    },
    threeLayer: {
      eyebrow: 'INTEGRATED OPERATING STACK',
      title: 'The Three-Layer Zemli Model',
      subtitle:
        'A unified farm-level operating architecture combining physical climate-resilient infrastructure, connected field intelligence, and verified agricultural inputs.',
      layers: [
        {
          tag: 'LAYER 1',
          title: 'Farm Infrastructure',
          bullets: [
            'Modular net structure models & protected cultivation',
            'Drip irrigation & water storage / farm pond',
            'Solar motor integration (where applicable)',
            'Installation & ongoing maintenance tracking',
          ],
        },
        {
          tag: 'LAYER 2',
          title: 'Smart Agriculture Technology',
          bullets: [
            'Zemli Soil IoT Box (moisture, temperature, NPK where supported)',
            'AI crop disease prediction (verified by agronomists)',
            'Digital crop monitoring & agronomist guidance',
            'Field employee monitoring & visit logs',
          ],
        },
        {
          tag: 'LAYER 3',
          title: 'Agricultural Inputs & Services',
          bullets: [
            'Quality seeds & verified nursery saplings',
            'Bio fertilizers & bio pesticides',
            'Balanced crop nutrition products',
            'Input distribution & application/usage tracking',
          ],
        },
      ],
    },
    farmerModels: {
      eyebrow: 'FLEXIBLE ONBOARDING & FINANCE',
      title: 'Three Farmer Business Models',
      subtitle:
        'Built to serve independent smallholders, women-led Self-Help Groups under SERP, and institutional Farmer Producer Organizations with tailored registration, finance tracking, and buyback.',
      models: [
        {
          tag: 'MODEL 01',
          title: 'Individual Farmers',
          category: 'Individual Farmer',
          cta: 'Register as Individual Farmer',
          bullets: [
            'Individual farmer & plot registration',
            'Own investment or eligible loan & subsidy tracking',
            'Infrastructure, quality inputs, AI + IoT & agronomist support',
            'Direct harvest grading & buyback linkage',
          ],
        },
        {
          tag: 'MODEL 02 • LAUNCH FOCUS',
          title: 'SHG / SERP Farmers',
          category: 'SHG / SERP Group',
          cta: 'Connect SHG / SERP Group',
          bullets: [
            'SHG & individual member registration',
            'SERP mapping with contribution & subsidy tracking',
            'NBFC / Samunnathi loan tracking',
            'Group or individual harvest & transparent buyback',
          ],
        },
        {
          tag: 'MODEL 03',
          title: 'FPO Farmers',
          category: 'FPO Partner',
          cta: 'Partner as an FPO',
          bullets: [
            'FPO & member farmer mapping',
            'Bulk input orders & institutional infrastructure',
            'Institutional finance & credit tracking',
            'Aggregated production & bulk buyer/market linkage',
          ],
        },
      ],
    },
    journey: {
      eyebrow: 'END-TO-END TRACEABILITY',
      title: 'The Seed-to-Market Journey',
      subtitle:
        'Every season follows a structured, auditable flow from farmer onboarding to verified harvest settlement.',
      steps: [
        {
          step: 'Step 01',
          title: 'Registration & Farm/Crop ID',
          desc: 'Individual, SHG/SERP, or FPO onboarding with GPS parcel tagging and bilingual profile setup.',
        },
        {
          step: 'Step 02',
          title: 'Infrastructure & Inputs',
          desc: 'Shade-net structures, drip irrigation, quality seeds, bio fertilizers, and tracked input distribution.',
        },
        {
          step: 'Step 03',
          title: 'AI, IoT & Agronomist Care',
          desc: 'Soil IoT telemetry (in testing), AI disease advisory, and mandatory agronomist verification in the field.',
        },
        {
          step: 'Step 04',
          title: 'Harvest, Buyback & Farmer Payment',
          desc: 'Batch aggregation, transparent quality grading, market linkage, and timely farmer settlement.',
        },
      ],
      bannerTitle: 'Market & Buyer Channels',
      bannerDescLead: 'Prospective / Target Buyer Channels:',
      bannerDescMid:
        'Zemli Agri Tech is structuring produce aggregation and grading standards to supply institutional and B2B buyers such as',
      bannerDescBold:
        'NinjaCart, BigBasket, Reliance, World Mart, and regional local markets.',
      bannerDescEnd:
        'These represent target market channels and are distinct from confirmed commercial partnerships.',
      bannerBadge: 'Target Channels (Not Confirmed Partnerships)',
    },
    contact: {
      eyebrow: 'CONNECT WITH ZEMLI',
      title: 'Partner, Farmer & Stakeholder Inquiry',
      subtitle:
        'Whether you represent an SHG or FPO in Andhra Pradesh, an NBFC or institutional partner, an agricultural input supplier, or a produce buyer, reach out to our team in Gannavaram.',
      officeLabel: 'REGISTERED OFFICE',
      officeVal:
        'Door No. 1-21/1-1, Gannavaram, Krishna – 521101, Andhra Pradesh, India',
      phoneLabel: 'PHONE',
      emailLabel: 'EMAIL',
      formName: 'Full Name / Organization',
      formNamePh: 'e.g. Padma Kumari / Women SHG',
      formCat: 'Inquiry Category',
      formPhone: 'Phone Number',
      formDistrict: 'District / Mandal (Optional)',
      formDistrictPh: 'e.g. Agiripalli Mandal, Eluru',
      formMsg: 'Message / Partnership Scope',
      formMsgPh:
        'Share your farm acreage, farmer group size, or partnership interest...',
      bilingualNote: 'Bilingual support available in Telugu & English.',
      submit: 'Send Partnership Inquiry',
      submitted: 'Inquiry Sent!',
    },
    footer: {
      company: 'Zemli Agri Tech Private Limited',
      address:
        'Door No. 1-21/1-1, Gannavaram, Krishna – 521101, Andhra Pradesh, India',
      phonePrefix: 'Phone:',
      emailPrefix: 'Email:',
      copyright:
        '© 2026 Zemli Agri Tech Private Limited. Seed-to-Market End-to-End Partner for Smallholder Farmers.',
    },
  },
  te: {
    brandSub: 'విత్తనం నుండి మార్కెట్ వరకు ప్లాట్‌ఫారమ్',
    nav: {
      threeLayer: 'మూడు-దశల మోడల్',
      farmerModels: 'రైతు మోడల్స్',
      projectDharitri: 'ప్రాజెక్ట్ ధరిత్రి',
      seedToMarket: 'సీడ్-టు-మార్కెట్',
      contact: 'సంప్రదించండి',
      cta: 'భాగస్వామి అవ్వండి',
    },
    hero: {
      badge: 'ప్రాజెక్ట్ ధరిత్రి • సీడ్-టు-మార్కెట్ ఆపరేటింగ్ ప్లాట్‌ఫారమ్',
      title: 'చిన్నకారు రైతుల కోసం సమగ్ర అగ్రిటెక్ & మార్కెట్ అనుసంధానం.',
      subtitle:
        'వ్యవసాయ మౌలిక సదుపాయాలు, స్మార్ట్ నేల & పంట సమాచారం, నాణ్యమైన విత్తనాలు, బయో ఇన్‌పుట్స్ మరియు పారదర్శక కొనుగోలు—ఆంధ్రప్రదేశ్‌లో 50 మంది మహిళా రైతులతో ప్రారంభం.',
      exploreBtn: 'ప్లాట్‌ఫారమ్ చూడండి',
      dharitriBtn: 'ప్రాజెక్ట్ ధరిత్రి',
      stat1Label: 'మహిళా రైతులు (ప్రారంభం)',
      stat2Label: 'విస్తరణ లక్ష్యం (మండలాలు)',
      stat3Label: 'ద్విభాషా మద్దతు',
      ecoTitle: 'సీడ్-టు-మార్కెట్ వ్యవస్థ',
      ecoBadge: 'ఆంధ్రప్రదేశ్',
      ecoSteps: [
        { tag: '01 • నమోదు', label: 'రైతు నెట్‌వర్క్' },
        { tag: '02 • సదుపాయాలు', label: 'మౌలిక వసతులు' },
        { tag: '03 • సహాయం', label: 'పంట సలహా' },
        { tag: '04 • మార్కెట్', label: 'మార్కెట్ లింకేజ్' },
      ],
    },
    dharitri: {
      badge: 'ప్రధాన క్షేత్ర స్థాయి కార్యక్రమం',
      bilingual: 'తెలుగు & ఇంగ్లీష్ ద్విభాషా మద్దతు',
      titleLine1: 'ప్రాజెక్ట్ ధరిత్రి',
      titleLine2: 'ఆంధ్రప్రదేశ్',
      descBefore: '',
      descBold1: 'ఆగిరిపల్లి మండలం, ఏలూరు జిల్లా, ఆంధ్రప్రదేశ్',
      descMid: 'లో ప్రారంభమైన ప్రాజెక్ట్ ధరిత్రి',
      descMid2: 'మంది మహిళా రైతులతో మొదలై, తెలుగు & ఇంగ్లీష్ వర్క్‌ఫ్లోలతో పలు మండలాలు మరియు జిల్లాలలో',
      descAfter: 'రైతులకు విస్తరించేలా రూపొందించబడింది.',
      locLabel: 'ప్రాంతం',
      locVal: 'ఆగిరిపల్లి మండలం, ఏలూరు',
      cohortLabel: 'ప్రారంభ బృందం',
      cohortVal: '50 మంది మహిళా రైతులు',
      scaleLabel: 'విస్తరణ సామర్థ్యం',
      scaleVal: '100+ రైతులు & మండలాలు',
      cards: [
        {
          title: 'జియో-ట్యాగ్డ్ ఫార్మ్ ప్రొఫైల్స్',
          desc: 'చిన్నకారు రైతుల భూములను సరైన వ్యవసాయ సలహాలు మరియు మార్కెట్ అవకాశాలతో అనుసంధానించే డిజిటల్ ప్రొఫైల్స్.',
          footerLeft: 'ఫీల్డ్ మ్యాపింగ్',
          footerRight: 'సక్రియం',
        },
        {
          title: 'స్మార్ట్ పంట సలహా',
          desc: 'పంట ఒత్తిడి మరియు వ్యాధులను ముందుగానే గుర్తించి, వ్యవసాయ నిపుణుల మార్గదర్శకత్వంతో దిగుబడిని కాపాడుతుంది.',
          badge: 'నిపుణుల పర్యవేక్షణలో సలహా',
        },
        {
          title: 'నేల & క్షేత్ర సమాచారం',
          desc: 'నీటిపారుదల మరియు పోషక నిర్ణయాలకు తోడ్పడే ఆధునిక నేల మరియు తేమ పర్యవేక్షణ.',
          badge: 'పైలట్-రెడీ ఆర్కిటెక్చర్',
        },
      ],
    },
    threeLayer: {
      eyebrow: 'సమగ్ర ఆపరేటింగ్ విధానం',
      title: 'మూడు-దశల జెమ్లీ మోడల్',
      subtitle:
        'వాతావరణాన్ని తట్టుకునే వ్యవసాయ మౌలిక సదుపాయాలు, స్మార్ట్ ఫీల్డ్ ఇంటెలిజెన్స్ మరియు నాణ్యమైన వ్యవసాయ ఇన్‌పుట్‌లను కలిపే సమగ్ర వ్యవస్థ.',
      layers: [
        {
          tag: 'దశ 1',
          title: 'వ్యవసాయ మౌలిక సదుపాయాలు',
          bullets: [
            'మాడ్యులర్ షేడ్-నెట్ నిర్మాణాలు & రక్షిత సాగు',
            'డ్రిప్ ఇరిగేషన్ & నీటి నిల్వ / ఫార్మ్ పాండ్',
            'సోలార్ మోటార్ అనుసంధానం (అవసరమైన చోట)',
            'ఏర్పాటు & నిరంతర నిర్వహణ పర్యవేక్షణ',
          ],
        },
        {
          tag: 'దశ 2',
          title: 'స్మార్ట్ అగ్రికల్చర్ టెక్నాలజీ',
          bullets: [
            'జెమ్లీ సాయిల్ IoT బాక్స్ (తేమ, ఉష్ణోగ్రత, NPK)',
            'AI పంట వ్యాధి అంచనా (నిపుణుల ధృవీకరణతో)',
            'డిజిటల్ పంట పర్యవేక్షణ & వ్యవసాయ సలహా',
            'క్షేత్ర స్థాయి సిబ్బంది పర్యవేక్షణ & సందర్శనలు',
          ],
        },
        {
          tag: 'దశ 3',
          title: 'వ్యవసాయ ఇన్‌పుట్స్ & సేవలు',
          bullets: [
            'నాణ్యమైన విత్తనాలు & నర్సరీ మొక్కలు',
            'బయో ఎరువులు & బయో పురుగుమందులు',
            'సమతుల్య పంట పోషక ఉత్పత్తులు',
            'ఇన్‌పుట్ పంపిణీ & వినియోగ పర్యవేక్షణ',
          ],
        },
      ],
    },
    farmerModels: {
      eyebrow: 'సులభమైన నమోదు & ఆర్థిక మద్దతు',
      title: 'మూడు రైతు వ్యాపార మోడల్స్',
      subtitle:
        'వ్యక్తిగత చిన్నకారు రైతులు, SERP కింద మహిళా స్వయం సహాయక సంఘాలు (SHG), మరియు రైతు ఉత్పత్తిదారుల సంఘాలకు (FPO) ప్రత్యేక నమోదు, ఆర్థిక ట్రాకింగ్ మరియు కొనుగోలు సేవలు.',
      models: [
        {
          tag: 'మోడల్ 01',
          title: 'వ్యక్తిగత రైతులు',
          category: 'Individual Farmer',
          cta: 'వ్యక్తిగత రైతుగా నమోదు చేసుకోండి',
          bullets: [
            'వ్యక్తిగత రైతు & భూమి నమోదు',
            'స్వీయ పెట్టుబడి లేదా రుణం & సబ్సిడీ ట్రాకింగ్',
            'మౌలిక వసతులు, నాణ్యమైన ఇన్‌పుట్స్, AI + IoT మద్దతు',
            'నేరుగా పంట గ్రేడింగ్ & కొనుగోలు అనుసంధానం',
          ],
        },
        {
          tag: 'మోడల్ 02 • ప్రధాన లక్ష్యం',
          title: 'SHG / SERP రైతులు',
          category: 'SHG / SERP Group',
          cta: 'SHG / SERP గ్రూప్‌ను అనుసంధానించండి',
          bullets: [
            'SHG & వ్యక్తిగత సభ్యుల నమోదు',
            'SERP మ్యాపింగ్, వాటా & సబ్సిడీ ట్రాకింగ్',
            'NBFC / సమున్నతి రుణ ట్రాకింగ్',
            'గ్రూప్ లేదా వ్యక్తిగత పంట & పారదర్శక కొనుగోలు',
          ],
        },
        {
          tag: 'మోడల్ 03',
          title: 'FPO రైతులు',
          category: 'FPO Partner',
          cta: 'FPO భాగస్వామిగా చేరండి',
          bullets: [
            'FPO & సభ్య రైతుల మ్యాపింగ్',
            'బల్క్ ఇన్‌పుట్ ఆర్డర్లు & సంస్థాగత వసతులు',
            'సంస్థాగత ఆర్థిక & క్రెడిట్ ట్రాకింగ్',
            'సమిష్టి ఉత్పత్తి & బల్క్ మార్కెట్ అనుసంధానం',
          ],
        },
      ],
    },
    journey: {
      eyebrow: 'సమగ్ర పారదర్శకత',
      title: 'విత్తనం నుండి మార్కెట్ వరకు ప్రయాణం',
      subtitle:
        'రైతు నమోదు నుండి పంట విక్రయం వరకు ప్రతి సీజన్ ఒక క్రమబద్ధమైన విధానంలో సాగుతుంది.',
      steps: [
        {
          step: 'దశ 01',
          title: 'నమోదు & ఫార్మ్ ప్రొఫైల్',
          desc: 'వ్యక్తిగత, SHG/SERP, లేదా FPO నమోదు, GPS మ్యాపింగ్ మరియు ద్విభాషా ప్రొఫైల్ ఏర్పాటు.',
        },
        {
          step: 'దశ 02',
          title: 'మౌలిక వసతులు & ఇన్‌పుట్స్',
          desc: 'షేడ్-నెట్ నిర్మాణాలు, డ్రిప్ ఇరిగేషన్, నాణ్యమైన విత్తనాలు మరియు బయో ఎరువుల పంపిణీ.',
        },
        {
          step: 'దశ 03',
          title: 'AI, IoT & నిపుణుల సంరక్షణ',
          desc: 'నేల IoT పర్యవేక్షణ, AI వ్యాధి సలహా మరియు క్షేత్ర స్థాయిలో వ్యవసాయ నిపుణుల తనిఖీ.',
        },
        {
          step: 'దశ 04',
          title: 'పంట కోత, కొనుగోలు & చెల్లింపు',
          desc: 'పంట సేకరణ, పారదర్శక నాణ్యత గ్రేడింగ్, మార్కెట్ అనుసంధానం మరియు సకాలంలో చెల్లింపు.',
        },
      ],
      bannerTitle: 'మార్కెట్ & కొనుగోలుదారుల ఛానల్స్',
      bannerDescLead: 'లక్ష్యిత కొనుగోలుదారుల ఛానల్స్:',
      bannerDescMid:
        'జెమ్లీ అగ్రి టెక్ నాణ్యమైన పంట సేకరణ మరియు గ్రేడింగ్ ప్రమాణాలను రూపొందిస్తూ',
      bannerDescBold:
        'NinjaCart, BigBasket, Reliance, World Mart మరియు ప్రాంతీయ మార్కెట్లకు',
      bannerDescEnd:
        'సరఫరా చేయడానికి కృషి చేస్తోంది. ఇవి లక్ష్యిత మార్కెట్ ఛానల్స్ మాత్రమే, ఖరారైన వాణిజ్య భాగస్వామ్యాలు కావు.',
      bannerBadge: 'లక్ష్యిత ఛానల్స్ (ఖరారైన భాగస్వామ్యాలు కావు)',
    },
    contact: {
      eyebrow: 'జెమ్లీతో కలవండి',
      title: 'భాగస్వాములు, రైతులు & సంస్థల విచారణ',
      subtitle:
        'మీరు ఆంధ్రప్రదేశ్‌లోని SHG లేదా FPO, NBFC, వ్యవసాయ ఇన్‌పుట్ సరఫరాదారు లేదా కొనుగోలుదారు అయితే గన్నవరంలోని మా బృందాన్ని సంప్రదించండి.',
      officeLabel: 'నమోదిత కార్యాలయం',
      officeVal:
        'డోర్ నం. 1-21/1-1, గన్నవరం, కృష్ణా – 521101, ఆంధ్రప్రదేశ్, భారతదేశం',
      phoneLabel: 'ఫోన్',
      emailLabel: 'ఇమెయిల్',
      formName: 'పూర్తి పేరు / సంస్థ',
      formNamePh: 'ఉదా. పద్మ కుమారి / మహిళా SHG',
      formCat: 'విచారణ విభాగం',
      formPhone: 'ఫోన్ నంబర్',
      formDistrict: 'జిల్లా / మండలం (ఐచ్ఛికం)',
      formDistrictPh: 'ఉదా. ఆగిరిపల్లి మండలం, ఏలూరు',
      formMsg: 'సందేశం / భాగస్వామ్య వివరాలు',
      formMsgPh: 'మీ వ్యవసాయ విస్తీర్ణం, రైతు బృందం లేదా భాగస్వామ్య ఆసక్తిని తెలియజేయండి...',
      bilingualNote: 'తెలుగు & ఇంగ్లీష్‌లో మద్దతు అందుబాటులో ఉంది.',
      submit: 'విచారణ పంపండి',
      submitted: 'విచారణ పంపబడింది!',
    },
    footer: {
      company: 'జెమ్లీ అగ్రి టెక్ ప్రైవేట్ లిమిటెడ్',
      address:
        'డోర్ నం. 1-21/1-1, గన్నవరం, కృష్ణా – 521101, ఆంధ్రప్రదేశ్, భారతదేశం',
      phonePrefix: 'ఫోన్:',
      emailPrefix: 'ఇమెయిల్:',
      copyright:
        '© 2026 జెమ్లీ అగ్రి టెక్ ప్రైవేట్ లిమిటెడ్. చిన్నకారు రైతులకు సమగ్ర సీడ్-టు-మార్కెట్ భాగస్వామి.',
    },
  },
};

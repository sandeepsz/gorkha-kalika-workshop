import type { Lang } from '@/i18n/utils';

export type ServiceIcon = 'wrench' | 'scooter' | 'oil' | 'engine' | 'paint' | 'parts';

type Localized = {
  name: string;
  short: string;
  metaTitle: string; // ≤ 60 chars
  metaDesc: string; // ≤ 155 chars
  h1: string;
  intro: string;
  includes: string[];
  priceNote: string;
  duration: string;
  why: string[];
  faqs: { q: string; a: string }[];
};

export type Service = {
  slug: string;
  icon: ServiceIcon;
  /** schema.org serviceType */
  serviceType: string;
  priceFrom: number; // NPR
  en: Localized;
  ne: Localized;
};

export const services: Service[] = [
  {
    slug: 'bike-repair-pokhara',
    icon: 'wrench',
    serviceType: 'Motorcycle repair',
    priceFrom: 500,
    en: {
      name: 'Motorcycle Repair',
      short: 'Breakdowns, electrical faults, brakes, clutch and suspension — diagnosed and fixed the same day where possible.',
      metaTitle: 'Bike Repair Pokhara | Gorkha Kalika Workshop',
      metaDesc: 'Expert motorcycle repair in Nayabazar, Pokhara: brakes, clutch, electricals, suspension. Honda, Bajaj, Pulsar, TVS, Yamaha, Royal Enfield. Call now.',
      h1: 'Motorcycle Repair in Pokhara',
      intro: 'From a bike that will not start to a strange noise from the chain, our mechanics find the real cause first and only then repair it. We explain the problem, quote the price, and fix it with genuine or high-quality parts.',
      includes: ['Starting and electrical problems (battery, wiring, self-start, lights)', 'Brake pads, discs, drum brakes and brake fluid', 'Clutch plates, cable and gearbox issues', 'Chain, sprocket and wheel bearing replacement', 'Front fork oil seals and rear suspension', 'Carburettor and fuel-injection cleaning and tuning'],
      priceNote: 'Inspection is free with any repair. Labour usually starts from NPR 500; parts are charged separately at fair market price.',
      duration: 'Most repairs: 1–4 hours. Bigger jobs: same or next day.',
      why: ['Problem explained before work starts', 'Old parts returned to you on request', 'Test ride after every repair'],
      faqs: [
        { q: 'How much does bike repair cost in Pokhara?', a: 'Small repairs at Gorkha Kalika Workshop start from about NPR 500 in labour. We always inspect first and tell you the full price, including parts, before starting.' },
        { q: 'Can you repair my bike on the same day?', a: 'Yes, most motorcycle repairs are finished the same day. If a part has to be ordered, we tell you the exact time it will take.' },
      ],
    },
    ne: {
      name: 'मोटरसाइकल मर्मत',
      short: 'बिग्रिएको बाइक, बिजुलीको समस्या, ब्रेक, क्लच र सस्पेन्सन — सम्भव भएसम्म सोही दिन जाँचेर बनाइदिन्छौँ।',
      metaTitle: 'पोखरा बाइक मर्मत | गोरखा कालिका वर्कसप',
      metaDesc: 'नयाँबजार, पोखरामा भरपर्दो बाइक मर्मत: ब्रेक, क्लच, बिजुली, सस्पेन्सन। होन्डा, बजाज, पल्सर, टिभिएस, यामाहा, रोयल इन्फिल्ड। अहिले फोन गर्नुहोस्।',
      h1: 'पोखरामा मोटरसाइकल मर्मत',
      intro: 'बाइक स्टार्ट नहुने होस् वा चेनबाट अनौठो आवाज आउने, हाम्रा मिस्त्रीले पहिले असली कारण पत्ता लगाउँछन्, अनि मात्र काम सुरु गर्छन्। समस्या के हो, खर्च कति लाग्छ — सबै पहिल्यै भनिन्छ।',
      includes: ['स्टार्ट र बिजुलीसम्बन्धी समस्या (ब्याट्री, वायरिङ, सेल्फ, बत्ती)', 'ब्रेक प्याड, डिस्क, ड्रम ब्रेक र ब्रेक आयल', 'क्लच प्लेट, केबल र गियरबक्सको समस्या', 'चेन, स्प्रोकेट र चक्काको बियरिङ फेर्ने', 'अगाडिको फोर्क आयल सिल र पछाडिको सस्पेन्सन', 'कार्बुरेटर र फ्युल–इन्जेक्सन सफा र ट्युनिङ'],
      priceNote: 'मर्मत गराउँदा जाँच निःशुल्क। ज्याला सामान्यतया रु. ५०० बाट सुरु; पार्टपुर्जाको मूल्य छुट्टै, उचित बजार दरमा।',
      duration: 'धेरैजसो मर्मत: १–४ घण्टा। ठूलो काम: सोही दिन वा भोलिपल्ट।',
      why: ['काम सुरु गर्नुअघि समस्या बुझाइन्छ', 'चाहनुभयो भने पुरानो पार्टस फिर्ता', 'हरेक मर्मतपछि टेस्ट राइड'],
      faqs: [
        { q: 'पोखरामा बाइक मर्मत गर्न कति खर्च लाग्छ?', a: 'गोरखा कालिका वर्कसपमा सानो मर्मतको ज्याला करिब रु. ५०० बाट सुरु हुन्छ। काम सुरु गर्नुअघि पार्टससहित पूरा खर्च भनिन्छ।' },
        { q: 'सोही दिन बाइक बनिन्छ?', a: 'हो, धेरैजसो मर्मत सोही दिन सकिन्छ। पार्टस मगाउनुपर्ने भए कति समय लाग्छ भनेर पहिल्यै जानकारी दिन्छौँ।' },
      ],
    },
  },
  {
    slug: 'scooter-servicing-pokhara',
    icon: 'scooter',
    serviceType: 'Scooter repair and servicing',
    priceFrom: 700,
    en: {
      name: 'Scooter Repair & Servicing',
      short: 'Servicing and repair for Activa, Dio, Jupiter, Ntorq, Ray ZR, Access, Pleasure and more.',
      metaTitle: 'Scooter Servicing Pokhara | Gorkha Kalika',
      metaDesc: 'Scooter servicing and repair in Pokhara: CVT belt, rollers, brakes, battery, self-start. Activa, Dio, Ntorq, Jupiter, Access, Ray ZR. Book on WhatsApp.',
      h1: 'Scooter Servicing & Repair in Pokhara',
      intro: 'Scooters work hard on Pokhara\'s hills and city traffic. We service the CVT (belt, rollers, clutch), brakes and electricals so your scooter stays smooth, quiet and fuel-efficient.',
      includes: ['Full servicing: engine oil, gear oil, air filter, spark plug', 'CVT cleaning, drive belt and roller replacement', 'Brake shoes, disc pads and brake adjustment', 'Battery check, self-start and charging system', 'Tyre, tube and wheel bearing replacement', 'Body panel fitting and minor scratch repair'],
      priceNote: 'Scooter general servicing usually NPR 700–1,200 plus oil and parts.',
      duration: 'General servicing: about 1–2 hours.',
      why: ['Experienced with all popular scooter brands', 'Genuine oil and filters', 'Free check of tyre pressure and lights'],
      faqs: [
        { q: 'How much is scooter servicing in Pokhara?', a: 'General scooter servicing at our Nayabazar workshop usually costs NPR 700–1,200, plus engine oil and any parts that need replacing.' },
        { q: 'Which scooters do you service?', a: 'We service Honda Activa and Dio, TVS Jupiter and Ntorq, Yamaha Ray ZR and Fascino, Suzuki Access, Hero Pleasure and Maestro, and most other scooters sold in Nepal.' },
      ],
    },
    ne: {
      name: 'स्कुटर मर्मत र सर्भिसिङ',
      short: 'एक्टिभा, डियो, जुपिटर, एनटर्क, रे जेडआर, एक्सेस, प्लेजर लगायत सबै स्कुटरको सर्भिसिङ र मर्मत।',
      metaTitle: 'पोखरामा स्कुटर सर्भिसिङ | गोरखा कालिका',
      metaDesc: 'पोखरामा स्कुटर सर्भिसिङ र मर्मत: CVT बेल्ट, रोलर, ब्रेक, ब्याट्री, सेल्फ। एक्टिभा, डियो, एनटर्क, जुपिटर, एक्सेस। ह्वाट्सएपबाट बुक गर्नुहोस्।',
      h1: 'पोखरामा स्कुटर सर्भिसिङ र मर्मत',
      intro: 'पोखराका उकाली–ओराली र सहरको ट्राफिकमा स्कुटरले धेरै मेहनत गर्छ। CVT (बेल्ट, रोलर, क्लच), ब्रेक र बिजुली राम्रोसँग सर्भिस गरेर तपाईंको स्कुटर स्मूथ, शान्त र कम तेल खाने बनाउँछौँ।',
      includes: ['फुल सर्भिसिङ: इन्जिन आयल, गियर आयल, एयर फिल्टर, प्लग', 'CVT सफा, बेल्ट र रोलर फेर्ने', 'ब्रेक सु, डिस्क प्याड र ब्रेक मिलाउने', 'ब्याट्री जाँच, सेल्फ र चार्जिङ सिस्टम', 'टायर, ट्युब र बियरिङ फेर्ने', 'बडी प्यानल फिटिङ र सानातिना कोरिएको मर्मत'],
      priceNote: 'स्कुटर साधारण सर्भिसिङ सामान्यतया रु. ७००–१,२००, आयल र पार्टस छुट्टै।',
      duration: 'साधारण सर्भिसिङ: करिब १–२ घण्टा।',
      why: ['सबै चर्चित स्कुटर ब्रान्डको अनुभव', 'सक्कली आयल र फिल्टर', 'टायरको हावा र बत्ती निःशुल्क जाँच'],
      faqs: [
        { q: 'पोखरामा स्कुटर सर्भिसिङ कति पर्छ?', a: 'नयाँबजारस्थित हाम्रो वर्कसपमा स्कुटर साधारण सर्भिसिङ सामान्यतया रु. ७००–१,२०० पर्छ। इन्जिन आयल र फेर्नुपर्ने पार्टसको मूल्य छुट्टै लाग्छ।' },
        { q: 'कुन–कुन स्कुटर सर्भिस गर्नुहुन्छ?', a: 'होन्डा एक्टिभा र डियो, टिभिएस जुपिटर र एनटर्क, यामाहा रे जेडआर र फसिनो, सुजुकी एक्सेस, हिरो प्लेजर र मेस्ट्रो लगायत नेपालमा बिक्ने प्रायः सबै स्कुटर।' },
      ],
    },
  },
  {
    slug: 'bike-servicing-pokhara',
    icon: 'oil',
    serviceType: 'Motorcycle general servicing',
    priceFrom: 800,
    en: {
      name: 'General Servicing',
      short: 'Oil change, chain lube, brake and clutch adjustment, filter cleaning and a full safety check.',
      metaTitle: 'Bike Servicing Near Me Pokhara | Gorkha Kalika',
      metaDesc: 'Regular bike servicing in Nayabazar, Pokhara from NPR 800: oil change, chain, brakes, air filter and 20-point safety check. Open Sun–Fri, 7AM–7PM.',
      h1: 'Bike General Servicing in Pokhara',
      intro: 'Regular servicing every 2,000–3,000 km keeps your engine healthy, saves fuel and prevents big repair bills. Our 20-point service covers everything your bike needs.',
      includes: ['Engine oil change (mineral, semi or full synthetic)', 'Air filter cleaning or replacement', 'Spark plug check and cleaning', 'Chain cleaning, lubrication and tension adjustment', 'Brake and clutch adjustment', 'Battery, lights, horn and indicator check', 'Bike wash included'],
      priceNote: 'Motorcycle servicing usually NPR 800–1,500 plus engine oil. 350cc+ bikes may cost a little more.',
      duration: 'About 1.5–2.5 hours including wash.',
      why: ['20-point checklist on every bike', 'You choose the oil grade', 'Wash included'],
      faqs: [
        { q: 'How much does bike servicing cost in Pokhara?', a: 'General motorcycle servicing at Gorkha Kalika Workshop usually costs NPR 800–1,500 plus engine oil. Bigger bikes like Royal Enfield may cost slightly more.' },
        { q: 'How often should I service my bike?', a: 'Every 2,000–3,000 km or every 3 months, whichever comes first. Riding in dust or rain on Pokhara roads may need more frequent oil changes.' },
      ],
    },
    ne: {
      name: 'साधारण सर्भिसिङ',
      short: 'आयल फेर्ने, चेन लुब्रिकेसन, ब्रेक–क्लच मिलाउने, फिल्टर सफा र पूरा सुरक्षा जाँच।',
      metaTitle: 'पोखरामा बाइक सर्भिसिङ | गोरखा कालिका वर्कसप',
      metaDesc: 'नयाँबजार, पोखरामा रु. ८०० देखि बाइक सर्भिसिङ: आयल, चेन, ब्रेक, एयर फिल्टर र २० बुँदे सुरक्षा जाँच। आइत–शुक्र बिहान ७ देखि बेलुका ७ सम्म।',
      h1: 'पोखरामा बाइकको साधारण सर्भिसिङ',
      intro: 'हरेक २,०००–३,००० किलोमिटरमा सर्भिसिङ गराउँदा इन्जिन स्वस्थ रहन्छ, तेल बचत हुन्छ र ठूलो खर्च टर्छ। हाम्रो २० बुँदे सर्भिसमा बाइकलाई चाहिने सबै कुरा पर्छ।',
      includes: ['इन्जिन आयल फेर्ने (मिनरल, सेमी वा फुल सिन्थेटिक)', 'एयर फिल्टर सफा वा फेर्ने', 'स्पार्क प्लग जाँच र सफा', 'चेन सफा, ग्रिज र टाइट मिलाउने', 'ब्रेक र क्लच मिलाउने', 'ब्याट्री, बत्ती, हर्न र इन्डिकेटर जाँच', 'बाइक धुने सेवा समावेश'],
      priceNote: 'मोटरसाइकल सर्भिसिङ सामान्यतया रु. ८००–१,५००, इन्जिन आयल छुट्टै। ३५० सीसीभन्दा ठूला बाइकमा अलि बढी लाग्न सक्छ।',
      duration: 'धुनेसहित करिब १.५–२.५ घण्टा।',
      why: ['हरेक बाइकमा २० बुँदे जाँच', 'आयलको ग्रेड तपाईं आफैं छान्नुहोस्', 'धुने सेवा समावेश'],
      faqs: [
        { q: 'पोखरामा बाइक सर्भिसिङ गर्न कति पर्छ?', a: 'गोरखा कालिका वर्कसपमा मोटरसाइकल साधारण सर्भिसिङ सामान्यतया रु. ८००–१,५०० र इन्जिन आयलको मूल्य पर्छ। रोयल इन्फिल्डजस्ता ठूला बाइकमा अलि बढी लाग्न सक्छ।' },
        { q: 'बाइक कति–कति समयमा सर्भिसिङ गराउनुपर्छ?', a: 'हरेक २,०००–३,००० किलोमिटर वा ३ महिनामा, जुन पहिले आउँछ। धुलो वा पानीमा धेरै चलाउनुहुन्छ भने आयल अलि छिटो फेर्नुपर्छ।' },
      ],
    },
  },
  {
    slug: 'engine-overhaul',
    icon: 'engine',
    serviceType: 'Motorcycle engine overhaul',
    priceFrom: 8000,
    en: {
      name: 'Engine Overhaul',
      short: 'Low pickup, white smoke or oil burning? Complete engine rebuild with piston, rings, valves and gaskets.',
      metaTitle: 'Engine Overhaul Pokhara | Bike & Scooter',
      metaDesc: 'Complete motorcycle and scooter engine overhaul in Pokhara: piston, rings, valves, bearings, gaskets. Pulsar, Royal Enfield, Honda, Yamaha. Free check.',
      h1: 'Motorcycle Engine Overhaul in Pokhara',
      intro: 'If your bike burns oil, makes white smoke, knocks or has lost its pickup, the engine may need an overhaul. We open the engine, measure every part, and replace only what is worn — then run it in properly.',
      includes: ['Full engine strip-down and inspection', 'Piston, piston rings and cylinder boring/honing', 'Valve grinding, valve seals and timing chain', 'Crankshaft and bearing replacement', 'New gasket kit and oil seals', 'Run-in and test ride after rebuild'],
      priceNote: 'Overhaul typically NPR 8,000–25,000 depending on engine size and parts needed. Written estimate after inspection.',
      duration: 'Usually 2–4 working days.',
      why: ['Every part measured, not guessed', 'Genuine and OEM-grade piston kits', 'Run-in guidance after delivery'],
      faqs: [
        { q: 'How much does an engine overhaul cost in Pokhara?', a: 'An engine overhaul at Gorkha Kalika Workshop typically costs NPR 8,000–25,000 depending on the bike and which parts are worn. We give a written estimate after inspection.' },
        { q: 'How do I know if my bike needs an engine overhaul?', a: 'Common signs are white or blue smoke, high engine-oil consumption, knocking sounds, hard starting and a clear loss of power or pickup.' },
      ],
    },
    ne: {
      name: 'इन्जिन ओभरहल',
      short: 'पिकअप कम, सेतो धुवाँ वा आयल खाने? पिस्टन, रिङ, भल्भ र ग्याँस्केटसहित पूरा इन्जिन ओभरहल।',
      metaTitle: 'पोखरामा इन्जिन ओभरहल | बाइक र स्कुटर',
      metaDesc: 'पोखरामा बाइक र स्कुटरको पूरा इन्जिन ओभरहल: पिस्टन, रिङ, भल्भ, बियरिङ, ग्याँस्केट। पल्सर, रोयल इन्फिल्ड, होन्डा, यामाहा। निःशुल्क जाँच।',
      h1: 'पोखरामा मोटरसाइकल इन्जिन ओभरहल',
      intro: 'बाइकले आयल खान्छ, सेतो धुवाँ फाल्छ, ठकठक आवाज आउँछ वा पिकअप हराएको छ भने इन्जिन ओभरहल चाहिन सक्छ। हामी इन्जिन खोलेर हरेक पार्ट नाप्छौँ, खिइएको मात्र फेर्छौँ, अनि राम्ररी रन–इन गरेर दिन्छौँ।',
      includes: ['इन्जिन पूरै खोलेर जाँच', 'पिस्टन, रिङ र सिलिन्डर बोरिङ/होनिङ', 'भल्भ ग्राइन्डिङ, भल्भ सिल र टाइमिङ चेन', 'क्र्याङ्कसाफ्ट र बियरिङ फेर्ने', 'नयाँ ग्याँस्केट किट र आयल सिल', 'ओभरहलपछि रन–इन र टेस्ट राइड'],
      priceNote: 'इन्जिनको साइज र पार्टस अनुसार सामान्यतया रु. ८,०००–२५,०००। जाँचपछि लिखित अनुमान दिइन्छ।',
      duration: 'सामान्यतया २–४ कार्य दिन।',
      why: ['अड्कलले होइन, हरेक पार्ट नापेर', 'सक्कली र OEM स्तरका पिस्टन किट', 'डेलिभरीपछि रन–इन सल्लाह'],
      faqs: [
        { q: 'पोखरामा इन्जिन ओभरहल गर्न कति खर्च लाग्छ?', a: 'गोरखा कालिका वर्कसपमा बाइक र खिइएका पार्टस अनुसार इन्जिन ओभरहल सामान्यतया रु. ८,०००–२५,००० पर्छ। जाँचपछि लिखित अनुमान दिन्छौँ।' },
        { q: 'बाइकलाई इन्जिन ओभरहल चाहिएको कसरी थाहा पाउने?', a: 'सेतो वा नीलो धुवाँ, धेरै इन्जिन आयल खाने, ठकठक आवाज, स्टार्ट हुन गाह्रो र पिकअप स्पष्ट रूपमा घट्नु यसका मुख्य संकेत हुन्।' },
      ],
    },
  },
  {
    slug: 'denting-painting-pokhara',
    icon: 'paint',
    serviceType: 'Motorcycle denting and painting',
    priceFrom: 3000,
    en: {
      name: 'Denting & Painting',
      short: 'Dent removal, tank and panel repair, full repaint and custom colours with a showroom finish.',
      metaTitle: 'Bike Denting & Painting Pokhara | Gorkha Kalika',
      metaDesc: 'Motorcycle and scooter denting, scratch repair and full body painting in Pokhara. Tank, mudguard and panel repaint, custom colours. Get a quick quote.',
      h1: 'Bike Denting & Painting in Pokhara',
      intro: 'Accident damage, rusted tank or faded paint — we straighten, fill and repaint your bike or scooter with automotive-grade paint and clear coat for a long-lasting shine.',
      includes: ['Dent removal on tank, mudguards and side panels', 'Scratch and crack repair on plastic body parts', 'Single-panel colour matching', 'Full body repaint and custom colours', 'Rust treatment and anti-rust coating', 'Polishing and clear coat'],
      priceNote: 'Single panel from about NPR 3,000; full repaint usually NPR 12,000–25,000.',
      duration: 'Panel work 1–2 days; full repaint 4–6 days.',
      why: ['Automotive-grade 2K paint', 'Accurate colour matching', 'Dust-controlled painting area'],
      faqs: [
        { q: 'How much does it cost to repaint a bike in Pokhara?', a: 'Painting a single panel starts from about NPR 3,000. A full motorcycle repaint usually costs NPR 12,000–25,000 depending on colour and damage.' },
        { q: 'Can you match my bike\'s original colour?', a: 'Yes. We match the original factory colour so the repaired panel blends with the rest of your bike.' },
      ],
    },
    ne: {
      name: 'डेन्टिङ र पेन्टिङ',
      short: 'डेन्ट निकाल्ने, ट्याङ्की र प्यानल मर्मत, पूरै रङ र मन परेको कस्टम कलर — सोरुमजस्तै चमक।',
      metaTitle: 'पोखरामा बाइक डेन्टिङ पेन्टिङ | गोरखा कालिका',
      metaDesc: 'पोखरामा बाइक र स्कुटरको डेन्टिङ, कोरिएको मर्मत र पूरा बडी पेन्टिङ। ट्याङ्की, मडगार्ड, प्यानल र कस्टम कलर। छिटो मूल्य थाहा पाउनुहोस्।',
      h1: 'पोखरामा बाइक डेन्टिङ र पेन्टिङ',
      intro: 'दुर्घटनाले बिग्रिएको, खिया लागेको ट्याङ्की वा फिक्का रङ — हामी सिधा पारेर, फिलर लगाएर अटोमोटिभ स्तरको रङ र क्लियर कोटले लामो समयसम्म टिक्ने चमक दिन्छौँ।',
      includes: ['ट्याङ्की, मडगार्ड र साइड प्यानलको डेन्ट निकाल्ने', 'प्लास्टिक बडीको कोरिएको र चर्किएको मर्मत', 'एउटै प्यानलको रङ मिलाउने', 'पूरा बडी रङ र कस्टम कलर', 'खिया हटाउने र एन्टी–रस्ट कोटिङ', 'पालिस र क्लियर कोट'],
      priceNote: 'एउटा प्यानल करिब रु. ३,००० बाट; पूरै रङ सामान्यतया रु. १२,०००–२५,०००।',
      duration: 'प्यानल काम १–२ दिन; पूरै रङ ४–६ दिन।',
      why: ['अटोमोटिभ स्तरको 2K रङ', 'ठ्याक्कै मिल्ने रङ', 'धुलो नियन्त्रित पेन्टिङ कक्ष'],
      faqs: [
        { q: 'पोखरामा बाइक रङ लगाउन कति पर्छ?', a: 'एउटा प्यानल रङ लगाउन करिब रु. ३,००० बाट सुरु हुन्छ। पूरै मोटरसाइकल रङ लगाउन रङ र क्षति अनुसार सामान्यतया रु. १२,०००–२५,००० पर्छ।' },
        { q: 'बाइकको सक्कली रङ मिलाउन सकिन्छ?', a: 'सकिन्छ। कम्पनीकै रङ मिलाउँछौँ, जसले गर्दा मर्मत गरेको प्यानल बाँकी बाइकसँग मिल्छ।' },
      ],
    },
  },
  {
    slug: 'parts-replacement-pokhara',
    icon: 'parts',
    serviceType: 'Motorcycle parts replacement',
    priceFrom: 300,
    en: {
      name: 'Parts Replacement',
      short: 'Genuine and quality aftermarket parts — tyres, batteries, chain kits, brake pads, clutch, lights and more.',
      metaTitle: 'Bike Parts Replacement Pokhara | Gorkha Kalika',
      metaDesc: 'Genuine bike and scooter parts fitted in Pokhara: tyres, batteries, chain sprocket kits, brake pads, clutch plates, lights. Fair prices, fast fitting.',
      h1: 'Bike & Scooter Parts Replacement in Pokhara',
      intro: 'We stock common parts for popular bikes and scooters and can source the rest quickly. You choose genuine or quality aftermarket — we fit it right and explain the difference in price and life.',
      includes: ['Tyres and tubes (tubeless and tube-type)', 'Batteries with warranty', 'Chain-sprocket kits', 'Brake pads, shoes and discs', 'Clutch plates and cables', 'Headlights, indicators, mirrors and LED upgrades'],
      priceNote: 'Parts at fair market price; fitting from about NPR 300.',
      duration: 'Most parts fitted in under an hour.',
      why: ['Genuine and OEM options', 'Warranty on batteries and tyres', 'Honest advice, no unnecessary parts'],
      faqs: [
        { q: 'Do you use genuine parts?', a: 'Yes. We offer genuine company parts and good-quality aftermarket options, and we explain the price and lifespan difference so you can choose.' },
        { q: 'Can I bring my own parts?', a: 'Yes, you can bring your own parts and we will fit them for a labour charge. We will tell you honestly if a part looks fake or unsuitable.' },
      ],
    },
    ne: {
      name: 'पार्टपुर्जा फेर्ने',
      short: 'सक्कली र राम्रो गुणस्तरका पार्टस — टायर, ब्याट्री, चेन किट, ब्रेक प्याड, क्लच, बत्ती लगायत।',
      metaTitle: 'पोखरामा बाइक पार्टस फेर्ने | गोरखा कालिका',
      metaDesc: 'पोखरामा बाइक र स्कुटरका सक्कली पार्टस जडान: टायर, ब्याट्री, चेन–स्प्रोकेट, ब्रेक प्याड, क्लच प्लेट, ऐना, बत्ती। उचित मूल्य, छिटो फिटिङ।',
      h1: 'पोखरामा बाइक र स्कुटरका पार्टपुर्जा फेर्ने',
      intro: 'चर्चित बाइक र स्कुटरका धेरैजसो पार्टस हामीसँग स्टकमा हुन्छन्, नभएका छिट्टै मगाउँछौँ। सक्कली वा राम्रो आफ्टरमार्केट — तपाईं छान्नुहोस्, मूल्य र टिकाउमा के फरक छ हामी बुझाउँछौँ।',
      includes: ['टायर र ट्युब (ट्युबलेस र ट्युब भएका)', 'वारेन्टीसहितका ब्याट्री', 'चेन–स्प्रोकेट किट', 'ब्रेक प्याड, सु र डिस्क', 'क्लच प्लेट र केबल', 'हेडलाइट, इन्डिकेटर, ऐना र LED अपग्रेड'],
      priceNote: 'पार्टस उचित बजार मूल्यमा; फिटिङ करिब रु. ३०० बाट।',
      duration: 'धेरैजसो पार्टस एक घण्टाभित्र जडान।',
      why: ['सक्कली र OEM विकल्प', 'ब्याट्री र टायरमा वारेन्टी', 'अनावश्यक पार्टस नफेर्ने इमानदार सल्लाह'],
      faqs: [
        { q: 'सक्कली पार्टस प्रयोग गर्नुहुन्छ?', a: 'हो। कम्पनीकै सक्कली पार्टस र राम्रो गुणस्तरका आफ्टरमार्केट विकल्प दुवै छन्। मूल्य र टिकाउको फरक बुझाएर तपाईंलाई नै छान्न दिन्छौँ।' },
        { q: 'आफ्नै पार्टस ल्याउन मिल्छ?', a: 'मिल्छ। आफ्नै पार्टस ल्याउनुभयो भने ज्याला लिएर जडान गरिदिन्छौँ। पार्टस नक्कली वा नमिल्ने देखियो भने इमानदारीपूर्वक भन्छौँ।' },
      ],
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const svc = (s: Service, lang: Lang) => s[lang];

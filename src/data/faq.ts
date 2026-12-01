import { SITE } from '@/config/site';
import { toNeDigits, type Lang } from '@/i18n/utils';

type QA = { q: string; a: string };

const raw: Record<Lang, QA[]> = {
  en: [
    { q: 'How much does bike servicing cost in Pokhara?', a: 'At Gorkha Kalika Workshop in Nayabazar, Pokhara, general motorcycle servicing usually costs NPR 800–1,500 plus engine oil, and scooter servicing usually costs NPR 700–1,200 plus oil. We tell you the full price before we start.' },
    { q: 'Do you buy used bikes?', a: 'Yes. We buy used motorcycles and scooters in any condition in Pokhara. Send the model, year, kilometres and photos on WhatsApp ({WA}) or use the Sell Your Bike page, and we will give you a fair offer, usually the same day.' },
    { q: 'Which brands do you repair?', a: 'We repair and service Honda, Bajaj (including Pulsar), TVS, Yamaha, Hero, Royal Enfield (Bullet, Classic, Hunter) and Suzuki motorcycles and scooters.' },
    { q: 'Do you sell recondition (second-hand) bikes?', a: 'Yes. We sell inspected recondition bikes and scooters with clear papers (bluebook). Every bike is checked, serviced and test-ridden before sale. See the current list on our Recondition Bikes page.' },
    { q: 'Where is Gorkha Kalika Workshop located?', a: 'We are in Nayabazar, Pokhara (Kaski, Gandaki Province), about 300 metres above Prithvi Chowk, opposite CIT. Use the Directions button for Google Maps navigation.' },
    { q: 'What are your opening hours?', a: 'We are open Sunday to Friday from 7:00 AM to 7:00 PM. Saturday is closed.' },
    { q: 'Can I book a service in advance?', a: 'Yes. Tap "Book a Service" on our website, enter your name, bike model and problem, and WhatsApp opens with the message ready. You can also call {PHONE}.' },
    { q: 'How long does a normal bike service take?', a: 'A general service takes about 1.5–2.5 hours including a wash. Most small repairs are done the same day; engine overhauls take 2–4 working days.' },
    { q: 'Do you give a warranty on repairs?', a: 'Yes. We give a workmanship warranty on repairs and engine overhauls, and genuine batteries and tyres carry the manufacturer\'s warranty. Ask us about the exact period for your job.' },
    { q: 'Do you help with bluebook (ownership) transfer when I buy a bike?', a: 'Yes. When you buy a recondition bike from us we guide you through the ownership (naamsari) transfer process at the transport office in Pokhara.' },
    { q: 'Can you do denting and painting on scooters?', a: 'Yes. We repair cracked and scratched scooter body panels and repaint single panels or the full body with colour matching.' },
    { q: 'What payment methods do you accept?', a: 'We accept cash, bank transfer and popular mobile wallets such as eSewa, Khalti and Fonepay QR.' },
  ],
  ne: [
    { q: 'पोखरामा बाइक सर्भिसिङ गर्न कति खर्च लाग्छ?', a: 'नयाँबजार, पोखरास्थित गोरखा कालिका वर्कसपमा मोटरसाइकलको साधारण सर्भिसिङ सामान्यतया रु. ८००–१,५०० र इन्जिन आयल, स्कुटर सर्भिसिङ रु. ७००–१,२०० र आयलको मूल्य पर्छ। काम सुरु गर्नुअघि पूरा खर्च भनिन्छ।' },
    { q: 'पुरानो बाइक किन्नुहुन्छ?', a: 'हो। पोखरामा जुनसुकै अवस्थाको पुरानो मोटरसाइकल र स्कुटर किन्छौँ। मोडल, साल, किलोमिटर र फोटो ह्वाट्सएप ({WA}) मा पठाउनुहोस् वा "बाइक बेच्नुहोस्" पेज प्रयोग गर्नुहोस् — प्रायः सोही दिन उचित मूल्य भन्छौँ।' },
    { q: 'कुन–कुन ब्रान्डका बाइक बनाउनुहुन्छ?', a: 'होन्डा, बजाज (पल्सरसहित), टिभिएस, यामाहा, हिरो, रोयल इन्फिल्ड (बुलेट, क्लासिक, हन्टर) र सुजुकीका मोटरसाइकल तथा स्कुटर मर्मत र सर्भिस गर्छौँ।' },
    { q: 'रिकन्डिसन (सेकेन्ड ह्यान्ड) बाइक बेच्नुहुन्छ?', a: 'हो। ब्लुबुकसहित कागजपत्र प्रस्ट भएका, जाँच गरिएका रिकन्डिसन बाइक र स्कुटर बेच्छौँ। बिक्रीअघि हरेक बाइक जाँच, सर्भिस र टेस्ट राइड गरिन्छ। हालका बाइक "रिकन्डिसन बाइक" पेजमा हेर्नुहोस्।' },
    { q: 'गोरखा कालिका वर्कसप कहाँ छ?', a: 'हामी नयाँबजार, पोखरा (कास्की, गण्डकी प्रदेश) मा, पृथ्वीचोकभन्दा करिब ३०० मिटर माथि, CIT को अगाडि छौँ। गुगल म्यापबाट आउन "बाटो" बटन थिच्नुहोस्।' },
    { q: 'वर्कसप कति बजे खुल्छ?', a: 'आइतबारदेखि शुक्रबारसम्म बिहान ७ बजेदेखि बेलुका ७ बजेसम्म खुल्छ। शनिबार बिदा।' },
    { q: 'पहिल्यै सर्भिसिङ बुक गर्न मिल्छ?', a: 'मिल्छ। वेबसाइटमा "सर्भिसिङ बुक गर्नुहोस्" थिच्नुहोस्, नाम, बाइकको मोडल र समस्या लेख्नुहोस् — सन्देश तयार भएर ह्वाट्सएप खुल्छ। {PHONE} मा फोन पनि गर्न सक्नुहुन्छ।' },
    { q: 'साधारण सर्भिसिङमा कति समय लाग्छ?', a: 'धुनेसहित साधारण सर्भिसिङमा करिब १.५–२.५ घण्टा लाग्छ। धेरैजसो सानो मर्मत सोही दिन सकिन्छ; इन्जिन ओभरहलमा २–४ कार्य दिन लाग्छ।' },
    { q: 'मर्मतमा वारेन्टी दिनुहुन्छ?', a: 'दिन्छौँ। मर्मत र इन्जिन ओभरहलमा कामको वारेन्टी हुन्छ, सक्कली ब्याट्री र टायरमा कम्पनीकै वारेन्टी लाग्छ। तपाईंको कामको ठ्याक्कै अवधि सोध्नुहोस्।' },
    { q: 'बाइक किन्दा नामसारीमा सहयोग गर्नुहुन्छ?', a: 'गर्छौँ। हामीबाट रिकन्डिसन बाइक किन्दा पोखराको यातायात कार्यालयमा नामसारी गर्ने प्रक्रियामा मार्गदर्शन गर्छौँ।' },
    { q: 'स्कुटरमा डेन्टिङ पेन्टिङ हुन्छ?', a: 'हुन्छ। स्कुटरका चर्किएका र कोरिएका बडी प्यानल मर्मत गर्छौँ र एउटा प्यानल वा पूरै बडी रङ मिलाएर लगाइदिन्छौँ।' },
    { q: 'भुक्तानी कसरी गर्न सकिन्छ?', a: 'नगद, बैंक ट्रान्सफर र ई–सेवा, खल्ती, फोनपे QR जस्ता मोबाइल वालेटबाट भुक्तानी गर्न सकिन्छ।' },
  ],
};

/** {WA} / {PHONE} in answers are filled from the CMS contact numbers (Nepali digits on /ne/). */
const fill = (text: string, lang: Lang) => {
  const wa = lang === 'ne' ? toNeDigits(SITE.whatsappLocal) : SITE.whatsappLocal;
  const phone = lang === 'ne' ? toNeDigits(SITE.phone) : SITE.phone;
  return text.replace(/\{WA\}/g, wa).replace(/\{PHONE\}/g, phone);
};

export const faqs: Record<Lang, QA[]> = {
  en: raw.en.map((f) => ({ q: f.q, a: fill(f.a, 'en') })),
  ne: raw.ne.map((f) => ({ q: f.q, a: fill(f.a, 'ne') })),
};

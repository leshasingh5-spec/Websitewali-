// Poster site strings — 4 languages, full translations.
export type PDict = {
  brand: string;
  listenAll: string;
  stopSpeaking: string;
  searchPlaceholder: string;
  micNotSupported: string;
  speakNotSupported: string;
  listening: string;
  heroLine: string;
  yellowBox: string;
  bluePill: string;
  domainIn: string;
  domainCom: string;
  greenBox: string;
  pinkBoxCheck: string;
  appBox: string;
  appRed: string;
  offerTitle: string;
  offerLine: string;
  growLine: string;
  getOnline: string;
  sellMore: string;
  reachMore: string;
  demoHeading: string;
  liveDemo: string;
  formHeading: string;
  fShop: string;
  fType: string;
  fProducts: string;
  fPhone: string;
  fAddress: string;
  useLocation: string;
  locating: string;
  fDomain: string;
  fDomainEx: string;
  fLang: string;
  fSpeaker: string;
  yes: string;
  no: string;
  submit: string;
  submitting: string;
  thankYou: string;
  errRequired: string;
  errDb: string;
  contactTitle: string;
  addressLabel: string;
  address: string;
  callNow: string;
  scanTitle: string;
  scanLine: string;
  typeShop: string;
  typeService: string;
  typeClinic: string;
  typeRestaurant: string;
  typeBoutique: string;
  typeOther: string;
  typeKirana: string;
  typeBakery: string;
  typeMobile: string;
  typeSalon: string;
  typeJewellery: string;
  typePharmacy: string;
  typeFootwear: string;
  typeGift: string;
  errPhone: string;
};

const en: PDict = {
  brand: 'WebsiteWali',
  listenAll: 'Listen Full Page',
  stopSpeaking: 'Stop',
  searchPlaceholder: 'Search demos...',
  micNotSupported: 'Mic not supported in this browser.',
  speakNotSupported: 'Speaker not supported in this browser.',
  listening: 'Listening... speak now',
  heroLine: 'Website Design + Setup is included in',
  yellowBox:
    'Domain is not included in this, because domain will be registered in your name and needs to be renewed every year.',
  bluePill: 'Domain Price is Separate:',
  domainIn: '.in - Approx Rs 600 / year',
  domainCom: '.com - Approx Rs 900 / year',
  greenBox:
    'If you want, we will take a domain for you, or if you already have a domain, we will make the website on that itself.',
  pinkBoxCheck:
    'Please tell me, what name do you want? I will check and tell you if it is available',
  appBox:
    'If you want, I can also make an App for your business. Your App will be available on Play Store, so your customers can easily download and order / contact you directly from the App.',
  appRed: 'App Price: Rs 20,000 Only',
  offerTitle: 'New Year & Festival Offer - Special Discount',
  offerLine:
    'Website Design + Setup Around 4000 to 5000 depend on design and features of the website.',
  growLine: 'Grow Your Business Online!',
  getOnline: 'Get Online',
  sellMore: 'Sell More',
  reachMore: 'Reach More',
  demoHeading: 'Demo Websites Dekho',
  liveDemo: 'Live Demo Dekho',
  formHeading: 'To make your website, I need some details:',
  fShop: 'Shop / Business Name',
  fType: 'What is your Business?',
  fProducts: 'What are your Products / Services?',
  fPhone: 'Your Phone Number / WhatsApp Number',
  fAddress: 'Shop Address / Location',
  useLocation: 'Use My Location',
  locating: 'Getting location...',
  fDomain: 'What domain name do you want?',
  fDomainEx: 'www.myshop.com',
  fLang: 'Kaunsi Language me Website chahiye?',
  fSpeaker: 'Kya Speaker / Bolne wala Feature chahiye?',
  yes: 'Yes',
  no: 'No',
  submit: 'Send My Details on WhatsApp',
  submitting: 'Sending...',
  thankYou: 'Thank You! Hum jald hi Call karenge!',
  errRequired: 'Please fill Shop Name and Phone Number.',
  errDb: 'Could not save. Please WhatsApp us instead.',
  contactTitle: 'Contact Us Today:',
  addressLabel: 'Our Address:',
  address: '10-1-658/A beside vijay marie hospital chintal basthi khairatabad hyderabad 500004',
  callNow: 'Call Now',
  scanTitle: 'SCAN FOR LOCATION',
  scanLine: 'Scan this QR code with your phone camera to open our address in Google Maps.',
  typeShop: 'Shop',
  typeService: 'Service',
  typeClinic: 'Clinic',
  typeRestaurant: 'Restaurant',
  typeBoutique: 'Boutique',
  typeOther: 'Other',
  typeKirana: 'Kirana Store',
  typeBakery: 'Bakery / Food Court',
  typeMobile: 'Mobile Shop',
  typeSalon: 'Beauty Parlour / Salon',
  typeJewellery: 'Jewellery Shop',
  typePharmacy: 'Pharmacy / Medical',
  typeFootwear: 'Footwear Shop',
  typeGift: 'Gift / Fancy Store',
  errPhone: 'Please enter a valid 10-digit phone number.',
};

const hi: PDict = {
  ...en,
  listenAll: 'पूरी जानकारी सुनो',
  stopSpeaking: 'रोको',
  searchPlaceholder: 'डेमो खोजें...',
  listening: 'सुन रहा हूँ... बोलिए',
  heroLine: 'वेबसाइट डिज़ाइन + सेटअप इसमें शामिल है',
  yellowBox:
    'डोमेन इसमें शामिल नहीं है, क्योंकि डोमेन आपके नाम पर रजिस्टर होगा और हर साल नवीनीकरण (रिन्यू) करना होता है।',
  bluePill: 'डोमेन की कीमत अलग है:',
  domainIn: '.in - लगभग ₹600 / साल',
  domainCom: '.com - लगभग ₹900 / साल',
  greenBox:
    'अगर आप चाहें तो हम आपके लिए डोमेन ले लेंगे, या आपके पास पहले से डोमेन है तो उसी पर वेबसाइट बना देंगे।',
  pinkBoxCheck: 'मुझे बताइए, आपको कौन सा नाम चाहिए? मैं चेक करके बताऊँगा कि वह उपलब्ध है या नहीं',
  appBox:
    'अगर आप चाहें तो मैं आपके कारोबार के लिए ऐप भी बना सकता हूँ। आपका ऐप प्ले स्टोर पर होगा, जिससे आपके ग्राहक सीधे ऐप से ऑर्डर / संपर्क कर सकते हैं।',
  appRed: 'ऐप कीमत: सिर्फ ₹20,000',
  offerTitle: 'न्यू ईयर व त्योहार ऑफर - खास छूट',
  offerLine: 'वेबसाइट डिज़ाइन + सेटअप लगभग 4000 से 5000, डिज़ाइन और फीचर्स पर निर्भर।',
  growLine: 'अपना कारोबार ऑनलाइन बढ़ाएँ!',
  getOnline: 'ऑनलाइन पाएँ',
  sellMore: 'ज़्यादा बेचें',
  reachMore: 'ज़्यादा पहुँचें',
  demoHeading: 'डेमो वेबसाइटें देखो',
  liveDemo: 'लाइव डेमो देखो',
  formHeading: 'आपकी वेबसाइट बनाने के लिए मुझे कुछ जानकारी चाहिए:',
  fShop: 'दुकान / कारोबार का नाम',
  fType: 'आपका कारोबार क्या है?',
  fProducts: 'आपके प्रोडक्ट्स / सेवाएँ क्या हैं?',
  fPhone: 'आपका फोन / व्हाट्सएप नंबर',
  fAddress: 'दुकान का पता / लोकेशन',
  useLocation: 'मेरी लोकेशन भरो',
  locating: 'लोकेशन ली जा रही है...',
  fDomain: 'आपको कौन सा डोमेन नाम चाहिए?',
  fLang: 'कौन सी भाषा में वेबसाइट चाहिए?',
  fSpeaker: 'क्या स्पीकर / बोलने वाला फीचर चाहिए?',
  yes: 'हाँ',
  no: 'नहीं',
  submit: 'मेरी जानकारी WhatsApp पर भेजो',
  submitting: 'भेजा जा रहा है...',
  thankYou: 'धन्यवाद! हम जल्द ही कॉल करेंगे!',
  errRequired: 'दुकान का नाम और फोन नंबर भर दीजिए।',
  errDb: 'सेव नहीं हुआ। कृपया WhatsApp पर भेजें।',
  contactTitle: 'आज ही संपर्क करें:',
  addressLabel: 'हमारा पता:',
  scanTitle: 'लोकेशन के लिए स्कैन करें',
  scanLine: 'इस QR कोड को फोन कैमरे से स्कैन करें, गूगल मैप में हमारा पता खुल जाएगा।',
  typeShop: 'दुकान',
  typeService: 'सर्विस',
  typeClinic: 'क्लिनिक',
  typeRestaurant: 'रेस्टोरेंट',
  typeBoutique: 'बुटीक',
  typeOther: 'अन्य',
  typeKirana: 'किराना स्टोर',
  typeBakery: 'बेकरी / फूड कोर्ट',
  typeMobile: 'मोबाइल शॉप',
  typeSalon: 'ब्यूटी पार्लर / सैलून',
  typeJewellery: 'ज्वेलरी शॉप',
  typePharmacy: 'फार्मेसी / मेडिकल',
  typeFootwear: 'फुटवियर शॉप',
  typeGift: 'गिफ्ट / फैंसी स्टोर',
  errPhone: 'कृपया सही 10 अंकों का फोन नंबर डालें।',
};

const te: PDict = {
  ...en,
  listenAll: 'పూర్తి సమాచారం వినండి',
  stopSpeaking: 'ఆపండి',
  searchPlaceholder: 'డెమోలు వెతకండి...',
  listening: 'వింటున్నాను... మాట్లాడండి',
  heroLine: 'వెబ్‌సైట్ డిజైన్ + సెటప్ ఇందులో ఉంది',
  yellowBox:
    'డొమైన్ ఇందులో లేదు, ఎందుకంటే డొమైన్ మీ పేరుమీద నమోదవుతుంది, ప్రతి సంవత్సరం రెన్యూ చేయాలి.',
  bluePill: 'డొమైన్ ధర వేరుగా ఉంటుంది:',
  domainIn: '.in - సుమారు ₹600 / ఏడాది',
  domainCom: '.com - సుమారు ₹900 / ఏడాది',
  greenBox:
    'కావాలంటే మేము డొమైన్ తీసుకుంటాం, లేదా మీ దగ్గర డొమైన్ ఉంటే దానిపైనే వెబ్‌సైట్ చేస్తాం.',
  pinkBoxCheck: 'మీకు ఏ పేరు కావాలో చెప్పండి, నేను చెక్ చేసి అందుబాటులో ఉందో చెబుతాను',
  appBox:
    'కావాలంటే మీ వ్యాపారానికి యాప్ కూడా చేస్తాను. మీ యాప్ ప్లే స్టోర్‌లో ఉంటుంది, మీ కస్టమర్లు నేరుగా యాప్ నుంచి ఆర్డర్ / సంప్రదించవచ్చు.',
  appRed: 'యాప్ ధర: ₹20,000 మాత్రమే',
  offerTitle: 'నూతన సంవత్సరం & పండుగ ఆఫర్ - ప్రత్యేక తగ్గింపు',
  offerLine: 'వెబ్‌సైట్ డిజైన్ + సెటప్ సుమారు 4000 నుండి 5000, డిజైన్, ఫీచర్లపై ఆధారపడి ఉంటుంది.',
  growLine: 'మీ వ్యాపారాన్ని ఆన్‌లైన్‌లో పెంచుకోండి!',
  getOnline: 'ఆన్‌లైన్ అవ్వండి',
  sellMore: 'ఎక్కువ అమ్ముందాం',
  reachMore: 'ఎక్కువ చేరుదాం',
  demoHeading: 'డెమో వెబ్‌సైట్లు చూడండి',
  liveDemo: 'లైవ్ డెమో చూడండి',
  formHeading: 'మీ వెబ్‌సైట్ చేయడానికి నాకు కొన్ని వివరాలు కావాలి:',
  fShop: 'దుకాణం / వ్యాపారం పేరు',
  fType: 'మీ వ్యాపారం ఏమిటి?',
  fProducts: 'మీ ప్రొడక్ట్స్ / సర్వీసులు ఏమిటి?',
  fPhone: 'మీ ఫోన్ / వ్హాట్సాప్ నంబర్',
  fAddress: 'దుకాణం చిరునామా / లొకేషన్',
  useLocation: 'నా లొకేషన్ వాడు',
  locating: 'లొకేషన్ తీస్తోంది...',
  fDomain: 'మీకు ఏ డొమైన్ పేరు కావాలి?',
  fLang: 'ఏ భాషలో వెబ్‌సైట్ కావాలి?',
  fSpeaker: 'స్పీకర్ / మాట్లాడే ఫీచర్ కావాలా?',
  yes: 'అవును',
  no: 'కాదు',
  submit: 'నా వివరాలు WhatsApp కి పంపండి',
  submitting: 'పంపుతోంది...',
  thankYou: 'ధన్యవాదాలు! మేము త్వరలో కాల్ చేస్తాం!',
  errRequired: 'దుకాణం పేరు, ఫోన్ నంబర్ నింపండి.',
  errDb: 'సేవ్ కాలేదు. దయచేసి WhatsApp లో పంపండి.',
  contactTitle: 'ఈరోజే సంప్రదించండి:',
  addressLabel: 'మా చిరునామా:',
  scanTitle: 'లొకేషన్ కోసం స్కాన్ చేయండి',
  scanLine: 'ఈ QR కోడ్‌ను ఫోన్ కెమెరాతో స్కాన్ చేయండి, గూగుల్ మ్యాప్‌లో మా చిరునామా తెరుచుకుంటుంది.',
  typeShop: 'షాప్',
  typeService: 'సర్వీస్',
  typeClinic: 'క్లినిక్',
  typeRestaurant: 'రెస్టారెంట్',
  typeBoutique: 'బుటీక్',
  typeOther: 'ఇతర',
  errPhone: 'దయచేసి సరైన 10 అంకెల ఫోన్ నంబర్ ఇవ్వండి.',
};

const ur: PDict = {
  ...en,
  listenAll: 'پوری معلومات سنیں',
  stopSpeaking: 'روکیں',
  searchPlaceholder: 'ڈیمو تلاش کریں...',
  listening: 'سن رہا ہوں... بولیں',
  heroLine: 'ویب سائٹ ڈیزائن + سیٹ اپ اس میں شامل ہے',
  yellowBox:
    'ڈومین اس میں شامل نہیں، کیونکہ ڈومین آپ کے نام پر رجسٹر ہوگا اور ہر سال تجدید (رینیو) کرنا ہوتا ہے۔',
  bluePill: 'ڈومین کی قیمت الگ ہے:',
  domainIn: '.in - تقریباً ₹600 / سال',
  domainCom: '.com - تقریباً ₹900 / سال',
  greenBox:
    'اگر آپ چاہیں تو ہم آپ کے لیے ڈومین لے لیں گے، یا آپ کے پاس ڈومین پہلے سے ہے تو اسی پر ویب سائٹ بنا دیں گے۔',
  pinkBoxCheck: 'مجھے بتائیں، آپ کو کون سا نام چاہیے؟ میں چیک کر کے بتاؤں گا کہ وہ دستیاب ہے یا نہیں',
  appBox:
    'اگر آپ چاہیں تو میں آپ کے کاروبار کے لیے ایپ بھی بنا سکتا ہوں۔ آپ کی ایپ پلے اسٹور پر ہوگی، آپ کے گاہک براہ راست ایپ سے آرڈر / رابطہ کر سکتے ہیں۔',
  appRed: 'ایپ قیمت: صرف ₹20,000',
  offerTitle: 'نیو ایئر و تہوار آفر - خاص رعایت',
  offerLine: 'ویب سائٹ ڈیزائن + سیٹ اپ تقریباً 4000 سے 5000، ڈیزائن اور فیچرز پر منحصر۔',
  growLine: 'اپنا کاروبار آن لائن بڑھائیں!',
  getOnline: 'آن لائن ہوں',
  sellMore: 'زیادہ بیچیں',
  reachMore: 'زیادہ پہنچیں',
  demoHeading: 'ڈیمو ویب سائٹس دیکھیں',
  liveDemo: 'لائیو ڈیمو دیکھیں',
  formHeading: 'آپ کی ویب سائٹ بنانے کے لیے مجھے کچھ تفصیلات چاہیں:',
  fShop: 'دکان / کاروبار کا نام',
  fType: 'آپ کا کاروبار کیا ہے؟',
  fProducts: 'آپ کی پروڈکٹس / سروسز کیا ہیں؟',
  fPhone: 'آپ کا فون / واٹس ایپ نمبر',
  fAddress: 'دکان کا پتہ / لوکیشن',
  useLocation: 'میری لوکیشن استعمال کریں',
  locating: 'لوکیشن لی جا رہی ہے...',
  fDomain: 'آپ کو کون سا ڈومین نام چاہیے؟',
  fLang: 'کون سی زبان میں ویب سائٹ چاہیے؟',
  fSpeaker: 'کیا اسپیکر / بولنے والا فیچر چاہیے؟',
  yes: 'ہاں',
  no: 'نہیں',
  submit: 'میری تفصیلات واٹس ایپ پر بھیجیں',
  submitting: 'بھیجا جا رہا ہے...',
  thankYou: 'شکریہ! ہم جلد کال کریں گے!',
  errRequired: 'دکان کا نام اور فون نمبر لکھیں۔',
  errDb: 'محفوظ نہیں ہوا۔ براہ کرم واٹس ایپ پر بھیجیں۔',
  contactTitle: 'آج ہی رابطہ کریں:',
  addressLabel: 'ہمارا پتہ:',
  scanTitle: 'لوکیشن کے لیے سکین کریں',
  scanLine: 'اس کوڈ کو فون کیمرے سے سکین کریں، گوگل میپ میں ہمارا پتہ کھل جائے گا۔',
  errPhone: 'براہ کرم درست 10 ہندسوں کا فون نمبر دیں۔',
};

export const PDICTS: Record<string, PDict> = { en, hi, te, ur };
export const PLANGS = [
  { key: 'en', label: 'English' },
  { key: 'hi', label: 'हिंदी' },
  { key: 'te', label: 'తెలుగు' },
  { key: 'ur', label: 'اردو' },
] as const;

export const SPEECH_LOCALES: Record<string, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  te: 'te-IN',
  ur: 'ur-PK',
};

export type DemoDict = {
  backToShops: string;
  voiceSearch: string;
  puriJankari: string;
  stop: string;
  searchPlaceholder: string;
  listening: string;
  micNotSupported: string;
  speakNotSupported: string;
  categoryFilter: string;
  allCategories: string;
  priceFilter: string;
  allPrices: string;
  priceLow: string;
  priceMid: string;
  priceHigh: string;
  colourFilter: string;
  allColors: string;
  sizeFilter: string;
  allSizes: string;
  occasionFilter: string;
  allOccasions: string;
  vegOnly: string;
  nonVegOnly: string;
  uploadRx: string;
  emergencyCall: string;
  bookTable: string;
  repairBooking: string;
  enquiryForm: string;
  bookAppointment: string;
  bookNow: string;
  bookingDone: string;
  doctorProfile: string;
  doctorName: string;
  doctorQual: string;
  timing: string;
  fee: string;
  treatments: string;
  name: string;
  fPhone: string;
  likeDesign: string;
  extraNote: string;
  orderNow: string;
  items: string;
  noProducts: string;
};

export const DEMO_DICTS: Record<string, DemoDict> = {
  en: {
    backToShops: 'All Demos',
    voiceSearch: 'Voice Search',
    puriJankari: 'Listen Full Page',
    stop: 'Stop',
    searchPlaceholder: 'Search products...',
    listening: 'Listening... speak now',
    micNotSupported: 'Mic not supported in this browser.',
    speakNotSupported: 'Speaker not supported in this browser.',
    categoryFilter: 'Category',
    allCategories: 'All Categories',
    priceFilter: 'Price',
    allPrices: 'All Prices',
    priceLow: 'Low Price',
    priceMid: 'Medium Price',
    priceHigh: 'Premium',
    colourFilter: 'Colour',
    allColors: 'All Colours',
    sizeFilter: 'Size',
    allSizes: 'All Sizes',
    occasionFilter: 'Occasion',
    allOccasions: 'All Occasions',
    vegOnly: 'Veg Only',
    nonVegOnly: 'Non-Veg Only',
    uploadRx: 'Prescription Photo Upload',
    emergencyCall: 'Emergency Call',
    bookTable: 'Table Booking',
    repairBooking: 'Repair Booking',
    enquiryForm: 'Enquiry Form',
    bookAppointment: 'Book Appointment',
    bookNow: 'Book Now',
    bookingDone: 'Booked! We will call you!',
    doctorProfile: 'Doctor Profile',
    doctorName: 'Dr. Mamatha',
    doctorQual: 'Homeopathy Doctor • 100+ Treatments',
    timing: 'Timing',
    fee: 'Fee',
    treatments: 'Treatments',
    name: 'Name',
    fPhone: 'Phone',
    likeDesign: 'Like this design? Want a website like this - from Rs 4000 only',
    extraNote: 'Extra features will cost extra.',
    orderNow: 'Order Now',
    items: 'Items',
    noProducts: 'No products found. Try another search.',
  },
  hi: {
    backToShops: 'सभी डेमो',
    voiceSearch: 'आवाज़ से खोजो',
    puriJankari: 'पूरी जानकारी सुनो',
    stop: 'रोको',
    searchPlaceholder: 'प्रोडक्ट खोजें...',
    listening: 'सुन रहा हूँ... बोलिए',
    micNotSupported: 'माइक इस ब्राउज़र में काम नहीं करता।',
    speakNotSupported: 'स्पीकर इस ब्राउज़र में काम नहीं करता।',
    categoryFilter: 'श्रेणी',
    allCategories: 'सभी श्रेणियाँ',
    priceFilter: 'कीमत',
    allPrices: 'सभी कीमत',
    priceLow: 'कम कीमत',
    priceMid: 'मध्यम कीमत',
    priceHigh: 'महंगा',
    colourFilter: 'रंग',
    allColors: 'सभी रंग',
    sizeFilter: 'साइज़',
    allSizes: 'सभी साइज़',
    occasionFilter: 'अवसर',
    allOccasions: 'सभी अवसर',
    vegOnly: 'सिर्फ वेज',
    nonVegOnly: 'सिर्फ नॉन-वेज',
    uploadRx: 'पर्चा फोटो अपलोड',
    emergencyCall: 'इमरजेंसी कॉल',
    bookTable: 'टेबल बुकिंग',
    repairBooking: 'रिपेयर बुकिंग',
    enquiryForm: 'पूछताछ फॉर्म',
    bookAppointment: 'अपॉइंटमेंट बुक करें',
    bookNow: 'बुक करो',
    bookingDone: 'बुक हो गया! हम कॉल करेंगे!',
    doctorProfile: 'डॉक्टर प्रोफ़ाइल',
    doctorName: 'डॉ. ममता',
    doctorQual: 'होम्योपैथी डॉक्टर • 100+ इलाज',
    timing: 'समय',
    fee: 'फीस',
    treatments: 'इलाज',
    name: 'नाम',
    fPhone: 'फोन',
    likeDesign: 'यह डिज़ाइन पसंद है? ऐसी ही वेबसाइट बनवाएं - सिर्फ ₹4000 से',
    extraNote: 'एक्स्ट्रा फीचर्स चाहिए तो एक्स्ट्रा चार्ज लगेगा।',
    orderNow: 'अभी ऑर्डर करो',
    items: 'आइटम',
    noProducts: 'कोई प्रोडक्ट नहीं मिला। दूसरा नाम खोजें।',
  },
  te: {
    backToShops: 'అన్ని డెమోలు',
    voiceSearch: 'వాయిస్ సెర్చ్',
    puriJankari: 'పూర్తి సమాచారం వినండి',
    stop: 'ఆపండి',
    searchPlaceholder: 'ప్రొడక్ట్ వెతకండి...',
    listening: 'వింటున్నాను... మాట్లాడండి',
    micNotSupported: 'ఈ బ్రౌజర్‌లో మైక్ పని చేయదు.',
    speakNotSupported: 'ఈ బ్రౌజర్‌లో స్పీకర్ పని చేయదు.',
    categoryFilter: 'వర్గం',
    allCategories: 'అన్ని వర్గాలు',
    priceFilter: 'ధర',
    allPrices: 'అన్ని ధరలు',
    priceLow: 'తక్కువ ధర',
    priceMid: 'మధ్యస్త ధర',
    priceHigh: 'ఖరీదైన',
    colourFilter: 'రంగు',
    allColors: 'అన్ని రంగులు',
    sizeFilter: 'సైజ్',
    allSizes: 'అన్ని సైజులు',
    occasionFilter: 'సందర్భం',
    allOccasions: 'అన్ని సందర్భాలు',
    vegOnly: 'వేగ్ మాత్రమే',
    nonVegOnly: 'నాన్-వేగ్ మాత్రమే',
    uploadRx: 'ప్రిస్క్రిప్షన్ ఫోటో అప్‌లోడ్',
    emergencyCall: 'అత్యవసర కాల్',
    bookTable: 'టేబుల్ బుకింగ్',
    repairBooking: 'రిపేర్ బుకింగ్',
    enquiryForm: 'విచారణ ఫారం',
    bookAppointment: 'అపాయింట్‌మెంట్ బుక్ చేయండి',
    bookNow: 'బుక్ చేయండి',
    bookingDone: 'బుక్ అయింది! మేము కాల్ చేస్తాం!',
    doctorProfile: 'డాక్టర్ ప్రొఫైల్',
    doctorName: 'డా. మమత',
    doctorQual: 'హోమియోపతి డాక్టర్ • 100+ చికిత్సలు',
    timing: 'సమయం',
    fee: 'ఫీజు',
    treatments: 'చికిత్సలు',
    name: 'పేరు',
    fPhone: 'ఫోన్',
    likeDesign: 'ఈ డిజైన్ నచ్చిందా? ఇలాంటి వెబ్‌సైట్ చేయించండి - ₹4000 నుండి',
    extraNote: 'అదనపు ఫీచర్లు కావాలంటే అదనపు ఛార్జ్ ఉంటుంది.',
    orderNow: 'ఇప్పుడే ఆర్డర్ చేయండి',
    items: 'ఐటమ్‌లు',
    noProducts: 'ప్రొడక్ట్స్ కనబడలేదు. ఇంకో పేరు వెతకండి.',
  },
  ur: {
    backToShops: 'تمام ڈیمو',
    voiceSearch: 'آواز سے تلاش',
    puriJankari: 'پوری معلومات سنیں',
    stop: 'روکیں',
    searchPlaceholder: 'پروڈکٹ تلاش کریں...',
    listening: 'سن رہا ہوں... بولیں',
    micNotSupported: 'مائیک اس براؤزر میں کام نہیں کرتا۔',
    speakNotSupported: 'اسپیکر اس براؤزر میں کام نہیں کرتا۔',
    categoryFilter: 'قسم',
    allCategories: 'تمام اقسام',
    priceFilter: 'قیمت',
    allPrices: 'تمام قیمتیں',
    priceLow: 'کم قیمت',
    priceMid: 'درمیانہ قیمت',
    priceHigh: 'مہنگا',
    colourFilter: 'رنگ',
    allColors: 'تمام رنگ',
    sizeFilter: 'سائز',
    allSizes: 'تمام سائز',
    occasionFilter: 'موقع',
    allOccasions: 'تمام موقع',
    vegOnly: 'صرف ویج',
    nonVegOnly: 'صرف نان ویج',
    uploadRx: 'نسخہ تصویر اپلوڈ',
    emergencyCall: 'ایمرجنسی کال',
    bookTable: 'ٹیبل بکنگ',
    repairBooking: 'ریپئر بکنگ',
    enquiryForm: 'پوچھ گچھ فارم',
    bookAppointment: 'اپائنٹمنٹ بک کریں',
    bookNow: 'بک کریں',
    bookingDone: 'بک ہو گیا! ہم کال کریں گے!',
    doctorProfile: 'ڈاکٹر پروفائل',
    doctorName: 'ڈاکٹر ممتا',
    doctorQual: 'ہومیوپیتھی ڈاکٹر • 100+ علاج',
    timing: 'وقت',
    fee: 'فیس',
    treatments: 'علاج',
    name: 'نام',
    fPhone: 'فون',
    likeDesign: 'یہ ڈیزائن پسند ہے؟ ایسی ہی ویب سائٹ بنوائیں - صرف ₹4000 سے',
    extraNote: 'اضافی فیچرز چاہیں تو اضافی چارج لگے گا۔',
    orderNow: 'ابھی آرڈر کریں',
    items: 'آئٹم',
    noProducts: 'کوئی پروڈکٹ نہیں ملا۔ دوسرا نام تلاش کریں۔',
  },
};

export type PosterDict = PDict;

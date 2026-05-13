import { useState } from 'react';

const tipsData = [
  {
    id: 1, category: "Soil",
    title: { en: "Test Your Soil Before Planting", te: "నాటే ముందు మట్టి పరీక్ష చేయండి", hi: "बोने से पहले मिट्टी की जांच करें", ta: "நடவு செய்வதற்கு முன் மண் பரிசோதனை", kn: "ನಾಟಿ ಮೊದಲು ಮಣ್ಣು ಪರೀಕ್ಷಿಸಿ", mr: "लागवडीपूर्वी माती परीक्षण करा", bn: "চাষের আগে মাটি পরীক্ষা করুন", gu: "વાવણી પહેલાં માટી પરીક્ષણ કરો" },
    tip: { en: "Soil testing every 2 years helps you know exact nutrient deficiencies. Apply fertilizers based on test results to save cost and improve yield by 20-30%.", te: "ప్రతి 2 సంవత్సరాలకు మట్టి పరీక్ష చేయడం వల్ల పోషకాల లోపాలు తెలుస్తాయి. పరీక్ష ఫలితాల ఆధారంగా ఎరువులు వేయండి.", hi: "हर 2 साल में मिट्टी परीक्षण से पोषक तत्वों की कमी पता चलती है। परिणामों के आधार पर खाद डालें।", ta: "2 ஆண்டுகளுக்கு ஒரு முறை மண் பரிசோதனை செய்யுங்கள். பரிசோதனை முடிவுகளின் படி உரமிடுங்கள்.", kn: "ಪ್ರತಿ 2 ವರ್ಷಕ್ಕೊಮ್ಮೆ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿ. ಫಲಿತಾಂಶದ ಆಧಾರದಲ್ಲಿ ಗೊಬ್ಬರ ಹಾಕಿ.", mr: "दर 2 वर्षांनी माती परीक्षण करा. चाचणी निकालांनुसार खते वापरा.", bn: "প্রতি 2 বছরে মাটি পরীক্ষা করুন। ফলাফল অনুযায়ী সার দিন।", gu: "દર 2 વર્ષે માટી પરીક્ષણ કરો. પરીક્ષણ પરિણામ મુજબ ખાતર આપો." },
    icon: "🌍", readTime: "2 min"
  },
  {
    id: 2, category: "Water",
    title: { en: "Drip Irrigation Saves 50% Water", te: "డ్రిప్ సించాయి 50% నీరు ఆదా చేస్తుంది", hi: "ड्रिप सिंचाई 50% पानी बचाती है", ta: "சொட்டு நீர்ப்பாசனம் 50% நீர் சேமிக்கும்", kn: "ಹನಿ ನೀರಾವರಿ 50% ನೀರು ಉಳಿಸುತ್ತದೆ", mr: "ठिबक सिंचन 50% पाणी वाचवते", bn: "ড্রিপ সেচ 50% জল সাশ্রয় করে", gu: "ટપક સિંચાઈ 50% પાણી બચાવે છે" },
    tip: { en: "Switching to drip irrigation reduces water usage by up to 50% while increasing yield. Best suited for vegetables, cotton, and sugarcane. Government subsidy available under PM Krishi Sinchai Yojana.", te: "డ్రిప్ సించాయికి మారడం వల్ల 50% నీరు ఆదా అవుతుంది. కూరగాయలు, పత్తి, చెరకు పంటలకు అనువైనది.", hi: "ड्रिप सिंचाई से 50% पानी की बचत होती है। सब्जियों, कपास और गन्ने के लिए उत्तम। PM कृषि सिंचाई योजना में सब्सिडी उपलब्ध।", ta: "சொட்டு நீர்ப்பாசனம் 50% நீர் சேமிக்கும். காய்கறிகள், பருத்தி, கரும்புக்கு சிறந்தது.", kn: "ಹನಿ ನೀರಾವರಿ 50% ನೀರು ಉಳಿಸುತ್ತದೆ. ತರಕಾರಿ, ಹತ್ತಿ, ಕಬ್ಬಿಗೆ ಸೂಕ್ತ.", mr: "ठिबक सिंचनाने 50% पाणी वाचते. भाज्या, कापूस, उसासाठी उत्तम.", bn: "ড্রিপ সেচে 50% জল সাশ্রয়। সবজি, তুলা, আখের জন্য উপযুক্ত।", gu: "ટપક સિંચાઈ 50% પાણી બચાવે. શાકભાજી, કપાસ, શેરડી માટે શ્રેષ્ઠ." },
    icon: "💧", readTime: "3 min"
  },
  {
    id: 3, category: "Pest",
    title: { en: "Natural Pest Control Methods", te: "సహజ తెగులు నివారణ పద్ధతులు", hi: "प्राकृतिक कीट नियंत्रण विधियां", ta: "இயற்கை பூச்சி கட்டுப்பாட்டு முறைகள்", kn: "ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣ ವಿಧಾನಗಳು", mr: "नैसर्गिक कीड नियंत्रण पद्धती", bn: "প্রাকৃতিক কীটপতঙ্গ নিয়ন্ত্রণ পদ্ধতি", gu: "કુદરતી જીવાત નિયંત્રણ પદ્ધતિઓ" },
    tip: { en: "Neem oil spray (5ml per litre) controls over 200 pest species. Apply in early morning or evening. Mix with soap solution for better adhesion. Safe for bees and beneficial insects.", te: "వేప నూనె (లీటరుకు 5ml) 200+ తెగులు జాతులను నివారిస్తుంది. తెల్లవారుజామున లేదా సాయంత్రం పిచికారీ చేయండి.", hi: "नीम का तेल (5ml प्रति लीटर) 200 से अधिक कीट प्रजातियों को नियंत्रित करता है। सुबह या शाम छिड़काव करें।", ta: "வேப்ப எண்ணெய் (5ml/லிட்டர்) 200+ பூச்சி இனங்களை கட்டுப்படுத்தும். காலை அல்லது மாலையில் தெளிக்கவும்.", kn: "ಬೇವಿನ ಎಣ್ಣೆ (5ml/ಲೀ) 200+ ಕೀಟ ಪ್ರಭೇದ ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಸಿಂಪಡಿಸಿ.", mr: "कडुनिंबाचे तेल (5ml/लीटर) 200+ कीड प्रजाती नियंत्रित करते. सकाळी किंवा संध्याकाळी फवारणी करा.", bn: "নিম তেল (5ml/লিটার) 200+ কীট প্রজাতি নিয়ন্ত্রণ করে। সকাল বা সন্ধ্যায় স্প্রে করুন।", gu: "લીમડાનું તેલ (5ml/લિટર) 200+ જીવાત નિયંત્રણ કરે. સવારે કે સાંજે છંટકાવ કરો." },
    icon: "🐛", readTime: "3 min"
  },
  {
    id: 4, category: "Harvest",
    title: { en: "Right Time to Harvest Increases Profit", te: "సరైన సమయంలో కోయడం లాభాలు పెంచుతుంది", hi: "सही समय पर कटाई से मुनाफा बढ़ता है", ta: "சரியான நேரத்தில் அறுவடை லா஭ம் அதிகரிக்கும்", kn: "ಸರಿಯಾದ ಸಮಯಕ್ಕೆ ಕೊಯ್ಲು ಲાભ ಹೆಚ್ಚಿಸುತ್ತದೆ", mr: "योग्य वेळी काढणी नफा वाढवते", bn: "সঠিক সময়ে ফসল কাটলে লাভ বাড়ে", gu: "સાચા સમયે લણણી નફો વધારે છે" },
    tip: { en: "Harvest wheat at 85-90% maturity for best quality. Rice should be harvested when 80% grains turn golden. Early harvest reduces quality; late harvest causes shattering losses.", te: "గోధుమను 85-90% పరిపక్వతలో కోయండి. వరిలో 80% గింజలు బంగారు రంగుకు మారినప్పుడు కోయండి.", hi: "गेहूं को 85-90% परिपक्वता पर काटें। धान की 80% दानें सुनहरी होने पर कटाई करें।", ta: "கோதுமையை 85-90% முதிர்ச்சியில் அறுவடை செய்யுங்கள். நெல்லின் 80% தானியங்கள் தங்க நிறமாகும்போது அறுவடை செய்யுங்கள்.", kn: "ಗೋಧಿ 85-90% ಮಾಗಿದಾಗ ಕಟಾವು ಮಾಡಿ. ಭತ್ತದ 80% ಧಾನ್ಯ ಚಿನ್ನದ ಬಣ್ಣ ಬಂದಾಗ ಕೊಯ್ಲು ಮಾಡಿ.", mr: "गहू 85-90% परिपक्वतेवर कापा. भाताचे 80% दाणे सोनेरी झाल्यावर कापणी करा.", bn: "গম 85-90% পরিপক্কতায় কাটুন। ধানের 80% দানা সোনালি হলে কাটুন।", gu: "ઘઉં 85-90% પરિપક્વ થાય ત્યારે કાપો. ડાંગરના 80% દાણા સોનેરી થાય ત્યારે લણો." },
    icon: "🌾", readTime: "4 min"
  },
  {
    id: 5, category: "Seasonal",
    title: { en: "Prepare for Kharif Season", te: "ఖరీఫ్ సీజన్‌కు సిద్ధం అవ్వండి", hi: "खरीफ मौसम की तैयारी करें", ta: "கரீஃப் பருவத்திற்கு தயாராகுங்கள்", kn: "ಖರೀಫ್ ಋತುವಿಗೆ ತಯಾರಾಗಿ", mr: "खरीप हंगामाची तयारी करा", bn: "খরিফ মৌসুমের প্রস্তুতি নিন", gu: "ખરીફ સીઝન માટે તૈયારી કરો" },
    tip: { en: "June-September is Kharif season. Prepare fields by May-end. Key crops: Rice, Cotton, Maize, Soybean. Check seed quality before monsoon. Store fertilizers in dry place.", te: "జూన్-సెప్టెంబర్ ఖరీఫ్ సీజన్. మే నెలాఖరుకు పొలాలు సిద్ధం చేయండి. ప్రధాన పంటలు: వరి, పత్తి, మొక్కజొన్న, సోయాబీన్.", hi: "जून-सितंबर खरीफ मौसम है। मई के अंत तक खेत तैयार करें। मुख्य फसलें: धान, कपास, मक्का, सोयाबीन।", ta: "ஜூன்-செப்டம்பர் கரீஃப் பருவம். மே இறுதியில் வயல் தயார் செய்யுங்கள். முக்கிய பயிர்கள்: நெல், பருத்தி, மக்காச்சோளம், சோயாபீன்.", kn: "ಜೂನ್-ಸೆಪ್ಟೆಂಬರ್ ಖರೀಫ್ ಋತು. ಮೇ ಅಂತ್ಯದ ವೇಳೆ ಹೊಲ ತಯಾರಿ ಮಾಡಿ.", mr: "जून-सप्टेंबर खरीप हंगाम. मेअखेर शेत तयार करा. मुख्य पिके: भात, कापूस, मका, सोयाबीन.", bn: "জুন-সেপ্টেম্বর খরিফ মৌসুম। মে শেষে জমি প্রস্তুত করুন। প্রধান ফসল: ধান, তুলা, ভুট্টা, সয়াবিন।", gu: "જૂન-સપ્ટેમ્બર ખરીફ સીઝન. મે અંત સુધી ખેતર તૈયાર કરો. મુખ્ય પાક: ડાંગર, કપાસ, મકાઈ, સોયાબીન." },
    icon: "🗓️", readTime: "3 min"
  },
  {
    id: 6, category: "Soil",
    title: { en: "Vermicompost Improves Soil Health", te: "వర్మీకంపోస్ట్ మట్టి ఆరోగ్యాన్ని మెరుగుపరుస్తుంది", hi: "वर्मीकम्पोस्ट मिट्टी स्वास्थ्य सुधारता है", ta: "மண்புழு உரம் மண் ஆரோக்கியம் மேம்படுத்தும்", kn: "ಎರೆಹುಳು ಗೊಬ್ಬರ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಸುಧಾರಿಸುತ್ತದೆ", mr: "गांडूळ खत माती आरोग्य सुधारते", bn: "কেঁচো সার মাটির স্বাস্থ্য উন্নত করে", gu: "અળસિયા ખાતર જમીનની તંદુરસ્તી સુધારે છે" },
    tip: { en: "Vermicompost adds beneficial microbes, improves water retention, and increases yield by 15-25%. Make it at home using kitchen waste and cow dung. Ready in 45-60 days.", te: "వర్మీకంపోస్ట్ మేలైన సూక్ష్మజీవులను జోడిస్తుంది, నీటి నిలుపుదలను మెరుగుపరుస్తుంది. ఇంట్లో వంటగది వ్యర్థాలు, పేడతో తయారు చేయవచ్చు.", hi: "वर्मीकम्पोस्ट लाभकारी सूक्ष्मजीव बढ़ाता है, जल धारण क्षमता सुधारता है। रसोई कचरे और गोबर से घर पर बनाएं।", ta: "மண்புழு உரம் நன்மை செய்யும் நுண்ணுயிரிகளை சேர்க்கிறது. சமையலறை கழிவு மற்றும் சாணம் மூலம் வீட்டிலேயே தயாரிக்கலாம்.", kn: "ಎರೆಹುಳು ಗೊಬ್ಬರ ಉಪಕಾರಿ ಸೂಕ್ಷ್ಮಜೀವಿಗಳನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ. ಅಡಿಗೆ ತ್ಯાજ್ಯ ಮತ್ತು ಸಗಣಿಯಿಂದ ಮನೆಯಲ್ಲೇ ತಯಾರಿಸಿ.", mr: "गांडूळ खत उपयुक्त सूक्ष्मजीव वाढवते. स्वयंपाकघरातील कचरा आणि शेणापासून घरीच बनवा.", bn: "কেঁচো সার উপকারী অণুজীব বাড়ায়। রান্নাঘরের বর্জ্য ও গোবর দিয়ে বাড়িতেই তৈরি করুন।", gu: "અળસિયા ખાતર ઉપયોગી સૂક્ષ્મજીવો વધારે. રસોડાના કચરા અને છાણ વડે ઘરે જ બનાવો." },
    icon: "🪱", readTime: "4 min"
  }
];

const getCategoryColor = (category) => {
  const colors = {
    Soil: { bg: 'rgba(139,90,43,0.3)', color: '#d4a96a' },
    Water: { bg: 'rgba(0,150,255,0.2)', color: '#64b4ff' },
    Pest: { bg: 'rgba(255,100,0,0.2)', color: '#ff8c42' },
    Harvest: { bg: 'rgba(168,255,62,0.15)', color: '#a8ff3e' },
    Seasonal: { bg: 'rgba(200,100,255,0.2)', color: '#c864ff' }
  };
  return colors[category] || { bg: 'rgba(255,255,255,0.1)', color: 'white' };
};

export default function FarmingTips() {
  const [lang, setLang] = useState('en');
  const [filter, setFilter] = useState('All');
  const [helpful, setHelpful] = useState({});
  const [saved, setSaved] = useState({});

  const languages = {
    en: 'English',
    te: 'తెలుగు',
    hi: 'हिंदी',
    ta: 'தமிழ்',
    kn: 'ಕನ್ನಡ',
    mr: 'मराठी',
    bn: 'বাংলা',
    gu: 'ગુજરાતી'
  };

  const categories = ['All', 'Soil', 'Water', 'Pest', 'Harvest', 'Seasonal'];

  const filteredTips = tipsData.filter(tip => 
    (filter === 'All' || tip.category === filter)
  );

  const toggleHelpful = (id) => setHelpful(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleSaved = (id) => setSaved(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0a1628 0%, #1a3a2a 50%, #0a1628 100%)', 
      padding: '20px', 
      color: 'white', 
      fontFamily: 'system-ui, sans-serif' 
    }}>
      {/* Header */}
      <div style={{ maxWidth: '900px', margin: '0 auto 40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 'bold', margin: '0 0 8px 0' }}>💡 Farming Tips</h1>
        <p style={{ fontSize: '1.4rem', color: 'rgba(255,255,255,0.5)', margin: '0 0 32px 0' }}>
          Daily expert advice for better yield
        </p>

        {/* Language Selector */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          justifyContent: 'center', 
          marginBottom: '24px',
          overflowX: 'auto',
          padding: '8px 0'
        }}>
          {Object.entries(languages).map(([code, label]) => {
            const isActive = lang === code;
            return (
              <button
                key={code}
                onClick={() => setLang(code)}
                style={{
                  padding: '8px 16px',
                  background: isActive ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                  backdropFilter: isActive ? 'none' : 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '20px',
                  color: isActive ? '#0a1628' : 'white',
                  fontWeight: isActive ? 'bold' : 'normal',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontSize: '0.9rem'
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {categories.map(cat => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: '10px 20px',
                  background: isActive ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                  backdropFilter: isActive ? 'none' : 'blur(20px)',
                  border: isActive ? 'none' : '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  color: isActive ? '#0a1628' : 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.95rem'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tips Feed */}
      <div style={{ 
        maxWidth: '900px', margin: '0 auto',
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px' 
      }}>
        {filteredTips.map(tip => {
          const catColor = getCategoryColor(tip.category);
          const isHelpful = helpful[tip.id];
          const isSaved = saved[tip.id];

          return (
            <div key={tip.id} style={{
              background: 'rgba(255,255,255,0.07)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '20px',
              padding: '24px',
              cursor: 'pointer'
            }}>
              {/* Header Row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <div style={{ fontSize: '2rem' }}>{tip.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '4px', color: 'white' }}>
                    {tip.title[lang]}
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap'
                  }}>
                    <div style={{
                      padding: '4px 12px',
                      background: catColor.bg,
                      color: catColor.color,
                      borderRadius: '12px',
                      fontSize: '0.85rem',
                      fontWeight: '600'
                    }}>
                      {tip.category}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                      {tip.readTime}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tip Content */}
              <div style={{ 
                color: 'rgba(255,255,255,0.75)', 
                fontSize: '0.95rem', 
                lineHeight: '1.6', 
                marginBottom: '20px' 
              }}>
                {tip.tip[lang]}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleHelpful(tip.id); }}
                  style={{
                    padding: '8px 16px',
                    background: isHelpful ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '12px',
                    color: isHelpful ? '#0a1628' : 'white',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  👍 {isHelpful ? 'Helpful!' : 'Helpful'}
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleSaved(tip.id); }}
                  style={{
                    padding: '8px 16px',
                    background: isSaved ? '#a8ff3e' : 'rgba(255,255,255,0.07)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '12px',
                    color: isSaved ? '#0a1628' : 'white',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  🔖 {isSaved ? 'Saved!' : 'Save'}
                </button>
                <button
                  style={{
                    padding: '8px 16px',
                    background: 'rgba(255,255,255,0.07)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '12px',
                    color: 'white',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  📤 Share
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTips.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          color: 'rgba(255,255,255,0.5)', 
          marginTop: '60px', 
          fontSize: '1.2rem' 
        }}>
          No tips found for this filter
        </div>
      )}
    </div>
  );
}


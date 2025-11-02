import { create } from 'zustand'

const useStore = create((set,get) => ({
  count: 1,
  inc: () => set((state) => ({ count: state.count + 1 })),


  translations : {
    english: {
      appName: 'AgriDoctor',
      tagline: 'AI Crop Health Expert',
      langToggle: 'English',
      greeting: '🙏 Namaste Farmer!',
      subtitle: "Let's check your plant's health 🌱",
      takePhoto: 'Take Photo',
      takePhotoDesc: '📸 Click a clear picture of the leaf',
      uploadGallery: 'Upload from Gallery',
      tipsTitle: 'Tips for Best Results',
      tip1: '✓ Take photo in good sunlight',
      tip2: '✓ Show the problem area clearly',
      tip3: '✓ Keep camera steady and close',
      analyzing: 'Analyzing Your Leaf...',
      aiChecking: 'AI is checking for diseases',
      diseaseName: 'Tomato Leaf Blight',
      confidence: 'Confidence:',
      healthBadges: {
        healthy: 'Healthy',
        mild: 'Mild Issue',
        severe: 'Needs Attention'
      },
      treatmentTitle: 'Treatment Steps',
      remedies: [
        '🍂 Remove all infected leaves immediately',
        '💧 Spray neem oil solution (5ml per liter)',
        '🚫 Avoid overhead watering',
        '📅 Repeat treatment every 7 days'
      ],
      preventionTitle: 'Prevention Tip',
      prevention: 'Keep plants well-spaced for air circulation',
      viewGallery: 'View Gallery',
      checkAnother: 'Check Another',
      galleryTitle: 'Disease Gallery',
      faqsTitle: 'Common Questions',
      navHome: 'Home',
      navGallery: 'Gallery',
      navFaqs: 'FAQs',
      navProfile: 'Profile',
      chatbotName: 'KisanMate',
      chatbotTagline: 'Your Farming Assistant',
      chatPlaceholder: 'Ask me anything...',
      chatWelcome: '🙏 Namaste! I am KisanMate. How can I help you today?',
      chatResponse: '🌱 I understand you need help. For disease treatment, please upload a clear photo of the affected leaf. Make sure the image is well-lit and shows the problem area clearly.',
      faqs: [
        {
          q: 'How accurate is the AI detection?',
          a: 'Our AI is 85-95% accurate for common crop diseases. Always consult local agriculture experts for serious issues.'
        },
        {
          q: 'Which crops are supported?',
          a: 'We support tomato, potato, wheat, rice, cotton, chilli, brinjal, and 15+ more crops.'
        },
        {
          q: 'Is this service free?',
          a: 'Yes! AgriDoctor is completely free for all farmers.'
        },
        {
          q: 'Can I use this offline?',
          a: 'You need internet for disease detection, but results can be saved for offline viewing.'
        }
      ]
    },
    hindi: {
      appName: 'एग्रीडॉक्टर',
      tagline: 'एआई फसल स्वास्थ्य विशेषज्ञ',
      langToggle: 'हिंदी',
      greeting: '🙏 नमस्ते किसान भाई!',
      subtitle: 'आइए अपने पौधे की सेहत जांचें 🌱',
      takePhoto: 'फोटो लें',
      takePhotoDesc: '📸 पत्ती की साफ तस्वीर खींचें',
      uploadGallery: 'गैलरी से अपलोड करें',
      tipsTitle: 'बेहतर परिणाम के लिए सुझाव',
      tip1: '✓ अच्छी धूप में फोटो लें',
      tip2: '✓ समस्या वाले क्षेत्र को स्पष्ट दिखाएं',
      tip3: '✓ कैमरा स्थिर रखें और करीब से लें',
      analyzing: 'आपकी पत्ती का विश्लेषण हो रहा है...',
      aiChecking: 'एआई बीमारियों की जांच कर रहा है',
      diseaseName: 'टमाटर पत्ती झुलसा',
      confidence: 'विश्वास:',
      healthBadges: {
        healthy: 'स्वस्थ',
        mild: 'हल्की समस्या',
        severe: 'ध्यान चाहिए'
      },
      treatmentTitle: 'उपचार के चरण',
      remedies: [
        '🍂 सभी संक्रमित पत्तियों को तुरंत हटा दें',
        '💧 नीम के तेल का घोल स्प्रे करें (5ml प्रति लीटर)',
        '🚫 ऊपर से पानी देने से बचें',
        '📅 हर 7 दिन में उपचार दोहराएं'
      ],
      preventionTitle: 'रोकथाम सुझाव',
      prevention: 'हवा के संचार के लिए पौधों को अच्छी दूरी पर रखें',
      viewGallery: 'गैलरी देखें',
      checkAnother: 'दूसरा जांचें',
      galleryTitle: 'रोग गैलरी',
      faqsTitle: 'आम सवाल',
      navHome: 'होम',
      navGallery: 'गैलरी',
      navFaqs: 'सवाल',
      navProfile: 'प्रोफाइल',
      chatbotName: 'किसानमित्र',
      chatbotTagline: 'आपका खेती सहायक',
      chatPlaceholder: 'कुछ भी पूछें...',
      chatWelcome: '🙏 नमस्ते! मैं किसानमित्र हूं। आज मैं आपकी कैसे मदद कर सकता हूं?',
      chatResponse: '🌱 मैं समझता हूं कि आपको मदद चाहिए। रोग के उपचार के लिए, कृपया प्रभावित पत्ती की स्पष्ट तस्वीर अपलोड करें। सुनिश्चित करें कि छवि अच्छी रोशनी में है और समस्या क्षेत्र स्पष्ट रूप से दिखाई दे रही है।',
      faqs: [
        {
          q: 'एआई पहचान कितनी सटीक है?',
          a: 'हमारा एआई आम फसल रोगों के लिए 85-95% सटीक है। गंभीर समस्याओं के लिए हमेशा स्थानीय कृषि विशेषज्ञों से परामर्श लें।'
        },
        {
          q: 'कौन सी फसलें समर्थित हैं?',
          a: 'हम टमाटर, आलू, गेहूं, चावल, कपास, मिर्च, बैंगन और 15+ अधिक फसलों का समर्थन करते हैं।'
        },
        {
          q: 'क्या यह सेवा मुफ़्त है?',
          a: 'हां! एग्रीडॉक्टर सभी किसानों के लिए पूरी तरह से मुफ्त है।'
        },
        {
          q: 'क्या मैं इसे ऑफ़लाइन उपयोग कर सकता हूं?',
          a: 'रोग का पता लगाने के लिए आपको इंटरनेट चाहिए, लेकिन परिणाम ऑफ़लाइन देखने के लिए सहेजे जा सकते हैं।'
        }
      ]
    },
    telugu: {
      appName: 'ఆగ్రిడాక్టర్',
      tagline: 'ఎఐ పంట ఆరోగ్య నిపుణుడు',
      langToggle: 'తెలుగు',
      greeting: '🙏 నమస్కారం రైతు గారు!',
      subtitle: 'మీ మొక్క ఆరోగ్యాన్ని తనిఖీ చేద్దాం 🌱',
      takePhoto: 'ఫోటో తీయండి',
      takePhotoDesc: '📸 ఆకు యొక్క స్పష్టమైన చిత్రం తీయండి',
      uploadGallery: 'గ్యాలరీ నుండి అప్‌లోడ్ చేయండి',
      tipsTitle: 'మంచి ఫలితాల కోసం చిట్కాలు',
      tip1: '✓ మంచి సూర్యకాంతిలో ఫోటో తీయండి',
      tip2: '✓ సమస్య ఉన్న ప్రాంతాన్ని స్పష్టంగా చూపించండి',
      tip3: '✓ కెమెరాను స్థిరంగా మరియు దగ్గరగా ఉంచండి',
      analyzing: 'మీ ఆకును విశ్లేషిస్తోంది...',
      aiChecking: 'ఎఐ వ్యాధుల కోసం తనిఖీ చేస్తోంది',
      diseaseName: 'టమోటా ఆకు రగిలింపు',
      confidence: 'విశ్వాసం:',
      healthBadges: {
        healthy: 'ఆరోగ్యంగా ఉంది',
        mild: 'స్వల్ప సమస్య',
        severe: 'శ్రద్ధ అవసరం'
      },
      treatmentTitle: 'చికిత్స దశలు',
      remedies: [
        '🍂 సోకిన అన్ని ఆకులను వెంటనే తొలగించండి',
        '💧 వేప నూనె ద్రావణం స్ప్రే చేయండి (లీటరుకు 5ml)',
        '🚫 పై నుండి నీరు పోయడం మానుకోండి',
        '📅 ప్రతి 7 రోజులకు చికిత్సను పునరావృతం చేయండి'
      ],
      preventionTitle: 'నివారణ చిట్కా',
      prevention: 'గాలి ప్రసరణ కోసం మొక్కలను బాగా దూరంగా ఉంచండి',
      viewGallery: 'గ్యాలరీ చూడండి',
      checkAnother: 'మరొకటి తనిఖీ చేయండి',
      galleryTitle: 'వ్యాధి గ్యాలరీ',
      faqsTitle: 'సాధారణ ప్రశ్నలు',
      navHome: 'హోమ్',
      navGallery: 'గ్యాలరీ',
      navFaqs: 'ప్రశ్నలు',
      navProfile: 'ప్రొఫైల్',
      chatbotName: 'కిసాన్‌మేట్',
      chatbotTagline: 'మీ వ్యవసాయ సహాయకుడు',
      chatPlaceholder: 'ఏదైనా అడగండి...',
      chatWelcome: '🙏 నమస్కారం! నేను కిసాన్‌మేట్. ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?',
      chatResponse: '🌱 మీకు సహాయం అవసరమని నేను అర్థం చేసుకున్నాను. వ్యాధి చికిత్స కోసం, దయచేసి ప్రభావిత ఆకు యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి. చిత్రం బాగా వెలుతురులో ఉందని మరియు సమస్య ప్రాంతం స్పష్టంగా కనిపిస్తుందని నిర్ధారించుకోండి.',
      faqs: [
        {
          q: 'ఎఐ గుర్తింపు ఎంత ఖచ్చితమైనది?',
          a: 'సాధారణ పంట వ్యాధుల కోసం మా ఎఐ 85-95% ఖచ్చితమైనది. తీవ్రమైన సమస్యల కోసం ఎల్లప్పుడూ స్థానిక వ్యవసాయ నిపుణులను సంప్రదించండి.'
        },
        {
          q: 'ఏ పంటలకు మద్దతు ఉంది?',
          a: 'మేము టమోటా, బంగాళాదుంప, గోధుమ, వరి, పత్తి, మిరపకాయ, వంకాయ మరియు 15+ మరిన్ని పంటలకు మద్దతు ఇస్తాము.'
        },
        {
          q: 'ఈ సేవ ఉచితమా?',
          a: 'అవును! ఆగ్రిడాక్టర్ అన్ని రైతులకు పూర్తిగా ఉచితం.'
        },
        {
          q: 'నేను దీన్ని ఆఫ్‌లైన్‌లో ఉపయోగించగలనా?',
          a: 'వ్యాధి గుర్తింపు కోసం మీకు ఇంటర్నెట్ అవసరం, కానీ ఫలితాలు ఆఫ్‌లైన్ వీక్షణ కోసం సేవ్ చేయబడతాయి.'
        }
      ]
    }
  },


  file:null,
  setFile : (file)=>{
    set({file:file})
  },

  response : null,
  setResponse : (response)=>{
    set({response:response})
  },
  
  imageUrl : "",
  setImageUrl : (url)=>{
    set({imageUrl:url})
  },

  getResponse : async () => {
    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(get().file);
        reader.onloadend = () => resolve(reader.result.split(",")[1]);
        reader.onerror = reject;
      });

      

      console.log("✅ Base64 ready");

      const apiResponse = await fetch("https://plant.id/api/v3/health_assessment", {
        method: "POST",
        headers: {
          "Api-Key": "5G7GzD86anEcnSkH91Rvw5zVwaKxLK8EWqzxsspW0iAwjBXnxd",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          images: [base64],
          similar_images: true,
          health: "all",               
          classification_level: "all"  
        })
      });

      const text = await apiResponse.text();

      try {
        const json = JSON.parse(text);
        console.log("🌿 Result:", json);
        await get().setResponse(json);
      } catch {
        console.error("❌ Response not JSON:", text);
      }
    } catch (err) {
      console.error("❌ Error:", err);
    }
},

 getLocation : ()=>{
    return new Promise((resolve, reject) => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            console.log("✅ Got location:", latitude, longitude);

            resolve({
              latitude,
              longitude,
            });
          },
          (error) => {
            console.error("❌ Geolocation error:", error);
            reject(error);
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
          }
        );
      } else {
        reject("Geolocation not supported");
      }
    });
  },

  finalResult : null,
  setFinalResult : (res)=>{
    set({finalResult:res})
  },

baseUrl: "http://localhost:5050"


}))


export default useStore
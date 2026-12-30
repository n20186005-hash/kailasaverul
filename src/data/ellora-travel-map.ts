export const mapPath = '/ellora-travel-map/';

type Bilingual = { en: string; mr: string };

type Stop = {
  name: Bilingual;
  visit: Bilingual;
  href?: string;
};

type Route = {
  id: string;
  code: string;
  color: string;
  name: Bilingual;
  plan: Bilingual;
  stops: Stop[];
  logistics: Bilingual;
};

export const bilingual = (en: string, mr: string): Bilingual => ({ en, mr });

export const routes: Route[] = [
  {
    id: 'heritage',
    code: 'H',
    color: '#f2bb77',
    name: bilingual('Heritage · Three traditions in stone', 'वारसा · दगडातील तीन परंपरा'),
    plan: bilingual(
      'Allow 3–4 hours at Ellora, from the southern caves to the northern Jain group. Start in the morning for a first visit focused on architecture.',
      'वेरूळच्या दक्षिणेकडील लेण्यांपासून उत्तरेकडील जैन लेण्यांपर्यंत ३–४ तास ठेवा. स्थापत्य पाहण्यावर भर असेल तर पहिली भेट सकाळी सुरू करा.'
    ),
    stops: [
      {
        name: bilingual('Vishvakarma, Cave 10', 'विश्वकर्मा लेणे १०'),
        visit: bilingual(
          'From the main admission area, allow 10–20 min on foot south, then 20–30 min inside. Look up at the ribbed ceiling in the Buddhist prayer hall. Ellora admission applies.',
          'मुख्य प्रवेश भागातून दक्षिणेला १०–२० मिनिटे पायी, नंतर लेण्यात २०–३० मिनिटे. बौद्ध चैत्यगृहातील कमानीदार छताच्या खाचा पाहा. वेरूळचे प्रवेश तिकीट लागू.'
        ),
        href: '/nearby/ellora-cave-10/'
      },
      {
        name: bilingual('Kailasa Temple, Cave 16', 'कैलास मंदिर, लेणे १६'),
        visit: bilingual(
          'Walk 10–20 min back north. Allow 45–75 min in the courtyard and open galleries before midday. The Ellora ticket covers this stop.',
          'उत्तरेकडे परत १०–२० मिनिटे चाला. दुपारच्या आधी अंगण व खुल्या दालनांसाठी ४५–७५ मिनिटे ठेवा. वेरूळचेच तिकीट येथे चालते.'
        ),
        href: '/'
      },
      {
        name: bilingual('Indra Sabha, Cave 32', 'इंद्रसभा, लेणे ३२'),
        visit: bilingual(
          'Allow 25–40 min to reach the northern sector from Kailasa on the route ASI directs you to use, then 25–40 min for the Jain courtyard and carvings. Same admission. Leave time to get back to the gate.',
          'कैलासहून ASI ने सांगितलेल्या मार्गाने उत्तर विभागात पोहोचण्यासाठी २५–४० मिनिटे आणि जैन अंगण व शिल्पांसाठी आणखी २५–४० मिनिटे ठेवा. तेच तिकीट लागू. प्रवेशद्वारापर्यंत परतण्यासाठी वेळ राखा.'
        ),
        href: '/nearby/indra-sabha/'
      }
    ],
    logistics: bilingual(
      'Buy Ellora admission through ASI or at the counter. Ask staff about north-sector access at the entrance before committing to Cave 32. Choose two caves if you have less than three hours.',
      'वेरूळचे तिकीट ASI कडून ऑनलाइन किंवा खिडकीवर घ्या. लेणे ३२ ठरवण्याआधी प्रवेशद्वारावर उत्तर विभागाची वाट विचारा. तीन तासांपेक्षा कमी वेळ असेल तर दोन लेणी निवडा.'
    )
  },
  {
    id: 'nature',
    code: 'N',
    color: '#a9d98f',
    name: bilingual('Ecology · City lake, orchard and hillside', 'निसर्ग · शहरातील तलाव, फळबाग व टेकडी'),
    plan: bilingual(
      'Allow 2½–3½ hours from Delhi Gate to the north-side hillside and back to central Chhatrapati Sambhajinagar. Choose a cool morning, especially for winter birdwatching.',
      'दिल्ली दरवाजापासून शहराच्या उत्तर टेकडीकडे जाऊन मध्यवर्ती छत्रपती संभाजीनगरला परतण्यासाठी अडीच ते साडेतीन तास ठेवा. हिवाळ्यात पक्षीनिरीक्षणासाठी थंड सकाळ निवडा.'
    ),
    stops: [
      {
        name: bilingual('Salim Ali Lake', 'सलीम अली सरोवर'),
        visit: bilingual(
          'Start by Delhi Gate. Spend 25–40 min quietly scanning the water from an open public viewing area after daylight. Check local gate access and fees on the day.',
          'दिल्ली दरवाजाजवळून सुरुवात करा. उजाडल्यावर खुल्या सार्वजनिक जागेतून तलावावर २५–४० मिनिटे शांतपणे नजर ठेवा. प्रवेश आणि शुल्क त्याच दिवशी विचारा.'
        )
      },
      {
        name: bilingual('Himayat Bagh', 'हिमायत बाग'),
        visit: bilingual(
          'Allow 5–15 min on foot for the approach across from the lake. Spend 20–30 min along public paths if the entrance is open. Ask at the gate before entering orchard or nursery areas.',
          'तलावासमोरील बागेच्या प्रवेशापर्यंत ५–१५ मिनिटे पायी ठेवा. दार उघडे असेल तर सार्वजनिक वाटांवर २०–३० मिनिटे घालवा. फळबाग किंवा रोपवाटिकेकडे जाण्यापूर्वी प्रवेशावर विचारा.'
        )
      },
      {
        name: bilingual('Aurangabad Caves hillside', 'औरंगाबाद लेण्यांची टेकडी'),
        visit: bilingual(
          'Take an auto-rickshaw or cab, about 15–30 min from Himayat Bagh. Allow 30–45 min for the open approaches and the view over the city. Ask about steps and buy separate admission if entering the monument.',
          'हिमायत बागेपासून रिक्षा किंवा टॅक्सीने सुमारे १५–३० मिनिटे. खुली प्रवेशवाट आणि शहराचे दृश्य पाहण्यासाठी ३०–४५ मिनिटे ठेवा. पायऱ्यांबद्दल विचारा. स्मारकात जाण्यासाठी स्वतंत्र तिकीट घ्या.'
        )
      }
    ],
    logistics: bilingual(
      'Arrange a pickup from the hillside when you are dropped off. Keep to the lake’s open public areas and trim the outing if gates are closed or the hillside is wet. Combine with Ellora on a separate half-day.',
      'टेकडीवर उतरताना परतीसाठी वाहनाची वेळ ठरवा. तलावाच्या खुल्या सार्वजनिक भागातच थांबा. दार बंद असेल किंवा टेकडी ओली असेल तर फेरी छोटी करा. वेरूळसाठी वेगळा अर्धा दिवस ठेवा.'
    )
  },
  {
    id: 'water',
    code: 'W',
    color: '#81d6ed',
    name: bilingual('Water & views · The Ellora ravine', 'जलदृश्य · वेरूळची घळ'),
    plan: bilingual(
      'In inland Maharashtra, follow the escarpment toward the ravine by Cave 29. Allow 2½–3½ hours from and back to the Ellora gate, including time to check the approach.',
      'समुद्रापासून दूर असलेल्या या भागात कड्यालगत लेणे २९ जवळच्या घळीकडे जा. प्रवेशद्वारापासून जाऊन परतण्यासाठी, वाटेची चौकशी धरून, अडीच ते साडेतीन तास ठेवा.'
    ),
    stops: [
      {
        name: bilingual('Dashavatara, Cave 15', 'दशावतार लेणे १५'),
        visit: bilingual(
          'From the admission area allow 5–15 min on foot. Spend 20–30 min on the open approach and in the cave if the steps suit your group. Morning is cooler. Ellora admission applies.',
          'प्रवेश भागापासून ५–१५ मिनिटे पायी. सकाळी गारवा असतो. पायऱ्या झेपत असतील तर खुल्या वाटेसह लेण्यात २०–३० मिनिटे ठेवा. वेरूळचे तिकीट लागू.'
        ),
        href: '/nearby/ellora-cave-15/'
      },
      {
        name: bilingual('Rameshvara, Cave 21', 'रामेश्वर लेणे २१'),
        visit: bilingual(
          'Walk 10–20 min north by open paths. Spend 15–25 min comparing the shaded forecourt to the exposed cliff above, before the warmer part of the day. Same admission.',
          'खुल्या वाटेने उत्तरेकडे १०–२० मिनिटे चाला. ऊन वाढण्याआधी सावलीचे अंगण व वरचा उघडा कडा पाहण्यासाठी १५–२५ मिनिटे ठेवा. तेच तिकीट लागू.'
        ),
        href: '/nearby/ellora-cave-21/'
      },
      {
        name: bilingual('Dhumar Lena, Cave 29', 'धुमार लेणे २९'),
        visit: bilingual(
          'Allow roughly 30–55 min from Cave 21 via the main access area, including any wait for a permitted transfer. Spend 20–30 min on the open cave approach. Seasonal water is most likely after rain. Same Ellora admission, subject to access on the day.',
          'लेणे २१ पासून मुख्य प्रवेश भागामार्गे साधारण ३०–५५ मिनिटे धरा. अधिकृत वाहनासाठी थांबावे लागल्यास तो वेळ यात धरला आहे. खुल्या प्रवेशवाटेवर २०–३० मिनिटे ठेवा. पावसानंतर हंगामी पाणी दिसण्याची शक्यता अधिक. वेरूळचेच तिकीट लागू. त्या दिवशी प्रवेश खुला आहे का ते विचारा.'
        ),
        href: '/nearby/ellora-cave-29/'
      }
    ],
    logistics: bilingual(
      'Check Cave 29 access with ASI before setting out. Use the open official approach via the main access area. After heavy rain, stay at the open upper path or end at Cave 21. Avoid ravine shortcuts and barriers.',
      'निघण्याआधी लेणे २९ ची वाट ASI कडे विचारा. मुख्य प्रवेश भागामार्गे खुली अधिकृत वाट वापरा. जोरदार पावसानंतर खुल्या वरच्या वाटेपुरते थांबा किंवा लेणे २१ येथे फेरी संपवा. घळीतून आडवाट घेऊ नका व अडथळे ओलांडू नका.'
    )
  },
  {
    id: 'family',
    code: 'F',
    color: '#f7a7bf',
    name: bilingual('Family · Garden, watermill and monument', 'कुटुंब · उद्यान, पाणचक्की व स्मारक'),
    plan: bilingual(
      'Allow 3–4 hours in Chhatrapati Sambhajinagar, from the central bus-stand area north to Bibi Ka Maqbara. Choose this for shorter visits with breaks and door-to-door rides.',
      'छत्रपती संभाजीनगरच्या मध्यवर्ती बसस्थानकाजवळून उत्तरेकडे बीबी का मकबऱ्यापर्यंत ३–४ तास ठेवा. छोटी भेट, मध्ये विश्रांती आणि दारापर्यंत वाहन हवे असल्यास हा मार्ग निवडा.'
    ),
    stops: [
      {
        name: bilingual('Siddharth Garden', 'सिद्धार्थ उद्यान'),
        visit: bilingual(
          'Start near the central bus stand in the morning. Give children 30–45 min for the garden paths. Check the municipal opening day and garden admission before leaving.',
          'सकाळी मध्यवर्ती बसस्थानकाजवळून सुरुवात करा. मुलांना उद्यानातील वाटांसाठी ३०–४५ मिनिटे द्या. निघण्याआधी महापालिकेची उघडण्याची माहिती आणि प्रवेश शुल्क तपासा.'
        )
      },
      {
        name: bilingual('Panchakki watermill', 'पाणचक्की'),
        visit: bilingual(
          'Allow 10–20 min by auto-rickshaw. Spend 20–30 min tracing the water channel from public areas when the site is open. Check its own counter for admission and keep children back from the water.',
          'रिक्षाने १०–२० मिनिटे धरा. स्थळ खुले असेल तर सार्वजनिक भागातून पाण्याचा मार्ग पाहण्यासाठी २०–३० मिनिटे ठेवा. येथील खिडकीवर प्रवेशाची चौकशी करा आणि मुलांना पाण्यापासून दूर ठेवा.'
        )
      },
      {
        name: bilingual('Bibi Ka Maqbara', 'बीबी का मकबरा'),
        visit: bilingual(
          'Continue north by auto-rickshaw or taxi, about 10–20 min. Spend 40–60 min on the garden axis and open paths, ideally before the hottest part of the day. Check separate monument admission through ASI.',
          'रिक्षा किंवा टॅक्सीने उत्तरेकडे सुमारे १०–२० मिनिटे. कडक ऊन पडण्याआधी बागेची मध्यवर्ती वाट व खुले मार्ग पाहण्यासाठी ४०–६० मिनिटे ठेवा. स्मारकाचे वेगळे तिकीट ASI कडे तपासा.'
        ),
        href: '/nearby/bibi-ka-maqbara/'
      }
    ],
    logistics: bilingual(
      'Check the garden’s opening before setting out and start at Panchakki if needed. Use short auto rides through busy streets and choose the outer paths at Bibi if steps are awkward.',
      'निघण्याआधी उद्यान खुले आहे का ते पाहा. गरज पडल्यास पाणचक्कीपासून सुरू करा. गर्दीच्या रस्त्यांसाठी छोट्या रिक्षा फेऱ्या घ्या. पायऱ्या अवघड वाटल्यास मकबऱ्याच्या बाहेरच्या वाटा निवडा.'
    )
  },
  {
    id: 'villages',
    code: 'V',
    color: '#cdb7fa',
    name: bilingual('Countryside · Khuldabad to Verul', 'गाववाटा · खुलताबाद ते वेरूळ'),
    plan: bilingual(
      'Allow 3–4 hours for the town-to-village route, plus the city transfer. From Chhatrapati Sambhajinagar, start in Khuldabad and finish in Verul. Go early when worship queues are a concern.',
      'नगरातून येण्या-जाण्याचा वेळ वेगळा धरून गाववाटांसाठी ३–४ तास ठेवा. छत्रपती संभाजीनगरहून खुलताबादला सुरू करा आणि वेरूळला संपवा. दर्शनाच्या रांगा वाढण्याची शक्यता असेल तर लवकर निघा.'
    ),
    stops: [
      {
        name: bilingual('Bhadra Maruti Temple', 'भद्रा मारुती मंदिर'),
        visit: bilingual(
          'From central Chhatrapati Sambhajinagar allow about 45–75 min by road. Spend 20–40 min plus any queue at this working Hanuman shrine. Check worship times and entry rules with the temple.',
          'मध्यवर्ती छत्रपती संभाजीनगरहून रस्त्याने साधारण ४५–७५ मिनिटे. रांगेचा वेळ सोडून हनुमानाच्या या देवस्थानात २०–४० मिनिटे ठेवा. दर्शनाच्या वेळा व प्रवेशाचे नियम मंदिराकडे तपासा.'
        )
      },
      {
        name: bilingual('Aurangzeb’s tomb, Khuldabad', 'औरंगजेबाची कबर, खुलताबाद'),
        visit: bilingual(
          'Allow 10–20 min via public town lanes or a short auto ride. Spend 15–25 min at the dargah precinct if visitors are admitted. Follow the custodians’ directions for dress, shoes, photography and any access limits.',
          'शहरातील सार्वजनिक गल्ल्यांनी पायी किंवा छोट्या रिक्षा प्रवासासाठी १०–२० मिनिटे धरा. अभ्यागतांना प्रवेश असल्यास दर्गा परिसरासाठी १५–२५ मिनिटे ठेवा. पोशाख, पादत्राणे, फोटो आणि प्रवेशाबद्दल व्यवस्थापकांच्या सूचना पाळा.'
        )
      },
      {
        name: bilingual('Grishneshwar Temple, Verul', 'घृष्णेश्वर मंदिर, वेरूळ'),
        visit: bilingual(
          'Take an auto or taxi for about 15–30 min. Set aside 30–60 min plus any darshan queue. Ask current shrine rules about dress, phones and entry. This is separate from Ellora cave admission.',
          'रिक्षा किंवा टॅक्सीने साधारण १५–३० मिनिटे. दर्शनाच्या रांगेव्यतिरिक्त ३०–६० मिनिटे ठेवा. पोशाख, फोन व प्रवेशाचे सध्याचे नियम मंदिराकडे विचारा. वेरूळ लेण्यांच्या तिकिटापेक्षा ही स्वतंत्र भेट आहे.'
        ),
        href: '/nearby/grishneshwar-temple/'
      }
    ],
    logistics: bilingual(
      'Agree on waiting time and the return fare with your driver. By bus, confirm the Khuldabad stop, the onward connection and the last return before leaving town. Long queues are a reason to leave more time in Verul.',
      'चालकाशी थांबण्याचा वेळ व परतीचे भाडे आधी ठरवा. बसने जाताना खुलताबादचा थांबा, पुढची जोडबस आणि शेवटची परतीची बस शहर सोडण्याआधी तपासा. रांगा मोठ्या असतील तर वेरूळसाठी पुरेसा वेळ ठेवा.'
    )
  }
];

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const translations = {
    en: {
        ourBlueMarbleTitle: 'Our Blue Marble',
        ourBlueMarbleDescription: 'Gaze upon our beautiful home from space. See the swirling white clouds, vast blue oceans, and continents of our world.',
        ourBlueMarbleDetailedDescription: 'These breathtaking "Blue Marble" images are more than just pictures; they are comprehensive portraits of our planet. Captured by satellites like NASA\'s Suomi NPP, they are often composites of multiple scans taken over a day to provide a clear, cloud-free view. These images are vital for scientists studying weather patterns, monitoring climate change, and understanding the delicate, interconnected systems of Earth. From the vast expanse of the Sahara Desert to the swirling fury of a hurricane, every detail tells a story about the dynamic world we live in.',
        theWorldAtNightTitle: 'The World at Night',
        theWorldAtNightDescription: "Discover the glowing web of city lights that reveals human presence across the globe. These 'Black Marble' images show us where we live.",
        theWorldAtNightDetailedDescription: 'The "Black Marble" series transforms our view of the planet after dark. By stitching together satellite imagery of Earth at night, NASA creates a stunning map of human settlement and activity. Scientists use this data to study urbanization, track economic development, and even manage disaster response by identifying power outages. These glowing webs of light also highlight the issue of light pollution and its impact on the natural world, offering a unique perspective on humanity\'s footprint.',
        moonscapesTitle: 'Moonscapes',
        moonscapesDescription: "Explore the rugged surface of our Moon in incredible detail. Fly over vast craters and towering mountains, all mapped by NASA's LRO.",
        moonscapesDetailedDescription: 'Journey to our closest celestial neighbor through the eyes of NASA\'s Lunar Reconnaissance Orbiter (LRO). Since 2009, the LRO has been mapping the Moon in unprecedented detail. Its powerful cameras have revealed a world of stark beauty, from the colossal Tycho Crater to the permanently shadowed regions at the poles, which may hold frozen water. This data is crucial for planning future lunar missions, identifying potential resources, and unraveling the Moon\'s long and violent history.',
        journeyToDawnOfTimeTitle: 'Journey to the Dawn of Time',
        journeyToDawnOfTimeDescription: 'Travel billions of years back in time! This amazing view from the James Webb Space Telescope reveals thousands of galaxies.',
        journeyToDawnOfTimeDetailedDescription: 'Behold one of the deepest images of the universe ever taken. Captured by the James Webb Space Telescope (JWST), this image is a window into the past, showing galaxies as they existed over 13 billion years ago. JWST uses infrared light to see through cosmic dust, revealing the first stars and galaxies beginning to form after the Big Bang. Each point of light is a distant galaxy, some of which are among the earliest and most distant objects ever observed, fundamentally changing our understanding of cosmic evolution.',
        postcardsFromMarsTitle: 'Postcards from Mars',
        postcardsFromMarsDescription: 'Join NASA rovers like Curiosity and Perseverance on their adventure across the Red Planet, exploring for signs of past life.',
        postcardsFromMarsDetailedDescription: 'These images are your front-row seat to the exploration of Mars. Sent back by robotic explorers like the Curiosity and Perseverance rovers, they show a world of rusty red rocks, ancient riverbeds, and towering dust devils. The primary mission of these rovers is to search for signs of past microbial life by studying the planet\'s geology and climate. Each panoramic view and close-up shot of a rock texture helps scientists piece together the history of Mars and determine if it ever hosted life.',
        backButton: 'Back',
        resetButton: 'Reset',
        aboutTitle: 'Embiggen Your Eyes',
        aboutSubtitle: '(Now the world is in your hands)',
        aboutP1: 'This interactive explorer was created for the NASA International Space Apps Challenge, addressing the "Embiggen Your Eyes!" challenge.',
        aboutP2: 'Our goal is to provide an immersive platform for browsing authentic NASA imagery. You can zoom, pan, and switch between high-resolution images to uncover the secrets of our universe.',
        aboutP3: 'Explore, discover, and let your curiosity guide you through the cosmos.',
        teamTitle: 'The Team: Big Bang Makers',
        teamLeader: 'Team Leader',
        appProgrammer: 'Application Programmer',
        designer: 'Designer',
        researcher: 'Researcher',
        searchPlaceholder: 'Search datasets...',
        mainTitle: 'Embiggen Your Eyes',
        exploreButton: 'Explore',
        exploreImagesButton: 'Explore Images',
        exploreMapsButton: 'Explore Maps',
        welcomeTitle: 'Welcome',
        welcomeMessage: 'Welcome to Embiggen Your Eyes, an app for the NASA Space Apps Challenge that introduces you to the world around you in high quality, created by the Big Bang Makers team.',
        continueButton: 'Start',
        resetAppButton: 'Reset App',
        resetAppConfirm: 'Are you sure you want to reset the application? This will show the welcome screen on the next launch.',
    },
    ar: {
        ourBlueMarbleTitle: 'كوكبنا الأزرق',
        ourBlueMarbleDescription: 'تأمل كوكبنا الجميل من الفضاء. شاهد السحب البيضاء الدوامة، والمحيطات الزرقاء الشاسعة، وقارات عالمنا.',
        ourBlueMarbleDetailedDescription: 'إن صور "الكوكب الأزرق" المذهلة هذه هي أكثر من مجرد صور؛ إنها لوحات شاملة لكوكبنا. تم التقاطها بواسطة أقمار صناعية مثل Suomi NPP التابع لناسا، وهي غالبًا ما تكون تجميعًا لمسحات متعددة تم التقاطها على مدار يوم لتوفير رؤية واضحة وخالية من السحب. هذه الصور حيوية للعلماء الذين يدرسون أنماط الطقس، ويراقبون تغير المناخ، ويفهمون أنظمة الأرض الدقيقة والمترابطة. من الامتداد الشاسع للصحراء الكبرى إلى الدوامة الغاضبة لإعصار، كل تفصيل يروي قصة عن العالم الديناميكي الذي نعيش فيه.',
        theWorldAtNightTitle: 'العالم ليلاً',
        theWorldAtNightDescription: 'اكتشف الشبكة المتوهجة من أضواء المدن التي تكشف عن الوجود البشري في جميع أنحاء العالم. تُظهر لنا صور "الكوكب المظلم" هذه أين نعيش.',
        theWorldAtNightDetailedDescription: 'سلسلة "الكوكب المظلم" تغير رؤيتنا للكوكب بعد حلول الظلام. من خلال تجميع صور الأقمار الصناعية للأرض ليلاً، تنشئ ناسا خريطة مذهلة للمستوطنات والأنشطة البشرية. يستخدم العلماء هذه البيانات لدراسة التوسع الحضري، وتتبع التنمية الاقتصادية، وحتى إدارة الاستجابة للكوارث عن طريق تحديد انقطاع التيار الكهربائي. تسلط هذه الشبكات المضيئة من الضوء أيضًا الضوء على قضية التلوث الضوئي وتأثيره على العالم الطبيعي، مما يقدم منظورًا فريدًا لبصمة البشرية.',
        moonscapesTitle: 'مشاهد قمرية',
        moonscapesDescription: "استكشف سطح قمرنا الوعر بتفاصيل مذهلة. حلّق فوق الفوهات الشاسعة والجبال الشاهقة، وكلها تم رسم خرائط لها بواسطة مسبار الاستطلاع المداري القمري.",
        moonscapesDetailedDescription: 'انطلق في رحلة إلى أقرب جيراننا السماويين من خلال عيون مسبار الاستطلاع المداري القمري (LRO) التابع لناسا. منذ عام 2009، يقوم LRO برسم خرائط للقمر بتفاصيل غير مسبوقة. كشفت كاميراته القوية عن عالم من الجمال الصارخ، من فوهة تايكو الضخمة إلى المناطق المظللة بشكل دائم في القطبين، والتي قد تحتوي على مياه متجمدة. هذه البيانات حاسمة لتخطيط البعثات القمرية المستقبلية، وتحديد الموارد المحتملة، وكشف تاريخ القمر الطويل والعنيف.',
        journeyToDawnOfTimeTitle: 'رحلة إلى فجر الزمن',
        journeyToDawnOfTimeDescription: 'سافر مليارات السنين إلى الماضي! يكشف هذا المنظر المذهل من تلسكوب جيمس ويب الفضائي عن آلاف المجرات.',
        journeyToDawnOfTimeDetailedDescription: 'تأمل واحدة من أعمق صور الكون التي تم التقاطها على الإطلاق. هذه الصورة، التي التقطها تلسكوب جيمس ويب الفضائي (JWST)، هي نافذة على الماضي، تُظهر المجرات كما كانت موجودة قبل أكثر من 13 مليار سنة. يستخدم JWST ضوء الأشعة تحت الحمراء للرؤية من خلال الغبار الكوني، كاشفاً عن النجوم والمجرات الأولى التي بدأت تتشكل بعد الانفجار العظيم. كل نقطة ضوء هي مجرة بعيدة، بعضها من بين أقدم وأبعد الأجسام التي تمت ملاحظتها على الإطلاق، مما يغير فهمنا للتطور الكوني بشكل أساسي.',
        postcardsFromMarsTitle: 'بطاقات بريدية من المريخ',
        postcardsFromMarsDescription: 'انضم إلى جوّالات ناسا مثل كيوريوسيتي وبرسفيرنس في مغامرتهم عبر الكوكب الأحمر بحثًا عن علامات حياة سابقة.',
        postcardsFromMarsDetailedDescription: 'هذه الصور هي مقعدك في الصف الأمامي لاستكشاف المريخ. تم إرسالها بواسطة مستكشفين آليين مثل جوّالتي كيوريوسيتي وبرسفيرنس، وهي تُظهر عالماً من الصخور الحمراء الصدئة، ومجاري الأنهار القديمة، وعواصف الغبار الشاهقة. المهمة الأساسية لهذه الجوّالات هي البحث عن علامات حياة ميكروبية سابقة من خلال دراسة جيولوجيا الكوكب ومناخه. كل منظر بانورامي ولقطة مقربة لنسيج صخري تساعد العلماء على تجميع تاريخ المريخ وتحديد ما إذا كان قد استضاف حياة في أي وقت مضى.',
        backButton: 'رجوع',
        resetButton: 'إعادة ضبط',
        aboutTitle: 'وسّع آفاقك',
        aboutSubtitle: '(الان اصبح العالم بين يديك)',
        aboutP1: 'تم إنشاء هذا المستكشف التفاعلي لتحدي تطبيقات الفضاء الدولي التابع لناسا، لمواجهة تحدي "Embiggen Your Eyes!".',
        aboutP2: 'هدفنا هو توفير منصة غامرة لتصفح صور ناسا الأصلية. يمكنك التكبير والتحريك والتبديل بين الصور عالية الدقة لكشف أسرار كوننا.',
        aboutP3: 'استكشف، اكتشف، ودع فضولك يرشدك عبر الكون.',
        teamTitle: 'الفريق: Big Bang Makers',
        teamLeader: 'قائد الفريق',
        appProgrammer: 'مبرمج التطبيق',
        designer: 'المصمم',
        researcher: 'الباحث',
        searchPlaceholder: 'ابحث في البيانات...',
        mainTitle: 'وسّع آفاقك',
        exploreButton: 'استكشف',
        exploreImagesButton: 'استكشاف الصور',
        exploreMapsButton: 'استكشاف الخرائط',
        welcomeTitle: 'أهلاً بك',
        welcomeMessage: 'مرحبا في تطبيق Embiggen Your Eyes التابع لمسابقه ناسا سبيس ابس الذي يعرفك علي العالم من حولك بجوده عاليه والذي تم صنعه علي يد فريق Big Bang Makers',
        continueButton: 'ابدأ',
        resetAppButton: 'إعادة ضبط التطبيق',
        resetAppConfirm: 'هل أنت متأكد من رغبتك في إعادة ضبط التطبيق؟ سيؤدي هذا إلى إظهار شاشة الترحيب عند التشغيل التالي.',
    }
};

const idToKeyMap = {
    earth: 'ourBlueMarble',
    night: 'theWorldAtNight',
    lunar: 'moonscapes',
    deep: 'journeyToDawnOfTime',
    mars: 'postcardsFromMars'
};

const topicsData = [
  { id: 'earth', thumbnailUrl: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000720/GSFC_20171208_Archive_e000720~large.jpg', imageUrls: ['https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000720/GSFC_20171208_Archive_e000720~large.jpg', 'https://images-assets.nasa.gov/image/iss068e044882/iss068e044882~large.jpg', 'https://images-assets.nasa.gov/image/PIA00139/PIA00139~large.jpg'], mapUrls: [] },
  { id: 'night', thumbnailUrl: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e002131/GSFC_20171208_Archive_e002131~large.jpg', imageUrls: ['https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e002131/GSFC_20171208_Archive_e002131~large.jpg', 'https://images-assets.nasa.gov/image/iss068e038932/iss068e038932~large.jpg', 'https://images-assets.nasa.gov/image/iss067e008935/iss067e008935~large.jpg'], mapUrls: [] },
  { id: 'lunar', thumbnailUrl: 'https://images-assets.nasa.gov/image/LRO_8_23_13_Tycho_crater/LRO_8_23_13_Tycho_crater~large.jpg', imageUrls: ['https://images-assets.nasa.gov/image/LRO_8_23_13_Tycho_crater/LRO_8_23_13_Tycho_crater~large.jpg'], mapUrls: ['https://images-assets.nasa.gov/image/PIA13511/PIA13511~large.jpg', 'https://images-assets.nasa.gov/image/LRO-WAC-Shackleton-1024/LRO-WAC-Shackleton-1024~large.jpg'] },
  { id: 'deep', thumbnailUrl: 'https://images-assets.nasa.gov/image/jwst-220712-01/jwst-220712-01~large.jpg', imageUrls: ['https://images-assets.nasa.gov/image/jwst-220712-01/jwst-220712-01~large.jpg', 'https://images-assets.nasa.gov/image/hubble-heic0406a-4k/hubble-heic0406a-4k~large.jpg', 'https://images-assets.nasa.gov/image/hubble-heic1502a-4k/hubble-heic1502a-4k~large.jpg'], mapUrls: [] },
  { id: 'mars', thumbnailUrl: 'https://images-assets.nasa.gov/image/PIA24483/PIA24483~large.jpg', imageUrls: ['https://images-assets.nasa.gov/image/PIA24483/PIA24483~large.jpg', 'https://images-assets.nasa.gov/image/PIA25723/PIA25723~large.jpg', 'https://images-assets.nasa.gov/image/PIA25173/PIA25173~large.jpg'], mapUrls: [] }
];

const generateTopics = (lang) => {
    const langTranslations = translations[lang];
    return topicsData.map(topic => {
        const key = idToKeyMap[topic.id];
        return {
            ...topic,
            title: langTranslations[`${key}Title`],
            description: langTranslations[`${key}Description`],
            detailedDescription: langTranslations[`${key}DetailedDescription`]
        };
    });
};

const topicsEn = generateTopics('en');
const topicsAr = generateTopics('ar');

const BackArrowIcon = ({ onClick, t }) => (
    <button className="floating-back-button" onClick={onClick} aria-label={t.backButton}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
    </button>
);


function ImageViewer({ topic, contentType, onClose, language, t, isExiting }) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageLoading, setIsImageLoading] = useState(true);

  const imageRef = useRef(null);
  const lastMousePosition = useRef({ x: 0, y: 0 });
  
  const urls = contentType === 'images' ? topic.imageUrls : topic.mapUrls;

  useEffect(() => {
    handleReset();
    setIsImageLoading(true);
  }, [currentImageIndex, contentType]);


  const handleZoomIn = () => setScale(prev => Math.min(prev * 1.2, 5));
  const handleZoomOut = () => setScale(prev => Math.max(prev / 1.2, 0.5));
  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (scale > 1) {
      e.preventDefault();
      setIsDragging(true);
      lastMousePosition.current = { x: e.clientX, y: e.clientY };
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && scale > 1) {
      e.preventDefault();
      const dx = e.clientX - lastMousePosition.current.x;
      const dy = e.clientY - lastMousePosition.current.y;
      setPosition(prev => ({ x: prev.x + dx, y: prev.y + dy }));
      lastMousePosition.current = { x: e.clientX, y: e.clientY };
    }
  };
  
  const handleNextImage = () => {
    setCurrentImageIndex(prev => (prev + 1) % urls.length);
  };
  
  const handlePrevImage = () => {
    setCurrentImageIndex(prev => (prev - 1 + urls.length) % urls.length);
  };

  const handleMouseUp = () => setIsDragging(false);
  const handleMouseLeave = () => setIsDragging(false);


  return (
    <div className={`image-viewer view-container ${isExiting ? 'exiting' : ''}`}>
      <BackArrowIcon onClick={onClose} t={t} />
       {urls.length > 1 && <button className="nav-arrow left" onClick={handlePrevImage}>&#10094;</button>}
      <main 
        className={`image-container ${isDragging ? 'grabbing' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        <img
          ref={imageRef}
          key={`${contentType}-${currentImageIndex}`}
          src={urls[currentImageIndex]}
          alt={`${topic.title} - ${contentType} ${currentImageIndex + 1}`}
          className={`viewer-image ${isImageLoading ? 'loading' : ''}`}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          }}
          onLoad={() => setIsImageLoading(false)}
        />
      </main>
      {urls.length > 1 && <button className="nav-arrow right" onClick={handleNextImage}>&#10095;</button>}
      <div className="viewer-toolbar">
        <button className="cta-button" onClick={handleZoomOut}>-</button>
        <span className="image-counter">{currentImageIndex + 1} / {urls.length}</span>
        <button className="cta-button" onClick={handleReset}>{t.resetButton}</button>
        <button className="cta-button" onClick={handleZoomIn}>+</button>
      </div>
    </div>
  );
}

function AboutModal({ onClose, onReset, t }) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="about-modal" onClick={e => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>&times;</button>
                <h2>{t.aboutTitle}</h2>
                <p className="about-subtitle">{t.aboutSubtitle}</p>
                <p>{t.aboutP1}</p>
                <p>{t.aboutP2}</p>
                <p>{t.aboutP3}</p>
                <div className="team-section">
                    <h3>{t.teamTitle}</h3>
                    <ul>
                        <li><strong>{t.teamLeader}:</strong> Ahmed Mohamed Salah Ahmed El-Monayer</li>
                        <li><strong>{t.appProgrammer}:</strong> Ahmed Mohamed Ahmed Mobark</li>
                        <li><strong>{t.designer}:</strong> Mohamed Ahmed Al-Rifai</li>
                        <li><strong>{t.researcher}:</strong> Ahmed Saeed Helmy Abdul Sami</li>
                    </ul>
                </div>
                <div className="modal-actions">
                  <button className="cta-button reset-button" onClick={onReset}>{t.resetAppButton}</button>
                </div>
            </div>
        </div>
    );
}

function TopicDetails({ topic, onClose, onExplore, t, isExiting }) {
  const hasImages = topic.imageUrls && topic.imageUrls.length > 0;
  const hasMaps = topic.mapUrls && topic.mapUrls.length > 0;

  return (
    <div className={`topic-details-container view-container ${isExiting ? 'exiting' : ''}`}>
      <BackArrowIcon onClick={onClose} t={t} />
      <main className="details-content">
        <img src={topic.thumbnailUrl} alt={topic.title} className="details-header-image" />
        <h1 className="details-title">{topic.title}</h1>
        {topic.detailedDescription.split('\n').map((paragraph, index) => (
          <p key={index} className="details-text">{paragraph}</p>
        ))}
        <div className="details-actions">
          {hasImages && (
            <button className="cta-button" onClick={() => onExplore('images')}>
              {t.exploreImagesButton}
            </button>
          )}
          {hasMaps && (
            <button className="cta-button" onClick={() => onExplore('maps')}>
              {t.exploreMapsButton}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

function SpaceMapViewer({ onClose, t, isExiting }) {
  return (
    <div className={`space-map-container ${isExiting ? 'exiting' : ''}`}>
      <BackArrowIcon onClick={onClose} t={t} />
      <iframe
        src="https://eyes.nasa.gov/apps/solar-system/"
        title="NASA's Eyes on the Solar System"
        className="space-map-iframe"
        allowFullScreen
      ></iframe>
    </div>
  );
}


// Icon Components
const HomeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
);
const PlanetIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 18a6 6 0 0 0 0-12 6 6 0 0 0 0 12z"></path>
        <path d="M22 12c0-4-4-7-10-7s-10 3-10 7 4 7 10 7 10-3 10-7z"></path>
    </svg>
);
const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const LanguageIcon = ({ lang }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        <text x="12" y="15" textAnchor="middle" fontSize="8" fill="currentColor" stroke="none">{lang.toUpperCase()}</text>
    </svg>
);


function AppToolbar({ onSearchChange, onAboutClick, onHomeClick, onMapClick, onLanguageToggle, searchTerm, t, language }) {
    const [isSearchActive, setIsSearchActive] = useState(false);
    const searchInputRef = useRef(null);

    useEffect(() => {
        if (isSearchActive && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isSearchActive]);

    const handleSearchToggle = () => {
        if (isSearchActive) {
            onSearchChange(''); 
        }
        setIsSearchActive(!isSearchActive);
    };

    const handleHomeClick = () => {
        onHomeClick();
        if(isSearchActive) {
            setIsSearchActive(false);
        }
    }

    return (
        <div className={`app-toolbar ${isSearchActive ? 'search-active' : ''}`}>
            {isSearchActive ? (
                <>
                    <input
                        ref={searchInputRef}
                        type="text"
                        className="search-input"
                        placeholder={t.searchPlaceholder}
                        value={searchTerm}
                        onChange={e => onSearchChange(e.target.value)}
                    />
                    <button className="toolbar-button" onClick={handleSearchToggle}>
                        <CloseIcon />
                    </button>
                </>
            ) : (
                <>
                    <button className="toolbar-button" onClick={handleHomeClick}>
                        <HomeIcon />
                    </button>
                    <button className="toolbar-button" onClick={handleSearchToggle}>
                        <SearchIcon />
                    </button>
                    <button className="toolbar-button" onClick={onMapClick}>
                        <PlanetIcon />
                    </button>
                    <button className="toolbar-button" onClick={onAboutClick}>
                        <InfoIcon />
                    </button>
                    <button className="toolbar-button" onClick={onLanguageToggle}>
                        <LanguageIcon lang={language === 'en' ? 'ar' : 'en'} />
                    </button>
                </>
            )}
        </div>
    );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [language, setLanguage] = useState('en');
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isPageExiting, setIsPageExiting] = useState(false);

  const [hasVisited, setHasVisited] = useState(() => {
    try {
        return localStorage.getItem('hasVisited') === 'true';
    } catch (e) {
        return false;
    }
  });

  const [currentView, setCurrentView] = useState(hasVisited ? 'explorer' : 'welcome');
  const [showWelcome, setShowWelcome] = useState(!hasVisited);
  
  const [activeTopic, setActiveTopic] = useState(null);
  const [viewerContentType, setViewerContentType] = useState('images'); // 'images' or 'maps'


  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 6500);

    return () => clearTimeout(timer);
  }, []);

  const handleContinue = () => {
    setIsExiting(true);
    setTimeout(() => {
      try {
        localStorage.setItem('hasVisited', 'true');
      } catch(e) {
        console.error("Failed to set localStorage item 'hasVisited'", e);
      }
      setShowWelcome(false);
      setCurrentView('explorer');
    }, 500);
  };
  
  const handleSelectTopic = (topic) => {
    setIsFadingOut(true);
    setTimeout(() => {
        setActiveTopic(topic);
        setCurrentView('details');
        setIsFadingOut(false);
    }, 400);
  };
  
  const handleLanguageToggle = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  const handleExplore = (contentType) => {
    setViewerContentType(contentType);
    setCurrentView('viewer');
  };

  const handlePageClose = (targetView) => {
    setIsPageExiting(true);
    setTimeout(() => {
        setCurrentView(targetView);
        if (targetView === 'explorer') {
            setActiveTopic(null);
        }
        setIsPageExiting(false);
    }, 500); // Duration should match the CSS slide-out animation
  };

  const handleResetApp = () => {
    if (window.confirm(t.resetAppConfirm)) {
      try {
        localStorage.removeItem('hasVisited');
        window.location.reload();
      } catch (e) {
        console.error("Failed to reset app state.", e);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="splash-screen">
        <div className="splash-content">
          <svg className="worm-logo-svg" viewBox="0 0 450 120" xmlns="http://www.w3.org/2000/svg">
            <text x="50%" y="50%" dy=".35em" textAnchor="middle" className="worm-logo-text">
              NASA
            </text>
          </svg>
          <svg className="circle-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <circle className="circle-path" cx="100" cy="100" r="80" strokeWidth="5" fill="transparent" />
          </svg>
        </div>
      </div>
    );
  }

  const DataExplorer = () => {
      const [searchTerm, setSearchTerm] = useState('');
      const [showAboutModal, setShowAboutModal] = useState(false);
      const currentTopics = language === 'ar' ? topicsAr : topicsEn;

      const filteredTopics = currentTopics.filter(topic => 
          topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          topic.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      const handleHomeClick = () => {
          setSearchTerm('');
          if(currentView !== 'explorer') {
              handlePageClose('explorer');
          }
      };
      
      const handleMapClick = () => {
          setCurrentView('spaceMap');
      }

      return (
          <>
              {showAboutModal && <AboutModal onClose={() => setShowAboutModal(false)} onReset={handleResetApp} t={t} />}
              <AppToolbar 
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm} 
                  onAboutClick={() => setShowAboutModal(true)}
                  onHomeClick={handleHomeClick}
                  onMapClick={handleMapClick}
                  onLanguageToggle={handleLanguageToggle}
                  t={t}
                  language={language}
              />
              <div className={`explorer-container ${isFadingOut ? 'fading-out' : ''}`}>
                   <header className="explorer-header">
                      <h1 className="main-title">{t.mainTitle}</h1>
                  </header>
                  <main className="topics-grid">
                      {filteredTopics.map((topic, index) => (
                          <div className="topic-card" key={topic.id + language} style={{ animationDelay: `${index * 0.1}s` }}>
                              <img src={topic.thumbnailUrl} alt={topic.title} className="card-image" />
                              <div className="card-content">
                                  <h3>{topic.title}</h3>
                                  <p>{topic.description}</p>
                                  <button className="cta-button explore-button" onClick={() => handleSelectTopic(topic)}>{t.exploreButton}</button>
                              </div>
                          </div>
                      ))}
                  </main>
              </div>
          </>
      );
  }

  if (currentView === 'welcome' && showWelcome) {
    return (
        <div className={`container welcome-container ${isExiting ? 'container-fade-out' : ''}`}>
           <button className="toolbar-button welcome-lang-toggle" onClick={handleLanguageToggle}>
              <LanguageIcon lang={language === 'en' ? 'ar' : 'en'} />
           </button>
          <header>
            <h1>{t.welcomeTitle}</h1>
          </header>
          <main>
            <div className="welcome-content">
              <p className="welcome-message">{t.welcomeMessage}</p>
              <button className="cta-button" onClick={handleContinue}>{t.continueButton}</button>
            </div>
          </main>
        </div>
    );
  }

  const renderCurrentView = () => {
    if (currentView === 'details' && activeTopic) {
        return <TopicDetails 
            topic={activeTopic}
            onClose={() => handlePageClose('explorer')}
            onExplore={handleExplore}
            t={t}
            isExiting={isPageExiting && currentView === 'details'}
        />
    }
  
    if (currentView === 'viewer' && activeTopic) {
        return <ImageViewer 
            topic={activeTopic}
            contentType={viewerContentType}
            onClose={() => handlePageClose('details')}
            language={language} 
            t={t} 
            isExiting={isPageExiting && currentView === 'viewer'}
        />;
    }
    
    if (currentView === 'spaceMap') {
        return <SpaceMapViewer
            onClose={() => handlePageClose('explorer')}
            t={t}
            isExiting={isPageExiting && currentView === 'spaceMap'}
        />
    }

    return null;
  }
  
  return (
    <>
      <DataExplorer />
      {renderCurrentView()}
    </>
  );
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
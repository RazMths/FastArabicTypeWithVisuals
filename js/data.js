// Infinite Maze Studios — Stories (zero diacritics) & Imaginative Words
// Literary Arabic stories — ZERO diacritics, each sentence mapped to its own bespoke 2.5D paper scene
    const STORIES = [
      {
        id: 'station',
        title: 'محطة القطار قبل الغروب',
        theme: 'تأمل',
        text: 'كان المقعد الخشبي على الرصيف الثالث باردا ومعتادا على انتظار الغرباء. جلس الرجل يراقب عقارب الساعة المعلقة فوق السقف الزجاجي، وقد أدرك أخيرا أن القطار الذي كان يركض خلفه طوال السنوات الماضية لم يكن يحمل وجهته الحقيقية. في لحظة صمت قصيرة، امتزج صوت الريح بصافرة بعيدة، فابتسم وطوى تذكرته في جيبه بهدوء، ثم قرر أن يمشي قليلا نحو الشارع المفتوح خارج المحطة ليرى المدينة بعين لا تبحث عن الاستعجال.',
        scenes: [
          { startWord: 0,  key: 'st-1', caption: 'لقطة قريبة على المقعد الخشبي البارد في الرصيف الثالث مع نسيم المساء.', cam: { tx: 0, ty: 0, tz: 18, rx: 2, ry: 2, scale: 1.03 } },
          { startWord: 11, key: 'st-2', caption: 'يرفع الرجل نظره نحو الساعة المعلقة فوق السقف الزجاجي.', cam: { tx: 0, ty: 4, tz: 22, rx: -2, ry: -2, scale: 1.05 } },
          { startWord: 21, key: 'st-3', caption: 'غيمة فكر تكشف أن القطار الذي ركض خلفه لم يكن يحمل وجهته الحقيقية.', cam: { tx: 0, ty: 0, tz: 12, rx: 1.5, ry: 3, scale: 1.02 } },
          { startWord: 36, key: 'st-4', caption: 'تمتزج الريح بصافرة بعيدة، فيبتسم ويطوي تذكرته في جيبه بهدوء.', cam: { tx: 0, ty: 0, tz: 20, rx: 2, ry: -2.5, scale: 1.04 } },
          { startWord: 52, key: 'st-5', caption: 'يمشي بخطى هادئة خارج بوابة المحطة نحو الشارع المفتوح وأضواء المدينة.', cam: { tx: -6, ty: 0, tz: 14, rx: 2, ry: -4, scale: 1.03 } }
        ]
      },
      {
        id: 'coffee',
        title: 'دفتر الحسابات القديم',
        theme: 'ذاكرة',
        text: 'في الزاوية الشرقية من المتجر العتيق، ما زال النجار يحتفظ بدفتر جلدي أصفر الأوراق لا يسجل فيه أسعار الخشب فقط، بل يكتب هوامش صغيرة عن أصحاب الطاولات والمقاعد التي صنعها. كان يقول إن كل قطعة خشب تحمل أثر الوقت، وإن القهوة المسائية في هدوء الورشة تعيد ترتيب الأفكار المتعبة. حين فتح الدفتر ذلك المساء، توقف عند سطر كتبه قبل عشرين عاما: إتقان العمل الصغير يبني حياة لا تشعر بالحاجة إلى التبرير.',
        scenes: [
          { startWord: 0,  key: 'cf-1', caption: 'النجار في الزاوية الشرقية من ورشته العتيقة يحتفظ بدفتره الجلدي.', cam: { tx: 0, ty: 0, tz: 12, rx: 2, ry: 3, scale: 1.02 } },
          { startWord: 19, key: 'cf-2', caption: 'يكتب هوامش صغيرة وتطفو فوق الصفحات صور الطاولات والمقاعد.', cam: { tx: 0, ty: 2, tz: 22, rx: 3, ry: -2, scale: 1.04 } },
          { startWord: 28, key: 'cf-3', caption: 'حلقات الخشب وبخار القهوة المسائية يعيدان ترتيب الأفكار المتعبة.', cam: { tx: 0, ty: 0, tz: 16, rx: 2, ry: 2, scale: 1.03 } },
          { startWord: 47, key: 'cf-4', caption: 'ضوء المصباح يسلط على سطر عمره عشرون عاما عن إتقان العمل الصغير.', cam: { tx: 0, ty: 0, tz: 26, rx: 3, ry: -3, scale: 1.05 } }
        ]
      },
      {
        id: 'lamp',
        title: 'المصباح الذي لم ينطفئ',
        theme: 'انضباط',
        text: 'بعد منتصف الليل تهدأ الشوارع وتنخفض أصوات السيارات حتى تبدو الغرفة وكأنها جزيرة صغيرة وسط بحر واسع. اعتادت الكاتبة أن تترك مصباحها النحاسي مضاء لساعة واحدة فقط تقرأ فيها ما كتبته صباحا بعين هادئة ومنصفة. لم تكن تنتظر لحظة إلهام مفاجئة، بل كانت تؤمن بأن الكلمات الواضحة تأتي لمن يجلس أمام الورقة بصدق كل يوم، ويحذف الزائد دون أن يأسف على ما تعب في صياغته.',
        scenes: [
          { startWord: 0,  key: 'lp-1', caption: 'منتصف الليل: تبدو الغرفة المضاءة كجزيرة صغيرة هادئة وسط بحر واسع.', cam: { tx: 0, ty: 0, tz: 10, rx: 2, ry: 3, scale: 1.02 } },
          { startWord: 18, key: 'lp-2', caption: 'تحت المصباح النحاسي لساعة واحدة، تقرأ الكاتبة مسودة الصباح بهدوء.', cam: { tx: 0, ty: 0, tz: 22, rx: 2.5, ry: -2, scale: 1.04 } },
          { startWord: 36, key: 'lp-3', caption: 'لا تنتظر إلهاما مفاجئا، بل تجلس أمام الورقة بصدق وانضباط كل يوم.', cam: { tx: 0, ty: 0, tz: 16, rx: 2, ry: 2.5, scale: 1.03 } },
          { startWord: 53, key: 'lp-4', caption: 'تشطب الزائد بقلم أحمر واثق فتصفو السطور وتبقى الكلمات الصادقة.', cam: { tx: 0, ty: 0, tz: 24, rx: 3, ry: -3, scale: 1.05 } }
        ]
      },
      {
        id: 'letter',
        title: 'رسالة بين صفحات كتاب',
        theme: 'حياة',
        text: 'سقطت الورقة المطوية من منتصف كتاب مستعار بينما كان يقلب الصفحات في المقهى المجاور للجامعة. لم يكن عليها توقيع ولا تاريخ واضح، سوى بضعة أسطر بخط متزن تقول: نحن لا نؤجل الاعتذار لأننا نجهل قيمته، بل لأننا ننتظر لحظة نكون فيها أقل خوفا من أن يفهمنا الآخرون ببطء. أعاد الرجل الورقة إلى مكانها بحذر، وشعر أن الكتاب الذي استعاره من أجل معلومة عابرة قد منحه فكرة أعمق مما كان يتوقع.',
        scenes: [
          { startWord: 0,  key: 'lt-1', caption: 'في مقهى الجامعة الهادئ، تنزلق ورقة مطوية من منتصف كتاب مستعار.', cam: { tx: 0, ty: 0, tz: 14, rx: 2, ry: 3, scale: 1.02 } },
          { startWord: 16, key: 'lt-2', caption: 'لقطة قريبة على الرسالة المفتوحة: سطور متزنة بلا توقيع ولا تاريخ.', cam: { tx: 0, ty: 2, tz: 26, rx: 1, ry: -2, scale: 1.05 } },
          { startWord: 30, key: 'lt-3', caption: 'تأمل في قيمة الاعتذار والشجاعة الهادئة أمام فهم الآخرين.', cam: { tx: 0, ty: 0, tz: 16, rx: 2, ry: 2.5, scale: 1.03 } },
          { startWord: 50, key: 'lt-4', caption: 'يعيد الورقة بحذر إلى الكتاب وقد أضاءت في ذهنه فكرة أعمق.', cam: { tx: 0, ty: 0, tz: 22, rx: 2.5, ry: -3, scale: 1.04 } }
        ]
      },
      {
        id: 'road',
        title: 'الطريق الجبلي بعد المطر',
        theme: 'سكينة',
        text: 'حين ينقطع المطر فوق التلال في أواخر الخريف، تتغير ألوان الحجارة ويصبح الهواء ثقيلا برائحة التراب والأعشاب البرية. سلك المسافر الطريق الملتوي ببطء، وفتح النافذة قليلا كي يسمع جريان الماء في القنوات الجانبية. هناك لحظات نادرة تشعر فيها أنك لا تحتاج إلى خطة جديدة ولا إلى نصيحة إضافية، بل إلى مسافة كافية بينك وبين الضجيج اليومي كي تسمع ما كان قلبك يحاول قوله طوال الوقت.',
        scenes: [
          { startWord: 0,  key: 'rd-1', caption: 'تنقطع آخر قطرات المطر فوق التلال الخريفية وتصعد رائحة الأرض.', cam: { tx: 0, ty: 0, tz: 12, rx: 2, ry: 3, scale: 1.02 } },
          { startWord: 19, key: 'rd-2', caption: 'تسير السيارة ببطء على الطريق الملتوي مع صوت جريان الماء بجانبها.', cam: { tx: -6, ty: 0, tz: 18, rx: 2.5, ry: -3, scale: 1.04 } },
          { startWord: 35, key: 'rd-3', caption: 'تبتعد عن ضجيج المدينة والخطط المتراكمة نحو أفق جبلي مفتوح.', cam: { tx: 4, ty: 0, tz: 14, rx: 2, ry: 2, scale: 1.03 } },
          { startWord: 50, key: 'rd-4', caption: 'تقف السيارة أمام مطل هادئ وشمس دافئة تمنح القلب سكينة صافية.', cam: { tx: 0, ty: 0, tz: 22, rx: 1.5, ry: -2.5, scale: 1.05 } }
        ]
      }
    ];

    // 30 Curated evocative Arabic words with minimalist geometric forms (ZERO diacritics)
    const IMAGINATIVE_WORDS = [
      { word: 'ساعة', category: 'زمن', svg: '<circle cx="50" cy="50" r="30" stroke="#191B1E" stroke-width="2.6"/><line x1="50" y1="50" x2="50" y2="31" stroke="#191B1E" stroke-width="2.6" stroke-linecap="round"/><line x1="50" y1="50" x2="64" y2="57" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="50" r="3.2" fill="#D92732"/>' },
      { word: 'كتاب', category: 'فكر', svg: '<path d="M50 32C42 26 28 26 20 30V72C28 68 42 68 50 74C58 68 72 68 80 72V30C72 26 58 26 50 32Z" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.5" stroke-linejoin="round"/><line x1="50" y1="32" x2="50" y2="74" stroke="#D92732" stroke-width="2.4"/><line x1="28" y1="42" x2="42" y2="42" stroke="#191B1E" stroke-width="1.8" stroke-linecap="round" opacity="0.45"/><line x1="58" y1="42" x2="72" y2="42" stroke="#191B1E" stroke-width="1.8" stroke-linecap="round" opacity="0.45"/>' },
      { word: 'مطر', category: 'طبيعة', svg: '<path d="M30 50H68C74 50 79 45 79 39C79 33 74 28 68 28C66 20 59 15 50 15C41 15 34 21 33 29C27 29 22 34 22 40C22 46 25 50 30 50Z" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.5"/><line x1="36" y1="60" x2="32" y2="72" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/><line x1="51" y1="60" x2="47" y2="76" stroke="#191B1E" stroke-width="2.4" stroke-linecap="round"/><line x1="66" y1="60" x2="62" y2="72" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/>' },
      { word: 'قهوة', category: 'هدوء', svg: '<path d="M28 42H66V60C66 70 57 77 47 77C37 77 28 70 28 60V42Z" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.5"/><path d="M66 47H73C78 47 80 51 80 55C80 59 78 63 73 63H66" stroke="#191B1E" stroke-width="2.4"/><line x1="22" y1="81" x2="72" y2="81" stroke="#191B1E" stroke-width="2.5" stroke-linecap="round"/><path d="M40 34C38 29 42 25 40 20" stroke="#D92732" stroke-width="2.2" stroke-linecap="round"/><path d="M54 34C52 29 56 25 54 20" stroke="#D92732" stroke-width="2.2" stroke-linecap="round"/>' },
      { word: 'قمر', category: 'ليل', svg: '<path d="M61 24C45 27 34 41 37 57C40 72 55 81 70 76C54 84 34 78 26 62C18 46 25 27 42 20C48 18 55 19 61 24Z" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.5" stroke-linejoin="round"/><circle cx="67" cy="34" r="3" fill="#D92732"/><circle cx="75" cy="48" r="2" fill="#191B1E" opacity="0.4"/>' },
      { word: 'طريق', category: 'سفر', svg: '<path d="M44 20L18 82H82L56 20H44Z" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.4" stroke-linejoin="round"/><line x1="50" y1="28" x2="50" y2="38" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/><line x1="50" y1="47" x2="50" y2="59" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/><line x1="50" y1="68" x2="50" y2="78" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/>' },
      { word: 'نافذة', category: 'مكان', svg: '<rect x="24" y="20" width="52" height="60" rx="4" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.5"/><line x1="50" y1="20" x2="50" y2="80" stroke="#191B1E" stroke-width="2.3"/><line x1="24" y1="50" x2="76" y2="50" stroke="#191B1E" stroke-width="2.3"/><circle cx="63" cy="34" r="5" fill="#D92732" opacity="0.85"/>' },
      { word: 'مصباح', category: 'ضوء', svg: '<path d="M35 22H65L74 48H26L35 22Z" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.5" stroke-linejoin="round"/><line x1="50" y1="48" x2="50" y2="78" stroke="#191B1E" stroke-width="2.6"/><line x1="36" y1="78" x2="64" y2="78" stroke="#191B1E" stroke-width="2.8" stroke-linecap="round"/><circle cx="50" cy="48" r="4" fill="#D92732"/>' },
      { word: 'شجرة', category: 'طبيعة', svg: '<circle cx="50" cy="38" r="21" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.5"/><line x1="50" y1="50" x2="50" y2="82" stroke="#191B1E" stroke-width="2.8" stroke-linecap="round"/><line x1="50" y1="54" x2="39" y2="44" stroke="#D92732" stroke-width="2.3" stroke-linecap="round"/><line x1="50" y1="49" x2="61" y2="40" stroke="#191B1E" stroke-width="2.2" stroke-linecap="round"/>' },
      { word: 'جبل', category: 'طبيعة', svg: '<path d="M14 78L44 26L62 56L72 40L88 78H14Z" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.5" stroke-linejoin="round"/><path d="M37 38L44 26L51 38" stroke="#D92732" stroke-width="2.6" stroke-linejoin="round"/><circle cx="72" cy="24" r="5" fill="#D92732" opacity="0.9"/>' },
      { word: 'بحر', category: 'طبيعة', svg: '<path d="M16 42C24 32 34 32 42 42C50 52 60 52 68 42C74 35 80 35 84 40" stroke="#191B1E" stroke-width="2.6" stroke-linecap="round"/><path d="M16 58C24 48 34 48 42 58C50 68 60 68 68 58C74 51 80 51 84 56" stroke="#D92732" stroke-width="2.5" stroke-linecap="round"/><path d="M16 74C24 64 34 64 42 74C50 84 60 84 68 74" stroke="#191B1E" stroke-width="2.2" stroke-linecap="round" opacity="0.5"/>' },
      { word: 'مفتاح', category: 'أدوات', svg: '<circle cx="34" cy="50" r="14" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.6"/><circle cx="34" cy="50" r="4" fill="#D92732"/><line x1="48" y1="50" x2="82" y2="50" stroke="#191B1E" stroke-width="2.8" stroke-linecap="round"/><line x1="68" y1="50" x2="68" y2="62" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/><line x1="78" y1="50" x2="78" y2="58" stroke="#191B1E" stroke-width="2.5" stroke-linecap="round"/>' },
      { word: 'قطار', category: 'سفر', svg: '<rect x="24" y="22" width="52" height="44" rx="8" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.5"/><rect x="32" y="31" width="36" height="17" rx="3" fill="#FFF1F2" stroke="#191B1E" stroke-width="2"/><circle cx="36" cy="57" r="3" fill="#D92732"/><circle cx="64" cy="57" r="3" fill="#D92732"/><line x1="34" y1="66" x2="26" y2="80" stroke="#191B1E" stroke-width="2.6" stroke-linecap="round"/><line x1="66" y1="66" x2="74" y2="80" stroke="#191B1E" stroke-width="2.6" stroke-linecap="round"/>' },
      { word: 'رسالة', category: 'فكر', svg: '<rect x="18" y="30" width="64" height="44" rx="4" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.5"/><path d="M18 32L50 56L82 32" stroke="#191B1E" stroke-width="2.4" stroke-linejoin="round"/><circle cx="50" cy="56" r="5" fill="#D92732"/>' },
      { word: 'غيمة', category: 'طبيعة', svg: '<path d="M28 62H70C78 62 84 56 84 48C84 41 78 35 71 35C68 25 59 19 49 19C38 19 29 27 28 38C21 38 16 44 16 50C16 57 21 62 28 62Z" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.5"/><circle cx="50" cy="44" r="4" fill="#D92732" opacity="0.8"/>' },
      { word: 'نجم', category: 'ليل', svg: '<polygon points="50,16 59,39 84,41 64,57 71,82 50,68 29,82 36,57 16,41 41,39" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.3" stroke-linejoin="round"/><circle cx="50" cy="50" r="4" fill="#D92732"/>' },
      { word: 'جسر', category: 'مكان', svg: '<line x1="14" y1="62" x2="86" y2="62" stroke="#191B1E" stroke-width="2.8" stroke-linecap="round"/><path d="M20 62C30 34 70 34 80 62" stroke="#D92732" stroke-width="2.6"/><line x1="34" y1="45" x2="34" y2="62" stroke="#191B1E" stroke-width="2"/><line x1="50" y1="41" x2="50" y2="62" stroke="#191B1E" stroke-width="2"/><line x1="66" y1="45" x2="66" y2="62" stroke="#191B1E" stroke-width="2"/>' },
      { word: 'سفينة', category: 'سفر', svg: '<path d="M18 62H82L72 78H28L18 62Z" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.5" stroke-linejoin="round"/><line x1="50" y1="22" x2="50" y2="62" stroke="#191B1E" stroke-width="2.5"/><path d="M50 24L74 54H50V24Z" fill="#FFF1F2" stroke="#D92732" stroke-width="2.3" stroke-linejoin="round"/>' },
      { word: 'طائر', category: 'طبيعة', svg: '<path d="M16 46C28 32 40 36 50 52C60 36 72 32 84 46" stroke="#191B1E" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="40" r="3.5" fill="#D92732"/>' },
      { word: 'بوصلة', category: 'سفر', svg: '<circle cx="50" cy="50" r="30" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.5"/><polygon points="50,28 58,50 50,72 42,50" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.2"/><polygon points="50,28 58,50 42,50" fill="#D92732"/>' },
      { word: 'قلم', category: 'أدوات', svg: '<path d="M26 74L32 54L64 22L78 36L46 68L26 74Z" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.5" stroke-linejoin="round"/><line x1="56" y1="30" x2="70" y2="44" stroke="#D92732" stroke-width="2.4"/><line x1="26" y1="74" x2="36" y2="74" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/>' },
      { word: 'ورقة', category: 'فكر', svg: '<path d="M28 18H58L74 34V82H28V18Z" fill="#FFFFFF" stroke="#191B1E" stroke-width="2.5" stroke-linejoin="round"/><path d="M58 18V34H74" stroke="#191B1E" stroke-width="2.3" stroke-linejoin="round"/><line x1="38" y1="48" x2="64" y2="48" stroke="#D92732" stroke-width="2.3" stroke-linecap="round"/><line x1="38" y1="60" x2="58" y2="60" stroke="#191B1E" stroke-width="2" stroke-linecap="round" opacity="0.45"/>' },
      { word: 'شمس', category: 'طبيعة', svg: '<circle cx="50" cy="50" r="16" fill="#FFF1F2" stroke="#D92732" stroke-width="2.6"/><line x1="50" y1="16" x2="50" y2="25" stroke="#191B1E" stroke-width="2.4" stroke-linecap="round"/><line x1="50" y1="75" x2="50" y2="84" stroke="#191B1E" stroke-width="2.4" stroke-linecap="round"/><line x1="16" y1="50" x2="25" y2="50" stroke="#191B1E" stroke-width="2.4" stroke-linecap="round"/><line x1="75" y1="50" x2="84" y2="50" stroke="#191B1E" stroke-width="2.4" stroke-linecap="round"/><line x1="26" y1="26" x2="33" y2="33" stroke="#D92732" stroke-width="2.2" stroke-linecap="round"/><line x1="67" y1="67" x2="74" y2="74" stroke="#D92732" stroke-width="2.2" stroke-linecap="round"/><line x1="74" y1="26" x2="67" y2="33" stroke="#D92732" stroke-width="2.2" stroke-linecap="round"/><line x1="33" y1="67" x2="26" y2="74" stroke="#D92732" stroke-width="2.2" stroke-linecap="round"/>' },
      { word: 'بوابة', category: 'مكان', svg: '<path d="M26 80V44C26 30 37 20 50 20C63 20 74 30 74 44V80" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.6"/><path d="M38 80V48C38 41 43 36 50 36C57 36 62 41 62 48V80" fill="#FFF1F2" stroke="#D92732" stroke-width="2.3"/><line x1="18" y1="80" x2="82" y2="80" stroke="#191B1E" stroke-width="2.6" stroke-linecap="round"/>' },
      { word: 'مرآة', category: 'تأمل', svg: '<ellipse cx="50" cy="48" rx="22" ry="30" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.6"/><line x1="40" y1="36" x2="52" y2="28" stroke="#D92732" stroke-width="2.2" stroke-linecap="round"/><line x1="38" y1="48" x2="60" y2="33" stroke="#191B1E" stroke-width="1.8" stroke-linecap="round" opacity="0.35"/><line x1="36" y1="82" x2="64" y2="82" stroke="#191B1E" stroke-width="2.6" stroke-linecap="round"/>' },
      { word: 'زهرة', category: 'طبيعة', svg: '<circle cx="50" cy="34" r="10" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.2"/><circle cx="38" cy="44" r="10" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.2"/><circle cx="62" cy="44" r="10" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.2"/><circle cx="50" cy="42" r="5" fill="#D92732"/><line x1="50" y1="54" x2="50" y2="82" stroke="#191B1E" stroke-width="2.6" stroke-linecap="round"/>' },
      { word: 'منارة', category: 'سفر', svg: '<path d="M40 80L45 30H55L60 80H40Z" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.4" stroke-linejoin="round"/><rect x="43" y="20" width="14" height="10" fill="#D92732"/><line x1="62" y1="22" x2="80" y2="16" stroke="#D92732" stroke-width="2" stroke-linecap="round" opacity="0.7"/><line x1="62" y1="26" x2="82" y2="30" stroke="#D92732" stroke-width="2" stroke-linecap="round" opacity="0.5"/><line x1="26" y1="80" x2="74" y2="80" stroke="#191B1E" stroke-width="2.5" stroke-linecap="round"/>' },
      { word: 'شمعة', category: 'هدوء', svg: '<rect x="40" y="42" width="20" height="38" rx="3" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.5"/><path d="M50 18C56 26 57 32 50 38C43 32 44 26 50 18Z" fill="#D92732"/><line x1="30" y1="80" x2="70" y2="80" stroke="#191B1E" stroke-width="2.6" stroke-linecap="round"/>' },
      { word: 'خريطة', category: 'سفر', svg: '<polygon points="18,26 39,18 61,26 82,18 82,74 61,82 39,74 18,82" fill="#F4F5F6" stroke="#191B1E" stroke-width="2.4" stroke-linejoin="round"/><line x1="39" y1="18" x2="39" y2="74" stroke="#191B1E" stroke-width="1.8" opacity="0.4"/><line x1="61" y1="26" x2="61" y2="82" stroke="#191B1E" stroke-width="1.8" opacity="0.4"/><circle cx="50" cy="48" r="5" fill="#D92732"/>' },
      { word: 'شراع', category: 'سفر', svg: '<path d="M46 18C68 32 72 56 64 74H46V18Z" fill="#FFF1F2" stroke="#191B1E" stroke-width="2.5" stroke-linejoin="round"/><line x1="46" y1="16" x2="46" y2="80" stroke="#D92732" stroke-width="2.6" stroke-linecap="round"/><path d="M22 76C36 82 64 82 78 76" stroke="#191B1E" stroke-width="2.4" stroke-linecap="round"/>' }
    ];

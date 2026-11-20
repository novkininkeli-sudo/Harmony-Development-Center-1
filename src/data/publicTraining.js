/**
 * HDC Public Training & Public Trust Data (Goal 4 & Goal 5)
 * 4. បណ្តុះបណ្តាលសាធារណជន (កាលវិភាគសិក្ខាសាលា ទម្រង់ចុះឈ្មោះ និងឯកសាររៀនសូត្រ)
 * 5. កសាងទំនុកចិត្តសាធារណៈ (ចក្ខុវិស័យ តម្លៃ ភាពជាដៃគូ និងផលប៉ះពាល់វិជ្ជមានដែលអាចវាស់វែងបាន)
 */

export const publicTrainingData = {
  km: {
    // គោលដៅសំខាន់ៗទាំង ៥
    coreGoals: {
      title: "គោលដៅយុទ្ធសាស្ត្រសំខាន់ៗទាំង ៥ របស់ HDC",
      subtitle: "ដំណើរឆ្ពោះទៅកាន់ភាពសុខដុមរមនាពិតប្រាកដក្នុងជីវិត ទំនាក់ទំនង និងសង្គមជាតិ",
      list: [
        {
          id: "couples",
          number: "01",
          title: "ពង្រឹងទំនាក់ទំនងគូស្វាមីភរិយា",
          englishTitle: "Strengthen Couple Relationships",
          highlights: ["ការត្រៀមលក្ខណៈមុនរៀបការ", "ការទំនាក់ទំនងប្រកបដោយការយល់ចិត្ត", "ការដោះស្រាយបញ្ហា និងវិវាទ"],
          desc: "បណ្តុះបណ្តាលស្មារតីយល់ចិត្ត ស្តាប់ដោយយកចិត្តទុកដាក់ និងត្រៀមលក្ខណៈផ្លូវចិត្តមុននិងក្រោយរៀបការ ដើម្បីចំណងស្នេហ៍រឹងមាំយូរអង្វែង។",
          route: "/pillars/priceless-couples",
          color: "var(--hdc-crimson)",
          badge: "សសរស្តម្ភទី ១"
        },
        {
          id: "careers",
          number: "02",
          title: "អភិវឌ្ឍអាជីពការងារ",
          englishTitle: "Career & Leadership Development",
          highlights: ["ភាពជាអ្នកដឹកនាំ", "ក្រមសីលធម៌វិជ្ជាជីវៈ", "ការបណ្តុះបណ្តាលជំនាញ"],
          desc: "លើកស្ទួយសមត្ថភាពដឹកនាំ សុចរិតភាព និងជំនាញវិជ្ជាជីវៈជាក់ស្តែង ដើម្បីរីកចម្រើនក្នុងអាជីពដោយមានតុល្យភាពជាមួយជីវិតផ្ទាល់ខ្លួន។",
          route: "/pillars/great-careers",
          color: "var(--hdc-navy)",
          badge: "សសរស្តម្ភទី ២"
        },
        {
          id: "families",
          number: "03",
          title: "កសាងគ្រួសារល្អប្រសើរ",
          englishTitle: "Build Better & Prosperous Families",
          highlights: ["ការអប់រំកូនចៅដោយវិជ្ជមាន", "ទំនាក់ទំនងក្នុងគ្រួសារ", "ការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារ"],
          desc: "បង្កើតគ្រួសារដែលកក់ក្តៅតាមរយៈការអប់រំកូនៗប្រកបដោយមេត្តា ការយល់ចិត្តរវាងជំនាន់ និងការរៀបចំផែនការហិរញ្ញវត្ថុគ្រួសាររឹងមាំ។",
          route: "/pillars/wonderful-families",
          color: "var(--hdc-green)",
          badge: "សសរស្តម្ភទី ៣"
        },
        {
          id: "public-training",
          number: "04",
          title: "បណ្តុះបណ្តាលសាធារណជន",
          englishTitle: "Public Training & Education",
          highlights: ["កាលវិភាគសិក្ខាសាលា", "ទម្រង់ចុះឈ្មោះងាយស្រួល", "ឯកសារ និងធនធានរៀនសូត្រឥតគិតថ្លៃ"],
          desc: "បើកទូលាយវគ្គបណ្តុះបណ្តាល និងសិក្ខាសាលាថ្នាក់ជាតិ ព្រមទាំងផ្តល់ឯកសារមគ្គុទ្ទេសក៍ជាក់ស្តែងដល់សាធារណជនគ្រប់ស្រទាប់វណ្ណៈ។",
          route: "/training",
          color: "var(--hdc-gold)",
          badge: "សេវាសាធារណៈ"
        },
        {
          id: "public-trust",
          number: "05",
          title: "កសាងទំនុកចិត្តសាធារណៈ",
          englishTitle: "Building Public Trust",
          highlights: ["ចក្ខុវិស័យ និងតម្លៃស្នូល", "ភាពជាដៃគូជាតិ-អន្តរជាតិ", "ផលប៉ះពាល់វិជ្ជមានដែលអាចវាស់វែងបាន"],
          desc: "ប្រកាន់ខ្ជាប់នូវសុចរិតភាព តម្លាភាព និងគុណតម្លៃខ្ពស់ រួមជាមួយនឹងលទ្ធផលវាស់វែងជាក់ស្តែងដែលបានផ្លាស់ប្តូរជីវិតមនុស្សរាប់ពាន់នាក់។",
          route: "/overview/purpose",
          color: "var(--hdc-navy)",
          badge: "ទំនុកចិត្តសង្គម"
        }
      ]
    },

    // ផលប៉ះពាល់វិជ្ជមានដែលអាចវាស់វែងបាន (Measurable Positive Impact)
    measurableImpact: {
      badge: "ផលប៉ះពាល់វិជ្ជមានដែលអាចវាស់វែងបាន",
      title: "លទ្ធផលជាក់ស្តែងនៃការកសាងទំនុកចិត្តសាធារណៈ",
      subtitle: "HDC មិនគ្រាន់តែជាស្ថាប័នបណ្តុះបណ្តាលទេ តែជាដៃគូផ្លាស់ប្តូរជីវិតពិតប្រាកដដែលបង្កើតផលវិជ្ជមានយូរអង្វែង",
      stats: [
        {
          number: "10,000+",
          label: "សិក្ខាកាម និងបុគ្គល",
          sub: "បានទទួលការបណ្តុះបណ្តាល និងអភិវឌ្ឍសមត្ថភាព",
          icon: "Users"
        },
        {
          number: "500+",
          label: "គូស្វាមីភរិយា",
          sub: "បានពង្រឹងចំណងអាពាហ៍ពិពាហ៍ និងការត្រៀមលក្ខណៈ",
          icon: "HeartHandshake"
        },
        {
          number: "150+",
          label: "សិក្ខាសាលា និង Masterclasses",
          sub: "ត្រូវបានរៀបចំឡើងទាំងថ្នាក់ផ្ទាល់ និងអនឡាញ",
          icon: "CalendarCheck"
        },
        {
          number: "98.6%",
          label: "សន្ទស្សន៍ទំនុកចិត្ត និងការពេញចិត្ត",
          sub: "ការវាយតម្លៃវិជ្ជមានពីសមាជិក និងសាធារណជន",
          icon: "ShieldCheck"
        }
      ]
    },

    // កាលវិភាគសិក្ខាសាលា (Workshop Schedules)
    workshops: {
      badge: "កាលវិភាគសិក្ខាសាលាសាធារណៈ",
      title: "កម្មវិធីបណ្តុះបណ្តាល និងសិក្ខាសាលាខាងមុខ",
      subtitle: "ចូលរួមវគ្គបណ្តុះបណ្តាលគុណភាពខ្ពស់ដែលដឹកនាំដោយអ្នកជំនាញ HDC និងវាគ្មិនកិត្តិយស",
      categories: [
        { id: "all", name: "ទាំងអស់" },
        { id: "couples", name: "ជីវិតគូ & អាពាហ៍ពិពាហ៍" },
        { id: "careers", name: "អាជីព & ភាពជាអ្នកដឹកនាំ" },
        { id: "families", name: "គ្រួសារ & ហិរញ្ញវត្ថុ" }
      ],
      list: [
        {
          id: "ws-premarital-2026",
          category: "couples",
          title: "សិក្ខាសាលា «ការត្រៀមលក្ខណៈមុនរៀបការ និងការយល់ចិត្តគូជីវិត»",
          englishTitle: "Premarital Readiness & Deep Empathy Masterclass",
          date: "ថ្ងៃអាទិត្យ ទី ១៥ ខែ វិច្ឆិកា ឆ្នាំ ២០២៦",
          time: "08:30 ព្រឹក - 04:30 រសៀល",
          location: "សាលសន្និសីទ HDC កោះស្លាកែត & អនឡាញ (Zoom)",
          instructor: "លោកស្រី ច័ន្ទ ដាវី និងក្រុមអ្នកជំនាញប្រឹក្សា HDC",
          seats: "នៅសល់ ២៥ កៅអី",
          fee: "ឥតគិតថ្លៃសម្រាប់សមាជិក (សាធារណជនចុះឈ្មោះជាមុន)",
          highlights: [
            "វាយតម្លៃភាពស៊ីសង្វាក់គ្នានៃគោលតម្លៃជីវិតគូ",
            "ការគ្រប់គ្រងអារម្មណ៍ និងការដោះស្រាយវិវាទដោយសន្តិវិធី",
            "ការរៀបចំផែនការហិរញ្ញវត្ថុ និងគ្រួសាររួមគ្នា"
          ]
        },
        {
          id: "ws-leadership-ethics-2026",
          category: "careers",
          title: "វគ្គបណ្តុះបណ្តាល «ភាពជាអ្នកដឹកនាំប្រកបដោយក្រមសីលធម៌ និងការអភិវឌ្ឍអាជីព»",
          englishTitle: "Ethical Leadership & Professional Excellence",
          date: "ថ្ងៃសៅរ៍ ទី ២៨ ខែ វិច្ឆិកា ឆ្នាំ ២០២៦",
          time: "09:00 ព្រឹក - 12:00 ថ្ងៃត្រង់",
          location: "បន្ទប់បណ្តុះបណ្តាល Koh Slaket Studios HDC",
          instructor: "អ្នកជំនាញអភិវឌ្ឍន៍ធនធានមនុស្ស និងសហគ្រិនឆ្នើម HDC",
          seats: "នៅសល់ ៣០ កៅអី",
          fee: "ឥតគិតថ្លៃសម្រាប់សាធារណជន",
          highlights: [
            "កសាងផ្នត់គំនិតដឹកនាំប្រកបដោយការទទួលខុសត្រូវ",
            "ក្រមសីលធម៌វិជ្ជាជីវៈ និងការកសាងទំនុកចិត្តក្នុងកន្លែងការងារ",
            "ការកំណត់ទិសដៅអាជីព និងតុល្យភាព Work-Life Harmony"
          ]
        },
        {
          id: "ws-parenting-finance-2026",
          category: "families",
          title: "សិក្ខាសាលា «ការអប់រំកូនចៅដោយវិជ្ជមាន និងការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារ»",
          englishTitle: "Positive Parenting & Family Financial Wellness",
          date: "ថ្ងៃអាទិត្យ ទី ០៦ ខែ ធ្នូ ឆ្នាំ ២០២៦",
          time: "01:30 រសៀល - 05:00 ល្ងាច",
          location: "Grand Meeting Hall HDC",
          instructor: "វេជ្ជបណ្ឌិតចិត្តវិទ្យា និងអ្នកជំនាញហិរញ្ញវត្ថុគ្រួសារ",
          seats: "នៅសល់ ៤០ កៅអី",
          fee: "ឥតគិតថ្លៃសម្រាប់គ្រួសារ",
          highlights: [
            "វិធីសាស្ត្រអប់រំកូនតាមបែបវិទ្យាសាស្ត្រ និងចិត្តសាស្ត្រវិជ្ជមាន",
            "ការកសាងបរិយាកាសគ្រួសារដែលកក់ក្តៅ និងមានសុវត្ថិភាព",
            "ការរៀបចំថវិកាគ្រួសារ និងការសន្សំសម្រាប់អនាគតកូនៗ"
          ]
        }
      ]
    },

    // ឯកសារ និងធនធានរៀនសូត្រ (Downloadable & Readable Learning Materials)
    learningMaterials: {
      badge: "ឯកសារ និងធនធានរៀនសូត្រ HDC",
      title: "មគ្គុទ្ទេសក៍ និងឯកសារជំនួយស្មារតីឥតគិតថ្លៃ",
      subtitle: "ទាញយក ឬអានដោយសេរីនូវឯកសារមគ្គុទ្ទេសក៍ជាក់ស្តែងដែលរៀបចំដោយក្រុមការងារជំនាញ HDC",
      items: [
        {
          id: "mat-premarital-checklist",
          title: "តារាងផ្ទៀងផ្ទាត់ការត្រៀមលក្ខណៈមុនរៀបការ",
          englishTitle: "Premarital Readiness & Compatibility Checklist",
          category: "Couples & Marriage",
          format: "PDF Document (12 ទំព័រ)",
          pages: "12 Pages",
          badgeColor: "var(--hdc-crimson)",
          desc: "កម្រងសំណួរ និងប្រធានបទពិភាក្សាគន្លឹះចំនួន ២០ ចំណុច សម្រាប់គូស្នេហ៍ស្វែងយល់ពីតម្លៃ ហិរញ្ញវត្ថុ និងគោលដៅជីវិតមុនពេលរៀបការ។",
          downloadUrl: "#",
          size: "1.4 MB"
        },
        {
          id: "mat-family-budget-template",
          title: "ទម្រង់ផែនការ និងការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារ",
          englishTitle: "Family Financial Budget & Harmony Worksheet",
          category: "Family & Wealth",
          format: "Excel & PDF Guide",
          pages: "Worksheet + Guide",
          badgeColor: "var(--hdc-green)",
          desc: "ឧបករណ៍ជាក់ស្តែងសម្រាប់ស្វាមីភរិយាក្នុងការរៀបចំផែនការចំណូល-ចំណាយ ការសន្សំបន្ទាន់ និងការវិនិយោគអនាគតគ្រួសារ។",
          downloadUrl: "#",
          size: "2.1 MB"
        },
        {
          id: "mat-positive-parenting-guide",
          title: "កូនសៀវភៅ «គោលការណ៍គ្រឹះនៃការអប់រំកូនដោយវិជ្ជមាន»",
          englishTitle: "Foundations of Positive Parenting Handbook",
          category: "Parenting",
          format: "E-Book (24 ទំព័រ)",
          pages: "24 Pages",
          badgeColor: "var(--hdc-gold)",
          desc: "យុទ្ធសាស្ត្រទំនាក់ទំនងជាមួយកូនៗគ្រប់វ័យ ការបណ្តុះបណ្តាលបញ្ញាអារម្មណ៍ (EQ) និងការបង្កើតវិន័យដោយក្តីស្រឡាញ់។",
          downloadUrl: "#",
          size: "3.5 MB"
        },
        {
          id: "mat-ethical-leadership-toolkit",
          title: "ឯកសារ «ក្រមសីលធម៌ និងភាពជាអ្នកដឹកនាំអាជីព»",
          englishTitle: "Workplace Ethics & Leadership Excellence Toolkit",
          category: "Career & Ethics",
          format: "Toolkit (18 ទំព័រ)",
          pages: "18 Pages",
          badgeColor: "var(--hdc-navy)",
          desc: "គោលការណ៍ណែនាំស្តីពីការកសាងទំនុកចិត្ត ការដឹកនាំក្រុមដោយយុត្តិធម៌ និងការគ្រប់គ្រងសម្ពាធការងារប្រកបដោយនិរន្តរភាព។",
          downloadUrl: "#",
          size: "1.8 MB"
        }
      ]
    },

    // ភាពជាដៃគូយុទ្ធសាស្ត្រ (Strategic Partnerships)
    partnerships: {
      badge: "ភាពជាដៃគូ និងកិច្ចសហការ",
      title: "បណ្តាញដៃគូស្ថាប័នជាតិ និងអន្តរជាតិ",
      subtitle: "សហការជាមួយស្ថាប័នរដ្ឋ ដៃគូអប់រំ និងអង្គការសង្គមស៊ីវិល ដើម្បីផលប្រយោជន៍សហគមន៍",
      list: [
        { name: "ស្ថាប័នអប់រំ និងសាកលវិទ្យាល័យជាតិ", type: "វិស័យអប់រំ" },
        { name: "សម្ព័ន្ធអភិវឌ្ឍន៍គ្រួសារអាស៊ី (Asian Family Alliance)", type: "ដៃគូអន្តរជាតិ" },
        { name: "បណ្តាញសហគ្រិន និងធុរកិច្ចសុខដុមរមនា", type: "វិស័យឯកជន" },
        { name: "អង្គការសង្គមស៊ីវិលគាំពារសុខុមាលភាពគ្រួសារ", type: "សង្គមស៊ីវិល" }
      ]
    },

    // កម្មវិធីបណ្តុះបណ្តាល សុខដុមរមនា (Harmony Training Program)
    harmonyProgram: {
      badge: "កម្មវិធីបណ្តុះបណ្តាលថ្មី",
      title: "កម្មវិធីបណ្តុះបណ្តាល សុខដុមរមនា",
      englishTitle: "HARMONY TRAINING PROGRAM",
      slogan: "«ស្វាមីភរិយារឹងមាំ អាជីពរីកចម្រើន គ្រួសាររុងរឿង និងសហគមន៍មានសុខដុមរមនា»",
      englishSlogan: "\"Strong Couples, Thriving Careers, Prosperous Families, and a Harmonious Community\"",
      introHeadline: "កម្មវិធីបណ្តុះបណ្តាលថ្មី សម្រាប់គ្រប់ដំណាក់កាលនៃជីវិតគូ",
      introQuestion: "តើអ្នកកំពុងត្រៀមរៀបការ? ទើបចាប់ផ្តើមជីវិតអាពាហ៍ពិពាហ៍? ឬរស់នៅជាគ្រួសារយូរឆ្នាំ ប៉ុន្តែចង់ស្តារភាពកក់ក្តៅ និងសុភមង្គលឡើងវិញ?",
      introPhilosophy: "គូព្រេងព្រឹទ្ធ មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា ជឿជាក់ថា គ្រួសាររឹងមាំចាប់ផ្តើមពីការយល់ចិត្ត ការគោរពគ្នា និងការរីកចម្រើនជាមួយគ្នា។",
      callToAction: "ចាប់ផ្តើមថ្ងៃនេះ ដើម្បីអនាគតដ៏ល្អប្រសើរជាមួយគ្នា!",
      chooseStageText: "ជ្រើសរើសកម្មវិធីដែលសមស្របនឹងដំណាក់កាលជីវិតរបស់អ្នក។",
      stages: [
        {
          id: "pre-marriage",
          number: "០១",
          title: "ត្រៀមរៀបការ",
          englishTitle: "PRE-MARRIAGE TRAINING",
          subtitle: "ត្រៀមថ្ងៃមង្គលការ និងត្រៀមអនាគតរួមគ្នា",
          targetAudience: "សម្រាប់គូស្នេហ៍ និងគូដណ្ដឹងដែលចង់ត្រៀមខ្លួនឱ្យបានល្អមុនចាប់ផ្តើមជីវិតអាពាហ៍ពិពាហ៍។",
          points: [
            "ស្វែងយល់ពីចរិត តម្លៃ និងការរំពឹងទុករបស់គ្នា។",
            "បង្កើនជំនាញទំនាក់ទំនង ការស្តាប់ និងការដោះស្រាយជម្លោះ។",
            "រៀបចំផែនការហិរញ្ញវត្ថុ អាជីព និងជីវិតគ្រួសារ។"
          ],
          accentColor: "var(--hdc-crimson)",
          badge: "ដំណាក់កាលទី ១"
        },
        {
          id: "newlywed",
          number: "០២",
          title: "ជីវិតគូថ្មោងថ្មី",
          englishTitle: "NEWLYWED TRAINING",
          subtitle: "កសាងជីវិតគូ និងអនាគតរួមគ្នា",
          targetAudience: "សម្រាប់ស្វាមីភរិយាថ្មោងថ្មី ដែលចង់សម្របខ្លួន និងកសាងមូលដ្ឋានគ្រួសារឱ្យរឹងមាំ។",
          points: [
            "រៀនបង្ហាញអារម្មណ៍ និងតម្រូវការដោយការយោគយល់។",
            "ចែករំលែកកិច្ចការផ្ទះ និងគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារ។",
            "រក្សាតុល្យភាពរវាងការងារ ជីវិតគ្រួសារ និងពេលវេលាសម្រាប់គ្នា។"
          ],
          accentColor: "var(--hdc-navy)",
          badge: "ដំណាក់កាលទី ២"
        },
        {
          id: "marriage-reconnection",
          number: "០៣",
          title: "ភ្ជាប់ចិត្ត បង្កើតភាពកក់ក្តៅឡើងវិញ",
          englishTitle: "MARRIAGE RECONNECTION TRAINING",
          subtitle: "ទោះមមាញឹកប៉ុនណា ក៏យើងនៅតែត្រូវការគ្នា",
          targetAudience: "សម្រាប់គូស្វាមីភរិយាដែលមានគ្រួសារ និងកូន ហើយចង់ពង្រឹងចំណងស្នេហា កាត់បន្ថយភាពឃ្លាតឆ្ងាយ និងស្តារភាពកក់ក្តៅឡើងវិញ។",
          points: [
            "បើកចិត្តនិយាយ និងស្តាប់តម្រូវការរបស់គ្នា។",
            "សហការដោះស្រាយបញ្ហា និងចែករំលែកបន្ទុកគ្រួសារ។",
            "រួមគ្នាចិញ្ចឹមកូន និងបង្កើតពេលវេលាដ៏មានន័យសម្រាប់គ្នា។"
          ],
          accentColor: "var(--hdc-gold)",
          badge: "ដំណាក់កាលទី ៣"
        }
      ]
    }
  },

  en: {
    // 5 Core Strategic Goals
    coreGoals: {
      title: "HDC's 5 Core Strategic Goals",
      subtitle: "The comprehensive journey toward lasting harmony in life, relationships, and society",
      list: [
        {
          id: "couples",
          number: "01",
          title: "Strengthen Couple Relationships",
          englishTitle: "Strengthen Couple Relationships",
          highlights: ["Premarital Preparation", "Empathetic Communication", "Constructive Conflict Resolution"],
          desc: "Cultivating deep empathy, active listening, and thorough emotional and values alignment before and throughout marriage.",
          route: "/pillars/priceless-couples",
          color: "var(--hdc-crimson)",
          badge: "Pillar 01"
        },
        {
          id: "careers",
          number: "02",
          title: "Career & Leadership Development",
          englishTitle: "Career & Leadership Development",
          highlights: ["Ethical Leadership", "Professional Ethics & Integrity", "Skills Mastery & Training"],
          desc: "Accelerating leadership competencies, moral integrity, and practical high-value skills while maintaining work-life harmony.",
          route: "/pillars/great-careers",
          color: "var(--hdc-navy)",
          badge: "Pillar 02"
        },
        {
          id: "families",
          number: "03",
          title: "Build Better & Prosperous Families",
          englishTitle: "Build Better & Prosperous Families",
          highlights: ["Positive Parenting & Child Education", "Harmonious Family Relationships", "Family Financial Management"],
          desc: "Nurturing safe emotional sanctuaries through compassionate parenting, intergenerational connection, and financial peace.",
          route: "/pillars/wonderful-families",
          color: "var(--hdc-green)",
          badge: "Pillar 03"
        },
        {
          id: "public-training",
          number: "04",
          title: "Public Training & Education",
          englishTitle: "Public Training & Education",
          highlights: ["Interactive Workshop Calendar", "Seamless Registration Forms", "Free Practical Learning Materials"],
          desc: "Broadening access to public summits, interactive masterclasses, and certified toolkits for all citizens.",
          route: "/training",
          color: "var(--hdc-gold)",
          badge: "Public Service"
        },
        {
          id: "public-trust",
          number: "05",
          title: "Building Public Trust",
          englishTitle: "Building Public Trust",
          highlights: ["Vision & Core Institutional Values", "Strategic Partnerships", "Measurable Positive Impact"],
          desc: "Upholding unwavering integrity, transparency, and data-backed transformation in every life we touch.",
          route: "/overview/purpose",
          color: "var(--hdc-navy)",
          badge: "Public Trust"
        }
      ]
    },

    // Measurable Positive Impact
    measurableImpact: {
      badge: "MEASURABLE POSITIVE IMPACT",
      title: "Data-Driven Results Building Public Trust",
      subtitle: "HDC is more than a training facility; we are a dedicated life-transformation center generating lasting societal value.",
      stats: [
        {
          number: "10,000+",
          label: "Individuals & Trainees",
          sub: "Empowered through specialized programs & seminars",
          icon: "Users"
        },
        {
          number: "500+",
          label: "Couples & Families",
          sub: "Supported with premarital & relationship advisory",
          icon: "HeartHandshake"
        },
        {
          number: "150+",
          label: "Workshops & Masterclasses",
          sub: "Delivered both on-campus and across hybrid webinars",
          icon: "CalendarCheck"
        },
        {
          number: "98.6%",
          label: "Trust & Satisfaction Rating",
          sub: "Positive feedback from members and community partners",
          icon: "ShieldCheck"
        }
      ]
    },

    // Workshop Schedules
    workshops: {
      badge: "PUBLIC TRAINING CALENDAR",
      title: "Upcoming Workshops & Masterclasses",
      subtitle: "Join premium interactive training sessions facilitated by HDC certified mentors and guest scholars",
      categories: [
        { id: "all", name: "All Programs" },
        { id: "couples", name: "Couples & Marriage" },
        { id: "careers", name: "Career & Leadership" },
        { id: "families", name: "Family & Finance" }
      ],
      list: [
        {
          id: "ws-premarital-2026",
          category: "couples",
          title: "Masterclass: 'Premarital Readiness & Deep Empathy'",
          englishTitle: "Premarital Readiness & Deep Empathy Masterclass",
          date: "Sunday, November 15, 2026",
          time: "08:30 AM - 04:30 PM",
          location: "Grand Auditorium HDC Koh Slaket & Online (Zoom)",
          instructor: "Mrs. Chan Davy and HDC Relationship Specialists",
          seats: "25 Seats Remaining",
          fee: "Complimentary for Enrolled Members (Pre-registration Required)",
          highlights: [
            "Assessing core values & life vision compatibility",
            "Emotional self-regulation and non-violent communication",
            "Joint family planning and financial transparency frameworks"
          ]
        },
        {
          id: "ws-leadership-ethics-2026",
          category: "careers",
          title: "Executive Seminar: 'Ethical Leadership & Career Acceleration'",
          englishTitle: "Ethical Leadership & Professional Excellence",
          date: "Saturday, November 28, 2026",
          time: "09:00 AM - 12:00 PM",
          location: "Koh Slaket Studios Training Suite, HDC",
          instructor: "Senior Organizational Development Scholars & Entrepreneurs",
          seats: "30 Seats Remaining",
          fee: "Open Public Access (Registration Required)",
          highlights: [
            "Cultivating ethical responsibility and visionary presence",
            "Workplace integrity and establishing enduring organizational trust",
            "Clear career trajectory mapping and Work-Life harmony"
          ]
        },
        {
          id: "ws-parenting-finance-2026",
          category: "families",
          title: "Family Workshop: 'Positive Parenting & Family Financial Wellness'",
          englishTitle: "Positive Parenting & Family Financial Wellness",
          date: "Sunday, December 06, 2026",
          time: "01:30 PM - 05:00 PM",
          location: "Meeting Hall HDC, Kandal",
          instructor: "Clinical Family Psychologists & Wealth Advisors",
          seats: "40 Seats Remaining",
          fee: "Free for Registered Families",
          highlights: [
            "Science-backed parenting and emotional intelligence in children",
            "Building an emotionally safe, warm household culture",
            "Family cash flow management and long-term educational funds"
          ]
        }
      ]
    },

    // Learning Materials
    learningMaterials: {
      badge: "HDC LEARNING RESOURCES",
      title: "Free Practical Guides & Toolkits",
      subtitle: "Download and explore evidence-based frameworks curated by HDC research and counseling faculty",
      items: [
        {
          id: "mat-premarital-checklist",
          title: "Premarital Readiness & Compatibility Checklist",
          englishTitle: "Premarital Readiness & Compatibility Checklist",
          category: "Couples & Marriage",
          format: "PDF Document (12 Pages)",
          pages: "12 Pages",
          badgeColor: "var(--hdc-crimson)",
          desc: "20 essential conversation prompts exploring core values, financial expectations, and shared vision before marriage.",
          downloadUrl: "#",
          size: "1.4 MB"
        },
        {
          id: "mat-family-budget-template",
          title: "Family Financial Budget & Harmony Worksheet",
          englishTitle: "Family Financial Budget & Harmony Worksheet",
          category: "Family & Wealth",
          format: "Excel & PDF Guide",
          pages: "Worksheet + Guide",
          badgeColor: "var(--hdc-green)",
          desc: "A step-by-step roadmap for couples to structure household budgeting, emergency cushions, and wealth preservation.",
          downloadUrl: "#",
          size: "2.1 MB"
        },
        {
          id: "mat-positive-parenting-guide",
          title: "Foundations of Positive Parenting Handbook",
          englishTitle: "Foundations of Positive Parenting Handbook",
          category: "Parenting",
          format: "E-Book (24 Pages)",
          pages: "24 Pages",
          badgeColor: "var(--hdc-gold)",
          desc: "Crucial strategies for empathetic communication across childhood developmental stages and positive discipline.",
          downloadUrl: "#",
          size: "3.5 MB"
        },
        {
          id: "mat-ethical-leadership-toolkit",
          title: "Workplace Ethics & Leadership Excellence Toolkit",
          englishTitle: "Workplace Ethics & Leadership Excellence Toolkit",
          category: "Career & Ethics",
          format: "Toolkit (18 Pages)",
          pages: "18 Pages",
          badgeColor: "var(--hdc-navy)",
          desc: "Practical principles for ethical decision-making, executive coaching, and sustainable professional resilience.",
          downloadUrl: "#",
          size: "1.8 MB"
        }
      ]
    },

    // Strategic Partnerships
    partnerships: {
      badge: "STRATEGIC ALLIANCES",
      title: "National & International Institutional Partners",
      subtitle: "Collaborating with academic institutions, ministries, and civil society to advance family and social well-being",
      list: [
        { name: "National Universities & Higher Education Institutes", type: "Academic" },
        { name: "Asian Family Development Alliance (AFDA)", type: "International" },
        { name: "Harmonious Entrepreneur & Leadership Network", type: "Private Sector" },
        { name: "Community Well-being & Family Preservation NGOs", type: "Civil Society" }
      ]
    },

    // HARMONY TRAINING PROGRAM
    harmonyProgram: {
      badge: "NEW TRAINING PROGRAM",
      title: "HARMONY TRAINING PROGRAM",
      englishTitle: "KouPrenGPret Harmony Development Center",
      slogan: "\"Strong Couples, Thriving Careers, Prosperous Families, and a Harmonious Community\"",
      englishSlogan: "\"Strong Couples, Thriving Careers, Prosperous Families, and a Harmonious Community\"",
      introHeadline: "A New Training Program for Every Stage of Couple Life",
      introQuestion: "Are you preparing to get married? Just starting your married life? Or have you been married for many years and want to restore warmth and happiness?",
      introPhilosophy: "At KouPrenGPret Harmony Development Center, we believe that a strong family begins with mutual understanding, respect, and growing together.",
      callToAction: "Start today for a better future together!",
      chooseStageText: "Choose the program that best fits your current stage of life.",
      stages: [
        {
          id: "pre-marriage",
          number: "01",
          title: "PRE-MARRIAGE TRAINING",
          englishTitle: "Pre-Marriage Readiness",
          subtitle: "Prepare for Your Wedding Day and Your Future Together",
          targetAudience: "For dating and engaged couples who want to prepare well before starting married life.",
          points: [
            "Understand each other’s personality, values, and expectations.",
            "Improve communication, active listening, and conflict resolution skills.",
            "Plan your finances, careers, and future family life together."
          ],
          accentColor: "var(--hdc-crimson)",
          badge: "Stage 01"
        },
        {
          id: "newlywed",
          number: "02",
          title: "NEWLYWED TRAINING",
          englishTitle: "Newlywed Adaptation & Growth",
          subtitle: "Build Your Partnership and Shared Future",
          targetAudience: "For newlyweds who want to adapt smoothly and build a strong foundation for their family.",
          points: [
            "Learn to express feelings and needs with empathy and understanding.",
            "Share household responsibilities and manage family finances.",
            "Maintain a healthy balance between work, family life, and quality time together."
          ],
          accentColor: "var(--hdc-navy)",
          badge: "Stage 02"
        },
        {
          id: "marriage-reconnection",
          number: "03",
          title: "MARRIAGE RECONNECTION TRAINING",
          englishTitle: "Rekindling Intimacy & Bond",
          subtitle: "No Matter How Busy Life Gets, We Still Need Each Other",
          targetAudience: "For married couples with families and children who want to strengthen their bond, bridge emotional distance, and rekindle warmth.",
          points: [
            "Open up, communicate honestly, and listen to each other’s needs.",
            "Collaborate to solve problems and share family responsibilities.",
            "Parent together and create meaningful quality time for one another."
          ],
          accentColor: "var(--hdc-gold)",
          badge: "Stage 03"
        }
      ]
    }
  }
};

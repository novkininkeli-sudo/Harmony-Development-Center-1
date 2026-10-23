import json, os

founder_km = {
    'id': 0,
    'number': 0,
    'orderLabel': 'ស្ថាបនិក និងប្រធាន',
    'isFounder': True,
    'husband': 'លោក ពេជ្រ ចិត្រា',
    'wife': 'អ្នកស្រី ច័ន្ទ ដាវី',
    'husbandProfession': 'ស្ថាបនិក និងអគ្គនាយក មជ្ឈមណ្ឌល HDC',
    'wifeProfession': 'ស្ថាបនិក និងអគ្គនាយិកា មជ្ឈមណ្ឌល HDC',
    'date': 'President and Founder',
    'hasPin': True,
    'role': 'ស្ថាបនិក និងប្រធានគូព្រេងព្រឹទ្ធ (President & Founder)',
    'highlight': 'គូស្វាមីភរិយាស្ថាបនិកដែលដឹកនាំ និងបង្កើតចក្ខុវិស័យសុភមង្គល និងសុខដុមរមនាគ្រួសារគូព្រេងព្រឹទ្ធ'
}

founder_en = {
    'id': 0,
    'number': 0,
    'orderLabel': 'President & Founder',
    'isFounder': True,
    'husband': 'Mr. Pich Chitra',
    'wife': 'Mrs. Chan Davy',
    'husbandProfession': 'Founder & CEO, HDC Center',
    'wifeProfession': 'Founder & CEO, HDC Center',
    'date': 'President & Founder',
    'hasPin': True,
    'role': 'President & Founder of KouPrenGPret Network',
    'highlight': 'Visionary founders pioneering family harmony, couple leadership, and enduring companionship.'
}

couples_info = [
    (1, 'គូទី ១', 'Couple 01', 'ឧត្តមសេនីយត្រី ខៀវ វីរៈ', 'Brigadier General Khiev Virak', 'លោកស្រី ស៊ុំ ស៊ីណែត', 'Mrs. Sum Sineth',
     'នាយករង មជ្ឈមណ្ឌលហ្វឹកហ្វឺន កងរាជអាវុធហត្ថ', 'Deputy Director of Gendarmerie Training Center',
     'អ្នកប្រឹក្សា ការអភិវឌ្ឍន៍អាជីវកម្ម នៅក្រុមហ៊ុន DFC', 'Business Development Consultant at DFC',
     'ថ្ងៃទី 27 ខែមករា ឆ្នាំ 2023', 'January 27, 2023', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយកិត្តិយស ភាពជោគជ័យ និងការរួមចំណែកដ៏ថ្លៃថ្លាដល់សង្គម',
     'Distinguished couple embodying leadership, mutual honor, and enduring family devotion.'),

    (2, 'គូទី ២', 'Couple 02', 'លោក អ៊ុង សេងហួត', 'Mr. Oung Senghout', 'លោកស្រី តាំង សុខលី', 'Mrs. Tang Sokhly',
     'អតីតអគ្គនាយកក្រុមហ៊ុនដឹកជញ្ជូន', 'Former Logistics Managing Director',
     'មេផ្ទះ', 'Homemaker',
     'ថ្ងៃទី 27 ខែមករា ឆ្នាំ 2023', 'January 27, 2023', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយសុភមង្គល ការយោគយល់ និងការកសាងគ្រួសាររឹងមាំ',
     'Exemplary couple embodying serene companionship, shared values, and joyful harmony.'),

    (3, 'គូទី ៣', 'Couple 03', 'Mr. Anthony George Blignaut (Tony)', 'Mr. Anthony George Blignaut (Tony)', 'Mrs. Irada Bama-Blignaut', 'Mrs. Irada Bama-Blignaut',
     'Regional Director Asia - Dukes Education UK', 'Regional Director Asia - Dukes Education UK',
     'Managing Director - Irada Medical Group', 'Managing Director - Irada Medical Group',
     'ថ្ងៃទី 27 ខែមករា ឆ្នាំ 2023', 'January 27, 2023', False,
     'គូស្វាមីភរិយាគំរូអន្តរជាតិប្រកបដោយការយោគយល់ សុភមង្គល និងក្តីស្រឡាញ់ឆ្លងវប្បធម៌',
     'Distinguished cross-cultural couple embodying mutual devotion, respect, and marital vitality.'),

    (4, 'គូទី ៤', 'Couple 04', 'លោក ឃុត ចាន់រិទ្ធ', 'Mr. Khut Chanrith', 'លោកស្រី លី សុផា', 'Mrs. Ly Sopha',
     'ម្ចាស់ក្រុមហ៊ុន KC សូឡា', 'Owner of KC Solar',
     'សហគ្រិន និងអាជីវករ', 'Business Entrepreneur',
     'ថ្ងៃទី 27 ខែមករា ឆ្នាំ 2023', 'January 27, 2023', True,
     'គូស្វាមីភរិយាគំរូដែលលះបង់ដើម្បីការងារសង្គម មនុស្សធម៌ និងភាពសុខដុមក្នុងជីវិតគូ',
     'Exemplary couple celebrating lifelong partnership, family warmth, and philanthropic spirit.'),

    (5, 'គូទី ៥', 'Couple 05', 'លោក សាវិន ហ្វីលីព', 'Mr. Savin Phillip', 'លោកស្រី សែម ឆវី', 'Mrs. Sem Chhavy',
     'សិល្បករភាពយន្ត និងស្ថាបនិកអង្គការមនុស្សធម៌', 'Film Artist & Philanthropist',
     'អនុប្រធាននាយកដ្ឋានសហប្រតិបត្តិការវប្បធម៌អន្តរជាតិ និងកិច្ចការអាស៊ាន នៃក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ', 'Deputy Director of Int. Cultural Cooperation & ASEAN Affairs, Ministry of Culture',
     'ថ្ងៃទី 25 ខែកុម្ភៈ ឆ្នាំ 2023', 'February 25, 2023', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយសេចក្តីស្រឡាញ់ដ៏បរិសុទ្ធ មនុស្សធម៌ និងភាពសុខដុមរមនាក្នុងគ្រួសារ',
     'Celebrated philanthropic couple devoted to arts, culture, community impact, and family happiness.'),

    (6, 'គូទី ៦', 'Couple 06', 'លោក ជុយ សំអុល', 'Mr. Chuy Sam Ol', 'លោកស្រី ឌីផន ភិរម្យ', 'Mrs. Dyphon Phirom',
     'វិស្វករ', 'Professional Engineer',
     'ស្ថាបនិក និងនាយកប្រតិបត្តិក្រុមហ៊ុនថែទាំសុខភាពចល័ត ម៉ាច់', 'Founder & CEO of Mach Mobile Healthcare',
     'ថ្ងៃទី 25 ខែកុម្ភៈ ឆ្នាំ 2023', 'February 25, 2023', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពស្មោះត្រង់ ភាពផ្អែមល្ហែម និងការមើលថែគ្នាទៅវិញទៅមក',
     'Exemplary couple celebrated for devotion, healthcare innovation, and mutual support.'),

    (7, 'គូទី ៧', 'Couple 07', 'លោក អន សុធារី', 'Mr. On Sotheary', 'លោកស្រី ជា សុធី', 'Mrs. Chea Sothey',
     'សហគ្រិន និងអ្នកដឹកនាំធុរកិច្ច', 'Executive Entrepreneur & Business Leader',
     'អ្នកគ្រប់គ្រង និងដៃគូអាជីវកម្មគ្រួសារ', 'Executive Manager & Business Partner',
     'ថ្ងៃទី 06 ខែឧសភា ឆ្នាំ 2023', 'May 06, 2023', True,
     'គូស្វាមីភរិយាគំរូវ័យវៃ ជោគជ័យក្នុងអាជីពវិជ្ជាជីវៈ និងការកសាងសុភមង្គលគ្រួសារ',
     'Inspiring entrepreneurial couple celebrated for professional vitality and family harmony.'),

    (8, 'គូទី ៨', 'Couple 08', 'លោក សយ ទិនទិវា', 'Mr. Soy Tintiva', 'លោកស្រីវេជ្ជបណ្ឌិត កុសល កណិការ', 'Dr. Kosal Kanika',
     'អ្នកគ្រប់គ្រង និងសហគ្រិន', 'Executive Director & Entrepreneur',
     'វេជ្ជបណ្ឌិតឯកទេស', 'Medical Specialist',
     'ថ្ងៃទី 06 ខែឧសភា ឆ្នាំ 2023', 'May 06, 2023', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយសេចក្តីស្រឡាញ់ដ៏ជ្រាលជ្រៅ និងការគោរពគ្នាទៅវិញទៅមក',
     'Exemplary couple demonstrating executive leadership and clinical excellence.'),

    (9, 'គូទី ៩', 'Couple 09', 'Mr. Walter Bock', 'Mr. Walter Bock', 'Mrs. Kong Saly', 'Mrs. Kong Saly',
     'តន្ត្រីករ និងអ្នកនិពន្ធអន្តរជាតិ', 'International Composer & Musician',
     'សហគ្រិន និងអ្នកគ្រប់គ្រង', 'Entrepreneur & Manager',
     'ថ្ងៃទី 06 ខែឧសភា ឆ្នាំ 2023', 'May 06, 2023', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយមនោសញ្ចេតនាជ្រាលជ្រៅ សិល្បៈតន្ត្រី និងសេចក្តីសុខក្នុងជីវិត',
     'Distinguished artistic couple harmonizing music, cultural passion, and mutual devotion.'),

    (10, 'គូទី ១០', 'Couple 10', 'លោក ផាត់ បញ្ញាសុជាតក៍', 'Mr. Phat Panhasochat', 'លោកស្រី រស់ កុលកេសី', 'Mrs. Ros Kolkesey',
     'អ្នកដឹកនាំធុរកិច្ច និងអ្នកគ្រប់គ្រងស្ថាប័ន', 'Business Leader & Institutional Director',
     'អាជីវករ និងអ្នកគ្រប់គ្រងហិរញ្ញវត្ថុ', 'Entrepreneur & Financial Director',
     'ថ្ងៃទី 24 ខែធ្នូ ឆ្នាំ 2023', 'December 24, 2023', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយបញ្ញាញាណ ចិត្តសប្បុរស និងគ្រួសារដ៏កក់ក្តៅ',
     'Exemplary couple embodying intellectual leadership, generosity, and warmth.'),

    (11, 'គូទី ១១', 'Couple 11', 'លោកវេជ្ជបណ្ឌិត ខេង គឹមស្រ៊ុន', 'Dr. Kheng Kimsrun', 'លោកស្រី ជូ នៅសោភា', 'Mrs. Chou Neousophea',
     'វេជ្ជបណ្ឌិតឯកទេស', 'Medical Specialist',
     'ឱសថការី និងអ្នកគ្រប់គ្រងសុខាភិបាល', 'Pharmacist & Healthcare Manager',
     'ថ្ងៃទី 24 ខែធ្នូ ឆ្នាំ 2023', 'December 24, 2023', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពផ្អែមល្ហែម ក្តីស្រឡាញ់ជ្រាលជ្រៅ និងកិត្តិយសថ្លៃថ្នូរ',
     'Distinguished medical couple dedicated to healthcare service and harmonious family living.'),

    (12, 'គូទី ១២', 'Couple 12', 'លោកវេជ្ជបណ្ឌិត យឹម សុបុត្រា', 'Dr. Yim Sobotra', 'លោកជំទាវ សេងតេង ច័ន្ទមាលី', 'Lok Chumteav Seng Teng Chanmaly',
     'វេជ្ជបណ្ឌិតឯកទេសសុខភាពផ្លូវចិត្ត និងស្ថាបនិក Sunrise Clinic', 'Mental Health Specialist & Founder of Sunrise Clinic',
     'អគ្គនាយិកា Sunrise Clinic & Pharmacy', 'CEO of Sunrise Clinic & Pharmacy',
     'ថ្ងៃទី 24 ខែធ្នូ ឆ្នាំ 2023', 'December 24, 2023', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពម៉ឺងម៉ាត់ ក្តីស្រឡាញ់ និងការកសាងគ្រួសាររឹងមាំ',
     'Distinguished clinical pioneers advancing mental wellness and exemplary couple harmony.'),

    (13, 'គូទី ១៣', 'Couple 13', 'លោក គៀន សាងកុសល', 'Mr. Kien Sangkosal', 'លោកស្រី ឌុច លីនដា', 'Mrs. Duch Linda',
     'អ្នកដឹកនាំអាជីវកម្ម និងសហគ្រិន', 'Business Leader & Entrepreneur',
     'អ្នកគ្រប់គ្រង និងដៃគូយុទ្ធសាស្ត្រគ្រួសារ', 'Executive Manager & Strategic Family Partner',
     'ថ្ងៃទី 13 ខែកុម្ភៈ ឆ្នាំ 2024', 'February 13, 2024', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពផ្អែមល្ហែម សុភមង្គល និងការយល់ចិត្តគ្នាទៅវិញទៅមក',
     'Exemplary couple celebrated for enduring devotion, mutual understanding, and family harmony.'),

    (14, 'គូទី ១៤', 'Couple 14', 'លោកបណ្ឌិត ភីតថឺ លី', 'Dr. Peter Ly', 'លោកស្រី ឆាយ លីណា', 'Mrs. Chhay Lina',
     'បណ្ឌិត អ្នកប្រឹក្សាយោបល់យុទ្ធសាស្ត្រ', 'Strategic Consultant & Scholar',
     'អ្នកអប់រំ និងអ្នកគ្រប់គ្រងកម្មវិធី', 'Educator & Program Director',
     'ថ្ងៃទី 13 ខែកុម្ភៈ ឆ្នាំ 2024', 'February 13, 2024', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពស៊ីចង្វាក់គ្នា ក្តីស្រឡាញ់បរិសុទ្ធ និងសុភមង្គលដ៏ស្រស់បំព្រង',
     'Inspiring scholarly couple embodying wisdom, gentle warmth, and family alignment.'),

    (15, 'គូទី ១៥', 'Couple 15', 'លោក ម៉ុង បូរ៉ា', 'Mr. Mong Bora', 'លោកស្រី ពុធ មរកត', 'Mrs. Puth Morakot',
     'មន្ត្រីជាន់ខ្ពស់ និងអ្នកដឹកនាំសហគមន៍', 'Senior Executive & Community Leader',
     'រដ្ឋលេខាធិការ ក្រសួងកិច្ចការនារី', 'Secretary of State, Ministry of Women’s Affairs',
     'ថ្ងៃទី 06 ខែមេសា ឆ្នាំ 2024', 'April 06, 2024', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពថ្លៃថ្នូរ ស្រឡាញ់ទំនៀមទម្លាប់ប្រពៃណីជាតិ និងសុភមង្គលពេញលេញ',
     'Exemplary couple celebrated for public service, cultural grace, and timeless family devotion.'),

    (16, 'គូទី ១៦', 'Couple 16', 'Mr. Hamelet Valery', 'Mr. Hamelet Valery', 'Mrs. Rath Sreyna', 'Mrs. Rath Sreyna',
     'អ្នកជំនាញអន្តរជាតិ និងអ្នកគ្រប់គ្រងគម្រោង', 'International Project Consultant',
     'សហគ្រិន និងអ្នកគ្រប់គ្រងពាណិជ្ជកម្ម', 'Business Entrepreneur & Manager',
     'ថ្ងៃទី 06 ខែមេសា ឆ្នាំ 2024', 'April 06, 2024', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពកក់ក្តៅ សាមគ្គីភាព និងការយល់ចិត្តគ្នាគ្រប់កាលៈទេសៈ',
     'Distinguished multicultural couple embracing shared adventures, respect, and mutual joy.'),

    (17, 'គូទី ១៧', 'Couple 17', 'លោក មាស វុធ', 'Mr. Meas Vuth', 'លោកស្រី ប៉ែន ពេជ្រចិន្តា', 'Mrs. Pen Pichchinda',
     'ស្ថាបត្យករ និងអ្នករចនាប្លង់', 'Architect & Design Director',
     'អ្នកគ្រប់គ្រងក្រុមហ៊ុនសំណង់ និងតុបតែងលម្អ', 'Managing Director of Construction & Decor',
     'ថ្ងៃទី 17 ខែឧសភា ឆ្នាំ 2024', 'May 17, 2024', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពថ្លៃថ្នូរ ស្រឡាញ់ទំនៀមទម្លាប់ និងការរួមសុខរួមទុក្ខ',
     'Creative couple blending architectural beauty, traditional values, and family resilience.'),

    (18, 'គូទី ១៨', 'Couple 18', 'លោក ជួប សំណាង', 'Mr. Chuob Samnang', 'លោកស្រី សី សុភី', 'Mrs. Sey Sophy',
     'អគ្គនាយកសាលាបើកបរយានយន្ត (ជួប សំណាង) និងសមាជិកក្រុមប្រឹក្សាក្រុងកំពត', 'Managing Director of Driving School & Member of Kampot City Council',
     'ម្ចាស់ក្រុមហ៊ុន NaNo Sound Kampot', 'Owner of NaNo Sound Kampot',
     'ថ្ងៃទី 17 ខែឧសភា ឆ្នាំ 2024', 'May 17, 2024', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពរុងរឿង សុភមង្គលពេញបរិបូរណ៍ និងសេចក្តីស្រឡាញ់យូរអង្វែង',
     'Prominent regional leaders fostering community growth and lasting marital devotion.'),

    (19, 'គូទី ១៩', 'Couple 19', 'លោក ឃុត សោភ័ណ្ឌ', 'Mr. Khut Sophorn', 'លោកស្រី ដួងចន្ទ បូណ៌មី', 'Mrs. Doungchan Bormey',
     'ម្ចាស់ហាងសម្លៀកបំពាក់ សោភ័ណ្ឌ និងស្ថាបនិកម៉ាកសញ្ញា GOLD Eagle (ឥន្ទ្រីមាស)', 'Owner of Sophorn Fashion & Founder of GOLD Eagle',
     'អាជីវករ និងអ្នកគ្រប់គ្រងហាង', 'Business Entrepreneur & Fashion Manager',
     'ថ្ងៃទី 28 ខែធ្នូ ឆ្នាំ 2024', 'December 28, 2024', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពស្រស់បំព្រង សុខដុមរមនា និងក្តីស្រឡាញ់ដ៏រឹងមាំ',
     'Inspiring entrepreneurial couple building modern Cambodian brands with family harmony.'),

    (20, 'គូទី ២០', 'Couple 20', 'លោក ហែន ចាន់ណាវុធ', 'Mr. Hen Channavuth', 'លោកស្រី យ៉ាវ កន្និកា', 'Mrs. Yav Kannika',
     'ប្រធានសវនកម្មផ្ទៃក្នុង នៃវិទ្យាស្ថានស្រាវជ្រាវកៅស៊ូកម្ពុជា', 'Head of Internal Audit, Cambodia Rubber Research Institute',
     'ម្ចាស់ស្ថានីយ៍ប្រេង តេលា កន្និកា', 'Owner of Tela Kannika Service Station',
     'ថ្ងៃទី 28 ខែធ្នូ ឆ្នាំ 2024', 'December 28, 2024', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពជាអ្នកដឹកនាំ កិត្តិយស និងសុភមង្គលគ្រួសារដ៏ខ្ពង់ខ្ពស់',
     'Exemplary professional couple embodying integrity, diligence, and family unity.'),

    (21, 'គូទី ២១', 'Couple 21', 'ឯកឧត្តមបណ្ឌិត រស់ ប៉ារ៉ាឌី', 'H.E. Dr. Ros Parady', 'លោកជំទាវ ឌី រដ្ឋា', 'Lok Chumteav Dy Ratha',
     'ទីប្រឹក្សាទីស្តីការគណៈរដ្ឋមន្ត្រី និងសាកលវិទ្យាធិការរង នៃសាកលវិទ្យាល័យ ប៊ែលធីអន្តរជាតិ', 'Advisor to Council of Ministers & Vice Rector of BELTEI Int. University',
     'សហគ្រិន និងអ្នកគ្រប់គ្រងធុរកិច្ច', 'Entrepreneur & Corporate Director',
     'ថ្ងៃទី 28 ខែធ្នូ ឆ្នាំ 2024', 'December 28, 2024', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពរុងរឿង សុខដុមរមនា និងក្តីស្រឡាញ់ដ៏រឹងមាំយូរអង្វែង',
     'Distinguished educational leaders celebrated for academic excellence and inspiring couple love.'),

    (22, 'គូទី ២២', 'Couple 22', 'ឯកឧត្តម យឹម ស៊ីណន', 'H.E. Yim Sinorn', 'លោកជំទាវ សុផាត មករា', 'Lok Chumteav Sophat Makara',
     'រដ្ឋលេខាធិការ ក្រសួងការងារ និងបណ្តុះបណ្តាលវិជ្ជាជីវៈ', 'Secretary of State, Ministry of Labour & Vocational Training',
     'ទីប្រឹក្សា ក្រសួងពាណិជ្ជកម្ម', 'Advisor to Ministry of Commerce',
     'ថ្ងៃទី 28 ខែធ្នូ ឆ្នាំ 2024', 'December 28, 2024', False,
     'គូស្វាមីភរិយាគំរូជោគជ័យក្នុងវិជ្ជាជីវៈ និងការកសាងគ្រួសារគំរូប្រកបដោយភាពរុងរឿង',
     'Distinguished public servants leading with dedication, honor, and enduring partnership.'),

    (23, 'គូទី ២៣', 'Couple 23', 'ឧកញ៉ាបណ្ឌិត គីម ហ៊ាង', 'Oknha Dr. Kim Heang', 'លោកជំទាវឧកញ៉ា គង់ សំណាង', 'Lok Chumteav Oknha Kong Samnang',
     'ប្រធានក្រុមប្រឹក្សាភិបាល បុរី វិមានសំណាង', 'Chairman of Borey Vimean Samnang',
     'អគ្គនាយិកា បុរី វិមានសំណាង', 'CEO of Borey Vimean Samnang',
     'ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025', 'June 27, 2025', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពថ្លៃថ្នូរ សេចក្តីស្រឡាញ់ និងការលះបង់ដើម្បីគ្រួសារ',
     'Iconic business visionaries shaping real estate excellence while demonstrating enduring couple love.'),

    (24, 'គូទី ២៤', 'Couple 24', 'ឧត្តមសេនីយ៍ទោ ប្រាក់ សុផាត', 'Major General Prak Sophat', 'លោកស្រី ប៉ុន ធនាវឌ្ឍន៍', 'Mrs. Pon Thenawath',
     'អនុប្រធាននាយកដ្ឋាននគរបាល', 'Deputy Director of National Police Department',
     'មន្ត្រីរាជការ និងអ្នកគ្រប់គ្រង', 'Civil Official & Executive Manager',
     'ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025', 'June 27, 2025', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពកក់ក្តៅ និងការរួមដំណើរជីវិតប្រកបដោយក្តីសុខ',
     'Exemplary public security leader and devoted spouse exemplifying duty, honor, and warmth.'),

    (25, 'គូទី ២៥', 'Couple 25', 'លោក ជាន ករុណា', 'Mr. Jean Karona', 'លោកស្រី កង ស្រីម៉ុន', 'Mrs. Kong Sreymon',
     'នាយកសាលារៀន ហូមឃែរ (HomeCare School)', 'Director of HomeCare School',
     'នាយិកាសាលារៀន ហូមឃែរ (HomeCare School)', 'Co-Director of HomeCare School',
     'ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025', 'June 27, 2025', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពសុខដុមរមនា និងសេចក្តីស្រឡាញ់ដ៏ស្មោះស្ម័គ្រ',
     'Dedicated education leaders shaping future generations while nurturing family harmony.'),

    (26, 'គូទី ២៦', 'Couple 26', 'លោក ឡុច វណ្ណ', 'Mr. Loch Vann', 'លោកស្រី កាដូរ សុគន្ធារី', 'Mrs. Kadour Sokuntheary',
     'វិស្វករសំណង់', 'Civil Construction Engineer',
     'ម្ចាស់ហាងបោះដុំមួក ម៉ាយ ម៉ាយ', 'Wholesale Business Owner of May May Brand',
     'ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025', 'June 27, 2025', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពថ្លៃថ្នូរ កិត្តិយស និងការកសាងគ្រួសារពោរពេញដោយសុភមង្គល',
     'Hardworking enterprise couple building enduring family warmth and business growth.'),

    (27, 'គូទី ២៧', 'Couple 27', 'ឯកឧត្តម ឌីម ស៊ីឌាត', 'H.E. Dim Sidat', 'លោកជំទាវ ថោង សុខដាភារ៉ា', 'Lok Chumteav Thong Sokdapheara',
     'ជំនួយការ ឯកឧត្តម ព្រាប កុល រដ្ឋមន្ត្រីប្រតិភូអមនាយករដ្ឋមន្ត្រី', 'Assistant to Senior Minister H.E. Preap Kol',
     'នាយករដ្ឋបាល និងចាត់តាំងបុគ្គលិក ធនាគារកសិកម្ម និងអភិវឌ្ឍន៍ជនបទ', 'HR & Administration Director, Rural Development Bank',
     'ថ្ងៃទី 27 មិថុនា ឆ្នាំ 2025', 'June 27, 2025', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពទន់ភ្លន់ ការយោគយល់ និងសេចក្តីសុខក្នុងជីវិតគូ',
     'Distinguished government and banking leaders embodying grace, wisdom, and couple alignment.'),

    (28, 'គូទី ២៨', 'Couple 28', 'លោក ប៉ែន សាវ៉ាត', 'Mr. Pen Savath', 'លោកស្រី ឡា ស្រស់', 'Mrs. La Sros',
     'សហគ្រិន និងអ្នកគ្រប់គ្រងពាណិជ្ជកម្ម', 'Commercial Entrepreneur & Executive',
     'អាជីវករ និងអ្នកគ្រប់គ្រងទូទៅ', 'Business Manager & Entrepreneur',
     'ថ្ងៃទី 05 កញ្ញា ឆ្នាំ 2025', 'September 05, 2025', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពក្លៀវក្លា សាមគ្គីភាព និងក្តីស្រឡាញ់ដ៏ជ្រាលជ្រៅ',
     'Energetic couple driven by solidarity, enterprise, and deep mutual understanding.'),

    (29, 'គូទី ២៩', 'Couple 29', 'លោកឧត្តមសេនីយ៍ត្រី ហង្ស មេត្តា', 'Brigadier General Hang Metta', 'លោកស្រី លឹម ធីតា', 'Mrs. Lim Thida',
     'ឧត្តមសេនីយ៍ត្រី មន្ត្រីជាន់ខ្ពស់យោធា', 'Brigadier General / Senior Military Official',
     'មន្ត្រីរាជការ និងអ្នកគ្រប់គ្រង', 'Civil Servant & Executive',
     'ថ្ងៃទី 05 កញ្ញា ឆ្នាំ 2025', 'September 05, 2025', False,
     'គូស្វាមីភរិយាគំរូបញ្ញវន្ត ប្រកបដោយភាពជាអ្នកដឹកនាំ និងសុភមង្គលគ្រួសារដ៏រឹងមាំ',
     'Distinguished military leader and spouse embodying discipline, honor, and marital harmony.'),

    (30, 'គូទី ៣០', 'Couple 30', 'ឯកឧត្តម បណ្ឌិត អោម សេងបូរ៉ា', 'H.E. Dr. Aom Sengbora', 'លោកជំទាវ សូ សេរីវឌ្ឍនា', 'Lok Chumteav So Serivathana',
     'ស្ថាបនិក និងប្រធាន CEO Master Club', 'Founder & President of CEO Master Club',
     'សហស្ថាបនិក CEO Master Club', 'Co-Founder of CEO Master Club',
     'ថ្ងៃទី 01 កក្កដា ឆ្នាំ 2026', 'July 01, 2026', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពស្រស់ថ្លា សេចក្តីស្រឡាញ់ និងការថែរក្សាប្រពៃណីខ្មែរ',
     'Prominent business mentors and thought leaders fostering leadership, vision, and family love.'),

    (31, 'គូទី ៣១', 'Couple 31', 'លោក អួង ភារ', 'Mr. Oung Phear', 'លោកស្រី អឿន សុភាព', 'Mrs. Oeun Sophap',
     'ម្ចាស់សំអាងការ សុភមង្គល', 'Owner of Sophamongkol Wedding Embellishment',
     'ម្ចាស់សំអាងការ សុភមង្គល', 'Owner of Sophamongkol Wedding Embellishment',
     'ថ្ងៃទី 01 កក្កដា ឆ្នាំ 2026', 'July 01, 2026', False,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពរុងរឿង សុខដុមរមនា និងក្តីស្រឡាញ់យូរអង្វែង',
     'Creative wedding artists celebrating traditional ceremonies, beauty, and lifelong partnership.'),

    (32, 'គូទី ៣២', 'Couple 32', 'លោក សាន់ ដារិទ្ធិ', 'Mr. San Darith', 'លោកស្រី ទី សុខលាភ', 'Mrs. Ty Sokleap',
     'អភិបាលរង ខេត្តមណ្ឌលគិរី', 'Deputy Governor of Mondulkiri Province',
     'អាជីវករ និងសហគ្រិន', 'Business Entrepreneur',
     'ថ្ងៃទី 01 កក្កដា ឆ្នាំ 2026', 'July 01, 2026', True,
     'គូស្វាមីភរិយាគំរូប្រកបដោយភាពរុងរឿង សុខដុមរមនា និងក្តីស្រឡាញ់យូរអង្វែង',
     'Distinguished provincial executive and spouse embodying civic leadership, grace, and family joy.')
]

senior_km = [founder_km]
senior_en = [founder_en]

for item in couples_info:
    num, lbl_km, lbl_en, h_km, h_en, w_km, w_en, hp_km, hp_en, wp_km, wp_en, d_km, d_en, pin, hl_km, hl_en = item
    
    senior_km.append({
        'id': num,
        'number': num,
        'orderLabel': lbl_km,
        'husband': h_km,
        'wife': w_km,
        'husbandProfession': hp_km,
        'wifeProfession': wp_km,
        'date': d_km,
        'hasPin': pin,
        'role': 'គូស្វាមីភរិយាគំរូ គូព្រេងព្រឹទ្ធ (Senior KouPrenGPret)',
        'highlight': hl_km
    })
    
    senior_en.append({
        'id': num,
        'number': num,
        'orderLabel': lbl_en,
        'husband': h_en,
        'wife': w_en,
        'husbandProfession': hp_en,
        'wifeProfession': wp_en,
        'date': d_en,
        'hasPin': pin,
        'role': 'Senior KouPrenGPret Exemplary Couple',
        'highlight': hl_en
    })

js_content = f'''// KouPrenGPret data with official Check List sequence and compressed WebP images
export const kouPrengpretData = {{
  "km": {{
    "title": "គូព្រេងព្រឹទ្ធ (KouPrenGPret)",
    "activitiesTitle": "សកម្មភាពគូព្រេងព្រឹទ្ធ (KouPrenGPret Activities)",
    "listTitle": "បញ្ជីរាយនាមគូព្រេងព្រឹទ្ធ (List of KouPrenGPret)",
    "activities": [
      {{
        "id": 1,
        "key": "role-models",
        "title": "១. គូព្រេងព្រឹទ្ធតម្រូ (Role Models of KouPrenGPret)",
        "desc": "បណ្តាញគូស្វាមីភរិយាគំរូដែលជាគំរូភាពនៃសុភមង្គល ការយល់ចិត្ត ការគោរពគ្នា និងសាមគ្គីភាពក្នុងគ្រួសារ ដើម្បីចែករំលែកបទពិសោធន៍ និងការដឹកនាំជីវិតគូដ៏រឹងមាំ។",
        "icon": "Award"
      }},
      {{
        "id": 2,
        "key": "new-couples",
        "title": "២. គូព្រេងព្រឹទ្ធថ្មីៗ (New couples of KouPrenGPret)",
        "desc": "ការទទួលស្វាគមន៍ និងការចុះឈ្មោះគូស្វាមីភរិយាថ្មីថ្មោង ឬគូស្នេហ៍ដែលត្រៀមរៀបការ ដើម្បីចូលរួមក្នុងសហគមន៍ ទទួលបានការណែនាំ និងការកសាងគ្រឹះគ្រួសាររឹងមាំ។",
        "icon": "UserPlus"
      }},
      {{
        "id": 3,
        "key": "workshops",
        "title": "៣. សិក្ខាសាលា និងការបណ្តុះបណ្តាល (Workshops & Training)",
        "desc": "កម្មវិធីសិក្ខាសាលា វគ្គបំប៉ន និងការបណ្តុះបណ្តាលជំនាញទំនាក់ទំនង ការយល់ដឹងពីចិត្តសាស្ត្រដៃគូ និងការគ្រប់គ្រងហិរញ្ញវត្ថុគ្រួសារប្រកបដោយចីរភាព។",
        "icon": "BookOpenCheck"
      }}
    ],
    "senior": {json.dumps(senior_km, ensure_ascii=False, indent=6)},
    "junior": [
      {{
        "name": "គូព្រេងព្រឹទ្ធ យុវវ័យ ជំនាន់ទី ១ (Junior Batch 2025)",
        "count": "១២០ នាក់",
        "highlight": "យុវជនឆ្នើមដែលកំពុងឆ្លងកាត់ការបណ្តុះបណ្តាលត្រៀមខ្លួនសម្រាប់អាជីព និងដៃគូជីវិត"
      }},
      {{
        "name": "គូព្រេងព្រឹទ្ធ យុវវ័យ ជំនាន់ទី ២ (Junior Batch 2026)",
        "count": "១៥០ នាក់",
        "highlight": "សមាជិកទើបចុះឈ្មោះថ្មី កំពុងចូលរួមសិក្ខាសាលាភាពជាអ្នកដឹកនាំ"
      }}
    ]
  }},
  "en": {{
    "title": "Kou PrenGPret",
    "activitiesTitle": "Kou PrenGPret Activities",
    "listTitle": "List of Kou PrenGPret",
    "activities": [
      {{
        "id": 1,
        "key": "role-models",
        "title": "1. Role Models of KouPrenGPret",
        "desc": "Exemplary couple role models embodying lifelong harmony, mutual respect, and family leadership, sharing wisdom and guidance with the community.",
        "icon": "Award"
      }},
      {{
        "id": 2,
        "key": "new-couples",
        "title": "2. New couples of KouPrenGPret",
        "desc": "Welcoming and onboarding engaged or newlywed couples into the fellowship, providing pre-marital guidance and foundational support.",
        "icon": "UserPlus"
      }},
      {{
        "id": 3,
        "key": "workshops",
        "title": "3. Workshops & Training",
        "desc": "Comprehensive masterclasses, seminars, and relational skills training covering psychological intelligence, effective communication, and marital vitality.",
        "icon": "BookOpenCheck"
      }}
    ],
    "senior": {json.dumps(senior_en, ensure_ascii=False, indent=6)},
    "junior": [
      {{
        "name": "Kou PrenGPret Junior Youth (Batch 2025)",
        "count": "120 Participants",
        "highlight": "Aspiring young professionals participating in career and relational readiness mentorship."
      }},
      {{
        "name": "Kou PrenGPret Junior Youth (Batch 2026)",
        "count": "150 Participants",
        "highlight": "Newly enrolled cohort undergoing family leadership seminars and community impact initiatives."
      }}
    ]
  }}
}};
'''

os.makedirs('src/data', exist_ok=True)
with open('src/data/kouPrengpret.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print('Successfully generated src/data/kouPrengpret.js')

import type { LocaleCode } from "@/app/i18n/config";

export interface AreaTranslation {
  nombre: string;
  nombre_corto: string;
  descripcion: string;
}

export const AREAS_I18N: Record<LocaleCode, Record<string, AreaTranslation>> = {
  es: {
    "area-a": {
      nombre: "Área A: Ciencias de la Salud",
      nombre_corto: "Ciencias de la Salud",
      descripcion:
        "Facultades y escuelas dedicadas a la medicina humana, investigación biomédica, farmacia, odontología, veterinaria y psicología clínica.",
    },
    "area-b": {
      nombre: "Área B: Ciencias Básicas",
      nombre_corto: "Ciencias Básicas",
      descripcion:
        "Núcleo científico de la Decana de América: Ciencias Matemáticas, Ciencias Físicas, Ciencias Biológicas y Química.",
    },
    "area-c": {
      nombre: "Área C: Ingeniería",
      nombre_corto: "Ingeniería",
      descripcion:
        "Innovación tecnológica, infraestructura, sistemas computacionales, electrónica, ingeniería industrial, minas, civil, química y agroindustria.",
    },
    "area-d": {
      nombre: "Área D: Ciencias Económicas y de la Gestión",
      nombre_corto: "Ciencias Económicas y de la Gestión",
      descripcion:
        "Formación de líderes en economía, finanzas públicas e internacionales, contabilidad, auditoría, administración y negocios globales.",
    },
    "area-e": {
      nombre: "Área E: Humanidades y Ciencias Jurídicas y Sociales",
      nombre_corto: "Humanidades y Ciencias Jurídicas y Sociales",
      descripcion:
        "Derecho, ciencia política, letras, comunicación, filosofía, educación, historia, sociología, antropología y arqueología.",
    },
  },
  en: {
    "area-a": {
      nombre: "Area A: Health Sciences",
      nombre_corto: "Health Sciences",
      descripcion:
        "Programs dedicated to human medicine, biomedical research, pharmacy, dentistry, veterinary medicine, and clinical psychology.",
    },
    "area-b": {
      nombre: "Area B: Basic Sciences",
      nombre_corto: "Basic Sciences",
      descripcion:
        "Core scientific disciplines: Mathematical Sciences, Physics, Biological Sciences, and Chemistry.",
    },
    "area-c": {
      nombre: "Area C: Engineering",
      nombre_corto: "Engineering",
      descripcion:
        "Technological innovation, infrastructure, computing systems, electronics, industrial, mining, civil, chemical, and agro-industrial engineering.",
    },
    "area-d": {
      nombre: "Area D: Economics and Management",
      nombre_corto: "Economics and Management",
      descripcion:
        "Preparing leaders in economics, public and international finance, accounting, auditing, management, and global business.",
    },
    "area-e": {
      nombre: "Area E: Humanities, Law and Social Sciences",
      nombre_corto: "Humanities, Law & Social Sciences",
      descripcion:
        "Law, political science, literature, communication, philosophy, education, history, sociology, anthropology, and archaeology.",
    },
  },
  pt: {
    "area-a": {
      nombre: "Área A: Ciências da Saúde",
      nombre_corto: "Ciências da Saúde",
      descripcion:
        "Cursos dedicados à medicina humana, pesquisa biomédica, farmácia, odontologia, veterinária e psicologia clínica.",
    },
    "area-b": {
      nombre: "Área B: Ciências Básicas",
      nombre_corto: "Ciências Básicas",
      descripcion:
        "Núcleo científico: Ciências Matemáticas, Física, Ciências Biológicas e Química.",
    },
    "area-c": {
      nombre: "Área C: Engenharia",
      nombre_corto: "Engenharia",
      descripcion:
        "Inovação tecnológica, infraestrutura, sistemas computacionais, eletrônica, engenharia industrial, minas, civil, química e agroindustrial.",
    },
    "area-d": {
      nombre: "Área D: Ciências Econômicas e Gestão",
      nombre_corto: "Economia e Gestão",
      descripcion:
        "Formação de líderes em economia, finanças públicas e internacionais, contabilidade, auditoria, administração e negócios globais.",
    },
    "area-e": {
      nombre: "Área E: Humanidades, Direito e Ciências Sociais",
      nombre_corto: "Humanidades e Sociais",
      descripcion:
        "Direito, ciência política, letras, comunicação, filosofia, educação, história, sociologia, antropologia e arqueologia.",
    },
  },
  fr: {
    "area-a": {
      nombre: "Domaine A : Sciences de la Santé",
      nombre_corto: "Sciences de la Santé",
      descripcion:
        "Formations dédiées à la médecine humaine, à la recherche biomédicale, à la pharmacie, à l'odontologie, à la médecine vétérinaire et à la psychologie clinique.",
    },
    "area-b": {
      nombre: "Domaine B : Sciences Fondamentales",
      nombre_corto: "Sciences Fondamentales",
      descripcion:
        "Socle scientifique : Mathématiques, Physique, Sciences Biologiques et Chimie.",
    },
    "area-c": {
      nombre: "Domaine C : Ingénierie",
      nombre_corto: "Ingénierie",
      descripcion:
        "Innovation technologique, infrastructures, informatique, électronique, génie industriel, minier, civil, chimique et agro-industriel.",
    },
    "area-d": {
      nombre: "Domaine D : Sciences Économiques et Gestion",
      nombre_corto: "Économie et Gestion",
      descripcion:
        "Formation de cadres en économie, finances publiques et internationales, comptabilité, audit, gestion et affaires internationales.",
    },
    "area-e": {
      nombre: "Domaine E : Sciences Humaines, Juridiques et Sociales",
      nombre_corto: "Humaines et Sociales",
      descripcion:
        "Droit, sciences politiques, lettres, communication, philosophie, éducation, histoire, sociologie, anthropologie et archéologie.",
    },
  },
  de: {
    "area-a": {
      nombre: "Bereich A: Gesundheitswissenschaften",
      nombre_corto: "Gesundheitswissenschaften",
      descripcion:
        "Studiengänge in Humanmedizin, biomedizinischer Forschung, Pharmazie, Zahnmedizin, Veterinärmedizin und klinischer Psychologie.",
    },
    "area-b": {
      nombre: "Bereich B: Naturwissenschaften",
      nombre_corto: "Naturwissenschaften",
      descripcion:
        "Wissenschaftlicher Kern: Mathematik, Physik, Biowissenschaften und Chemie.",
    },
    "area-c": {
      nombre: "Bereich C: Ingenieurwissenschaften",
      nombre_corto: "Ingenieurwissenschaften",
      descripcion:
        "Technologische Innovation, Infrastruktur, Computersysteme, Elektronik, Wirtschafts-, Bergbau-, Bau-, Chemie- und Agraringenieurwesen.",
    },
    "area-d": {
      nombre: "Bereich D: Wirtschafts- und Managementwissenschaften",
      nombre_corto: "Wirtschaft & Management",
      descripcion:
        "Ausbildung von Führungskräften in Volkswirtschaft, öffentlichen und internationalen Finanzen, Rechnungswesen, Wirtschaftsprüfung und globalem Geschäft.",
    },
    "area-e": {
      nombre: "Bereich E: Geistes-, Rechts- und Sozialwissenschaften",
      nombre_corto: "Geistes- & Sozialwissenschaften",
      descripcion:
        "Recht, Politikwissenschaft, Literatur, Kommunikation, Philosophie, Pädagogik, Geschichte, Soziologie, Anthropologie und Archäologie.",
    },
  },
  it: {
    "area-a": {
      nombre: "Area A: Scienze della Salute",
      nombre_corto: "Scienze della Salute",
      descripcion:
        "Corsi dedicati a medicina umana, ricerca biomedica, farmacia, odontoiatria, veterinaria e psicologia clinica.",
    },
    "area-b": {
      nombre: "Area B: Scienze di Base",
      nombre_corto: "Scienze di Base",
      descripcion:
        "Nucleo scientifico: Scienze Matematiche, Fisica, Scienze Biologiche e Chimica.",
    },
    "area-c": {
      nombre: "Area C: Ingegneria",
      nombre_corto: "Ingegneria",
      descripcion:
        "Innovazione tecnologica, infrastrutture, sistemi informatici, elettronica, ingegneria industriale, mineraria, civile, chimica e agroindustriale.",
    },
    "area-d": {
      nombre: "Area D: Scienze Economiche e Gestione",
      nombre_corto: "Economia e Gestione",
      descripcion:
        "Formazione in economia, finanza pubblica e internazionale, contabilità, revisione, amministrazione e business globale.",
    },
    "area-e": {
      nombre: "Area E: Discipline Umanistiche, Giuridiche e Sociali",
      nombre_corto: "Umanistiche e Sociali",
      descripcion:
        "Giurisprudenza, scienze politiche, letteratura, comunicazione, filosofia, scienze dell'educazione, storia, sociologia, antropologia e archeologia.",
    },
  },
  qu: {
    "area-a": {
      nombre: "A Suyu: Qhali Kay Yachaykuna",
      nombre_corto: "Qhali Kay Yachaykuna",
      descripcion:
        "Runa hampiy, biomedicina maskay, farmacia, kiru hampiy, uywa hampiy, psicologia yachaykuna.",
    },
    "area-b": {
      nombre: "B Suyu: Qallariy Yachaykuna",
      nombre_corto: "Qallariy Yachaykuna",
      descripcion:
        "Yachay sunqu: Yupay yachay, Pachayachay (Fisica), Kawsay yachay, Quimica.",
    },
    "area-c": {
      nombre: "C Suyu: Ingenieria",
      nombre_corto: "Ingenieria",
      descripcion:
        "Musuq tecnologia, ruraykuna, computadorakuna, electronica, industrial, mina, civil, quimica.",
    },
    "area-d": {
      nombre: "D Suyu: Qullqi Kamachiy Yachaykuna",
      nombre_corto: "Qullqi Kamachiy",
      descripcion:
        "Economia, qullqi kamachiy, contabilidad, auditoria, kamachiy, teqsimuyu qhatuy.",
    },
    "area-e": {
      nombre: "E Suyu: Runakay, Kamachiy, Suyukuna Yachay",
      nombre_corto: "Runakay & Kamachiy",
      descripcion:
        "Kamachiy (Derecho), politica, qillqay, willakuy, yachachiy, historia, sociologia, antropologia, arqueologia.",
    },
  },
  ay: {
    "area-a": {
      nombre: "A Tuqi: Qulla Yatichäwinaka",
      nombre_corto: "Qulla Yatichäwinaka",
      descripcion:
        "Jaqi qullaña, biomedicina, farmacia, laka ch'akha qullaña, uywa qullaña, psicologia.",
    },
    "area-b": {
      nombre: "B Tuqi: Qallta Yatichäwinaka",
      nombre_corto: "Qallta Yatichäwinaka",
      descripcion: "Jach'a yatxatawi: Jakhüwi (Matematica), Fisica, Biologia, Quimica.",
    },
    "area-c": {
      nombre: "C Tuqi: Ingenieria",
      nombre_corto: "Ingenieria",
      descripcion: "Machaqa tecnologia, lurañanaka, computadoranaka, electronica, civil, minas.",
    },
    "area-d": {
      nombre: "D Tuqi: Qullqi Apnaqawi Yatichäwinaka",
      nombre_corto: "Qullqi Apnaqawi",
      descripcion: "Economia, finanzas, contabilidad, auditoria, administracion, negocios globales.",
    },
    "area-e": {
      nombre: "E Tuqi: Jaqichäwi, Kamachi, Marka Yatichäwinaka",
      nombre_corto: "Jaqichäwi & Kamachi",
      descripcion: "Derecho, politica, qillqaña, yatiyawi, yatichaña, historia, sociologia, arqueologia.",
    },
  },
  ar: {
    "area-a": {
      nombre: "المجال A: العلوم الصحية",
      nombre_corto: "العلوم الصحية",
      descripcion:
        "برامج متخصصة في الطب البشري والبحث الطبي الحيوي والصيدلة وطب الأسنان والطب البيطري وعلم النفس السريري.",
    },
    "area-b": {
      nombre: "المجال B: العلوم الأساسية",
      nombre_corto: "العلوم الأساسية",
      descripcion: "النواة العلمية: الرياضيات والفيزياء والعلوم البيولوجية والكيمياء.",
    },
    "area-c": {
      nombre: "المجال C: الهندسة",
      nombre_corto: "الهندسة",
      descripcion:
        "الابتكار التكنولوجي والبنية التحتية وأنظمة الحوسبة والإلكترونيات والهندسة الصناعية والتعدين والمدنية والكيميائية.",
    },
    "area-d": {
      nombre: "المجال D: الاقتصاد والإدارة",
      nombre_corto: "الاقتصاد والإدارة",
      descripcion:
        "إعداد القادة في الاقتصاد والمالية العامة والدولية والمحاسبة والتدقيق والإدارة والأعمال العالمية.",
    },
    "area-e": {
      nombre: "المجال E: العلوم الإنسانية والقانونية والاجتماعية",
      nombre_corto: "الإنسانية والاجتماعية",
      descripcion:
        "القانون والعلوم السياسية والأدب والاتصال والفلسفة والتربية والتاريخ وعلم الاجتماع والأنثروبولوجيا والآثار.",
    },
  },
  "zh-CN": {
    "area-a": {
      nombre: "A 类：健康科学",
      nombre_corto: "健康科学",
      descripcion: "涵盖临床医学、生物医学研究、药学、牙医学、兽医学与临床心理学。",
    },
    "area-b": {
      nombre: "B 类：基础科学",
      nombre_corto: "基础科学",
      descripcion: "核心基础学科：数学、物理学、生物科学和化学。",
    },
    "area-c": {
      nombre: "C 类：工程学",
      nombre_corto: "工程学",
      descripcion: "科技创新、基础设施、计算机系统、电子、工业、采矿、土木、化工与农业工程。",
    },
    "area-d": {
      nombre: "D 类：经济与管理科学",
      nombre_corto: "经济与管理",
      descripcion: "培养经济学、公共与国际金融、会计、审计、管理与全球商业人才。",
    },
    "area-e": {
      nombre: "E 类：人文、法学与社会科学",
      nombre_corto: "人文与社科",
      descripcion: "法学、政治学、文学、传播、哲学、教育、历史、社会学、人类学与考古学。",
    },
  },
  ja: {
    "area-a": {
      nombre: "分野 A：健康科学",
      nombre_corto: "健康科学",
      descripcion: "医学、生命科学研究、薬学、歯学、獣医学、臨床心理学を網羅する分野。",
    },
    "area-b": {
      nombre: "分野 B：基礎科学",
      nombre_corto: "基礎科学",
      descripcion: "科学の核となる数学、物理学、生物科学、化学。",
    },
    "area-c": {
      nombre: "分野 C：工学",
      nombre_corto: "工学",
      descripcion: "技術革新、インフラ、コンピュータシステム、電子、産業、鉱山、土木、化学、農業工学。",
    },
    "area-d": {
      nombre: "分野 D：経済・経営科学",
      nombre_corto: "経済・経営",
      descripcion: "経済学、公共・国際金融、会計、監査、経営、グローバルビジネスのリーダー育成。",
    },
    "area-e": {
      nombre: "分野 E：人文・法学・社会科学",
      nombre_corto: "人文・社会科学",
      descripcion: "法学、政治学、文学、コミュニケーション、哲学、教育、歴史、社会学、人類学、考古学。",
    },
  },
  ko: {
    "area-a": {
      nombre: "영역 A: 보건과학",
      nombre_corto: "보건과학",
      descripcion: "의학, 의생명 연구, 약학, 치의학, 수의학 및 임상심리학 분야.",
    },
    "area-b": {
      nombre: "영역 B: 기초과학",
      nombre_corto: "기초과학",
      descripcion: "핵심 기초과학: 수리과학, 물리학, 생명과학 및 화학.",
    },
    "area-c": {
      nombre: "영역 C: 공학",
      nombre_corto: "공학",
      descripcion: "기술 혁신, 인프라, 컴퓨터 시스템, 전자, 산업, 광업, 토목, 화학 및 농산업 공학.",
    },
    "area-d": {
      nombre: "영역 D: 경제 및 경영과학",
      nombre_corto: "경제·경영",
      descripcion: "경제, 공공·국제 금융, 회계, 감사, 경영 및 글로벌 비즈니스 인재 양성.",
    },
    "area-e": {
      nombre: "영역 E: 인문·법학·사회과학",
      nombre_corto: "인문·사회과학",
      descripcion: "법학, 정치학, 문학, 커뮤니케이션, 철학, 교육, 역사, 사회학, 인류학 및 고고학.",
    },
  },
  ru: {
    "area-a": {
      nombre: "Направление A: Науки о здоровье",
      nombre_corto: "Науки о здоровье",
      descripcion:
        "Программы по медицине, биомедицинским исследованиям, фармации, стоматологии, ветеринарии и клинической психологии.",
    },
    "area-b": {
      nombre: "Направление B: Фундаментальные науки",
      nombre_corto: "Фундаментальные науки",
      descripcion: "Научное ядро: математика, физика, биология и химия.",
    },
    "area-c": {
      nombre: "Направление C: Инженерия",
      nombre_corto: "Инженерия",
      descripcion:
        "Технологические инновации, инфраструктура, вычислительные системы, электроника, промышленная, горная, строительная и химическая инженерия.",
    },
    "area-d": {
      nombre: "Направление D: Экономика и управление",
      nombre_corto: "Экономика и управление",
      descripcion:
        "Подготовка специалистов в области экономики, государственных и международных финансов, учета, аудита и менеджмента.",
    },
    "area-e": {
      nombre: "Направление E: Гуманитарные, юридические и социальные науки",
      nombre_corto: "Гуманитарные и соц. науки",
      descripcion:
        "Право, политология, литература, коммуникация, философия, образование, история, социология, антропология и археология.",
    },
  },
  hi: {
    "area-a": {
      nombre: "क्षेत्र A: स्वास्थ्य विज्ञान",
      nombre_corto: "स्वास्थ्य विज्ञान",
      descripcion: "चिकित्सा, जैव-चिकित्सा अनुसंधान, फार्मेसी, दंत चिकित्सा, पशु चिकित्सा और नैदानिक मनोविज्ञान।",
    },
    "area-b": {
      nombre: "क्षेत्र B: बुनियादी विज्ञान",
      nombre_corto: "बुनियादी विज्ञान",
      descripcion: "वैज्ञानिक आधार: गणित, भौतिकी, जीव विज्ञान और रसायन विज्ञान।",
    },
    "area-c": {
      nombre: "क्षेत्र C: इंजीनियरिंग",
      nombre_corto: "इंजीनियरिंग",
      descripcion: "प्रौद्योगिकी नवाचार, बुनियादी ढांचा, कंप्यूटर सिस्टम, इलेक्ट्रॉनिक्स, औद्योगिक, खनन, सिविल और रासायनिक इंजीनियरिंग।",
    },
    "area-d": {
      nombre: "क्षेत्र D: अर्थशास्त्र और प्रबंधन",
      nombre_corto: "अर्थशास्त्र और प्रबंधन",
      descripcion: "अर्थशास्त्र, सार्वजनिक और अंतर्राष्ट्रीय वित्त, लेखांकन, लेखा परीक्षा, प्रबंधन और वैश्विक व्यवसाय।",
    },
    "area-e": {
      nombre: "क्षेत्र E: मानविकी, कानून और सामाजिक विज्ञान",
      nombre_corto: "मानविकी एवं सामाजिक विज्ञान",
      descripcion: "कानून, राजनीति विज्ञान, साहित्य, संचार, दर्शन, शिक्षा, इतिहास, समाजशास्त्र, नृविज्ञान और पुरातत्व।",
    },
  },
  nl: {
    "area-a": {
      nombre: "Gebied A: Gezondheidswetenschappen",
      nombre_corto: "Gezondheidswetenschappen",
      descripcion:
        "Opleidingen in geneeskunde, biomedisch onderzoek, farmacie, tandheelkunde, diergeneeskunde en klinische psychologie.",
    },
    "area-b": {
      nombre: "Gebied B: Basiswetenschappen",
      nombre_corto: "Basiswetenschappen",
      descripcion: "Wetenschappelijke kern: wiskunde, natuurkunde, biologie en scheikunde.",
    },
    "area-c": {
      nombre: "Gebied C: Techniek & Engineering",
      nombre_corto: "Engineering",
      descripcion:
        "Technologische innovatie, infrastructuur, computersystemen, elektronica, industriële, mijnbouw-, civiele en chemische techniek.",
    },
    "area-d": {
      nombre: "Gebied D: Economie en Management",
      nombre_corto: "Economie & Management",
      descripcion:
        "Opleiding in economie, publieke en internationale financiën, accountancy, audit, management en internationaal zakendoen.",
    },
    "area-e": {
      nombre: "Gebied E: Geestes-, Rechts- en Sociale Wetenschappen",
      nombre_corto: "Geestes- & Sociale Wet.",
      descripcion:
        "Rechten, politicologie, literatuur, communicatie, filosofie, onderwijs, geschiedenis, sociologie, antropologie en archeologie.",
    },
  },
  ca: {
    "area-a": {
      nombre: "Àrea A: Ciències de la Salut",
      nombre_corto: "Ciències de la Salut",
      descripcion:
        "Estudis dedicats a la medicina humana, recerca biomèdica, farmàcia, odontologia, veterinària i psicologia clínica.",
    },
    "area-b": {
      nombre: "Àrea B: Ciències Bàsiques",
      nombre_corto: "Ciències Bàsiques",
      descripcion: "Nucli científic: Matemàtiques, Física, Ciències Biològiques i Química.",
    },
    "area-c": {
      nombre: "Àrea C: Enginyeria",
      nombre_corto: "Enginyeria",
      descripcion:
        "Innovació tecnològica, infraestructures, sistemes computacionals, electrònica, enginyeria industrial, mines, civil, química i agroindústria.",
    },
    "area-d": {
      nombre: "Àrea D: Ciències Econòmiques i de la Gestió",
      nombre_corto: "Economia i Gestió",
      descripcion:
        "Formació en economia, finances públiques i internacionals, comptabilitat, auditoria, administració i negocis globals.",
    },
    "area-e": {
      nombre: "Àrea E: Humanitats i Ciències Jurídiques i Socials",
      nombre_corto: "Humanitats i Socials",
      descripcion:
        "Dret, ciència política, lletres, comunicació, filosofia, educació, història, sociologia, antropologia i arqueologia.",
    },
  },
};

/** Traducciones instantáneas (0 ms) para los nombres de carrera principales en EN/PT/FR/DE/IT. */
const CAREER_NAMES_MAP: Partial<Record<LocaleCode, Record<string, string>>> = {
  en: {
    "Medicina Humana": "Medicine",
    "Obstetricia": "Obstetrics",
    "Enfermería": "Nursing",
    "Tecnología Médica": "Medical Technology",
    "Nutrición": "Nutrition",
    "Farmacia y Bioquímica": "Pharmacy & Biochemistry",
    "Ciencia de los Alimentos": "Food Science",
    "Toxicología": "Toxicology",
    "Odontología": "Dentistry",
    "Medicina Veterinaria": "Veterinary Medicine",
    "Psicología": "Psychology",
    "Psicología Organizacional y de la Gestión Humana": "Organizational Psychology",
    "Computación Científica": "Scientific Computing",
    "Matemática": "Mathematics",
    "Estadística": "Statistics",
    "Investigación Operativa": "Operations Research",
    "Ciencias Biológicas": "Biological Sciences",
    "Genética y Biotecnología": "Genetics & Biotechnology",
    "Microbiología y Parasitología": "Microbiology & Parasitology",
    "Física": "Physics",
    "Ingeniería Mecánica de Fluidos": "Fluid Mechanics Engineering",
    "Química": "Chemistry",
    "Ingeniería Química": "Chemical Engineering",
    "Ingeniería Agroindustrial": "Agro-Industrial Engineering",
    "Ingeniería de Sistemas": "Systems Engineering",
    "Ingeniería de Software": "Software Engineering",
    "Ciencia de la Computación": "Computer Science",
    "Ingeniería Electrónica": "Electronic Engineering",
    "Ingeniería Eléctrica": "Electrical Engineering",
    "Ingeniería de Telecomunicaciones": "Telecommunications Engineering",
    "Ingeniería Biomédica": "Biomedical Engineering",
    "Ingeniería Industrial": "Industrial Engineering",
    "Ingeniería Textil y Confecciones": "Textile Engineering",
    "Ingeniería de Seguridad y Salud en el Trabajo": "Occupational Safety Engineering",
    "Ingeniería de Transportes y Sistemas Ferroviarios": "Transport & Rail Engineering",
    "Ingeniería en Logística y Cadena de Suministros Digital": "Logistics & Supply Chain Eng.",
    "Ingeniería Civil": "Civil Engineering",
    "Ingeniería Geológica": "Geological Engineering",
    "Ingeniería Geográfica": "Geographic Engineering",
    "Ingeniería de Minas": "Mining Engineering",
    "Ingeniería Metalúrgica": "Metallurgical Engineering",
    "Ingeniería Ambiental": "Environmental Engineering",
    "Arquitectura y Urbanismo": "Architecture & Urbanism",
    "Administración": "Business Administration",
    "Administración de Turismo": "Tourism Management",
    "Administración de Negocios Internacionales": "International Business",
    "Marketing": "Marketing",
    "Contabilidad": "Accounting",
    "Gestión Tributaria": "Tax Management",
    "Auditoría Empresarial y del Sector Público": "Auditing",
    "Presupuesto y Finanzas Públicas": "Public Finance",
    "Economía": "Economics",
    "Economía Pública": "Public Economics",
    "Economía Internacional": "International Economics",
    "Derecho": "Law",
    "Ciencia Política": "Political Science",
    "Literatura": "Literature",
    "Filosofía": "Philosophy",
    "Lingüística": "Linguistics",
    "Comunicación Social": "Communication Studies",
    "Arte": "Art",
    "Bibliotecología y Ciencias de la Información": "Library & Information Science",
    "Danza": "Dance",
    "Conservación y Restauración": "Conservation & Restoration",
    "Lenguas, Traducción e Interpretación": "Translation & Interpreting",
    "Historia": "History",
    "Sociología": "Sociology",
    "Antropología": "Anthropology",
    "Arqueología": "Archaeology",
    "Trabajo Social": "Social Work",
    "Geografía": "Geography",
    "Educación Inicial": "Early Childhood Education",
    "Educación Primaria": "Primary Education",
    "Educación Secundaria": "Secondary Education",
    "Educación Física": "Physical Education",
  },
  pt: {
    "Medicina Humana": "Medicina",
    "Obstetricia": "Obstetrícia",
    "Enfermería": "Enfermagem",
    "Tecnología Médica": "Tecnologia Médica",
    "Nutrición": "Nutrição",
    "Farmacia y Bioquímica": "Farmácia e Bioquímica",
    "Computación Científica": "Computação Científica",
    "Matemática": "Matemática",
    "Estadística": "Estatística",
    "Investigación Operativa": "Pesquisa Operacional",
    "Ciencias Biológicas": "Ciências Biológicas",
    "Genética y Biotecnología": "Genética e Biotecnologia",
    "Ingeniería de Sistemas": "Engenharia de Sistemas",
    "Ingeniería de Software": "Engenharia de Software",
    "Ciencia de la Computación": "Ciência da Computação",
    "Ingeniería Electrónica": "Engenharia Eletrônica",
    "Ingeniería Eléctrica": "Engenharia Elétrica",
    "Ingeniería Industrial": "Engenharia Industrial",
    "Ingeniería Civil": "Engenharia Civil",
    "Derecho": "Direito",
    "Economía": "Economia",
    "Administración": "Administração",
    "Contabilidad": "Contabilidade",
    "Psicología": "Psicologia",
    "Arquitectura y Urbanismo": "Arquitetura e Urbanismo",
  },
  fr: {
    "Medicina Humana": "Médecine",
    "Obstetricia": "Obstétrique",
    "Enfermería": "Sciences infirmières",
    "Tecnología Médica": "Technologie médicale",
    "Nutrición": "Nutrition",
    "Farmacia y Bioquímica": "Pharmacie et biochimie",
    "Computación Científica": "Calcul scientifique",
    "Matemática": "Mathématiques",
    "Estadística": "Statistiques",
    "Investigación Operativa": "Recherche opérationnelle",
    "Ciencias Biológicas": "Sciences biologiques",
    "Genética y Biotecnología": "Génétique et biotechnologie",
    "Ingeniería de Sistemas": "Génie des systèmes",
    "Ingeniería de Software": "Génie logiciel",
    "Ciencia de la Computación": "Informatique",
    "Ingeniería Electrónica": "Génie électronique",
    "Ingeniería Civil": "Génie civil",
    "Derecho": "Droit",
    "Economía": "Économie",
    "Administración": "Administration",
    "Contabilidad": "Comptabilité",
    "Psicología": "Psychologie",
  },
  de: {
    "Medicina Humana": "Humanmedizin",
    "Obstetricia": "Geburtshilfe",
    "Enfermería": "Pflegewissenschaft",
    "Tecnología Médica": "Medizintechnik",
    "Nutrición": "Ernährungswissenschaft",
    "Farmacia y Bioquímica": "Pharmazie & Biochemie",
    "Computación Científica": "Wissenschaftliches Rechnen",
    "Matemática": "Mathematik",
    "Estadística": "Statistik",
    "Investigación Operativa": "Operations Research",
    "Ciencias Biológicas": "Biowissenschaften",
    "Genética y Biotecnología": "Genetik & Biotechnologie",
    "Ingeniería de Sistemas": "Systemtechnik",
    "Ingeniería de Software": "Softwaretechnik",
    "Ciencia de la Computación": "Informatik",
    "Ingeniería Electrónica": "Elektroniktechnik",
    "Ingeniería Civil": "Bauingenieurwesen",
    "Derecho": "Rechtswissenschaft",
    "Economía": "Wirtschaftswissenschaft",
    "Administración": "Betriebswirtschaft",
    "Contabilidad": "Rechnungswesen",
    "Psicología": "Psychologie",
  },
  it: {
    "Medicina Humana": "Medicina",
    "Obstetricia": "Ostetricia",
    "Enfermería": "Infermieristica",
    "Tecnología Médica": "Tecnologia medica",
    "Nutrición": "Nutrizione",
    "Farmacia y Bioquímica": "Farmacia e biochimica",
    "Computación Científica": "Calcolo scientifico",
    "Matemática": "Matematica",
    "Estadística": "Statistica",
    "Investigación Operativa": "Ricerca operativa",
    "Ciencias Biológicas": "Scienze biologiche",
    "Genética y Biotecnología": "Genetica e biotecnologia",
    "Ingeniería de Sistemas": "Ingegneria dei sistemi",
    "Ingeniería de Software": "Ingegneria del software",
    "Ciencia de la Computación": "Informatica",
    "Ingeniería Civil": "Ingegneria civile",
    "Derecho": "Giurisprudenza",
    "Economía": "Economia",
    "Administración": "Amministrazione",
    "Contabilidad": "Contabilità",
    "Psicología": "Psicologia",
  },
};

export interface ExplorerLabels {
  topBarLeft: string;
  topBarRight: string;
  ofertaEyebrow: string;
  ofertaTitle: string;
  ofertaSubtitlePrefix: string;
  ofertaSubtitleSuffix: string;
  areaWord: string;
  programWord: string;
  programsShort: string;
  univShort: string;
  morePrograms: string;
  footerSummary: string;
  viewPrograms: string;
  availableIn: string;
  more: string;
  searchPlaceholder: string;
  resultsFor: string;
  noResultsFor: string;
  viewAreas: string;
  refDegree: string;
  interactiveCurr: string;
  viewProgramAndUnis: string;
  brochurePdf: string;
  allAreas: string;
  backToAreas: string;
  facultyDirEyebrow: string;
  universityLabel: string;
  allFem: string;
  allUniversities: string;
  teacherSingular: string;
  teacherPlural: string;
  exploreTeachers: string;
  readyForCms: string;
  principalsAndResearch: string;
  compareUnis: string;
  posterBadge: string;
  recognitionBadge: string;
  achievementBadge: string;
}

const DEFAULT_EN_LABELS: ExplorerLabels = {
  topBarLeft: "MATHUB • ACADEMIC ECOSYSTEM & UNIVERSITY COMMUNITY",
  topBarRight: "AREAS A • B • C • D • E — {facs} FACULTIES • {cars} PROGRAMS",
  ofertaEyebrow: "University Academic Offerings • MATHUB",
  ofertaTitle: "Academic Areas & Programs in Peru",
  ofertaSubtitlePrefix: "Browse directly by",
  ofertaSubtitleSuffix: "and compare curricula, tracks, and posters across licensed universities in Peru.",
  areaWord: "Area",
  programWord: "Program",
  programsShort: "Programs",
  univShort: "Univ.",
  morePrograms: "+{count} more programs",
  footerSummary: "{cars} programs • {univs} universities in Peru",
  viewPrograms: "View Programs",
  availableIn: "Available at {count} universities:",
  more: "+{count} more",
  searchPlaceholder: "Search program or university…",
  resultsFor: 'Results for "{q}"',
  noResultsFor: 'No programs found for "{q}"',
  viewAreas: "View Academic Areas",
  refDegree: "Reference Degree",
  interactiveCurr: "Interactive Curriculum",
  viewProgramAndUnis: "View Program & Universities",
  brochurePdf: "Brochure PDF",
  allAreas: "All Areas",
  backToAreas: "Back to Areas",
  facultyDirEyebrow: "Faculty & Research Directory • {count} Universities",
  universityLabel: "University:",
  allFem: "All",
  allUniversities: "All universities ({count})",
  teacherSingular: "Professor",
  teacherPlural: "Professors",
  exploreTeachers: "Explore Faculty",
  readyForCms: "Ready to add in CMS",
  principalsAndResearch: "{count} Tenured • Research & Teaching",
  compareUnis: "Comparison across {count} univ.",
  posterBadge: "Official Poster",
  recognitionBadge: "Recognition",
  achievementBadge: "University Achievement",
};

export const EXPLORER_LABELS: Record<LocaleCode, ExplorerLabels> = {
  es: {
    topBarLeft: "MATHUB • ECOSISTEMA ACADÉMICO Y COMUNIDAD UNIVERSITARIA",
    topBarRight: "ÁREAS A • B • C • D • E — {facs} FACULTADES • {cars} ESCUELAS PROFESIONALES",
    ofertaEyebrow: "Oferta Académica Universitaria • MATHUB",
    ofertaTitle: "Áreas Académicas y Carreras del Perú",
    ofertaSubtitlePrefix: "Explora directamente por",
    ofertaSubtitleSuffix: "y compara planes de estudio, enfoques y pósters en universidades licenciadas del Perú.",
    areaWord: "Área",
    programWord: "Carrera",
    programsShort: "Carreras",
    univShort: "Univ.",
    morePrograms: "+{count} carreras más",
    footerSummary: "{cars} carreras • {univs} universidades del Perú",
    viewPrograms: "Ver Carreras",
    availableIn: "Disponible en {count} universidades:",
    more: "+{count} más",
    searchPlaceholder: "Buscar carrera o universidad...",
    resultsFor: 'Resultados para "{q}"',
    noResultsFor: 'No se encontraron carreras para "{q}"',
    viewAreas: "Ver Áreas Académicas",
    refDegree: "Grado Referencial",
    interactiveCurr: "Malla Interactiva",
    viewProgramAndUnis: "Ver Carrera y Universidades",
    brochurePdf: "Tríptico PDF",
    allAreas: "Todas las Áreas",
    backToAreas: "Volver a Áreas",
    facultyDirEyebrow: "Directorio de Cátedra e Investigación • {count} Universidades",
    universityLabel: "Universidad:",
    allFem: "Todas",
    allUniversities: "Todas las universidades ({count})",
    teacherSingular: "Docente",
    teacherPlural: "Docentes",
    exploreTeachers: "Explorar Docentes",
    readyForCms: "Listo para registrar en CMS",
    principalsAndResearch: "{count} Principales • Investigación y cátedra",
    compareUnis: "Comparativa en {count} univ.",
    posterBadge: "Afiche Oficial",
    recognitionBadge: "Reconocimiento",
    achievementBadge: "Logro Universitario",
  },
  en: DEFAULT_EN_LABELS,
  pt: {
    ...DEFAULT_EN_LABELS,
    topBarLeft: "MATHUB • ECOSSISTEMA ACADÊMICO E COMUNIDADE UNIVERSITÁRIA",
    topBarRight: "ÁREAS A • B • C • D • E — {facs} FACULDADES • {cars} CURSOS",
    ofertaEyebrow: "Oferta Acadêmica Universitária • MATHUB",
    ofertaTitle: "Áreas Acadêmicas e Cursos do Peru",
    ofertaSubtitlePrefix: "Explore diretamente por",
    ofertaSubtitleSuffix: "e compare grades curriculares e pôsteres em universidades licenciadas do Peru.",
    areaWord: "Área",
    programWord: "Curso",
    programsShort: "Cursos",
    morePrograms: "+{count} cursos",
    footerSummary: "{cars} cursos • {univs} universidades do Peru",
    viewPrograms: "Ver Cursos",
    availableIn: "Disponível em {count} universidades:",
    searchPlaceholder: "Buscar curso ou universidade…",
    resultsFor: 'Resultados para "{q}"',
    noResultsFor: 'Nenhum curso encontrado para "{q}"',
    viewAreas: "Ver Áreas Acadêmicas",
    refDegree: "Grau de Referência",
    interactiveCurr: "Grade Interativa",
    viewProgramAndUnis: "Ver Curso e Universidades",
    brochurePdf: "Folder PDF",
    allAreas: "Todas as Áreas",
    backToAreas: "Voltar às Áreas",
    facultyDirEyebrow: "Diretório Docente e Pesquisa • {count} Universidades",
    universityLabel: "Universidade:",
    allFem: "Todas",
    allUniversities: "Todas as universidades ({count})",
    teacherSingular: "Docente",
    teacherPlural: "Docentes",
    exploreTeachers: "Explorar Docentes",
    readyForCms: "Pronto para cadastrar no CMS",
    principalsAndResearch: "{count} Titulares • Pesquisa e ensino",
    compareUnis: "Comparativo em {count} univ.",
    posterBadge: "Cartaz Oficial",
    recognitionBadge: "Reconhecimento",
    achievementBadge: "Conquista Universitária",
  },
  fr: {
    ...DEFAULT_EN_LABELS,
    topBarLeft: "MATHUB • ÉCOSYSTÈME ACADÉMIQUE ET COMMUNAUTÉ UNIVERSITAIRE",
    topBarRight: "DOMAINES A • B • C • D • E — {facs} FACULTÉS • {cars} FILIÈRES",
    ofertaEyebrow: "Offre Académique Universitaire • MATHUB",
    ofertaTitle: "Domaines Académiques et Filières du Pérou",
    ofertaSubtitlePrefix: "Explorez directement par",
    ofertaSubtitleSuffix: "et comparez les programmes et affiches des universités agréées du Pérou.",
    areaWord: "Domaine",
    programWord: "Filière",
    programsShort: "Filières",
    morePrograms: "+{count} filières",
    footerSummary: "{cars} filières • {univs} universités du Pérou",
    viewPrograms: "Voir les Filières",
    availableIn: "Disponible dans {count} universités :",
    searchPlaceholder: "Rechercher une filière ou université…",
    resultsFor: 'Résultats pour "{q}"',
    noResultsFor: 'Aucune filière trouvée pour "{q}"',
    viewAreas: "Voir les Domaines",
    refDegree: "Diplôme de référence",
    interactiveCurr: "Programme interactif",
    viewProgramAndUnis: "Voir la filière et universités",
    brochurePdf: "Brochure PDF",
    allAreas: "Tous les domaines",
    backToAreas: "Retour aux domaines",
    facultyDirEyebrow: "Annuaire des Enseignants • {count} Universités",
    universityLabel: "Université :",
    allFem: "Toutes",
    allUniversities: "Toutes les universités ({count})",
    teacherSingular: "Enseignant",
    teacherPlural: "Enseignants",
    exploreTeachers: "Explorer les enseignants",
    readyForCms: "Prêt à ajouter dans le CMS",
    principalsAndResearch: "{count} Titulaires • Recherche et enseignement",
    compareUnis: "Comparaison dans {count} univ.",
    posterBadge: "Affiche officielle",
    recognitionBadge: "Distinction",
    achievementBadge: "Réussite universitaire",
  },
  de: {
    ...DEFAULT_EN_LABELS,
    topBarLeft: "MATHUB • AKADEMISCHES ÖKOSYSTEM & HOCHSCHULGEMEINSCHAFT",
    topBarRight: "BEREICHE A • B • C • D • E — {facs} FAKULTÄTEN • {cars} STUDIENGÄNGE",
    ofertaEyebrow: "Universitäres Studienangebot • MATHUB",
    ofertaTitle: "Studienbereiche & Studiengänge in Peru",
    ofertaSubtitlePrefix: "Direkt erkunden nach",
    ofertaSubtitleSuffix: "und Studienpläne an lizenzierten Universitäten in Peru vergleichen.",
    areaWord: "Bereich",
    programWord: "Studiengang",
    programsShort: "Studiengänge",
    morePrograms: "+{count} weitere",
    footerSummary: "{cars} Studiengänge • {univs} Universitäten in Peru",
    viewPrograms: "Studiengänge ansehen",
    availableIn: "Verfügbar an {count} Universitäten:",
    searchPlaceholder: "Studiengang oder Universität suchen…",
    resultsFor: 'Ergebnisse für "{q}"',
    noResultsFor: 'Keine Studiengänge für "{q}" gefunden',
    viewAreas: "Bereiche ansehen",
    refDegree: "Referenzabschluss",
    interactiveCurr: "Interaktiver Studienplan",
    viewProgramAndUnis: "Studiengang & Unis ansehen",
    brochurePdf: "Broschüre PDF",
    allAreas: "Alle Bereiche",
    backToAreas: "Zurück zu Bereichen",
    facultyDirEyebrow: "Dozenten- & Forschungsverzeichnis • {count} Universitäten",
    universityLabel: "Universität:",
    allFem: "Alle",
    allUniversities: "Alle Universitäten ({count})",
    teacherSingular: "Dozent",
    teacherPlural: "Dozenten",
    exploreTeachers: "Dozenten ansehen",
    readyForCms: "Bereit für CMS",
    principalsAndResearch: "{count} Ordinarien • Forschung & Lehre",
    compareUnis: "Vergleich an {count} Unis",
    posterBadge: "Offizielles Poster",
    recognitionBadge: "Auszeichnung",
    achievementBadge: "Universitärer Erfolg",
  },
  it: {
    ...DEFAULT_EN_LABELS,
    topBarLeft: "MATHUB • ECOSISTEMA ACCADEMICO E COMUNITÀ UNIVERSITARIA",
    topBarRight: "AREE A • B • C • D • E — {facs} FACOLTÀ • {cars} CORSI",
    ofertaEyebrow: "Offerta Accademica Universitaria • MATHUB",
    ofertaTitle: "Aree Accademiche e Corsi del Perù",
    ofertaSubtitlePrefix: "Esplora direttamente per",
    ofertaSubtitleSuffix: "e confronta piani di studio e poster nelle università accreditate del Perù.",
    areaWord: "Area",
    programWord: "Corso",
    programsShort: "Corsi",
    morePrograms: "+{count} altri corsi",
    footerSummary: "{cars} corsi • {univs} università del Perù",
    viewPrograms: "Vedi Corsi",
    availableIn: "Disponibile in {count} università:",
    searchPlaceholder: "Cerca corso o università…",
    allAreas: "Tutte le aree",
    backToAreas: "Torna alle aree",
    viewProgramAndUnis: "Vedi Corso e Università",
    brochurePdf: "Brochure PDF",
    allFem: "Tutte",
    exploreTeachers: "Esplora Docenti",
    posterBadge: "Poster Ufficiale",
    recognitionBadge: "Riconoscimento",
    achievementBadge: "Successo Universitario",
  },
  qu: {
    ...DEFAULT_EN_LABELS,
    ofertaEyebrow: "Yachay Wasi Oferta • MATHUB",
    ofertaTitle: "Yachay Suyukuna & Carrerakuna",
    ofertaSubtitlePrefix: "Maskay:",
    ofertaSubtitleSuffix: "Perú suyupi universidadkunapa plan de estudiokunata tupachiy.",
    areaWord: "Suyu",
    programWord: "Carrera",
    programsShort: "Carrerakuna",
    morePrograms: "+{count} carrerakuna",
    footerSummary: "{cars} carrerakuna • {univs} universidadkuna",
    viewPrograms: "Carrerakunata qhaway",
    searchPlaceholder: "Carrerata utaq universidadta maskay…",
    allAreas: "Llapan suyukuna",
    backToAreas: "Suyukunaman kutiy",
    allFem: "Llapan",
    exploreTeachers: "Yachachiqkunata qhaway",
  },
  ay: {
    ...DEFAULT_EN_LABELS,
    ofertaEyebrow: "Yatichawi Utanaka • MATHUB",
    ofertaTitle: "Yatichäwi Tuqinaka & Carreranaka",
    areaWord: "Tuqi",
    programWord: "Carrera",
    programsShort: "Carreranaka",
    viewPrograms: "Carreranaka uñjaña",
    searchPlaceholder: "Carrera jan ukax universidad thaqhaña…",
    allAreas: "Taqpacha tuqinaka",
    backToAreas: "Tuqinakaru kutt'aña",
    allFem: "Taqpacha",
    exploreTeachers: "Yatichirinaka uñjaña",
  },
  ar: {
    ...DEFAULT_EN_LABELS,
    topBarLeft: "MATHUB • المنظومة الأكاديمية والمجتمع الجامعي",
    topBarRight: "المجالات A • B • C • D • E — {facs} كلية • {cars} تخصص",
    ofertaEyebrow: "العروض الأكاديمية الجامعية • MATHUB",
    ofertaTitle: "المجالات الأكاديمية والتخصصات في بيرو",
    ofertaSubtitlePrefix: "تصفح مباشرة حسب",
    ofertaSubtitleSuffix: "وقارن الخطط الدراسية في الجامعات المعتمدة في بيرو.",
    areaWord: "المجال",
    programWord: "التخصص",
    programsShort: "تخصصات",
    univShort: "جامعة",
    morePrograms: "+{count} تخصصات أخرى",
    footerSummary: "{cars} تخصص • {univs} جامعة في بيرو",
    viewPrograms: "عرض التخصصات",
    availableIn: "متاح في {count} جامعات:",
    searchPlaceholder: "ابحث عن تخصص أو جامعة…",
    allAreas: "جميع المجالات",
    backToAreas: "العودة إلى المجالات",
    universityLabel: "الجامعة:",
    allFem: "الكل",
    teacherSingular: "أستاذ",
    teacherPlural: "أساتذة",
    exploreTeachers: "استكشف الأساتذة",
    posterBadge: "ملصق رسمي",
    recognitionBadge: "تكريم",
    achievementBadge: "إنجاز جامعي",
  },
  "zh-CN": {
    ...DEFAULT_EN_LABELS,
    topBarLeft: "MATHUB • 学术生态系统与大学社区",
    topBarRight: "A • B • C • D • E 类 — {facs} 学院 • {cars} 专业",
    ofertaEyebrow: "大学学术项目 • MATHUB",
    ofertaTitle: "秘鲁大学学科领域与专业",
    ofertaSubtitlePrefix: "直接按",
    ofertaSubtitleSuffix: "浏览并比较秘鲁认证高校的培养方案。",
    areaWord: "领域",
    programWord: "专业",
    programsShort: "专业",
    univShort: "高校",
    morePrograms: "+{count} 更多专业",
    footerSummary: "{cars} 个专业 • {univs} 所秘鲁高校",
    viewPrograms: "查看专业",
    availableIn: "开设于 {count} 所高校：",
    searchPlaceholder: "搜索专业或大学…",
    allAreas: "全部领域",
    backToAreas: "返回领域",
    universityLabel: "大学：",
    allFem: "全部",
    teacherSingular: "教师",
    teacherPlural: "教师",
    exploreTeachers: "浏览教师",
    posterBadge: "官方海报",
    recognitionBadge: "表彰",
    achievementBadge: "大学成就",
  },
  ja: {
    ...DEFAULT_EN_LABELS,
    topBarLeft: "MATHUB • 学術エコシステム・大学コミュニティ",
    topBarRight: "分野 A • B • C • D • E — {facs} 学部 • {cars} 専攻",
    ofertaEyebrow: "大学アカデミック情報 • MATHUB",
    ofertaTitle: "ペルーの学問分野と専攻",
    ofertaSubtitlePrefix: "直接検索：",
    ofertaSubtitleSuffix: "ペルーの認可大学ごとのカリキュラムを比較できます。",
    areaWord: "分野",
    programWord: "専攻",
    programsShort: "専攻",
    univShort: "大学",
    morePrograms: "+{count} 専攻",
    footerSummary: "{cars} 専攻 • ペルー {univs} 大学",
    viewPrograms: "専攻を見る",
    availableIn: "{count} 大学で開講：",
    searchPlaceholder: "専攻や大学を検索…",
    allAreas: "全分野",
    backToAreas: "分野一覧に戻る",
    universityLabel: "大学：",
    allFem: "すべて",
    teacherSingular: "教員",
    teacherPlural: "教員",
    exploreTeachers: "教員を見る",
    posterBadge: "公式ポスター",
    recognitionBadge: "表彰",
    achievementBadge: "大学の成果",
  },
  ko: {
    ...DEFAULT_EN_LABELS,
    topBarLeft: "MATHUB • 학술 생태계 및 대학 커뮤니티",
    topBarRight: "영역 A • B • C • D • E — {facs} 단과대 • {cars} 전공",
    ofertaEyebrow: "대학 전공 안내 • MATHUB",
    ofertaTitle: "페루 학문 영역 및 전공",
    ofertaSubtitlePrefix: "바로 탐색:",
    ofertaSubtitleSuffix: "페루 인가 대학의 교육과정을 비교하세요.",
    areaWord: "영역",
    programWord: "전공",
    programsShort: "전공",
    univShort: "대학",
    morePrograms: "+{count}개 전공 더보기",
    footerSummary: "{cars}개 전공 • 페루 {univs}개 대학",
    viewPrograms: "전공 보기",
    availableIn: "{count}개 대학 개설:",
    searchPlaceholder: "전공 또는 대학 검색…",
    allAreas: "전체 영역",
    backToAreas: "영역으로 돌아가기",
    universityLabel: "대학:",
    allFem: "전체",
    teacherSingular: "교수",
    teacherPlural: "교수",
    exploreTeachers: "교수진 보기",
    posterBadge: "공식 포스터",
    recognitionBadge: "수상",
    achievementBadge: "대학 성과",
  },
  ru: {
    ...DEFAULT_EN_LABELS,
    topBarLeft: "MATHUB • АКАДЕМИЧЕСКАЯ ЭКОСИСТЕМА И УНИВЕРСИТЕТСКОЕ СООБЩЕСТВО",
    topBarRight: "НАПРАВЛЕНИЯ A • B • C • D • E — {facs} ФАК. • {cars} ПРОГРАММ",
    ofertaEyebrow: "Университетские программы • MATHUB",
    ofertaTitle: "Академические направления и программы Перу",
    ofertaSubtitlePrefix: "Перейдите по разделу",
    ofertaSubtitleSuffix: "и сравните учебные планы лицензированных университетов Перу.",
    areaWord: "Направление",
    programWord: "Программа",
    programsShort: "Программ",
    univShort: "Унив.",
    morePrograms: "+{count} программ",
    footerSummary: "{cars} программ • {univs} университетов Перу",
    viewPrograms: "Смотреть программы",
    availableIn: "Доступно в {count} университетах:",
    searchPlaceholder: "Поиск программы или университета…",
    allAreas: "Все направления",
    backToAreas: "Назад к направлениям",
    universityLabel: "Университет:",
    allFem: "Все",
    teacherSingular: "Преподаватель",
    teacherPlural: "Преподаватели",
    exploreTeachers: "Смотреть преподавателей",
    posterBadge: "Официальный постер",
    recognitionBadge: "Награда",
    achievementBadge: "Достижение",
  },
  hi: {
    ...DEFAULT_EN_LABELS,
    ofertaEyebrow: "विश्वविद्यालय शैक्षणिक कार्यक्रम • MATHUB",
    ofertaTitle: "पेरू के शैक्षणिक क्षेत्र और कार्यक्रम",
    areaWord: "क्षेत्र",
    programWord: "कार्यक्रम",
    programsShort: "कार्यक्रम",
    univShort: "विश्वविद्यालय",
    morePrograms: "+{count} और कार्यक्रम",
    footerSummary: "{cars} कार्यक्रम • {univs} विश्वविद्यालय",
    viewPrograms: "कार्यक्रम देखें",
    searchPlaceholder: "कार्यक्रम या विश्वविद्यालय खोजें…",
    allAreas: "सभी क्षेत्र",
    backToAreas: "क्षेत्रों पर वापस जाएं",
    allFem: "सभी",
    exploreTeachers: "शिक्षक देखें",
  },
  nl: {
    ...DEFAULT_EN_LABELS,
    ofertaEyebrow: "Universitair Studieaanbod • MATHUB",
    ofertaTitle: "Studiegebieden & Opleidingen in Peru",
    areaWord: "Gebied",
    programWord: "Opleiding",
    programsShort: "Opleidingen",
    morePrograms: "+{count} meer opleidingen",
    footerSummary: "{cars} opleidingen • {univs} universiteiten",
    viewPrograms: "Bekijk opleidingen",
    searchPlaceholder: "Zoek opleiding of universiteit…",
    allAreas: "Alle gebieden",
    backToAreas: "Terug naar gebieden",
    allFem: "Alle",
    exploreTeachers: "Bekijk docenten",
  },
  ca: {
    ...DEFAULT_EN_LABELS,
    ofertaEyebrow: "Oferta Acadèmica Universitària • MATHUB",
    ofertaTitle: "Àrees Acadèmiques i Graus del Perú",
    areaWord: "Àrea",
    programWord: "Grau",
    programsShort: "Graus",
    morePrograms: "+{count} graus més",
    footerSummary: "{cars} graus • {univs} universitats del Perú",
    viewPrograms: "Veure Graus",
    searchPlaceholder: "Cerca grau o universitat…",
    allAreas: "Totes les àrees",
    backToAreas: "Torna a les àrees",
    allFem: "Totes",
    exploreTeachers: "Explorar Docents",
  },
};

export function getAreaI18n(
  locale: LocaleCode,
  areaId: string,
  fallback: { nombre: string; nombre_corto: string; descripcion: string }
): AreaTranslation {
  return AREAS_I18N[locale]?.[areaId] || fallback;
}

export function getCareerNameI18n(locale: LocaleCode, nameEs: string): string {
  if (locale === "es") return nameEs;
  return CAREER_NAMES_MAP[locale]?.[nameEs] || nameEs;
}

export function formatLabel(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match
  );
}

// contextroot.com/tr/projeler sayfasındaki işler (22.12.2026'da alındı). Görseller: public/work/<slug>.webp
export type Group = "saglik" | "gida" | "sanayi" | "konaklama" | "eticaret" | "yasam" | "kurumsal";
export type Work = { slug: string; name: string; sector: string; group: Group; year: number; desc: string };
// Vaka metni (giriş, ihtiyaç..., sonuç) ve galeri: public/work/g/<slug>-<i>.webp (genişlik/yükseklik)
export type Detail = { body: string[]; gallery: [string, number, number][] };

export const GROUPS: { id: Group; label: string }[] = [
  { id: "saglik", label: "Sağlık" },
  { id: "gida", label: "Gıda" },
  { id: "sanayi", label: "Sanayi ve savunma" },
  { id: "konaklama", label: "Konaklama" },
  { id: "eticaret", label: "E-ticaret ve moda" },
  { id: "yasam", label: "Eğlence ve spor" },
  { id: "kurumsal", label: "Kurumsal ve hizmet" }
];

export const WORKS: Work[] = [
  { slug: "noromed", name: "Nöromed", sector: "Tıbbi Cihaz / Nörovasküler", group: "saglik", year: 2026,
    desc: "Nöromed’in yeni web sitesi, nörovasküler tıbbi cihaz portföyünü klinik güvenilirlik ve yenilik etrafında şekillenen koyu ve sinematik bir dijital varlıkla sunuyor." },
  { slug: "guven", name: "Güven Gençleşme Kliniği", sector: "Sağlık / Gençleşme Kliniği", group: "saglik", year: 2026,
    desc: "Güven Gençleşme Kliniği’nin yeni web sitesi, bütüncül bir gençleşme ve koruyucu sağlık kliniğini 50 yıllık tıbbi birikim üzerine kurulu sıcak ve editoryal bir dijital varlıkla sunuyor." },
  { slug: "garage-game", name: "Garage Game", sector: "Oyun / Eğlence", group: "yasam", year: 2026,
    desc: "Garage Game’in yeni web sitesi, yeni nesil bir oyun ve buluşma mekânını arenalarını, lounge alanını ve atmosferini öne çıkaran cesur ve neon ışıklı bir dijital varlıkla hayata geçiriyor." },
  { slug: "hammurbey", name: "Hammurbey", sector: "Gıda / Restoran Franchise", group: "gida", year: 2026,
    desc: "Hammurbey’in yeni web sitesi, hızla büyüyen bir lahmacun markasına menüsünü, şubelerini ve franchise fırsatlarını öne çıkaran cesur ve iştah açıcı bir dijital varlık kazandırıyor." },
  { slug: "genital-longevity", name: "Genital Longevity", sector: "Sağlık / Medikal Medya", group: "saglik", year: 2026,
    desc: "Genital Longevity’nin yeni platformu; cinsel sağlık, hormonlar ve longevity konularını uzman içerikleri, klinikleri ve çok dilli erişimiyle bilim temelli ve editoryal bir dijital ekosistemde bir araya getiriyor." },
  { slug: "parla-tuz", name: "Parla", sector: "Gıda / Tuz Üretimi", group: "gida", year: 2026,
    desc: "Parla’nın yeni web sitesi, doğal kaya tuzu üreticisine üretim kapasitesini, kalite standartlarını ve sürdürülebilirlik yaklaşımını net bir şekilde sunan cesur ve ürün odaklı bir dijital varlık kazandırıyor." },
  { slug: "tivi13", name: "TİVİ13", sector: "Medya / Podcast Yapımı", group: "saglik", year: 2026,
    desc: "TİVİ13’ün yeni web sitesi, sağlık odaklı bir medya ve podcast platformunu formatlarını, uzmanlarını ve yapım hizmetlerini öne çıkaran cesur ve sinematik bir dijital varlıkla sunuyor." },
  { slug: "ahu-tuz", name: "Ahu Tuz", sector: "Gıda / Tuz Üretimi", group: "gida", year: 2026,
    desc: "Ahu’nun yeni web sitesi, Mutlucan’ın kaya tuzu markasına ürün yelpazesini, köken hikâyesini ve kalite standartlarını net bir şekilde sunan ferah ve lezzet odaklı bir dijital varlık kazandırıyor." },
  { slug: "melda", name: "This Is Melda", sector: "Bütünsel Sağlık / Nefes Çalışmaları", group: "saglik", year: 2026,
    desc: "This Is Melda’nın yeni web sitesi; nefes çalışmaları, bilinçaltı dönüşüm ve çakra dengeleme seanslarını netlik ve sıcaklıkla sunan sakin ve editoryal bir dijital varlık oluşturuyor." },
  { slug: "star-dance", name: "Star Dance", sector: "Eğlence", group: "yasam", year: 2024,
    desc: "Star Dance’ın yeni web sitesi, koreografinin derinliğini, eğitim programlarını ve performans deneyimlerini öne çıkarmak için tasarlanmış, yapılandırılmış ve hareket odaklı bir dijital varlıkla yaratıcı kimliğini güçlendiriyor." },
  { slug: "efsun-natural", name: "Efsun Natural", sector: "E-Ticaret / Doğal Kişisel Bakım", group: "eticaret", year: 2024,
    desc: "Efsun Natural’ın e-ticaret web sitesi; doğal formülleri, ürün saflığını ve cilt bakımında güven hissini öne çıkarmak amacıyla tasarlanmış, içerik odaklı ve yapılandırılmış bir dijital varlıkla marka netliğini güçlendirir." },
  { slug: "misoba", name: "Misoba", sector: "Gıda Üretimi / Yenilebilir Yağlar ve Margarin", group: "gida", year: 2025,
    desc: "Misobam’ın web sitesi, kalite standartlarını, tedarik gücünü ve ürün güvenilirliğini öne çıkarmak üzere tasarlanmış, yapılandırılmış ve üretim odaklı dijital varlığıyla güveni pekiştiriyor." },
  { slug: "emarkable", name: "Emarkable", sector: "SaaS", group: "kurumsal", year: 2025,
    desc: "Emarkable’ın yeni arayüzü, global e‑ihracat odağını güçlendiren modern UX ve sade içerik yapısıyla markanın güvenilirliğini ve dönüşüm etkisini artırıyor" },
  { slug: "ptfolder", name: "PTFolder", sector: "Spor", group: "yasam", year: 2025,
    desc: "PT Folder, pilates ve spor salonları için geliştirilen modern yönetim uygulamasıdır; yenilenmiş arayüz ve yazılım geliştirmeleriyle dijital salon deneyimini güçlendirdik." },
  { slug: "gira-offical", name: "Gira Resmi", sector: "Moda / E-ticaret", group: "eticaret", year: 2024,
    desc: "Gira Official’in e-ticaret sitesi, ürün keşfini, güveni ve satın alma özgüvenini artırmak için tasarlanmış, editoryal ve koleksiyon odaklı bir alışveriş deneyimiyle marka netliğini güçlendiriyor." },
  { slug: "vipulse", name: "Vipulse", sector: "Savunma Sanayi", group: "sanayi", year: 2025,
    desc: "Vipulse’un yeni web sitesi, savunma ve endüstriyel üretim için tasarlanan mühendislik odaklı yapısıyla markanın küresel güven ve görünürlüğünü güçlendiriyor." },
  { slug: "som-interior", name: "Som Interior", sector: "İç Mimari ve E-Ticaret", group: "eticaret", year: 2024,
    desc: "Som Interior’ın yeni web sitesi, modern iç mimari projelerini güçlü görsellik, sade navigasyon ve kullanıcı odaklı bir deneyimle sunarak markanın dijital kimliğini güçlendirdi." },
  { slug: "cankut-kalyoncu", name: "Cankut Kalyoncu", sector: "Sanat", group: "kurumsal", year: 2025,
    desc: "Cankut Kalyoncu'nun çok disiplinli eserlerini sergileyen modern bir web sitesi, güçlü ve etkileyici dijital varlığı ile sanatsal kimliğini ve yolculuğunu yansıtmaktadır." },
  { slug: "q-zen-house", name: "Q Zen Evi", sector: "Konaklama / Butik Otel", group: "konaklama", year: 2024,
    desc: "Q‑Zen House’un web sitesi, butik deneyimi, konumun mirasını ve misafir konforunu öne çıkarmak üzere tasarlanmış, yapılandırılmış ve atmosfer odaklı bir dijital varlıkla konaklama güvenini pekiştiriyor." },
  { slug: "fatih-kiral", name: "Fatih Kıral", sector: "Mobilya ve Dekorasyon", group: "kurumsal", year: 2024,
    desc: "Fatih Kıral’ın web sitesi, zanaatkârlık güvenini; el işçiliği kalitesini, seçkin koleksiyonları ve anahtar teslim proje uzmanlığını öne çıkarmak için tasarlanmış, yapılandırılmış ve miras odaklı bir dijital varlıkla pekiştiriyor." },
  { slug: "kojo-hospitality", name: "Kojo Misafirperverlik", sector: "Konaklama / Restoran Grubu", group: "konaklama", year: 2024,
    desc: "Kojo Hospitality’nin web sitesi, özgün konseptleri, mutfak mükemmelliğini ve misafir odaklı felsefeyi öne çıkarmak üzere tasarlanmış, yapılandırılmış ve marka odaklı bir dijital varlıkla gastronomik kimliği güçlendiriyor." },
  { slug: "gt-tasarim", name: "GT Tasarım", sector: "Mimari & İç Mekan Tasarımı", group: "kurumsal", year: 2024,
    desc: "GT Tasarım’ın web sitesi, mimari uzmanlığı, iç mekân işçiliğini ve rafine mekânsal düşünceyi öne çıkarmak için tasarlanmış, yapılandırılmış ve proje odaklı dijital varlığıyla tasarım otoritesini güçlendiriyor." },
  { slug: "nzr-group", name: "NZR Grubu", sector: "Çeşitlendirilmiş Holding / Konglomera", group: "kurumsal", year: 2024,
    desc: "NZR Group’un web sitesi, çeşitlendirilmiş faaliyetleri, uluslararası ölçeği ve inovasyon odaklı mirasını öne çıkarmak için tasarlanmış, yapılandırılmış ve sektör odaklı bir dijital varlıkla kurumsal otoritesini pekiştiriyor." },
  { slug: "adana-il-siniri", name: "Adana İl Sınırı", sector: "Konaklama / Restoran", group: "konaklama", year: 2024,
    desc: "Adana İl Sınırı’nın web sitesi; otantik kebap kültürünü, bölgesel kimliği ve sokak lezzeti köklerini öne çıkaran yapılandırılmış, lezzet odaklı bir dijital varlıkla gastronomik mirası güçlendiriyor." },
  { slug: "eppy-pilates", name: "Eppy Pilates", sector: "Fitness / Pilates Studio", group: "yasam", year: 2024,
    desc: "Eppy Pilates’in web sitesi; kişiselleştirilmiş antrenmanı, bilinçli hareket yaklaşımını ve topluluk etkileşimini öne çıkarmak amacıyla tasarlanmış, kadın odaklı ve yapılandırılmış bir dijital varlıkla bütünsel fitness güvenini güçlendirir." },
  { slug: "glute3m", name: "Glute3M", sector: "Fitness / Koçluk", group: "yasam", year: 2024,
    desc: "Glute3M’in web sitesi, uzmanlaşmış programları, uzman metodolojiyi ve sonuç odaklı koçluğu öne çıkarmak için tasarlanmış yapılandırılmış, performans odaklı bir dijital varlıkla antrenman güvenilirliğini pekiştirir." },
  { slug: "atak-muhendislik", name: "Atak Mühendislik", sector: "İnşaat ve Yapı Mühendisliği", group: "sanayi", year: 2024,
    desc: "Atak Engineering’in web sitesi, entegre tasarım, çelik imalatı ve proje teslimi yetkinliklerini öne çıkarmak üzere tasarlanmış yapılandırılmış, mühendislik odaklı bir dijital varlıkla teknik güvenilirliği pekiştiriyor." },
  { slug: "marti-concept", name: "Martı Konsept", sector: "E-ticaret / Çocuk Ahşap Mobilyaları", group: "eticaret", year: 2024,
    desc: "Marti Concept’in e-ticaret sitesi, işçiliği, güvenlik standartlarını ve sezgisel alışveriş deneyimini öne çıkarmak için tasarlanmış, yapılandırılmış ve çocuk odaklı dijital varlığıyla ürün netliğini güçlendiriyor." },
  { slug: "burca-danismanlik", name: "Burca Danışmanlık", sector: "Yönetim Danışmanlığı / Sistem Danışmanlığı", group: "kurumsal", year: 2024,
    desc: "Burca’nın web sitesi; stratejik netliği, organizasyonel bakış açısını ve üst düzey yönetim danışmanlığı uzmanlığını öne çıkarmak amacıyla yapılandırılmış, sistem odaklı bir danışmanlık kimliği sunar." },
  { slug: "elkamak", name: "Elkamak", sector: "Endüstriyel Makineler / Madencilik ve Agrega Çözümleri", group: "sanayi", year: 2025,
    desc: "Elkamak’ın web sitesi; mühendislik kabiliyetini, çözüm çeşitliliğini ve ürün güvenilirliğini öne çıkarmak amacıyla tasarlanmış, yapılandırılmış ve endüstriyel standartlara uygun bir dijital varlıkla profesyonel güveni güçlendirir." },
  { slug: "tasci-law", name: "Taşcı Hukuk", sector: "Hukuk Hizmetleri / Hukuk Bürosu", group: "kurumsal", year: 2025,
    desc: "Taşcı Law’un web sitesi, uzmanlık alanlarını, stratejik çözümleri ve müşteri güvenini öne çıkarmak üzere tasarlanmış, yapılandırılmış ve güvenilirliğe odaklı bir hukuk hizmetleri sunumu sergiliyor." },
  { slug: "tsafly", name: "tsafly", sector: "Havacılık / Uçuş Eğitimi", group: "kurumsal", year: 2023,
    desc: "TSA Fly’ın web sitesi, güvenlik standartlarını, eğitim uzmanlığını ve operasyonel güvenilirliği öne çıkarmak için tasarlanmış net ve profesyonel bir dijital varlıkla havacılık düzeyinde güven tesis eder." },
  { slug: "hakan-makine", name: "Hakan Makine", sector: "İnşaat Makineleri", group: "sanayi", year: 2025,
    desc: "Hakan İş Makinaları’nın web sitesi; görünürlüğü artırmak, nitelikli müşteri adayları oluşturmak ve iş makineleri pazarında uzun vadeli büyümeyi desteklemek için dönüşüm odaklı bir tasarımı sürekli SEO optimizasyonuyla birleştiriyor." },
  { slug: "kraftbau", name: "KraftBau", sector: "İnşaat Kimyasalları", group: "sanayi", year: 2025,
    desc: "Kraft Bau’nun yeni web sitesi, teknik uzmanlığı, performans standartlarını ve üretim kalitesini vurgulayan yapılandırılmış, ürün odaklı bir dijital varlık aracılığıyla profesyonel güveni güçlendiriyor." },
  { slug: "noire-studio", name: "Noire Studio", sector: "Etkinlik, Prodüksiyon", group: "yasam", year: 2025,
    desc: "Noire Studio’nun yeni web sitesi, sinematik estetik ve UX odaklı tasarımıyla markanın yaratıcı kimliğini güçlendirerek dijital görünürlüğünü artırıyor." },
  { slug: "shivary-gold", name: "Shivary Gold", sector: "Takı ve Lüks Eşyalar", group: "eticaret", year: 2025,
    desc: "Shivary’nin yeni dijital platformu, modern mücevher estetiğini güçlü UX ve akıcı hikâye anlatımıyla çevrimiçi alanda daha etkili şekilde öne çıkarıyor." }
];

// Çalışma kapsamı: contextroot.com/tr/projeler/<slug> sayfalarındaki etiketler (23.12.2026).
export const SCOPE: Record<string, string> = {
  "noromed": "Web tasarım · UI/UX · İçerik stratejisi",
  "guven": "Web tasarım · UI/UX · İçerik stratejisi",
  "garage-game": "Web tasarım · UI/UX · İçerik stratejisi",
  "hammurbey": "Web tasarım · UI/UX · İçerik stratejisi",
  "genital-longevity": "Web tasarım · UI/UX · İçerik stratejisi",
  "parla-tuz": "Web tasarım · UI/UX · İçerik stratejisi",
  "tivi13": "Web tasarım · UI/UX · İçerik stratejisi",
  "ahu-tuz": "Web tasarım · UI/UX · İçerik stratejisi",
  "melda": "Web tasarım · UI/UX · İçerik stratejisi",
  "star-dance": "Web tasarım · UI/UX · İçerik stratejisi",
  "efsun-natural": "Web tasarım · UI/UX · İçerik stratejisi · E-ticaret · Performans pazarlaması",
  "misoba": "Web tasarım · UI/UX · İçerik stratejisi",
  "emarkable": "UI/UX · İçerik stratejisi · Marka kimliği",
  "ptfolder": "Web tasarım · UI/UX · Mobil uygulama",
  "gira-offical": "Web tasarım · UI/UX · E-ticaret",
  "vipulse": "Web tasarım · UI/UX · İçerik stratejisi",
  "som-interior": "Web tasarım · UI/UX · Performans pazarlaması",
  "cankut-kalyoncu": "Web tasarım · UI/UX",
  "q-zen-house": "Web tasarım · UI/UX · İçerik stratejisi",
  "fatih-kiral": "Web tasarım · UI/UX · İçerik stratejisi",
  "kojo-hospitality": "Web tasarım · UI/UX",
  "gt-tasarim": "Web tasarım · UI/UX",
  "nzr-group": "Web tasarım · UI/UX · İçerik stratejisi",
  "adana-il-siniri": "Web tasarım · UI/UX · İçerik stratejisi",
  "eppy-pilates": "Web tasarım · UI/UX · İçerik stratejisi",
  "glute3m": "Web tasarım · UI/UX · İçerik stratejisi",
  "atak-muhendislik": "Web tasarım · UI/UX · İçerik stratejisi",
  "marti-concept": "Web tasarım · UI/UX · İçerik stratejisi · E-ticaret",
  "burca-danismanlik": "Web tasarım · UI/UX · İçerik stratejisi · E-ticaret",
  "elkamak": "Web tasarım · UI/UX · İçerik stratejisi",
  "tasci-law": "Web tasarım · UI/UX · İçerik stratejisi",
  "tsafly": "Web tasarım · UI/UX · İçerik stratejisi",
  "hakan-makine": "Web tasarım · UI/UX · İçerik stratejisi · E-ticaret",
  "kraftbau": "Web tasarım · UI/UX · İçerik stratejisi",
  "noire-studio": "Web tasarım · UI/UX",
  "shivary-gold": "Web tasarım · UI/UX · İçerik stratejisi · Performans pazarlaması",
};


export const FEATURED = ["noromed", "guven", "genital-longevity", "vipulse", "hammurbey", "garage-game", "efsun-natural", "ptfolder"];
export const caseUrl = (slug: string) => `https://contextroot.com/tr/projeler/${slug}`;
export const MAIL = "info@burakkumas.com";
export const CONTACT_URL = `mailto:${MAIL}`;
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "";
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;

export const DETAILS: Record<string, Detail> = {
 "misoba": {
  "body": [
   "Misobam, yenilebilir yağlar ve endüstriyel margarin çözümleri konusunda uzmanlaşmış, gıda odaklı bir markadır. Üretim kalitesini, tedarik kapasitesini ve ürün tutarlılığını aktaran, temiz ve güven veren bir dijital varlık tasarladık. Yeni web sitesi, karmaşık ürün gruplarını net bir yapıya dönüştürerek hem B2B alıcıları hem de profesyonel iş ortaklarını güçlü bir güven duygusuyla destekliyor.",
   "Markanın, hem tüketiciye yönelik hem de endüstriyel ürünleri netlik veya güvenilirlikten ödün vermeden açıkça sunabilecek bir dijital yapıya ihtiyacı vardı. Ürün gruplarının, kullanım alanlarının ve üretim kabiliyetlerinin profesyonel ve şeffaf bir şekilde aktarılması gerekiyordu.",
   "İçerik hiyerarşisi ve ürün segmentasyonu, güveni desteklemek, gezinmeyi basitleştirmek ve perakende ile endüstriyel ürün gruplarını net bir şekilde ayırt etmek için iyileştirilmeliydi.",
   "Yeni web sitesi, Misobam'ın yenilebilir yağlar ve endüstriyel margarin portföyünü, markanın hem perakende hem de B2B kitlelerindeki konumunu güçlendiren, sade ve güven odaklı bir akışla sunuyor."
  ],
  "gallery": [
  ]
 },
 "eppy-pilates": {
  "body": [
   "Eppy Pilates, kişiselleştirilmiş antrenman, beden farkındalığı ve bütünsel hareket gelişimine odaklanan, yalnızca kadınlara özel bir pilates stüdyosudur. Stüdyonun kadınlara yönelik fonksiyonel fitness alanındaki uzmanlığını ve bilinçli antrenman metodolojisini yansıtan; temiz, güven odaklı bir dijital varlık oluşturduk. Yeni web sitesi, ders seçeneklerini ve stüdyo değerlerini özgüveni ve topluluk bağını destekleyen net ve etkileyici bir deneyim içinde yapılandırır.",
   "Önceki dijital varlık, stüdyonun kadın odaklı yaklaşımını, kişiselleştirilmiş seans yapısını ve bütünsel antrenman felsefesini etkili bir şekilde aktarmıyordu. Ders kategorileri, faydalar ve üyelik seçeneklerinin; ilk kez ziyaret eden kullanıcılar ve mevcut danışanlar için güven oluşturan ve karar verme sürecini destekleyen bir yapıda sunulması gerekiyordu.",
   "Hizmet paketleri, antrenman odak alanları ve stüdyo değerlerinin; hem masaüstü hem de mobil deneyimlerde anlaşılabilirliği ve etkileşimi artırmak için daha net bir hiyerarşi ve anlatımla sunulması gerekiyordu.",
   "Yeni web sitesi, Eppy Pilates’in kadın odaklı eğitim metodolojisini sade, güven veren bir akışla sunarak stüdyonun bütünsel ve bilinçli fitness alanındaki konumunu güçlendiriyor."
  ],
  "gallery": [
   [
    "eppy-pilates-1",
    1600,
    1200
   ],
   [
    "eppy-pilates-2",
    1600,
    1200
   ]
  ]
 },
 "ahu-tuz": {
  "body": [
   "Ahu, Türkiye’nin en büyük tuz üreticilerinden Mutlucan Tuz’un kaya tuzu markasıdır; ISO, HACCP ve SEDEX sertifikalı üretimle sofra, gıda ve sanayi tuzları sunar. Markanın “Tuz değişir, lezzet değişir.” mesajı etrafında şekillenen ferah ve lezzet odaklı bir dijital varlık tasarladık. Yeni web sitesi; ürün yelpazesini, kaynaktan rafa uzanan yolculuğu ve markanın kalite yaklaşımını hem tüketiciler hem de kurumsal alıcılar için net ve modern bir deneyimde sunuyor.",
   "Ahu’nun, Mutlucan Tuz’un endüstriyel güvenilirliğini taşırken bir tüketici markası olarak da öne çıkması gerekiyordu. Sofra tuzundan sanayi tabletlerine uzanan geniş ürün portföyünün, günlük alışveriş yapan kullanıcıyı yormadan sunulması gerekiyordu.",
   "Ürün aileleri, kullanım alanları, sertifikalar ve kaynaktan rafa hikâyesi; hem perakende müşterileri hem de toptan ve ihracat taleplerini destekleyecek net bir yapı ve iştah açıcı bir görsel dil gerektiriyordu.",
   "Yeni web sitesi, Ahu’nun ürün yelpazesini ve köken hikâyesini; markanın hem rafta hem de dijitalde kimliğini güçlendiren ferah ve lezzet odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "ahu-tuz-1",
    1600,
    1200
   ],
   [
    "ahu-tuz-2",
    1600,
    1200
   ],
   [
    "ahu-tuz-3",
    1600,
    900
   ]
  ]
 },
 "tsafly": {
  "body": [
   "TSA Fly, profesyonel uçuş eğitimi ve havacılık hizmetleri sunan, havacılığa odaklı bir markadır. Güvenlik standartlarını, eğitmenlik uzmanlığını ve operasyonel güvenilirliği aktaran, sade ve otorite odaklı bir dijital varlık tasarladık. Yeni web sitesi, karmaşık havacılık içeriğini hem pilot adaylarını hem de profesyonel paydaşları destekleyen, net ve erişilebilir bir deneyime dönüştürüyor.",
   "Önceki web sitesi, havacılık odaklı bir markadan beklenen profesyonellik düzeyini, güvenlik standartlarını ve eğitim otoritesini net bir şekilde yansıtmıyordu. Temel hizmetler ve eğitim yolları, kullanıcıları karar verme sürecinde güvenle yönlendirecek şekilde yapılandırılmamıştı.",
   "Eğitim programları, sertifika ayrıntıları ve hizmet bilgileri, hem masaüstü hem de mobil deneyimlerde anlaşılabilirliği, güveni ve kullanıcı etkileşimini artırmak için daha net bir hiyerarşi gerektiriyordu.",
   "Yeni web sitesi, TSA Fly’ın uçuş eğitim programlarını ve havacılık hizmetlerini, markanın pilot eğitimindeki konumunu güçlendiren sade ve otorite odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "tsafly-1",
    1600,
    1200
   ],
   [
    "tsafly-2",
    1600,
    1200
   ],
   [
    "tsafly-3",
    1600,
    1200
   ]
  ]
 },
 "atak-muhendislik": {
  "body": [
   "Atak Engineering (ATAK), 1988 yılında kurulmuş bir inşaat ve yapı mühendisliği şirketidir ve çelik yapılar, endüstriyel binalar ve altyapı projeleri için entegre tasarım, imalat ve inşaat çözümleri sunar. Yeni web sitesi, teknik yetkinlikleri, proje referanslarını ve imalat uzmanlığını açık ve profesyonel bir formatta sunarak, uluslararası ve yerel pazarlarda mühendislik güvenilirliğini ve proje netliğini destekler.",
   "Önceki dijital varlık, ATAK’ın yapısal mühendislik tasarımı ve entegre proje teslimi alanındaki geniş yetkinliklerini; çelik imalat, montaj ve saha hizmetleri dahil olmak üzere yeterince yansıtmıyordu. Endüstriyel tesisler, ticari yapılar ve özel projeler gibi farklı yapı türlerini kapsayan geniş proje yelpazesine rağmen, içerik hiyerarşisi ve hizmetlerin sunumu profesyonel netlik açısından tam olarak optimize edilmemişti.",
   "Anahtar teslim mühendislik, yapısal çelik sistemler ve kurum içi imalat gibi teknik yetkinliklerin; mimarlar, yükleniciler ve karar vericiler nezdinde hem masaüstü hem de mobil temas noktalarında güven veren bir etkileşim oluşturacak şekilde daha net ifade edilmesi gerekiyordu.",
   "Yeni web sitesi, ATAK’ın yapısal mühendislik ve çelik imalat uzmanlığını; firmanın hem yerel hem de uluslararası pazarlardaki güvenilirliğini güçlendiren, yetkinlik odaklı ve yapılandırılmış bir akışla sunar."
  ],
  "gallery": [
   [
    "atak-muhendislik-1",
    1600,
    1200
   ],
   [
    "atak-muhendislik-2",
    1600,
    1200
   ]
  ]
 },
 "shivary-gold": {
  "body": [
   "Shivary, modern tasarımı ustalıkla birleştiren çağdaş bir mücevher markasıdır. Bu projede marka bilinirliğini güçlendiren, e-ticaret büyümesine hazırlayan ve kullanıcı deneyimini artıran bir dijital altyapı geliştirdik.",
   "Önceki dijital yapı, koleksiyonların çeşitliliğini ve estetik gücünü tam olarak yansıtmıyordu. Kullanıcı yolculuğu dağınık hissediliyor, görsel hikâye anlatımı yeterince öne çıkmıyordu.",
   "Hedefimiz, Shivary’nin ustalığını ve marka kimliğini modern ve sade ama güçlü bir tasarım diliyle öne çıkaran, kullanıcı dostu bir dijital deneyim sunmaktı.",
   "Yeni web sitesi, Shivary’nin koleksiyonlarını güçlü bir görsel hiyerarşiyle sunarak dijitalde çok daha etkili bir görünürlük sağladı."
  ],
  "gallery": [
   [
    "shivary-gold-0",
    1600,
    871
   ],
   [
    "shivary-gold-1",
    1600,
    1051
   ],
   [
    "shivary-gold-2",
    1600,
    1067
   ]
  ]
 },
 "tasci-law": {
  "body": [
   "Taşcı Law, kurumsal, teknoloji ve uyuşmazlık çözümü alanlarında savunuculuk, danışmanlık ve arabuluculuk hizmetleri sunan bir hukuk hizmetleri firmasıdır. Firmanın hukuki derinliğini, stratejik yaklaşımını ve müşteri odaklı metodolojisini yansıtan, açık ve güven veren bir dijital varlık tasarladık. Yeni web sitesi, hem kurumsal müşterileri hem de bireysel paydaşları destekleyen yapılandırılmış bir şekilde hizmetleri sunar.",
   "Önceki dijital varlık, çok disiplinli hukuk hizmetlerinin yapılandırılmış bir sunumundan yoksundu; bu da kullanıcıların hizmet kapsamını, uzmanlık alanlarını ve danışmanlık gücünü anlamasını zorlaştırıyordu. Temel hukuki hizmetler, profesyonel karar vermeyi destekleyen, net ve güven veren bölümler altında düzenlenmemişti.",
   "Yeni web sitesi, Taşcı Law’ın çok disiplinli hizmetlerini, şirket, teknoloji ve uyuşmazlık çözümü alanlarında firmanın otoritesini güçlendiren, sade ve güven odaklı bir akışla sunuyor.",
   "Bu proje, hukuki uzmanlığı güveni, şeffaflığı ve bilinçli etkileşimi destekleyen rafine bir müşteri deneyimiyle uyumlu hale getirerek Taşcı Law’ın dijital varlığını güçlendiriyor."
  ],
  "gallery": [
   [
    "tasci-law-1",
    1600,
    1200
   ],
   [
    "tasci-law-2",
    1600,
    1200
   ]
  ]
 },
 "gira-offical": {
  "body": [
   "Gira Official, sezonluk koleksiyonlar ve dikkat çeken parçalar etrafında kurulmuş bir moda e-ticaret markası. Keşfi hızlı ve sezgisel tutarken ürün sunumunu öne çıkaran sade, editoryal bir alışveriş deneyimi tasarladık. Yeni web sitesi, koleksiyon ve kategorileri net bir perakende akışında düzenleyerek marka tutarlılığını güçlendiriyor ve dönüşüm odaklı gezinmeyi iyileştiriyor.",
   "Önceki yapı, koleksiyon odaklı bir moda markası için güçlü ve yönlendirilmiş bir alışveriş deneyimi sunmuyordu. Geniş bir katalogla, kullanıcıların daha hızlı keşif yollarına, sezonluk koleksiyonlar ile ürün kategorileri arasında daha net bir ayrıştırmaya ve güvenli satın alma kararlarını destekleyen daha tutarlı bir ürün sunumuna ihtiyacı vardı.",
   "Mevsimlik koleksiyonlar ve ana kategoriler dikkat çekmek için çekişiyordu ve mağazanın, özellikle mobil kullanıcılar için, gezinme, varyasyon seçimi ve karar verme süreçlerindeki sürtünmeyi azaltmak üzere daha net bir hiyerarşiye ihtiyacı vardı.",
   "Yeni web sitesi, Gira Official’in sezonluk koleksiyonlarını; ürün netliğini ve marka tutarlılığını masaüstü ve mobilde güçlendiren editoryal, perakende odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "gira-offical-1",
    1600,
    1200
   ],
   [
    "gira-offical-2",
    1600,
    1200
   ]
  ]
 },
 "q-zen-house": {
  "body": [
   "Q‑Zen House, Alaçatı ve Cunda'da faaliyet gösteren, Ege'nin taş mimarisinden ve doğal sakinliğinden ilham alan huzurlu ve samimi konaklamalar sunan butik bir konaklama markasıdır. Tesisin dinginliğini ve özenle kurgulanmış misafir deneyimini yansıtan, temiz ve ruh odaklı bir dijital varlık tasarladık. Yeni web sitesi, lokasyonları, konaklama seçeneklerini ve konaklama detaylarını, rezervasyon güvenini destekleyen net ve davetkâr bir akış içinde düzenliyor.",
   "Önceki çevrimiçi varlık, Q‑Zen House’un iki farklı atmosferini—Alaçatı’nın canlı taş mimarili ortamı ve Cunda’nın ada sakinliği—tam olarak yansıtmıyordu. Rezervasyon akışı, konum hikâyeleştirmesi ve görsel hiyerarşi; mobil ve masaüstünde ilk kez gelen ziyaretçileri ve geri dönen misafirleri destekleyecek şekilde uyumlu hale getirilmeliydi.",
   "Konum ayrıntıları, misafir deneyimi mesajları ve rezervasyon akışı, güven sinyallerini güçlendirmek ve rezervasyon karar sürecindeki sürtünmeyi azaltmak için daha net bir ifadeye ihtiyaç duyuyordu.",
   "Yeni web sitesi, Q‑Zen House’un iki konumunu sakin, atmosfer odaklı bir akışla sunarak markanın butik otel konumlandırmasını önemli ölçüde güçlendiriyor."
  ],
  "gallery": [
   [
    "q-zen-house-1",
    1600,
    1200
   ],
   [
    "q-zen-house-2",
    1600,
    1200
   ]
  ]
 },
 "hakan-makine": {
  "body": [
   "Hakan İş Makinaları, inşaat ve altyapı projeleri için satış, kiralama ve servis çözümleri sunan ağır iş makineleri markasıdır. Hem anında potansiyel müşteri oluşturmayı hem de uzun vadeli organik büyümeyi destekleyen, sağlam ve performans odaklı bir dijital varlık tasarladık. Web sitesi tasarımının yanı sıra, yüksek satın alma niyetine sahip sektör aramalarında görünürlüğü güçlendirmek için SEO’yu aktif olarak yönetiyoruz.",
   "Marka, kullanıcıları bunaltmadan satış, kiralama ve teknik destek gibi birden fazla hizmeti net bir şekilde aktarabilecek dijital bir yapıya ihtiyaç duyuyordu. Ayrıca, önceki yapı SEO odaklı bir içerik mimarisinden yoksundu; bu da makineyle ilgili rekabetçi arama sorgularında görünürlüğü sınırlıyordu.",
   "Hizmet sayfaları, ürün listelemeleri ve bilgilendirici içeriklerin, hem kullanıcı açısından netlik sağlayan hem de SEO performansında sürekli iyileştirmeleri destekleyen tek ve ölçeklenebilir bir yapı altında hizalanması gerekiyordu.",
   "Yeni web sitesi, Hakan İş Makinaları’nın satış, kiralama ve servis hizmetlerini; markanın yüksek niyetli sektör aramalarında görünürlüğünü güçlendiren, yapılandırılmış ve dönüşüm odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "hakan-makine-1",
    1600,
    1200
   ],
   [
    "hakan-makine-2",
    1600,
    1200
   ]
  ]
 },
 "glute3m": {
  "body": [
   "Glute3M; kalça odaklı antrenman, vücut kompozisyonu koçluğu ve kişiselleştirilmiş dönüşüm programlarına odaklanan uzman bir fitness markası. Markanın antrenman uzmanlığını ve metodolojisini yansıtan sade, performans odaklı bir dijital varlık tasarladık. Yeni web sitesi; programları, koçluk seviyelerini ve üye kaynaklarını hem yeni hem de geri dönen danışanları destekleyen net ve motive edici bir deneyimde düzenliyor.",
   "Önceki yapı, Glute3M’nin antrenman felsefesini, program seviyelerini ve koçluk metodolojisini net bir şekilde aktarmıyordu. Birden fazla hizmet seviyesi ve sonuç odaklı bir hedef kitleyle, markanın hızlıca güven oluşturan ve kullanıcıları kayda yönlendiren dijital bir varlığa ihtiyacı vardı.",
   "Program segmentasyonu, koçluk avantajları ve hizmet kademeleri, masaüstü ve mobil deneyimlerde anlama ve karar vermeyi iyileştirmek için daha net bir hiyerarşi ve ifade gerektiriyordu.",
   "Yeni web sitesi; Glute3M’in koçluk programlarını ve antrenman metodolojisini, markanın uzman fitness alanındaki otoritesini belirgin biçimde güçlendiren sade, performans odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "glute3m-1",
    1600,
    1200
   ],
   [
    "glute3m-2",
    1600,
    1200
   ]
  ]
 },
 "garage-game": {
  "body": [
   "Garage Game; GG Arena, VİP odalar, PS5, VR ve simülasyon alanlarını Garage Lounge’un sosyal atmosferiyle aynı çatı altında buluşturan yeni nesil bir eğlence markasıdır. Mekânın enerjisinden ilham alan ve “Oyun deneyimini Garage ile bir üst seviyeye taşı” mesajı etrafında şekillenen cesur ve sinematik bir dijital varlık tasarladık. Yeni web sitesi; alanları, oyun dünyalarını ve lounge deneyimini sürükleyici ve mobil öncelikli bir akışta sunuyor.",
   "Garage Game, rekabetçi oyun ve VR’dan yeme-içme ve sosyalleşmeye kadar birbirinden farklı deneyimleri bir araya getiriyor. Web sitesinin bu enerjiyi yakalarken her alanı anlaşılır ve keşfedilebilir kılması gerekiyordu.",
   "Oyun alanları, galeri içerikleri, mekân istatistikleri ve eylem çağrıları; genç ve mobil öncelikli bir kitle için kusursuz çalışan, güçlü ritme sahip koyu ve yüksek kontrastlı bir görsel dil gerektiriyordu.",
   "Yeni web sitesi, Garage Game’i mekânın atmosferini dijital bir deneyime dönüştüren sürükleyici ve neon ışıklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "garage-game-1",
    1600,
    1200
   ],
   [
    "garage-game-2",
    1600,
    1200
   ]
  ]
 },
 "vipulse": {
  "body": [
   "Vipulse, savunma ve endüstriyel üretim için yüksek hassasiyetli mühendislik çözümleri sunan global bir üretim şirketidir. Bu projede markanın kurumsal kimliğini güçlendiren modern, güven odaklı bir dijital vitrin oluşturduk.",
   "Eski web sitesi, savunma odaklı bir markanın ihtiyaç duyduğu kurumsal ağırlığı ve mühendislik gücünü yansıtmıyordu. Çözüm yapısı dağınıktı, güven sinyalleri görünür değildi.",
   "SMT, Harness ve EMB Assemblies çözümleri sektörel olarak ayrışmıyor; teklif akışı ise kullanıcıyı yönlendiren net bir funnel sunmuyordu.",
   "Yeni web sitesi, Vipulse’un mühendislik gücünü modern UI/UX, net çözüm mimarisi ve güven artıran içerik bloklarıyla sunarak markayı küresel pazarda güçlendirdi."
  ],
  "gallery": [
   [
    "vipulse-0",
    1600,
    1200
   ],
   [
    "vipulse-1",
    1600,
    1200
   ]
  ]
 },
 "gt-tasarim": {
  "body": [
   "GT Tasarım (Group T), 2001 yılında kurulmuş; sanat, teknoloji ve ustalığı dengeleyen iç mekân, konut ve ticari projeler üreten bir tasarım ve mimarlık stüdyosudur. Stüdyonun tasarım felsefesini ve uygulama derinliğini yansıtan, proje odaklı, sade bir dijital varlık tasarladık. Yeni web sitesi, vaka incelemeleri, hizmetler ve yaratıcı yönlendirmeyi açık ve rafine bir akış içinde bir araya getiriyor.",
   "Önceki dijital varlık, GT Tasarım’ın konut iç mekânlarından ticari konseptlere uzanan proje çeşitliliğini ya da stüdyonun işbirlikçi, çok disiplinli yaklaşımını tam olarak yansıtmıyordu. Proje anlatımı, hizmet hiyerarşisi ve görsel sunum, tasarıma duyarlı kitleler için daha net olmalıydı.",
   "Vaka çalışmaları, tasarım hizmetleri ve stüdyo değerlerinin, hem masaüstü hem de mobilde mimari ve iç mimarlık uzmanlığını değerlendiren müşterilerle etkileşimi desteklemek için daha net bir şekilde ifade edilmesi gerekiyordu.",
   "Yeni web sitesi; GT Tasarım’ın projelerini, hizmetlerini ve tasarım felsefesini, stüdyonun tasarım otoritesini belirgin biçimde güçlendiren rafine, galeri odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "gt-tasarim-1",
    1600,
    1200
   ],
   [
    "gt-tasarim-2",
    1600,
    1200
   ]
  ]
 },
 "parla-tuz": {
  "body": [
   "Parla, yıllık 150.000 ton kapasiteyle ISO, HACCP ve SEDEX belgeli üretimden %99,9 saflıkta kaya tuzu sunan doğal kaya tuzu üreticisidir. Markanın “Sofrada zarafet, endüstride güç.” mesajı etrafında şekillenen cesur ve ürün odaklı bir dijital varlık tasarladık. Yeni web sitesi; ürün yelpazesini, üretim standartlarını ve markanın sürdürülebilirlik yaklaşımını hem tüketiciler hem de kurumsal alıcılar için sade ve modern bir deneyimde sunuyor.",
   "Tuz çoğu zaman sıradan bir emtia olarak görülür; bu nedenle Parla’nın sofrada öne çıkabilecek, aynı zamanda endüstriyel alıcıların beklediği ölçeği ve güvenilirliği de aktarabilecek ayırt edici bir kimliğe ihtiyacı vardı.",
   "Üretim kapasitesi, saflık standartları, sertifikalar, ürün grupları ve marka değerleri; hem masaüstü hem de mobil deneyimlerde katalog taleplerini, toptan ve ihracat görüşmelerini destekleyecek özgüvenli bir görsel dil ve net bir yapı gerektiriyordu.",
   "Yeni web sitesi, Parla’nın kaya tuzunu markayı hem zarif bir sofra tercihi hem de güvenilir bir endüstriyel iş ortağı olarak konumlandıran cesur ve ürün odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "parla-tuz-1",
    1600,
    1200
   ],
   [
    "parla-tuz-2",
    1600,
    1200
   ]
  ]
 },
 "emarkable": {
  "body": [
   "Emarkable, Türkiye’den dünyaya e-ihracat süreçlerini tek panelden yönetmeyi sağlayan SaaS bir platformdur. Bu projede kullanıcı deneyimini modernleştirip marka hikayesini daha net anlatan güçlü bir dijital yapı oluşturduk.",
   "Eski arayüzde mesaj yapısı karışıktı, görseller global karakteri yansıtmıyordu ve CTA yönlendirmeleri zayıftı. Kullanıcı ne yapacağını anlamıyor, içerik hiyerarşisi dönüşümü desteklemiyordu.",
   "Modüller dağınıktı; SEO uyumu yoktu ve abonelik alanı kullanıcı kararsızlığı yaratıyordu. Platformun global e-ihracat kimliği yeterince güçlü şekilde sunulmuyordu.",
   "Yeni tasarım; net UX akışı, modern görseller ve sade içerik hiyerarşisiyle Emarkable’ın global konumlanmasını güçlendirdi. Kullanıcı yönlendirmesi artık çok daha sezgisel."
  ],
  "gallery": [
   [
    "emarkable-0",
    1600,
    1200
   ],
   [
    "emarkable-1",
    1600,
    1200
   ]
  ]
 },
 "som-interior": {
  "body": [
   "Som Interior, modern iç mimari ve dekorasyon projeleriyle estetik ve işlevselliği bir araya getiren bir tasarım markasıdır. Bu çalışma, markanın dijital kimliğini yansıtan, projelerini öne çıkaran sade ve etkili bir web arayüzü oluşturmayı hedefledi.",
   "Markanın eski dijital görünümü projelerinin çeşitliliğini ve tasarım gücünü yansıtmıyordu. Kullanıcı deneyimi kopuk, navigasyon zayıf ve görsel odak yeterince güçlü değildi.",
   "Amacımız, hem projeleri hem de seçkin ürün markalarını bütünlüklü bir yapıda sergileyen, e-ticaret olmadan da güçlü bir keşif deneyimi sunan modern ve akıcı bir dijital vitrin tasarlamaktı.",
   "Yeni web sitesi, Som Interior’ın projelerini ve ürün koleksiyonunu net bir mimariyle sunarak markaya dijitalde güçlü bir görünürlük kazandırdı. Kullanıcılar artık ürün detaylarını rahatça inceleyebiliyor."
  ],
  "gallery": [
   [
    "som-interior-0",
    1600,
    1200
   ],
   [
    "som-interior-1",
    1600,
    1200
   ],
   [
    "som-interior-2",
    1600,
    1200
   ]
  ]
 },
 "burca-danismanlik": {
  "body": [
   "Burca, operasyonel netlik, yapısal verimlilik ve sürdürülebilir büyüme hedefleyen kurumlara sistem temelli ve kurum içi danışmanlık hizmetleri sunan bir danışmanlık firmasıdır. Burca’nın analitik yaklaşımını, stratejik derinliğini ve karar destek uzmanlığını yansıtan; net, güven veren ve otorite odaklı bir dijital varlık tasarladık. Yeni web sitesi, danışmanlık hizmetlerini güveni, anlaşılabilirliği ve üst düzey yönetici etkileşimini destekleyen yapılandırılmış bir anlatı içinde konumlandırmaktadır.",
   "Önceki dijital varlık, Burca’nın sistem odaklı danışmanlık metodolojisini ve kurum içi danışmanlık yetkinliklerini net bir şekilde aktarmıyordu. Karmaşık danışmanlık hizmetleri; kurumların değer önerilerini, hizmet kapsamını ve stratejik etkisini hızlıca anlayabileceği şekilde yapılandırılmamıştı.",
   "Hizmet çerçeveleri, danışmanlık odak alanları ve problem çözme yaklaşımlarının; yönetici karar vericileri ve kurumsal paydaşları dijital temas noktalarında destekleyecek şekilde daha net bir hiyerarşi ve anlatımla sunulması gerekiyordu.",
   "Yeni web sitesi, Burca’nın sistem temelli danışmanlık metodolojisini; firmanın üst düzey karar vericiler nezdindeki konumlandırmasını güçlendiren, temiz ve otorite odaklı bir akışla sunar."
  ],
  "gallery": [
   [
    "burca-danismanlik-1",
    1600,
    1200
   ],
   [
    "burca-danismanlik-2",
    1600,
    1200
   ]
  ]
 },
 "cankut-kalyoncu": {
  "body": [
   "Cankut Kalyoncu, çeşitli disiplinlerde eserler üreten çağdaş bir sanatçıdır. Tasarladığımız web sitesi, yalnızca eserlerini sergileyen dijital bir alan olarak değil, aynı zamanda onun kişisel kimliğini ve sanat yolculuğunu vurgulayan modern bir platform olarak da hizmet vermektedir.",
   "Sanatçının önceki dijital varlığı, eserlerinin çeşitliliğini ve derinliğini tam olarak yansıtmıyordu. Kullanıcı deneyimi zayıf, görsel sunum ise sınırlıydı.",
   "Amacımız, sanatçının eserlerini ön plana çıkaran, sade ama etkili bir modern tasarımla kullanıcı dostu bir deneyim yaratmaktı.",
   "Artık fiziksel sergilerin ötesinde, sanat tutkunlarıyla çevrimiçi olarak dünya genelinde bağlantı kuruyor. Bu proje, sanatsal yolculuğunu daha erişilebilir ve etkileyici hale getiren bir dönüm noktasını temsil ediyor."
  ],
  "gallery": [
   [
    "cankut-kalyoncu-1",
    1600,
    1200
   ],
   [
    "cankut-kalyoncu-2",
    1600,
    1200
   ],
   [
    "cankut-kalyoncu-3",
    1600,
    1200
   ]
  ]
 },
 "efsun-natural": {
  "body": [
   "Efsun Natural; saf, bitki bazlı içeriklerle formüle edilen doğal cilt bakımı, saç, vücut ve ayak bakım ürünlerinde uzmanlaşmış bir kişisel bakım markasıdır. Formülasyon şeffaflığını, ürün kalitesini ve müşteri güvenini güçlendiren; temiz, içerik odaklı bir dijital varlık oluşturduk. Yeni web sitesi, koleksiyonları ve kategorileri hem keşfi hem de dönüşümü destekleyen yapılandırılmış ve sezgisel bir alışveriş deneyimi içinde düzenler.",
   "Önceki yapı, Efsun Natural’ın içerik felsefesini, ürün kategorilerini ve cilt bakımına sunduğu faydaları net bir şekilde aktarmıyordu. Geniş doğal kişisel bakım ürün yelpazesi nedeniyle kullanıcıların; formülasyonları, sertifikaları ve sezonluk koleksiyonları kolayca anlayabileceği sezgisel bir gezinme yapısına ve net bir sunuma ihtiyaç vardı.",
   "Ürün filtreleme, kategori segmentasyonu ve içerik odaklı marka anlatımının; kullanıcıların ürünleri daha kolay anlamasını sağlamak ve hem masaüstü hem de mobil deneyimlerde satın alma yolculuğunu daha akıcı hale getirmek için geliştirilmesi gerekiyordu.",
   "Yeni web sitesi, Efsun Natural’ın ürün yelpazesini ve içerik odaklı marka felsefesini net bir görsel yapı ile sergileyerek markaya çok daha güçlü bir dijital varlık ve müşteri güveni kazandırır."
  ],
  "gallery": [
  ]
 },
 "marti-concept": {
  "body": [
   "Marti Concept, güvenlik, dayanıklılık ve zamansız stil için tasarlanmış, yüksek kaliteli ahşap çocuk mobilyalarında uzmanlaşmış bir e-ticaret markasıdır. Zanaatkârlığı, kategori netliğini ve satın alma güvenini pekiştiren, temiz ve ürün odaklı bir dijital varlık oluşturduk. Yeni web sitesi, koleksiyonları ve ürün varyantlarını hem keşfi hem de dönüşümü destekleyen yapılandırılmış, sezgisel bir alışveriş deneyimi içinde düzenler.",
   "Önceki yapı, Marti Concept’in ürün kategorilerini, işçilik değerlerini ve güvenlik standartlarını net bir şekilde aktarmıyordu. Çocuklara yönelik geniş mobilya yelpazesi ve varyantlarıyla kullanıcıların sezgisel bir gezinme yoluna ve malzemeler, güvenlik sertifikaları ve stil koleksiyonları gibi temel farklılaştırıcıların açık bir şekilde sunulmasına ihtiyacı vardı.",
   "Ürün filtreleme, kategori segmentasyonu ve varyasyon sunumu, masaüstü ve mobil deneyimlerde anlaşılabilirliği artırmak ve satın alma sürecini sadeleştirmek için iyileştirme gerektiriyordu.",
   "Yeni web sitesi, Marti Concept’in ahşap çocuk mobilyası koleksiyonlarını; ürün netliğini ve ebeveyn güvenini güçlendiren, sade ve ustalık odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "marti-concept-1",
    1600,
    1200
   ],
   [
    "marti-concept-2",
    1600,
    1200
   ]
  ]
 },
 "fatih-kiral": {
  "body": [
   "Fatih Kıral, 1980’den bu yana faaliyet gösteren; el işçiliğiyle üretilmiş yaşam çözümleri, yönetici ofis sistemleri ve farklı sektörlere yönelik anahtar teslim iç mekân projeleri sunan bir Türk mobilya ve dekorasyon markasıdır. Dört on yılı aşan zanaatkârlık uzmanlığını ve üstün kaliteyi yansıtan, sade ve ustalığı öne çıkaran bir dijital varlık tasarladık. Yeni web sitesi, koleksiyonları, hizmetleri ve proje yetkinliklerini rafine bir deneyim içinde düzenliyor.",
   "Önceki web sitesi, Fatih Kıral’ın ürün portföyünün derinliğini—oturma odalarından yönetici ofislerine, çocuk koleksiyonlarından Natuzzi gibi iş ortağı markalara kadar uzanan kapsamını—ve konaklama, sağlık ve kurumsal alanlar için anahtar teslim dekorasyon kabiliyetlerini tam olarak yansıtmıyordu. Hiyerarşi ve hizmet segmentasyonu daha net olmalıydı.",
   "Koleksiyon kategorileri, mağaza bilgileri ve proje hizmetleri, hem mobilyaları inceleyen perakende müşterileri hem de anahtar teslim iç mekân projelerini değerlendiren kurumsal müşterileri desteklemek için daha net bir hiyerarşi gerektiriyordu.",
   "Yeni web sitesi, markanın premium konumlandırmasını güçlendiren, yapılandırılmış ve miras odaklı bir akışla Fatih Kıral’ın koleksiyonlarını, iş ortağı markalarını ve proje uzmanlığını sergiliyor."
  ],
  "gallery": [
   [
    "fatih-kiral-1",
    1600,
    1200
   ],
   [
    "fatih-kiral-2",
    1600,
    1200
   ]
  ]
 },
 "hammurbey": {
  "body": [
   "Hammurbey, geleneksel bir lezzeti modern bir hızlı servis formatına taşıyan; Ankara ve Isparta’daki şubeleri ve büyüyen franchise ağıyla bir lahmacun ve dürüm markasıdır. Markanın imza kırmızısı ve “Gelenekten geleceğe” mesajı etrafında şekillenen cesur ve iştah açıcı bir dijital varlık tasarladık. Yeni web sitesi; konsepti, menüyü, şubeleri ve franchise programını hem misafirler hem de yatırımcılar için enerjik bir deneyimde bir araya getiriyor.",
   "Hammurbey birbirinden çok farklı iki kitleye sesleniyor: en yakın şubeyi arayan aç misafirler ve bir franchise yatırımını değerlendiren girişimciler. Web sitesinin markanın eğlenceli enerjisini kaybetmeden her ikisine de hizmet etmesi gerekiyordu.",
   "Şube konumları, ürün kategorileri, franchise destek paketleri, kariyer fırsatları ve sık sorulan sorular; hem masaüstü hem de mobil deneyimlerde çalışan net bir yapı ve canlı bir görsel dil gerektiriyordu.",
   "Yeni web sitesi, Hammurbey’i markayı hem tezgâhta hem de franchise görüşmelerinde güçlendiren canlı ve iştah odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "hammurbey-1",
    1600,
    1200
   ],
   [
    "hammurbey-2",
    1600,
    1200
   ]
  ]
 },
 "noromed": {
  "body": [
   "Nöromed; anevrizma tedavisinden iskemik inmeye, karotis arter hastalığından kateter ve kılavuz tel gibi erişim ürünlerine uzanan portföyüyle ileri nörovasküler teknolojileri hekimlerle buluşturur. “Game changing impact” mesajı etrafında, nörogirişimsel tedavinin hassasiyetini yansıtan ışıltılı bir beyin görseliyle koyu ve sinematik bir dijital varlık tasarladık. Yeni web sitesi; ürünleri, şirket hikâyesini ve klinik odak alanlarını hekimler ve sağlık paydaşları için net bir deneyimde düzenliyor.",
   "Nörovasküler cihazlar, uzman bir kitleye yönelik son derece teknik ürünlerdir. Web sitesinin geniş bir portföyü bilimsel doğrulukla aktarırken modern, özgüvenli ve kolay gezinilebilir bir his de vermesi gerekiyordu.",
   "Hemorajik ve iskemik inmeye yönelik ürün grupları, erişim çözümleri, şirket geçmişi, kariyer ve kaynak sayfaları; hem masaüstü hem de mobil deneyimlerde güveni destekleyen net bir hiyerarşi ve ölçülü bir görsel dil gerektiriyordu.",
   "Yeni web sitesi, Nöromed’in nörovasküler portföyünü markayı inme tedavisindeki yeniliğin öncüsü olarak konumlandıran sinematik ve hassas bir akışla sunuyor."
  ],
  "gallery": [
   [
    "noromed-1",
    1600,
    1200
   ],
   [
    "noromed-2",
    1600,
    1200
   ]
  ]
 },
 "melda": {
  "body": [
   "This Is Melda; Türkiye ve Hollanda’da online ve yüz yüze seanslar sunan spiritüel danışman ve nefes eğitmeni Melda Köksal’ın çalışma alanıdır. Çalışmalarının sakin ve yargısız doğasını yansıtan yumuşak ve editoryal bir dijital varlık tasarladık. Yeni web sitesi; seansları, bütünsel temaları ve bireysel, grup ve kurumsal programları ziyaretçiyi ilk adımı atmaya davet eden yumuşak bir akış içinde düzenliyor.",
   "Nefes çalışmaları, bilinçaltı dönüşüm ve çakra dengeleme gibi bütünsel uygulamaları soyut kalmadan anlatmak zordur. Web sitesinin bu seansları net ve güven veren bir dille aktarırken kişisel bir pratiğin sıcaklığını ve samimiyetini de koruması gerekiyordu.",
   "Seans türleri, çalışma biçimleri ve beden–zihin–ruh çerçevesi; danışan deneyimleri, sık sorulan sorular ve kolay bir iletişim akışıyla desteklenen sakin bir hiyerarşi ve ferah bir tipografi gerektiriyordu. Bu yapının masaüstünde ve mobilde aynı netlikte çalışması gerekiyordu.",
   "Yeni web sitesi, Melda Köksal’ın bütünsel pratiğini güven oluşturan ve danışanların yolculuğa başlamasını kolaylaştıran dingin ve editoryal bir akışla sunuyor."
  ],
  "gallery": [
   [
    "melda-1",
    1600,
    1200
   ],
   [
    "melda-2",
    1600,
    1200
   ]
  ]
 },
 "kojo-hospitality": {
  "body": [
   "Kojo Hospitality, Zula, Bâtard, Saku ve The Ordinary gibi her biri kendi mutfak bakış açısını sunan özgün konseptleri barındıran çok markalı bir restoran grubudur. Grubun gastronomik mükemmeliyetini, sürdürülebilirlik değerlerini ve misafir odaklı yaklaşımını yansıtan temiz, marka odaklı bir dijital varlık tasarladık. Yeni web sitesi, birden fazla restoran markasını net ve kolay gezilebilir bir deneyimde bir araya getiriyor.",
   "Önceki yapı, Kojo Hospitality’nin portföyünün genişliğini net bir şekilde aktarmıyordu; burada her marka—Zula, Bâtard, Saku, The Ordinary—kendine özgü bir kimliğe, atmosfere ve hedef kitleye sahip. Konukların, her bir restoran konseptinin bireysel karakterini kaybetmeden, kolayca gezilebilir bir grup anlatısına ihtiyacı vardı.",
   "Marka segmentasyonu, konum ayrıntıları ve rezervasyon akışları, hem grup düzeyindeki hikâye anlatımını hem de tek tek restoran deneyimlerine hızlı erişimi desteklemek için daha net bir hiyerarşi gerektiriyordu.",
   "Yeni web sitesi, Kojo Hospitality’nin markalarını sade, misafir odaklı bir akışla sunarak grubun genel kimliğini ve her bir restoran konseptinin özgünlüğünü güçlendiriyor."
  ],
  "gallery": [
   [
    "kojo-hospitality-1",
    1600,
    1200
   ],
   [
    "kojo-hospitality-2",
    1600,
    1200
   ]
  ]
 },
 "elkamak": {
  "body": [
   "Elkamak; madencilik, inşaat ve agrega işleme sektörleri için kırma, eleme ve yıkama ekipmanlarında uzmanlaşmış endüstriyel makine çözümleri sağlayıcısıdır. Teknik kabiliyetleri, ürün dayanıklılığını ve mühendislik güvenilirliğini öne çıkaran; yapılandırılmış ve performans odaklı bir dijital varlık tasarladık. Yeni web sitesi, karmaşık endüstriyel sistemleri profesyonel karar alma süreçlerini ve operasyonel güveni destekleyen net bir deneyim içinde düzenler.",
   "Önceki web sitesi, madencilik ve inşaat sektörlerindeki profesyonel alıcıların beklediği endüstriyel çözüm çeşitliliğini, makine kategorilerini ve performans özelliklerini net bir şekilde aktarmıyordu. Geniş ağır ekipman yelpazesi ve teknik ekipman özellikleri nedeniyle, ürün segmentasyonu ve hiyerarşisi hızlı anlama ve seçim sürecini destekleyecek şekilde optimize edilmemişti.",
   "Teknik dokümantasyon, sistem sınıflandırmaları (kırma, eleme, yıkama) ve ürünleri ayrıştıran temel özelliklerin; mantıklı bir gezinme akışını desteklemek ve markanın mühendislik güvenilirliğini tüm cihazlarda güçlendirmek için yeniden yapılandırılması gerekiyordu.",
   "Yeni web sitesi, Elkamak’ın endüstriyel makine çözümlerini, madencilik, inşaat ve agrega sektörleri genelinde markanın mühendislik otoritesini güçlendiren yapılandırılmış ve performans odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "elkamak-1",
    1600,
    1200
   ],
   [
    "elkamak-2",
    1600,
    1200
   ]
  ]
 },
 "kraftbau": {
  "body": [
   "Kraft Bau, fayans yapıştırıcılarından su yalıtım sistemlerine kadar geniş bir yelpazede profesyonel çözümler sunan bir yapı kimyasalları markasıdır. Ürün odaklı ve teknik konumlanan bu marka için, net, yapılandırılmış ve güven odaklı bir dijital varlık oluşturduk. Yeni web sitesi, Kraft Bau’nun mühendislik gücünü ve ürün uzmanlığını hem profesyonel kullanıcıları hem de karar vericileri destekleyen modern bir dijital deneyime dönüştürüyor.",
   "Önceki web sitesi, bir inşaat kimyasalları markası için gerekli olan teknik derinliği ve profesyonel konumlandırmayı etkili bir şekilde aktarmıyordu. Ürün sistemleri net bir hiyerarşi olmadan sunulduğundan, kullanıcıların uygulamaları, standartları ve çözümler arasındaki performans farklarını anlaması zorlaşıyordu.",
   "Ürün kategorileri, sertifikalar ve teknik dokümantasyon net bir şekilde yapılandırılmamıştı ve kullanıcı yolculuğu, ürün keşfini ve karar vermeyi destekleyecek mantıksal bir akıştan yoksundu.",
   "Yeni web sitesi, Kraft Bau’nun yapı kimyasalları portföyünü, profesyonel kullanıcılar ve karar vericiler nezdindeki marka konumlandırmasını güçlendiren, temiz ve teknik odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "kraftbau-1",
    1600,
    1200
   ],
   [
    "kraftbau-2",
    1600,
    1200
   ]
  ]
 },
 "tivi13": {
  "body": [
   "TİVİ13, uzman sohbetlerini YouTube, Kick ve sosyal medya kanallarında video ve ses içeriğine dönüştüren; sağlıktan gastronomiye, iş dünyasından yaşam stiline uzanan konuları ele alan sağlık odaklı bir medya ve podcast platformudur. Stüdyonun simgesi hâline gelen mor setinden ilham alan cesur ve sinematik bir dijital varlık tasarladık. Yeni web sitesi; programları, içerik formatlarını, uzman doktorları ve yapım paketlerini hem izleyiciler hem de markalar için tek ve net bir deneyimde bir araya getiriyor.",
   "TİVİ13; kısa uzman soru-cevap serilerinden podcastlere, yerinde çekilen hikâyelerden çok platformlu canlı yayınlara kadar geniş bir format yelpazesi sunuyor. Bu hizmetlerin, büyüyen bölüm arşiviyle birlikte hem izleyicilerin hem de markaların kolayca keşfedebileceği bir biçimde sunulması gerekiyordu.",
   "Format detayları, içerik kategorileri, uzman profilleri ve yapım paketleri; hem masaüstü hem de mobil deneyimlerde keşfi ve talepleri desteklemek için daha net bir hiyerarşi ve daha güçlü bir görsel ritim gerektiriyordu.",
   "Yeni web sitesi, TİVİ13’ün programlarını, formatlarını ve yapım yetkinliklerini; markanın bir sağlık medyası platformu olarak konumunu güçlendiren sinematik ve içerik odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "tivi13-1",
    1600,
    1200
   ],
   [
    "tivi13-2",
    1600,
    1200
   ]
  ]
 },
 "noire-studio": {
  "body": [
   "Noire Studio; sinematik estetik, yaratıcı yön ve yüksek prodüksiyon kalitesine odaklanan multidisipliner bir kreatif stüdyodur. Bu projede marka kimliğini güçlendiren modern, minimal ve duygusal bir dijital deneyim geliştirdik.",
   "Önceki dijital yapı, stüdyonun prodüksiyon gücünü ve yaratıcı disiplinlerini tam olarak yansıtamıyordu. Hizmetler belirsiz, görsel hiyerarşi zayıf ve hikâye anlatımı sınırlı kalıyordu.",
   "Hedefimiz, Noire Studio’nun sinematik kimliğini güçlü tipografi, minimal tasarım ve akıcı etkileşimlerle birleştirerek daha net, modern ve duygusal bir kullanıcı deneyimi sunmaktı.",
   "Yeni web sitesi, stüdyonun hizmetlerini, ekip yapısını ve projelerini yüksek kontrastlı, sinematik ve modern bir akışla sunarak marka algısını güçlendirdi."
  ],
  "gallery": [
   [
    "noire-studio-1",
    1600,
    1200
   ],
   [
    "noire-studio-2",
    1600,
    1200
   ]
  ]
 },
 "guven": {
  "body": [
   "Güven Gençleşme Kliniği, Ankara Güven Hastanesi’nin 50 yıllık tıbbi birikimi üzerine kurulan; koruyucu sağlık, uzun ve sağlıklı yaşam ve genel iyi oluş için kişiselleştirilmiş programlar sunan yenilikçi bir sağlık merkezidir. Kliniğin “En iyi sen” vaadi etrafında sıcak ve editoryal bir dijital varlık tasarladık. Yeni web sitesi; programları, yaklaşımı, uzmanları, kampüsü ve içerikleri randevu almayı kolaylaştıran iki dilli bir deneyimde bir araya getiriyor.",
   "Koruyucu ve uzun yaşam odaklı tıp, birçok hasta için yeni bir kavramdır. Web sitesinin tarama, risk yönetimi ve kişiselleştirilmiş programları güven veren bir dille anlatırken köklü bir hastanenin güvenilirliğini de yansıtması gerekiyordu.",
   "Program detayları, uzman profilleri, kampüs birimleri, blog içerikleri ve randevu akışları; hem masaüstü hem de mobilde sakin bir hiyerarşi, ferah bir tipografi ve kesintisiz bir Türkçe–İngilizce deneyim gerektiriyordu.",
   "Yeni web sitesi, Güven’in bütüncül yaklaşımını karmaşık sağlık hizmetlerini net ve davetkâr bir yolculuğa dönüştüren sıcak ve editoryal bir akışla sunuyor."
  ],
  "gallery": [
   [
    "guven-1",
    1600,
    1200
   ],
   [
    "guven-2",
    1600,
    1200
   ]
  ]
 },
 "genital-longevity": {
  "body": [
   "Genital Longevity (gntl), genital ve cinsel sağlığı longevity ekseninde birleştiren, ticari baskıdan bağımsız, bilim temelli bir sağlık ekosistemidir. Kadın ve erkek sağlığını, hormon ve metabolizmayı, estetiği ve tıp bilimini tek çatı altında topluyor. Rafine bir bordo paletle sakin ve editoryal bir dijital varlık tasarladık. Yeni platform; haber tarzı bir içerik merkezini, uzman ve klinik ağını, online danışmanlığı, akademiyi, mağazayı ve kişisel sağlık araçlarını Türkçe, İngilizce ve Arapça olarak tek bir çok dilli deneyimde bir araya getiriyor.",
   "Genital ve cinsel sağlık, çoğu zaman yanlış bilgilerle çevrili hassas bir konudur. Platformun, onlarca kategoriye yayılan yüzlerce uzman makalesini güven veren, özenli ve kolay gezinilebilir bir biçimde sunması gerekiyordu.",
   "Derin bir kategori yapısı, uzman ve klinik profilleri, danışmanlık paketleri, mağaza ve üye araçları; sağdan sola Arapça dahil üç dilde, hem masaüstü hem de mobil deneyimlerde net bir bilgi mimarisi ve tutarlı bir editoryal ritim gerektiriyordu.",
   "Yeni platform, Genital Longevity’nin bilim temelli içeriklerini ve uzman ağını güven oluşturan ve hassas sağlık konularını keşfetmeyi kolaylaştıran sakin ve editoryal bir akışla sunuyor."
  ],
  "gallery": [
   [
    "genital-longevity-1",
    1600,
    1200
   ],
   [
    "genital-longevity-2",
    1600,
    1200
   ]
  ]
 },
 "adana-il-siniri": {
  "body": [
   "Adana İl Sınırı, otantik Adana sokak kebabı kültürünü şehrin sınırlarının ötesine taşıyan; İstanbul, Bodrum ve Ankara’da şubeleri bulunan bir restoran markası. Markanın gastronomik bağlılığını ve sokak lezzeti mirasını yansıtan sade, lezzet odaklı bir dijital varlık tasarladık. Yeni web sitesi; menüyü, şubeleri ve rezervasyonları net ve iştah açan bir deneyimde düzenliyor.",
   "Önceki çevrimiçi varlık, Adana İl Sınırı’nın otantik sokak lezzeti hikâyesini tam olarak aktaramıyor ve farklı şubelerdeki deneyimi birbirinden ayırmıyordu. Menü anlatımı, şube bilgileri ve rezervasyon akışının hem yürüyerek gelen misafirleri hem de çevrimiçi keşfi destekleyecek şekilde hizalanması gerekiyordu.",
   "Menü hiyerarşisi, konum bilgileri ve rezervasyon akışı; mobil ve masaüstünde kullanıcı kavrayışını artırmak ve karar sürecindeki sürtünmeyi azaltmak için daha net bir ifadeye ihtiyaç duyuyordu.",
   "Yeni web sitesi; Adana İl Sınırı’nın menüsünü, şubelerini ve gastronomik mirasını, markanın kimliğini belirgin biçimde güçlendiren iştah açan, lezzet odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "adana-il-siniri-0",
    1600,
    1200
   ],
   [
    "adana-il-siniri-1",
    1600,
    1200
   ]
  ]
 },
 "star-dance": {
  "body": [
   "Star Dance, koreografi, profesyonel eğitim ve birden fazla dans disiplininde canlı performansa odaklanan çağdaş bir dans stüdyosudur. Stüdyonun sanatsal enerjisini ve eğitim derinliğini yansıtan temiz, hareket odaklı bir dijital varlık tasarladık. Yeni web sitesi; dersleri, performansları ve stüdyonun değerlerini hem yeni öğrencileri hem de geri dönen üyeleri destekleyen net bir deneyim içinde yapılandırıyor.",
   "Önceki dijital yapı, Star Dance’in koreografik derinliğini, eğitim metodolojisini ve performans arşivini etkili bir şekilde aktarmıyordu. Sınıf kategorileri, eğitim seviyeleri ve etkinlik öne çıkanları, yeni öğrenciler için güven oluşturan ve karar vermeyi destekleyen bir biçimde sunulmalıydı.",
   "Kurs kademeleri, performans arşivleri ve stüdyo değerleri, hem masaüstü hem de mobil deneyimlerde anlayışı ve etkileşimi artırmak için daha net bir hiyerarşi ve daha güçlü bir anlatım gerektiriyordu.",
   "Yeni web sitesi, Star Dance’in eğitim programlarını, performanslarını ve stüdyo kimliğini, genel marka algısını önemli ölçüde güçlendiren, temiz ve hareket odaklı bir akışla sunuyor."
  ],
  "gallery": [
   [
    "star-dance-0",
    1600,
    1200
   ],
   [
    "star-dance-1",
    1600,
    1200
   ]
  ]
 },
 "ptfolder": {
  "body": [
   "PT Folder, pilates ve spor salonlarının tüm süreçlerini tek uygulamada yönetmesini sağlayan kapsamlı bir platformdur. Bu projede mobil uygulama, web arayüzü ve yazılım altyapısını yenileyerek kullanıcı deneyimini daha modern ve akıcı hale getirdik.",
   "Eski sürümde seans takibi, üye akışı ve eğitmen yönetimi parçalı bir yapıya sahipti. Kullanıcılar farklı ekranlar arasında kopuk bir deneyim yaşıyor ve süreçler yavaşlıyordu.",
   "Seans yönetimi, raporlama, programlama ve hızlı giriş özellikleri yeterince görünür değildi. Bu durum, salonların uygulamayı verimli kullanmasını zorlaştırıyordu.",
   "Yeni tasarımla seans akışı, eğitmen takibi, üye yönetimi ve QR kod giriş süreçleri sade, hızlı ve daha tutarlı bir hale geldi. Dijital salon yönetimi artık çok daha erişilebilir."
  ],
  "gallery": [
   [
    "ptfolder-1",
    1600,
    1200
   ],
   [
    "ptfolder-2",
    1600,
    1200
   ]
  ]
 },
 "nzr-group": {
  "body": [
   "NZR Group, 1965 yılında kurulmuş, tekstil, ev tekstili, gıda, inşaat ve elektrik & elektronik sektörlerinde uluslararası ölçekte faaliyet gösteren, aile şirketi niteliğinde bir holdingdir. Grubun çeşitlenmiş ölçeğini, yenilik odağını ve uluslararası konumunu yansıtan, temiz ve kurumsal bir dijital varlık tasarladık. Yeni web sitesi, iş birimlerini ve yetkinlikleri açık, profesyonel bir yapıda düzenliyor.",
   "Önceki web sitesi, NZR Group’un tekstil, gıda, inşaat ve elektrik sektörlerindeki ölçeğini ve Ar-Ge odaklı yenilik yaklaşımını etkili bir şekilde yansıtmıyordu. Birden fazla iş birimi ve uluslararası hedef kitle söz konusu olduğunda, içerik hiyerarşisinin ve segmentasyonun hem yatırımcıları hem de B2B iş ortaklarını desteklemesi gerekiyordu.",
   "Sektör sayfaları, Ar-Ge konumlandırması ve kurumsal anlatının, masaüstü ve mobil deneyimlerde uluslararası ortaklar, yatırımcılar ve karar vericilerle etkileşimi desteklemek için daha net biçimde ifade edilmesi gerekiyordu.",
   "Yeni web sitesi, NZR Group’un çeşitlendirilmiş operasyonlarını yapılandırılmış, kurumsal odaklı bir akışla sunarak grubun uluslararası konumunu ve sektörel otoritesini güçlendiriyor."
  ],
  "gallery": [
   [
    "nzr-group-1",
    1600,
    1200
   ],
   [
    "nzr-group-2",
    1600,
    1200
   ]
  ]
 }
};

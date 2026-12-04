// Solution Advisor — veri modeli ve varsayılan (demo) içerik.
// Buradaki her şey yönetim panelinden düzenlenebilir; kod değişikliği gerekmez.

export type Co = "dt" | "ds" | "osgb";
export type Tier = "temel" | "onerilen" | "ilave";
export type Cond = { q: string; op: "eq" | "ne" | "in" | "has" | "gte" | "lte"; v: string };

export interface Item {
  id: string; co: Co; name: string; short: string;
  desc: string; src: "site" | "bekleniyor" | "genel" | "katalog";
  uses: string; solves: string; specs: string; infra: string;
  sectors: string[]; related: string[]; alts: string[];
  marker?: string; active: boolean;
}
export interface Sector { id: string; name: string; scene: string; unit: string; active: boolean }
export interface Opt { v: string; l: string; hint?: string }
export interface Question {
  id: string; text: string; type: "choice" | "multi" | "slider" | "text";
  opts: Opt[]; sectors: string[]; showIf: Cond[]; solo?: boolean; active: boolean; help?: string;
}
export interface Rule { id: string; when: Cond[]; item: string; tier: Tier; why: string; active: boolean }
export interface Source { id: string; title: string; text: string; approved: boolean; builtin?: boolean }
export interface Req {
  id: string; date: string; company: string; person: string; contact: string; email?: string; phone?: string; kind: string;
  sector: string; items: string[]; note: string; status: string; demo?: boolean;
  profile?: [string, string][]; need?: string; why?: Record<string, string>;
}
export interface Cfg {
  items: Item[]; sectors: Sector[]; questions: Question[]; rules: Rule[]; sources: Source[];
  ver?: number;
  crm: { system: string; endpoint: string; auto: boolean };
  contact: { dtPhone: string; dtMail: string; dtWeb: string; osgbPhone: string; osgbMail: string; dsPhone: string; dsWeb: string; osgbWeb: string };
}

export const CO: Record<Co, { name: string; cls: string }> = {
  dt: { name: "Desecure Technology", cls: "dt" },
  ds: { name: "Desecure", cls: "ds" },
  osgb: { name: "DEOSGB", cls: "osgb" },
};
export const TIERS: Record<Tier, string> = {
  temel: "Temel ihtiyaçlar",
  onerilen: "Önerilen çözümler",
  ilave: "İlave değer sağlayabilecek çözümler",
};
export const PENDING = "Katalog bekleniyor";

const it = (p: Partial<Item> & { id: string; co: Co; name: string }): Item => ({
  short: "", desc: "", src: "bekleniyor", uses: "", solves: "", specs: "", infra: "",
  sectors: [], related: [], alts: [], active: true, ...p,
});

const ITEMS: Item[] = [
  it({ id: "mik", co: "dt", name: "MİK", short: "Mobil İzleme Kulesi", marker: "mik", src: "katalog",
    desc: "Orta ve büyük ölçekli işletmeler için tasarlanmış taşınabilir güvenlik kulesi. Kurulduğu noktada geniş alanı izler ve Alarm İzleme Merkezi'ne düzenli rapor gönderir.",
    uses: "İnşaat alanları, enerji tesisleri, otoparklar ve geniş açık sahalar. Kapalı ve açık alanda kullanılabilir.",
    solves: "Geniş alanın sürekli izlenmesi; altyapısı olmayan sahada kamera, alarm ve sesli uyarı ihtiyacı.",
    specs: "Yapay zekâ destekli termal / PTZ / kızılötesi kameralar; uzaktan yönlendirilen PTZ; siren ve IP hoparlör; çift yönlü iletişim ve panik butonu; hareket, yangın, hava kalitesi ve su baskını algılama; geniş güneş panelleri ve yüksek kapasiteli jel aküler; Alarm İzleme Merkezi ile 7/24 bağlantı.",
    infra: "Elektrik ve internet altyapısı gerektirmez (güneş paneli ve akü).",
    related: ["aim", "mia", "mid", "mas"], alts: ["mia", "mid"] }),
  it({ id: "mia", co: "dt", name: "MİA", short: "Mobil İzleme Aracı", marker: "mia", src: "katalog",
    desc: "Sahada hızlı hareket edebilen, çevresel faktörleri analiz edebilen ve altyapıdan bağımsız çalışan mobil güvenlik çözümü.",
    uses: "Şantiyeler, enerji tesisleri, afet bölgeleri ve lojistik alanları. Açık alan kullanımına uygundur.",
    solves: "Risk noktası değişen sahalarda güvenlik noktasını başka bir alana taşıma ihtiyacı.",
    specs: "Video, termal ve PTZ kamera desteği; hareket, yangın, hava kalitesi ve sıcaklık değişimi algılama; caydırıcı uyarı ve alarm sistemleri; hoparlör, siren ve çift yönlü iletişim; entegre güneş panelleri; afet uyarı sistemi; Alarm İzleme Merkezi entegrasyonu.",
    infra: "Elektrik ve internet altyapısından bağımsız çalışır.",
    related: ["aim", "mik", "mas"], alts: ["mik", "mas"] }),
  it({ id: "mas", co: "dt", name: "MAS", short: "Mobil Alarm Standı", marker: "mas", src: "katalog",
    desc: "Güvenliği sabit altyapıya bağımlı olmaktan çıkaran, hızlı devreye alınan ve projeye özel kurgulanan mobil güvenlik platformu. İzinsiz giriş algılama, görsel doğrulama, alarm yönetimi ve uzaktan izlemeyi bir araya getirir.",
    uses: "Şantiye, enerji tesisi, boş arazi, geçici depo, kritik ekipman alanı, açık saha ve ticari tesis. Kapalı ve açık alanda kullanılabilir.",
    solves: "Geçici veya riski değişen alanlarda koruma; sabit sistemlerin yetersiz kaldığı noktalar; sabit güvenlik personeline alternatif veya destek ihtiyacı.",
    specs: "İzinsiz giriş algılama ve anlık alarm; fotoğraflı alarm doğrulama; panik butonu; siren, flaş ve canlı anons; çift yönlü sesli iletişim; hareket ve cam kırılması tespiti; kapı ve pencere açılma kontrolü; sabotaj ve maskeleme algılama; yangın, ısı, duman, karbon monoksit ve su baskını izleme; uzaktan kurma ve çözme; senaryo bazlı otomasyon; uçtan uca şifreli haberleşme; mobil, uydu veya hibrit haberleşme.",
    infra: "Güneş paneli ve pil ile şebekeden bağımsız çalışır. Ağır ekipman veya özel araç gerektirmeden konumlandırılır.",
    related: ["aim", "mik", "mid"], alts: ["mid", "mia"] }),
  it({ id: "mid", co: "dt", name: "MİD", short: "Mobil İzleme Direği", marker: "mid", src: "katalog",
    desc: "Küçük ve orta ölçekli projeler için tasarlanmış, hızlı kurulan teleskopik mobil izleme direği.",
    uses: "İnşaat sahaları, otoparklar ve geçici etkinlik alanları. Kapalı ve açık alanda kullanılabilir.",
    solves: "Küçük ve orta ölçekli sahada hızlı kurulan, taşınabilir görüntüleme ve alarm noktası ihtiyacı.",
    specs: "3,5–5 m teleskopik direk; termal / PTZ / kızılötesi görüntüleme; yapay zekâ destekli kamera ve sensörler; siren, IP hoparlör ve çift yönlü iletişim; panik butonu; 4G-LTE hücresel modem; Alarm İzleme Merkezi ile 7/24 bağlantı.",
    infra: "Güneş enerjisiyle çalışabilir. Katalogda kullanım alanları arasında elektrik sağlanabilen bölgeler de belirtilir.",
    related: ["aim", "mik", "mas"], alts: ["mas", "mik"] }),
  it({ id: "kabin", co: "dt", name: "Mobil Güvenlik Kulübesi (MGK)", short: "Taşınabilir güvenlik noktası", marker: "kabin", src: "katalog",
    desc: "Farklı saha ihtiyaçlarına göre yapılandırılabilen; fiziksel güvenlik ile elektronik güvenlik teknolojilerini tek noktada buluşturan taşınabilir güvenlik altyapısı.",
    uses: "Enerji ve kritik altyapı, endüstriyel tesisler, lojistik ve depolama, şantiye ve inşaat, liman ve gümrük, kampüs ve yerleşkeler.",
    solves: "Giriş noktasında güvenlik personeli ile elektronik güvenliğin ayrı ayrı kurulması; geçici sahalarda güvenlik noktası ihtiyacı.",
    specs: "360° çevre görüşü; yapay zekâ destekli video analitiği; termal ve PTZ kameralar; plaka tanıma; kartlı geçiş ve erişim kontrolü; interkom; bariyer kontrolü; IP hoparlör ve voice-down; 4G/5G haberleşme; ihtiyaca özel yapılandırma (fiziksel koruma, balistik dayanım vb.); Alarm İzleme Merkezi entegrasyonu.",
    infra: "Güneş panelleri ve batarya gücüyle çalışır.",
    related: ["gate", "ozel", "aim"] }),
  it({ id: "gate", co: "dt", name: "Gate Defence", short: "Giriş savunma mimarisi", marker: "gate", src: "katalog",
    desc: "Kapı, bariyer, interkom, kart okuyucu, kamera ve Alarm İzleme Merkezi entegrasyonuyla giriş-çıkış noktalarını merkezî olarak yönetilebilir hâle getiren, sahadaki güvenlik personeliyle entegre çalışan yapay zekâ destekli giriş çözümü.",
    uses: "Tesis girişleri; araç ve ziyaretçi giriş-çıkış noktaları.",
    solves: "Güvenlik görevlisi devriyedeyken girişin kontrolsüz kalması; yetkisiz girişler; giriş-çıkış kayıtlarının tutulmaması.",
    specs: "Kartlı ve mobil geçiş; kapı, turnike ve bariyer yönetimi; video interkom ve uzaktan doğrulama; plaka tanıma entegrasyonu; yetkisiz giriş alarmı; otomatik anons veya sesli operatör uyarısı; Alarm İzleme Merkezi üzerinden olay takibi; giriş-çıkış kayıtlarının raporlanması.",
    related: ["access", "kabin", "aim"], alts: ["access"] }),
  it({ id: "access", co: "dt", name: "Access Control", short: "Akıllı geçiş yönetimi", src: "katalog",
    desc: "Yalnızca yetkilendirilmiş kullanıcıların belirlenen alanlara güvenli ve kontrollü şekilde erişmesini sağlayan geçiş yönetim sistemi. Tüm giriş ve çıkış hareketlerini yönetir.",
    uses: "Ofis, tesis ve kampüslerde iç ve dış geçiş noktaları.",
    solves: "Yetkisiz erişim; giriş-çıkış hareketlerinin izlenememesi.",
    specs: "Kart, mobil ve temassız kimlik doğrulama; gerçek zamanlı erişim yetkilendirme; uzaktan yönetim ve durum izleme; uçtan uca şifreli iletişim; video yönetim sistemleri (VMS) ile entegrasyon; bulut tabanlı ve ölçeklenebilir altyapı.",
    related: ["gate", "bulut"], alts: ["gate"] }),
  it({ id: "kamera", co: "dt", name: "Yapay zekâ destekli video analitiği", short: "Kamera ve akıllı analiz", marker: "kamera", src: "katalog",
    desc: "Yapay zekâ destekli kameralar, akıllı algılama ve sesli uyarı teknolojileriyle tesis çevresinde proaktif bir güvenlik katmanı oluşturur. Alarm İzleme Merkezi ile entegre çalışır.",
    uses: "Çevre güvenliği, giriş noktaları ve endüstriyel sahalar.",
    solves: "İzinsiz giriş ve alan ihlali; sahadaki KKD eksikliği gibi İSG uygunsuzluklarının kameralarla takibi; erken yangın ve risk algılama.",
    specs: "İnsan ve araç algılama; alan ihlali; plaka tanıma ve geçiş senaryoları; şüpheli davranış ve oyalanma analizi; kalabalık, yoğunluk ve ters yön analizi; yere düşme ve hareketsizlik senaryoları; erken risk algılama ve yangın tespiti; KKD uygunsuzluk tespiti; sesli olay ve alarm analizi; tesise özel doğal dilde alarm senaryoları.",
    related: ["aim", "lidar", "bulut"] }),
  it({ id: "aim", co: "dt", name: "Alarm İzleme Merkezi (AİM)", short: "7/24 izleme, doğrulama, müdahale", src: "katalog",
    desc: "Tesislerden gelen alarm, görüntü, sensör ve sistem olaylarını 7/24 izleyen, doğrulayan ve önceden belirlenmiş prosedürlere göre müdahale sürecini başlatan güvenlik operasyon merkezi. Katalogda İçişleri Bakanlığı tarafından ruhsatlandırıldığı ve 5188 sayılı Kanun kapsamında lisanslı olduğu belirtilir.",
    uses: "Kamera, alarm, sensör ve mobil güvenlik çözümleri bulunan tüm tesisler; çok lokasyonlu yapılar.",
    solves: "Alarmın doğrulanmadan kalması; gece ve tatillerde tesisin izlenmemesi; olay sonrası kayıt ve rapor eksikliği.",
    specs: "7/24 alarm ve görüntü izleme; alarmın canlı görüntüyle doğrulanması; sesli uyarı, siren, interkom veya saha prosedürü ile müdahale; gerekli durumlarda ilgili kişi, ekip veya kolluk yönlendirme; olay sonrası video kaydı, zaman damgası ve raporlama; çok lokasyonlu tesislerin tek merkezden izlenmesi.",
    related: ["kamera", "mik", "mas", "vision", "one"] }),
  it({ id: "vision", co: "dt", name: "Desecure Vision", short: "Uzaktan destek ve güvenlik iletişim sistemi", marker: "vision", src: "katalog",
    desc: "Saha personeli, danışma görevlisi veya özel güvenlik personelinin ihtiyaç anında Alarm İzleme Merkezi ile görüntülü ve çift yönlü sesli iletişim kurmasını sağlar. Olay merkezden canlı görüntüyle değerlendirilir, personel yönlendirilir.",
    uses: "Danışma ve resepsiyon noktaları, bina ve fabrika girişleri, güvenlik kulübeleri, depo ve lojistik sahaları, hastaneler, eğitim kurumları, site ve rezidans girişleri, otopark kontrol noktaları, vardiyalı çalışma alanları, tek personelle hizmet verilen noktalar.",
    solves: "Tek başına görev yapan personelin olay anında desteksiz kalması; alarmın yalnızca sinyal olarak kalıp görüntüyle doğrulanamaması.",
    specs: "Panik butonu ile anlık alarm; canlı görüntü doğrulama; çift yönlü sesli iletişim; merkezî yönlendirme; olay kaydı ve raporlama. Panik butonu masa altına, masa üstüne, danışma bankosuna veya duvara konumlandırılabilir.",
    infra: "Kamera, ses altyapısı ve iletişim bağlantısı gerekir; kurulum öncesinde analiz edilir. Projenin teknik altyapısına bağlı olarak mevcut kamera sistemleriyle birlikte çalışacak şekilde planlanabilir.",
    related: ["aim", "one", "kamera"] }),
  it({ id: "mgs", co: "dt", name: "MGS", short: "Mobil Güvenlik Sistemi", marker: "devriye", src: "katalog",
    desc: "Özel güvenlik görevlilerinin mobil el terminalleri ile müşterinin cep telefonundaki uygulamayı birbirine bağlayan devriye ve saha yönetim sistemi. Görevli, devriyede tespit ettiği aksaklığı fotoğraflı rapor olarak müşteriye ve Alarm İzleme Merkezi'ne iletir.",
    uses: "Güvenlik personeli bulunan tesislerde devriye planlama, kontrol noktası doğrulama, vardiya planı, olay ve devriye raporları.",
    solves: "Devriyelerin yapılıp yapılmadığının izlenememesi; atlanan veya geciken kontroller; olay bilgisinin geç ulaşması; çok tesisli yapılarda dağınık takip.",
    specs: "Kontrol noktası okutma (personel, nokta ve zaman kaydı); konum ve güzergâh takibi; hatırlatmalar ve kontrol listeleri; vardiya planı; acil durum panik butonu; fotoğraf talebi; devriye, olay ve istatistik raporları; yönetilebilir alarm ve bildirimler; web ve mobil erişim; veriler AWS üzerinde, 256-bit AES şifreleme.",
    infra: "Bulut tabanlıdır; sunucu kurulumu gerekmez. Güvenlik görevlisi için mobil el terminali, müşteri için cep telefonu uygulaması veya web erişimi.",
    related: ["izci", "aim", "ozel", "one"] }),
  it({ id: "izci", co: "dt", name: "MGS İzci", short: "Devriye ve mesai takip platformu", src: "katalog",
    desc: "MGS ile entegre çalışan; güvenlik personelinin devriye, mesai, ihbar ve saha faaliyetlerinin tek merkezden yönetilmesini sağlayan takip ve kontrol platformu.",
    uses: "Personel mesaileri, ihbarlar, bildirimler ve devriye faaliyetlerinin tek ekrandan izlenmesi.",
    solves: "Saha faaliyetlerinin şeffaf, ölçülebilir ve kontrol edilebilir olmaması.",
    specs: "Devriye rotası, kontrol noktaları ve duraklama sürelerinin anlık takibi; mesai, ihbar ve bildirim ekranları; telefon, tablet veya bilgisayardan erişim.",
    infra: "MGS ile birlikte çalışır. İnternet erişimi olan telefon, tablet veya bilgisayar yeterlidir.",
    related: ["mgs"] }),
  it({ id: "one", co: "dt", name: "Desecure One", short: "Kişisel güvenlik cihazı", src: "katalog",
    desc: "Yalnız veya riskli bölgelerde görev yapan personel için kişisel güvenlik cihazı. Özel güvenlik görevlileri için geliştirilmiştir; alarm ve acil durum bildirimleri doğrudan Alarm İzleme Merkezi'ne iletilir.",
    uses: "Maden sahaları, yüksekte çalışma alanları, gece gözetimi ve yalnız çalışma alanları.",
    solves: "Düşme, bayılma veya yaralanma gibi durumlarda personelin telefonunu kullanamaması; kritik durumların geç fark edilmesi.",
    specs: "Panik butonu; otomatik düşme algılama; hareketsizlik tespiti; konum takibi; güvenli bölge (geofence) ihlali bildirimi; arama ve SMS gönderimi; IP67 suya ve toza dayanıklılık.",
    infra: "Hücresel bağlantı gerekir. GPS sinyalinin yetersiz olduğu kapalı alanlarda konum tespiti, projeye eklenebilen Bluetooth Beacon altyapısıyla desteklenebilir.",
    related: ["aim", "mgs", "oneosgb"] }),
  it({ id: "lidar", co: "dt", name: "3D LiDAR ve radar algılama", short: "Geniş alan algılama", src: "katalog",
    desc: "Lazer tabanlı 3D LiDAR ve radar teknolojileriyle çevrenin gerçek zamanlı algılanması; insan, araç ve nesnelerin tespiti, sınıflandırılması ve takibi.",
    uses: "Geniş açık sahalar ve çevre güvenliği.",
    solves: "Karanlıkta veya geniş alanda kameranın tek başına yetersiz kalması; yüksek yanlış alarm oranı.",
    specs: "LiDAR: gerçek zamanlı 3 boyutlu algılama, aydınlatmadan bağımsız çalışma, 360° hacimsel alan kapsaması, düşük yanlış alarm oranı. Radar: 180° / 270° geniş alan algılama, insan ve araç tespiti ve takibi, PTZ kamera entegrasyonu, radar-video füzyon. İkisi de video yönetim sistemleriyle (VMS) entegre çalışır.",
    related: ["kamera", "aim"] }),
  it({ id: "sensor", co: "dt", name: "Akıllı sensör ekosistemi", short: "IoT tabanlı izleme", src: "katalog",
    desc: "IoT tabanlı sensörler kritik parametreleri sürekli izler ve verileri tek merkezde toplar; olası riskler erken fark edilir.",
    uses: "BESS (batarya enerji depolama) ve diğer kritik enerji altyapıları; endüstriyel sahalar.",
    solves: "Yangın, gaz, su baskını ve sıcaklık gibi çevresel risklerin geç fark edilmesi.",
    specs: "Yangın algılama; hava kalitesi ölçümü; sıcaklık ve nem; CO / gaz algılama; hareket algılama; kapı / pencere kontrolü; su baskını algılama.",
    related: ["aim", "mas"] }),
  it({ id: "bulut", co: "dt", name: "Bulut ve çok lokasyonlu güvenlik", short: "Tüm lokasyonlar tek ekranda", src: "katalog",
    desc: "Çok lokasyonlu işletmelerde güvenliğin yalnızca sahada değil, merkezden de görünür ve yönetilebilir olmasını sağlayan bulut tabanlı yönetim.",
    uses: "Birden fazla şubesi, tesisi veya sahası olan işletmeler.",
    solves: "Lokasyonların ayrı ayrı sistemlerle izlenmesi; merkezî görünürlük eksikliği.",
    specs: "Video güvenlik yönetimi; giriş kontrol yönetimi; alarm ve olay takibi; web ve mobil erişim; çoklu lokasyon görünürlüğü; merkezî kullanıcı ve yetki yönetimi; olay kayıtları ve raporlama; farklı güvenlik bileşenleriyle entegrasyon.",
    related: ["kamera", "access", "aim"] }),

  it({ id: "ozel", co: "ds", name: "Özel güvenlik hizmeti", short: "Fiziki güvenlik", marker: "bekci", src: "katalog",
    desc: "Desecure'un özel güvenlik (fiziki güvenlik) hizmeti. Kataloglarda grup hizmetleri arasında Özel Güvenlik Hizmetleri olarak yer alır; MGS, Desecure One, Desecure Vision ve Alarm İzleme Merkezi ile birlikte çalışır. Hizmet kapsamı ve personel planı keşifte belirlenir.",
    related: ["mgs", "kabin", "aim", "one"] }),

  it({ id: "uzman", co: "osgb", name: "İş güvenliği uzmanı hizmeti", short: "İSG yönetimi ve yasal uyum", src: "katalog",
    desc: "DEOSGB, İSG hizmetini yalnızca uzman görevlendirmesi olarak değil; risklerin yönetildiği, saha davranışlarının ölçüldüğü ve yönetime karar verdiren verilerin üretildiği bir yönetim sistemi olarak ele alır.",
    uses: "Sanayi ve üretim, enerji, perakende, lojistik, hizmet sektörü, maden ve inşaat, ofis ve genel merkez yapıları, çok lokasyonlu işletmeler.",
    solves: "İSG'nin evrak ve zorunluluk düzeyinde kalması; risklerin ve aksiyonların takip edilememesi.",
    specs: "İSG yönetim sistemi kurulumu ve sürekliliği (PDCA döngüsü); İSG performans göstergeleri (KPI) takibi; mevzuat takibi ve yasal uyum entegrasyonu; kritik görevler için Job Safety Analysis (JSA); davranış odaklı eğitim yönetimi; aylık, 6 aylık ve yıllık yönetim raporları.",
    related: ["hekim", "risk", "dijital"] }),
  it({ id: "hekim", co: "osgb", name: "İşyeri hekimi hizmeti", short: "Önleyici çalışan sağlığı", src: "katalog",
    desc: "İş yeri hekimliğini işe giriş ve periyodik muayenelerle sınırlı görmeyen; meslek hastalıklarının önlenmesi, sağlık verilerinin izlenebilirliği ve önleyici rehberlik yaklaşımıyla yürütülen çalışan sağlığı hizmeti.",
    solves: "Sağlık süreçlerinin yalnızca muayene kaydı olarak kalması; meslek hastalığı risklerinin izlenmemesi.",
    specs: "İşe giriş muayeneleri; periyodik sağlık muayeneleri; sağlık gözetimi; iş yeri gözetimi ve sağlık rehberliği; çalışma ortamının sağlık açısından değerlendirilmesi; mesleki maruziyetlerin izlenmesi; meslek hastalığı risklerinin takibi; işe uygunluk ve görev bazlı sağlık değerlendirmeleri; sağlık kayıtlarının dijital takibi; çalışan sağlığı farkındalık eğitimleri.",
    related: ["uzman", "saglik"] }),
  it({ id: "saglik", co: "osgb", name: "Mobil sağlık ve laboratuvar", short: "Yerinde sağlık taraması", src: "katalog",
    desc: "Santrifüj ve monitör onaylı gezici iş sağlığı aracıyla sağlık tetkikleri firma lokasyonunda yapılır; süreç merkezî olarak planlanır ve sonuçlar uzman hekim değerlendirmesiyle raporlanır.",
    uses: "Çok lokasyonlu ve yüksek çalışan sayısına sahip kurumlar; şehir dışındaki tesisler.",
    solves: "Sağlık taramaları için çalışanların iş yerinden ayrılması ve iş gücü kaybı; lokasyonlar arasında farklı hizmet kalitesi.",
    specs: "Gezici sağlık taramaları ve periyodik muayeneler; laboratuvar destekli tetkik, test ve raporlama; lokasyon bazlı tarama planlaması; dijital sağlık kaydı ve e-Nabız süreç yönetimi; risk gruplarına göre çalışan sağlığı izleme programları.",
    related: ["hekim"] }),
  it({ id: "risk", co: "osgb", name: "Risk değerlendirmesi", short: "Sahaya özel risk analizi", marker: "risk", src: "katalog",
    desc: "Tehlikeleri listelemenin ötesinde; risklerin etkisini, olasılığını, mevcut kontrol önlemlerini ve alınması gereken ilave aksiyonları sistematik olarak değerlendirir.",
    solves: "Risklerin önceliklendirilmemesi; aksiyonların sorumlusuz ve terminsiz kalması.",
    specs: "Tehlikelerin belirlenmesi; kimlerin nasıl etkilenebileceğinin analizi; mevcut kontrol önlemlerinin değerlendirilmesi; risk seviyesinin belirlenmesi; ilave kontrol önerileri; sorumlu ve termin ataması; aksiyon kapanış takibi; periyodik gözden geçirme. Bow-Tie, HAZOP ve FMEA gibi ileri risk analiz teknikleri.",
    related: ["acil", "uzman", "ucgoz"] }),
  it({ id: "acil", co: "osgb", name: "Acil durum planlaması", short: "Plan, ekip ve tatbikat", marker: "acil", src: "katalog",
    desc: "Acil durum yönetimini yalnızca bir plan dokümanı olarak değil; sahada uygulanabilirliği test edilen ve tatbikat sonuçlarına göre geliştirilen bir hazırlık süreci olarak ele alır.",
    uses: "Yangın, tahliye, doğal afet, kimyasal sızıntı, iş kazası, kapalı alan ve yüksekte çalışma senaryoları.",
    solves: "Planların kâğıt üzerinde kalması; ekiplerin kriz anında görevini bilmemesi.",
    specs: "Acil durum planlarının ve tahliye krokilerinin hazırlanması; kriz senaryosu yönetimi; yangın ve tahliye organizasyonu; acil durum ekip eğitimleri; ilk yardım organizasyonu; kaçış yolu ve toplanma alanı kontrolleri; tatbikat planlama, uygulama ve performans analizi; eksikliklerin aksiyon planına dönüştürülmesi.",
    related: ["risk", "egitim"] }),
  it({ id: "egitim", co: "osgb", name: "İş sağlığı ve güvenliği eğitimleri", short: "Davranış değişimi odaklı eğitim", marker: "egitim", src: "katalog",
    desc: "Yalnızca mevzuat gerekliliklerini karşılamayı değil; çalışanların risk farkındalığını artırmayı ve güvenli davranış reflekslerini geliştirmeyi hedefleyen eğitimler.",
    solves: "Eğitimin yalnızca kayıt yükümlülüğü olarak kalması; öğrenilenin sahada davranışa dönüşmemesi.",
    specs: "Temel İSG ve yasal farkındalık; acil durum, yangın ve müdahale; risk yönetimi, analiz ve planlama; davranışsal güvenlik, kültür ve liderlik; kritik işlerde güvenli çalışma; lojistik, ulaşım ve filo güvenliği. Katılım, tamamlanma, sınav sonuçları ve yenileme ihtiyaçları dijital olarak izlenir.",
    related: ["vr", "akademi"], alts: ["vr"] }),
  it({ id: "vr", co: "osgb", name: "VR destekli İSG eğitimleri", short: "Deneyimle öğrenme", marker: "vr", src: "katalog",
    desc: "Sanal gerçeklik eğitimleri doğru davranışın güvenli bir ortamda uygulanmasını ve deneyimlenmesini sağlar. Çalışan tehlikeleri kendisi belirler, karar verir ve kararlarının sonucunu simülasyonda görür.",
    uses: "Gerçek ortamda eğitim amacıyla uygulanması mümkün olmayan veya ilave risk oluşturan kritik senaryolar.",
    solves: "Yüksekten düşme, yangın, enerji izolasyonu gibi senaryoların gerçek risk oluşturmadan deneyimlenememesi.",
    specs: "Modüller: Risk Avı; Yangın Güvenliği; Yüksekte Çalışma; EKED (Kilitleme ve Etiketleme); KKD ve Davranışsal Güvenlik. Merkezî yönetim paneli; kişi bazında performans ölçümü ve puanlama; tamamlama takibi; başarıyla tamamlayanlara sertifika.",
    related: ["egitim", "akademi"], alts: ["egitim"] }),
  it({ id: "akademi", co: "osgb", name: "DEOSGB Akademi", short: "Dijital eğitim ve gelişim programları", src: "katalog",
    desc: "Dijital eğitimler ve gelişim programlarıyla kurumlarda davranışsal güvenlik kültürünü güçlendirmeyi hedefler.",
    specs: "Risk yönetimi, analiz ve planlama (HAZOP, HSE yönetim planı, afet ve acil durum); İSG kültürü, davranış ve liderlik; denetim, taşeron ve operasyonel güvenlik (iş izin sistemleri, EKED-LOTO, makine emniyeti, kaldırma operasyonları); lojistik ve ulaşım güvenliği (yol güvenliği, filo riski, ADR / IMDG farkındalık); entegre yönetim sistemleri (ISO 9001, 14001, 45001, 50001); sürdürülebilirlik ve sosyal sorumluluk.",
    related: ["egitim", "vr"] }),
  it({ id: "ucgoz", co: "osgb", name: "Üçüncü göz denetimleri", short: "Bağımsız saha denetimi", src: "katalog",
    desc: "Sahayı bağımsız bir bakış açısıyla değerlendirir; günlük rutinde görünmez hâle gelen uygunsuzlukları, davranışsal riskleri ve kritik aksiyon alanlarını yönetim seviyesinde görünür kılar.",
    solves: "Risklerin rutin içinde normalleşmesi; iç denetimin tarafsız olmaması.",
    specs: "Saha güvenlik turu; kritik risk alanlarının incelenmesi; çalışma izinleri ve prosedür uyumu; KKD kullanımı ve davranış gözlemi; acil durum hazırlığı; alt işveren ve taşeron güvenlik kontrolü; kanıtlı raporlama; risk skoru ve önceliklendirme; yönetim özeti ve aksiyon planı; kapanış doğrulaması.",
    related: ["risk", "davranis"] }),
  it({ id: "davranis", co: "osgb", name: "Davranışsal güvenlik ve kültür dönüşümü", short: "Güvenli davranışı reflekse dönüştürme", src: "katalog",
    desc: "Çalışanların güvenli davranış reflekslerini güçlendiren, yöneticileri sürece dâhil eden ve güvenlik kültürünü ölçülebilir hâle getiren gelişim programları.",
    solves: "Kuralların bilinmesine rağmen sahada uygulanmaması; tekrar eden riskli davranışlar.",
    specs: "Davranışsal güvenlik gözlemleri; ramak kala bildirim kültürü; davranış değişimi odaklı geri bildirim; saha iletişimi ve farkındalık kampanyaları; riskli davranış trendlerinin izlenmesi; Güvenlik Elçileri / Refleks Şampiyonları modeli; birim bazlı kültür gelişim takibi; liderlik katılımı; lokasyon bazlı veya konsolide davranışsal İSG raporları.",
    related: ["ucgoz", "vr", "akademi"] }),
  it({ id: "dijital", co: "osgb", name: "Dijital İSG yönetimi", short: "İzlenebilir ve raporlanabilir İSG", src: "katalog",
    desc: "Eğitimler, saha denetimleri, risk değerlendirmeleri, uygunsuzluklar, aksiyonlar ve sağlık süreçleri dijital ortamda bütünleşik olarak takip edilir.",
    uses: "Çok lokasyonlu yapılar; yönetim seviyesinde konsolide rapor ihtiyacı olan kurumlar.",
    solves: "Dağınık raporlama; aksiyon kapanışlarının takip edilememesi; lokasyonların karşılaştırılamaması.",
    specs: "Dijital doküman ve arşiv yönetimi; eğitim planlama, katılım ve tamamlama takibi; risk değerlendirme raporlarının takibi; saha denetim raporları; uygunsuzluk ve aksiyon takibi; ramak kala bildirimleri; lokasyon bazlı raporlama ve konsolide yönetim panelleri; sağlık taraması kayıtları; performans göstergeleri ve trend analizi.",
    related: ["uzman", "bulut"] }),
  it({ id: "taseron", co: "osgb", name: "Alt işveren İSG yönetimi", short: "Taşeron süreçlerine rehberlik", src: "katalog",
    desc: "Alt işveren ve taşeron süreçlerinde evrak kontrollerinin yapılması, saha çalışma şekillerinin gözlemlenmesi, uygunsuzlukların ana işverene raporlanması ve eksikliklerin giderilmesi konusunda rehberlik sağlar.",
    solves: "Taşeron ekiplerinin evrak, KKD ve prosedür uyumunun izlenememesi.",
    specs: "Taşeron giriş evraklarının kontrolü; mesleki yeterlilik, eğitim ve sağlık raporu kontrolleri; çalışma izin süreçlerinin takibi; saha çalışma şekillerinin gözlemlenmesi; KKD kullanımı ve prosedür uyumunun izlenmesi; aksiyon kapanış takibi; alt işveren performansına yönelik dönemsel raporlama.",
    related: ["ucgoz", "uzman"] }),
  it({ id: "oneosgb", co: "osgb", name: "DEOSGB One", short: "Yalnız çalışan güvenliği", src: "katalog",
    desc: "Geniş, izole veya riskli sahalarda yalnız görev yapan çalışanlar için acil durum takip ve bildirim sistemi. Alarm, çalışanın konumuyla birlikte önceden belirlenen İSG yöneticisi, saha sorumlusu, güvenlik birimi veya acil durum ekiplerine iletilir.",
    uses: "Gece vardiyası, geniş sahalar, uzak görev noktaları ve yalnız çalışma alanları.",
    solves: "Düşme, bayılma veya yaralanma durumunda çalışanın telefonunu kullanamaması; müdahalenin gecikmesi.",
    specs: "Panik butonu; düşme algılama; hareketsizlik algılama; konum takibi; güvenli bölge (geofence) bildirimi; IP67 suya ve toza dayanıklılık. Alarm senaryoları ve bildirim zinciri proje başında yapılandırılır.",
    infra: "Hücresel bağlantı gerekir. GPS sinyalinin yetersiz olduğu alanlarda konum tespiti Bluetooth Beacon altyapısıyla desteklenebilir. Katalogda, sistemin amacının performans takibi değil acil durumda çalışanın hızlı fark edilmesi olduğu belirtilir.",
    related: ["one", "acil"] }),
];

const SECTORS: Sector[] = [
  { id: "ges", name: "Güneş enerji santrali", scene: "ges", unit: "Saha alanı", active: true },
  { id: "res", name: "Rüzgâr enerji santrali", scene: "res", unit: "Saha alanı", active: true },
  { id: "fabrika", name: "Fabrika ve üretim tesisi", scene: "fabrika", unit: "Tesis alanı", active: true },
  { id: "depo", name: "Depo ve lojistik merkezi", scene: "depo", unit: "Depo alanı", active: true },
  { id: "santiye", name: "İnşaat ve şantiye", scene: "santiye", unit: "Şantiye alanı", active: true },
  { id: "avm", name: "Alışveriş merkezi", scene: "avm", unit: "Kapalı alan", active: true },
  { id: "ofis", name: "Ofis ve iş merkezi", scene: "ofis", unit: "Kapalı alan", active: true },
  { id: "otel", name: "Otel ve turizm tesisi", scene: "otel", unit: "Tesis alanı", active: true },
  { id: "egitim", name: "Eğitim kurumu", scene: "egitim", unit: "Kampüs alanı", active: true },
  { id: "diger", name: "Diğer", scene: "diger", unit: "Tesis alanı", active: true },
];

const SEC = (v: string): Cond[] => [{ q: "ilgi", op: "ne", v }];
const QUESTIONS: Question[] = [
  { id: "ilgi", text: "Hangi konuda çözüm arıyorsunuz?", type: "choice", solo: true, active: true, sectors: [], showIf: [],
    help: "Yalnızca seçtiğiniz alandaki çözümleri gösteririz.",
    opts: [{ v: "guvenlik", l: "Güvenlik", hint: "Desecure Technology ve Desecure" }, { v: "isg", l: "İş sağlığı ve güvenliği", hint: "DEOSGB" }, { v: "ikisi", l: "İkisi birlikte", hint: "Tek pakette" }] },
  { id: "buyukluk", text: "Tesisinizin büyüklüğü nedir?", type: "slider", active: true, sectors: [], showIf: [],
    opts: [{ v: "0", l: "Küçük" }, { v: "1", l: "Orta" }, { v: "2", l: "Büyük" }, { v: "3", l: "Çok büyük" }] },
  { id: "calisan", text: "Kaç çalışanınız bulunmaktadır?", type: "slider", active: true, sectors: [], showIf: [],
    opts: [{ v: "0", l: "1–9" }, { v: "1", l: "10–49" }, { v: "2", l: "50–249" }, { v: "3", l: "250 ve üzeri" }] },
  { id: "saat", text: "İşletmeniz 24 saat faaliyet gösteriyor mu?", type: "choice", active: true, sectors: [], showIf: [],
    opts: [{ v: "evet", l: "Evet, 24 saat" }, { v: "vardiya", l: "Vardiyalı, gece kapalı" }, { v: "hayir", l: "Yalnızca gündüz" }] },
  { id: "lokasyon", text: "Kaç lokasyonunuz var?", type: "choice", active: true, sectors: [], showIf: [],
    opts: [{ v: "tek", l: "Tek lokasyon" }, { v: "birkac", l: "2–5 lokasyon" }, { v: "cok", l: "6 ve üzeri" }] },
  { id: "uzak", text: "Sahanız yerleşim yerlerinden uzakta mı?", type: "choice", active: true, sectors: ["ges", "res", "santiye", "diger"], showIf: SEC("isg"),
    opts: [{ v: "evet", l: "Evet, uzakta" }, { v: "hayir", l: "Hayır, yerleşim içinde" }] },
  { id: "altyapi", text: "Tesisinizde internet ve elektrik altyapısı mevcut mu?", type: "choice", active: true, sectors: [], showIf: SEC("isg"),
    opts: [{ v: "tam", l: "İkisi de var" }, { v: "kismi", l: "Yalnızca biri var" }, { v: "yok", l: "İkisi de yok" }] },
  { id: "kamera", text: "Mevcut kamera sisteminiz var mı?", type: "choice", active: true, sectors: [], showIf: SEC("isg"),
    opts: [{ v: "var", l: "Var, yeterli" }, { v: "kismi", l: "Var ama yetersiz" }, { v: "yok", l: "Yok" }] },
  { id: "personel", text: "Güvenlik personeliniz bulunuyor mu?", type: "choice", active: true, sectors: [], showIf: SEC("isg"),
    opts: [{ v: "var", l: "Evet, sürekli" }, { v: "gunduz", l: "Yalnızca gündüz" }, { v: "yok", l: "Hayır" }] },
  { id: "giris", text: "Araç ve ziyaretçi girişleri nasıl yönetiliyor?", type: "choice", active: true, sectors: [], showIf: SEC("isg"),
    opts: [{ v: "sistem", l: "Otomatik sistemle" }, { v: "manuel", l: "Personel elle kaydediyor" }, { v: "kontrolsuz", l: "Kontrol yok" }] },
  { id: "ziyaretci", text: "Günlük ziyaretçi yoğunluğunuz nasıl?", type: "slider", active: true, sectors: ["avm", "ofis", "otel", "egitim"], showIf: SEC("isg"),
    opts: [{ v: "0", l: "Düşük" }, { v: "1", l: "Orta" }, { v: "2", l: "Yüksek" }] },
  { id: "isg", text: "Mevcut İSG hizmetiniz bulunuyor mu?", type: "choice", active: true, sectors: [], showIf: SEC("guvenlik"),
    opts: [{ v: "var", l: "Evet, hizmet alıyoruz" }, { v: "yok", l: "Hayır" }, { v: "emin", l: "Emin değilim" }] },
  { id: "taseron", text: "Alt işveren veya taşeronla çalışıyor musunuz?", type: "choice", active: true, sectors: [], showIf: SEC("guvenlik"),
    opts: [{ v: "evet", l: "Evet" }, { v: "hayir", l: "Hayır" }] },
  { id: "egitimler", text: "Çalışanlarınıza hangi eğitimleri veriyorsunuz?", type: "multi", active: true, sectors: [], showIf: SEC("guvenlik"),
    help: "Birden fazla seçebilirsiniz.",
    opts: [{ v: "temel", l: "Temel İSG" }, { v: "yangin", l: "Yangın" }, { v: "ilkyardim", l: "İlk yardım" }, { v: "ise-ozel", l: "İşe özel eğitimler" }, { v: "yok", l: "Düzenli eğitim yok" }] },
  { id: "problem", text: "İşletmenizde çözmek istediğiniz en önemli problem nedir?", type: "multi", active: true, sectors: [], showIf: [],
    help: "Size en yakın olanları seçin.",
    opts: [{ v: "hirsizlik", l: "Hırsızlık ve izinsiz giriş" }, { v: "arac", l: "Kontrolsüz araç girişi" }, { v: "yangin", l: "Yangın riski" }, { v: "kaza", l: "İş kazaları" }, { v: "yalniz", l: "Yalnız çalışan personelin güvenliği" }, { v: "egitim", l: "Eğitim eksikliği" }, { v: "maliyet", l: "Güvenlik maliyeti" }] },
];

let rn = 0;
const r = (item: string, tier: Tier, why: string, ...when: [string, Cond["op"], string][]): Rule =>
  ({ id: "k" + ++rn, item, tier, why, active: true, when: when.map(([q, op, v]) => ({ q, op, v })) });

const RULES: Rule[] = [
  r("mik", "temel", "Sahanız büyük ve elektrik ya da internet altyapısı eksik. MİK altyapı gerektirmeden geniş alanı izler ve Alarm İzleme Merkezi'ne bağlı çalışır.", ["altyapi", "in", "kismi,yok"], ["buyukluk", "gte", "2"]),
  r("mik", "onerilen", "Sahanız yerleşim yerlerinden uzakta. MİK güneş paneli ve aküyle çalışır, termal ve PTZ kameralarla geniş alanı izler.", ["uzak", "eq", "evet"], ["buyukluk", "gte", "1"]),
  r("mas", "temel", "Küçük veya orta ölçekli sahanızda altyapı eksik. MAS güneş paneli ve pille şebekeden bağımsız çalışır; izinsiz girişi algılar ve fotoğrafla doğrular.", ["altyapi", "in", "kismi,yok"], ["buyukluk", "lte", "1"]),
  r("mas", "onerilen", "Şantiyelerde risk noktası zamanla değişir. MAS risk noktası değiştikçe taşınır ve dakikalar içinde yeniden devreye alınır.", ["sektor", "eq", "santiye"]),
  r("mas", "ilave", "Sahada sürekli güvenlik personeliniz yok. Katalogda MAS, sabit güvenlik personeline alternatif veya destek olarak tanımlanır.", ["personel", "in", "yok,gunduz"], ["uzak", "eq", "evet"]),
  r("mia", "onerilen", "Sahanız büyük ve altyapı tam değil. MİA saha içinde yer değiştirebilir ve altyapıdan bağımsız çalışır.", ["buyukluk", "gte", "2"], ["altyapi", "in", "kismi,yok"]),
  r("mia", "ilave", "Şantiye ilerledikçe korunacak nokta değişir. MİA güvenlik noktasını farklı alanlara taşır.", ["sektor", "eq", "santiye"], ["buyukluk", "gte", "1"]),
  r("mid", "onerilen", "Küçük veya orta ölçekli sahanızda kamera sistemi eksik. MİD 3,5–5 m teleskopik direğiyle hızlı kurulur.", ["buyukluk", "lte", "1"], ["altyapi", "eq", "tam"], ["kamera", "in", "yok,kismi"]),
  r("kamera", "temel", "Kamera sisteminizin olmadığını belirttiniz. Yapay zekâ destekli kameralar insan ve araç algılar, alan ihlalini bildirir; kamera tipi ve konumları keşifte belirlenir.", ["kamera", "eq", "yok"]),
  r("kamera", "onerilen", "Mevcut kamera sisteminizi yetersiz buluyorsunuz. Eksik noktalar ve analiz ihtiyacı keşifte birlikte belirlenir.", ["kamera", "eq", "kismi"]),
  r("kamera", "onerilen", "Hırsızlık ve izinsiz giriş öncelikli probleminiz. Yapay zekâ destekli analiz alan ihlalini ve şüpheli davranışı algılar.", ["problem", "has", "hirsizlik"], ["kamera", "eq", "var"]),
  r("kamera", "ilave", "İş kazalarını öncelikli problem olarak seçtiniz. Kamera analitiği KKD uygunsuzluklarını tespit edebilir.", ["problem", "has", "kaza"]),
  r("aim", "temel", "Sahada sürekli güvenlik personeli bulunmuyor. Alarm İzleme Merkezi alarm ve görüntüleri 7/24 izler, canlı görüntüyle doğrular ve müdahale sürecini başlatır.", ["personel", "in", "yok,gunduz"]),
  r("aim", "onerilen", "Hırsızlık ve izinsiz giriş öncelikli probleminiz. Alarmların 7/24 izlenip doğrulanması müdahale sürecini merkezden yürütür.", ["problem", "has", "hirsizlik"]),
  r("aim", "ilave", "Tesisiniz gece kapalı. Kapalı saatlerde alarm ve görüntüler merkezden izlenebilir.", ["saat", "in", "vardiya,hayir"]),
  r("gate", "temel", "Araç ve ziyaretçi girişlerinde kontrol olmadığını belirttiniz. Gate Defence kapı, bariyer, interkom ve plaka tanımayı Alarm İzleme Merkezi'ne bağlar.", ["giris", "eq", "kontrolsuz"]),
  r("gate", "onerilen", "Girişler elle kaydediliyor. Gate Defence giriş-çıkışları sistemle yönetir ve kayıtları raporlar; görevli devriyedeyken de giriş kontrol altında kalır.", ["giris", "eq", "manuel"]),
  r("gate", "onerilen", "Kontrolsüz araç girişini öncelikli problem olarak seçtiniz.", ["problem", "has", "arac"], ["giris", "eq", "sistem"]),
  r("access", "onerilen", "Ziyaretçi ve çalışan geçişi yoğun bir tesisiniz var. Access Control kart, mobil ve temassız kimlikle yalnızca yetkili kişilerin geçişine izin verir.", ["sektor", "in", "ofis,egitim,otel,avm"], ["giris", "in", "manuel,kontrolsuz"]),
  r("access", "ilave", "Ziyaretçi yoğunluğunuz yüksek.", ["ziyaretci", "gte", "2"]),
  r("kabin", "onerilen", "Güvenlik personeliniz var. Mobil Güvenlik Kulübesi fiziksel güvenlik ile kamera, plaka tanıma, interkom ve bariyer kontrolünü tek noktada buluşturur.", ["personel", "in", "var,gunduz"], ["sektor", "in", "ges,res,santiye,depo,fabrika,diger"]),
  r("vision", "onerilen", "Güvenlik veya danışma personeliniz var. Desecure Vision ile personel ihtiyaç anında Alarm İzleme Merkezi'ne görüntülü ve sesli bağlanır.", ["personel", "in", "var,gunduz"]),
  r("vision", "onerilen", "Yalnız çalışan personelin güvenliğini öncelikli problem olarak seçtiniz. Panik butonuyla merkez operatörü saniyeler içinde devreye girer.", ["problem", "has", "yalniz"]),
  r("vision", "ilave", "Ziyaretçi kabul eden bir tesisiniz var. Danışma ve resepsiyon noktaları Desecure Vision'ın başlıca kullanım alanlarındandır.", ["ziyaretci", "gte", "1"]),
  r("mgs", "temel", "Güvenlik personeliniz sürekli görevde. MGS devriyeleri planlar, kontrol noktalarını doğrular ve atlanan kontrolleri raporlar.", ["personel", "eq", "var"]),
  r("mgs", "onerilen", "Güvenlik personeliniz var. MGS ile devriye ve olay raporlarını telefonunuzdan anlık görürsünüz.", ["personel", "eq", "gunduz"]),
  r("izci", "onerilen", "Büyük bir sahada güvenlik personeliniz var. MGS İzci devriye rotasını, kontrol noktalarını ve duraklama sürelerini tek ekrandan izlemenizi sağlar.", ["personel", "eq", "var"], ["buyukluk", "gte", "2"]),
  r("izci", "ilave", "MGS ile birlikte mesai, ihbar ve devriye faaliyetlerini tek ekrandan izleyebilirsiniz.", ["personel", "in", "var,gunduz"]),
  r("one", "onerilen", "Yalnız çalışan personelin güvenliğini öncelikli problem olarak seçtiniz. Desecure One panik, düşme ve hareketsizliği algılar ve Alarm İzleme Merkezi'ne bildirir.", ["problem", "has", "yalniz"], ["personel", "in", "var,gunduz"]),
  r("one", "ilave", "24 saat faaliyet gösteren tesisinizde gece görev yapan güvenlik görevlisi için kişisel güvenlik cihazı değerlendirilebilir.", ["saat", "eq", "evet"], ["personel", "eq", "var"]),
  r("sensor", "onerilen", "Yangın riskini öncelikli problem olarak seçtiniz. Akıllı sensörler yangın, gaz, sıcaklık ve su baskını gibi riskleri sürekli izler.", ["problem", "has", "yangin"]),
  r("sensor", "ilave", "Enerji tesislerinde kritik parametrelerin sensörlerle merkezî izlenmesi katalogda öne çıkan kullanım alanıdır.", ["sektor", "in", "ges,res"]),
  r("lidar", "ilave", "Çok büyük bir sahada izinsiz giriş riskiniz var. LiDAR ve radar aydınlatmadan bağımsız, geniş alanda insan ve araç algılar.", ["buyukluk", "gte", "3"], ["problem", "has", "hirsizlik"]),
  r("bulut", "onerilen", "Birden fazla lokasyonunuz var. Bulut tabanlı yönetimle tüm lokasyonların video, giriş kontrol ve alarmlarını tek ekrandan izlersiniz.", ["lokasyon", "in", "birkac,cok"]),
  r("ozel", "onerilen", "Güvenlik personelinizin olmadığını belirttiniz. Sahada personel gerekip gerekmediği keşifte değerlendirilir; hizmeti grubun fiziki güvenlik şirketi Desecure verir.", ["personel", "eq", "yok"]),
  r("ozel", "onerilen", "İşletmeniz 24 saat açık, ancak güvenlik personeliniz yalnızca gündüz görev yapıyor.", ["saat", "eq", "evet"], ["personel", "eq", "gunduz"]),
  r("ozel", "ilave", "Ziyaretçi yoğunluğunuz yüksek. Giriş noktalarında güvenlik personeli değerlendirilebilir.", ["ziyaretci", "gte", "2"]),

  r("uzman", "temel", "Mevcut bir İSG hizmetiniz olmadığını belirttiniz. Kapsamı DEOSGB uzmanı işyerinize göre değerlendirir.", ["isg", "in", "yok,emin"]),
  r("hekim", "temel", "Mevcut bir İSG hizmetiniz olmadığını belirttiniz. Kapsamı DEOSGB uzmanı işyerinize göre değerlendirir.", ["isg", "in", "yok,emin"]),
  r("risk", "temel", "İş kazalarını öncelikli problem olarak seçtiniz. Risk değerlendirmesi tehlikeleri belirler, önceliklendirir ve her aksiyona sorumlu ile termin atar.", ["problem", "has", "kaza"]),
  r("risk", "onerilen", "Sahanıza özel bir risk değerlendirmesi diğer İSG adımlarına temel oluşturur.", ["isg", "in", "var,yok,emin"]),
  r("acil", "onerilen", "Yangın riskini öncelikli problem olarak seçtiniz. Acil durum planı tatbikatla sahada test edilir.", ["problem", "has", "yangin"]),
  r("acil", "ilave", "İşletmeniz 24 saat faaliyet gösteriyor. Acil durum hazırlığı her vardiyayı kapsayacak şekilde ele alınabilir.", ["saat", "eq", "evet"]),
  r("egitim", "temel", "Çalışanlarınıza düzenli eğitim verilmediğini belirttiniz.", ["egitimler", "has", "yok"]),
  r("egitim", "onerilen", "Eğitim eksikliğini öncelikli problem olarak seçtiniz.", ["problem", "has", "egitim"]),
  r("vr", "onerilen", "Sektörünüzde saha riskleri eğitimin önemli bir parçası. VR eğitimleri yüksekte çalışma, yangın ve enerji izolasyonu gibi senaryoları risk oluşturmadan deneyimletir.", ["sektor", "in", "ges,res,fabrika,santiye,depo"]),
  r("vr", "ilave", "İş kazalarını öncelikli problem olarak seçtiniz. Deneyime dayalı eğitim değerlendirilebilir.", ["problem", "has", "kaza"]),
  r("akademi", "ilave", "Çalışan sayınız yüksek. DEOSGB Akademi dijital eğitimler ve gelişim programları sunar.", ["calisan", "gte", "2"]),
  r("saglik", "onerilen", "Çalışan sayınız yüksek. Mobil sağlık aracıyla taramalar iş yerinde yapılır, iş gücü kaybı azalır.", ["calisan", "gte", "2"]),
  r("saglik", "ilave", "Sahanız yerleşim yerlerinden uzakta. Sağlık taramaları yerinde yapılabilir.", ["uzak", "eq", "evet"]),
  r("ucgoz", "onerilen", "Mevcut bir İSG hizmeti alıyorsunuz. Üçüncü göz denetimi sahayı bağımsız bir bakışla değerlendirir.", ["isg", "eq", "var"]),
  r("davranis", "onerilen", "İSG hizmeti almanıza rağmen iş kazaları öncelikli probleminiz. Davranışsal güvenlik programı sahadaki davranışı ölçer ve geliştirir.", ["isg", "eq", "var"], ["problem", "has", "kaza"]),
  r("davranis", "ilave", "Çalışan sayınız yüksek. Güvenlik kültürü programları birim bazında izlenebilir.", ["calisan", "gte", "2"]),
  r("dijital", "onerilen", "Birden fazla lokasyonunuz var. Dijital İSG yönetimi tüm lokasyonları konsolide raporlarla tek merkezden izlemenizi sağlar.", ["lokasyon", "in", "birkac,cok"]),
  r("taseron", "onerilen", "Alt işveren veya taşeronla çalıştığınızı belirttiniz. DEOSGB evrak, çalışma izni ve saha uyum süreçlerinde rehberlik sağlar.", ["taseron", "eq", "evet"]),
  r("oneosgb", "onerilen", "Yalnız çalışan personelin güvenliğini öncelikli problem olarak seçtiniz. DEOSGB One panik, düşme ve hareketsizlik durumunda konumla birlikte yetkililere bildirim gönderir.", ["problem", "has", "yalniz"]),
  r("oneosgb", "ilave", "Sahanız yerleşim yerlerinden uzakta. Geniş veya izole sahada yalnız görev yapan çalışanlar için değerlendirilebilir.", ["uzak", "eq", "evet"]),
];

const SOURCES: Source[] = [
  { id: "katalog-kayit", title: "Ürün ve hizmet kayıtları (bu panel)", text: "", approved: true, builtin: true },
  { id: "kurallar", title: "Eşleştirme kuralları ve gerekçeleri", text: "", approved: true, builtin: true },
  { id: "katalog-pdf", title: "Ürün katalogları (8 PDF, Aralık 2026)", text: "Desecure Technology genel katalog, MİA-MİK-MAS-MİD-MGK, MAS sunumu, MGS, Desecure Vision, Desecure One ve DEOSGB One, DEOSGB kurumsal tanıtım, DEOSGB VR. İçerikleri ürün ve hizmet kayıtlarına işlendi.", approved: true, builtin: true },
];

export const DEMO_REQS: Req[] = [
  { id: "d1", date: "2026-11-28", company: "Örnek Enerji A.Ş.", person: "—", contact: "—", kind: "Keşif talebi", sector: "ges", items: ["mgs", "kamera", "risk", "vr"], note: "", status: "Yeni", demo: true },
  { id: "d2", date: "2026-11-26", company: "Örnek Lojistik Ltd.", person: "—", contact: "—", kind: "Teklif talebi", sector: "depo", items: ["gate", "kamera", "kabin"], note: "", status: "Görüşülüyor", demo: true },
  { id: "d3", date: "2026-11-21", company: "Örnek Yapı A.Ş.", person: "—", contact: "—", kind: "Keşif talebi", sector: "santiye", items: ["mgs", "mas", "uzman", "hekim", "egitim"], note: "", status: "Keşif planlandı", demo: true },
  { id: "d4", date: "2026-11-18", company: "Örnek Otelcilik A.Ş.", person: "—", contact: "—", kind: "Teklif talebi", sector: "otel", items: ["risk", "acil", "egitim"], note: "", status: "Yeni", demo: true },
];

export const defaultCfg = (): Cfg => JSON.parse(JSON.stringify({
  ver: 2, items: ITEMS, sectors: SECTORS, questions: QUESTIONS, rules: RULES, sources: SOURCES,
  crm: { system: "", endpoint: "", auto: false },
  contact: { dtPhone: "444 76 49", dtMail: "info@desecuretechnology.com", dtWeb: "desecuretechnology.com", osgbPhone: "444 76 89", osgbMail: "bilgi@deosgb.com.tr", osgbWeb: "deosgb.com.tr", dsPhone: "", dsWeb: "desecure.com.tr" },
}));

// Eski kayıtlı ayarlara sonradan eklenen varsayılan kayıtları ekler.
export function migrate(c: Cfg | null): Cfg {
  const d = defaultCfg(); if (!c) return d;
  const contact = { ...d.contact, ...Object.fromEntries(Object.entries(c.contact || {}).filter(([, v]) => v)) } as Cfg["contact"];
  // Sürüm 2: kayıtlar ürün kataloglarına göre yeniden yazıldı; eski ürün, soru ve kural kayıtları yenileriyle değiştirilir.
  if (c.ver !== 2) return { ...d, contact: { ...contact, dtMail: d.contact.dtMail }, crm: c.crm || d.crm, sources: [...d.sources, ...(c.sources || []).filter((x) => !x.builtin)] };
  c.contact = contact;
  return c;
}

// ---------- kural motoru ----------
export type Answers = Record<string, any>;
const arr = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

export function test(c: Cond, a: Answers, sector: string): boolean {
  const val = c.q === "sektor" ? sector : a[c.q];
  if (val === undefined || val === null || val === "") return false;
  switch (c.op) {
    case "eq": return String(val) === c.v;
    case "ne": return String(val) !== c.v;
    case "in": return arr(c.v).includes(String(val));
    case "has": return Array.isArray(val) ? arr(c.v).some((x) => val.includes(x)) : String(val) === c.v;
    case "gte": return Number(val) >= Number(c.v);
    case "lte": return Number(val) <= Number(c.v);
  }
}
// showIf: yanıtlanmamış koşul soruyu gizlemez ("ne" için)
const showOk = (c: Cond, a: Answers, sector: string) =>
  (c.op === "ne" && (a[c.q] === undefined)) ? true : test(c, a, sector);

export function visibleQuestions(cfg: Cfg, a: Answers, sector: string): Question[] {
  return cfg.questions.filter((q) => q.active && (!q.sectors.length || q.sectors.includes(sector)) && q.showIf.every((c) => showOk(c, a, sector)));
}
export function steps(cfg: Cfg, a: Answers, sector: string): Question[][] {
  const out: Question[][] = []; let cur: Question[] = [];
  for (const q of visibleQuestions(cfg, a, sector)) {
    if (q.solo) { if (cur.length) out.push(cur); out.push([q]); cur = []; continue; }
    cur.push(q); if (cur.length === 2) { out.push(cur); cur = []; }
  }
  if (cur.length) out.push(cur);
  return out;
}

export interface Rec { item: Item; tier: Tier; why: string[] }
const ORDER: Tier[] = ["temel", "onerilen", "ilave"];
export function recommend(cfg: Cfg, a: Answers, sector: string): Rec[] {
  const ilgi = a.ilgi;
  const map = new Map<string, Rec>();
  for (const rule of cfg.rules) {
    if (!rule.active || !rule.when.every((c) => test(c, a, sector))) continue;
    const item = cfg.items.find((i) => i.id === rule.item && i.active);
    if (!item) continue;
    if (ilgi === "guvenlik" && item.co === "osgb") continue;
    if (ilgi === "isg" && item.co !== "osgb") continue;
    if (item.sectors.length && !item.sectors.includes(sector)) continue;
    const ex = map.get(item.id);
    if (!ex) map.set(item.id, { item, tier: rule.tier, why: [rule.why] });
    else {
      if (ORDER.indexOf(rule.tier) < ORDER.indexOf(ex.tier)) { ex.tier = rule.tier; ex.why.unshift(rule.why); }
      else if (ex.why.length < 2) ex.why.push(rule.why);
    }
  }
  return [...map.values()].sort((x, y) => ORDER.indexOf(x.tier) - ORDER.indexOf(y.tier) || (x.item.co < y.item.co ? -1 : x.item.co > y.item.co ? 1 : 0));
}

export function answerLabel(q: Question, v: any): string {
  if (v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length)) return "";
  if (q.type === "text") return String(v);
  const l = (x: any) => q.opts.find((o) => o.v === String(x))?.l ?? String(x);
  return Array.isArray(v) ? v.map(l).join(", ") : l(v);
}

// Serbest metinden sektör ve ihtiyaç çıkarımı — anahtar kelime eşleştirmesi (yapay zekâ değildir).
const KW: [RegExp, (o: any) => void][] = [
  [/güneş|ges\b|panel|solar/i, (o) => (o.sector = "ges")],
  [/rüzg[aâ]r|res\b|türbin/i, (o) => (o.sector = "res")],
  [/fabrika|üretim|imalat/i, (o) => (o.sector = "fabrika")],
  [/depo|lojistik|antrepo/i, (o) => (o.sector = "depo")],
  [/inşaat|şantiye/i, (o) => (o.sector = "santiye")],
  [/avm|alışveriş/i, (o) => (o.sector = "avm")],
  [/ofis|plaza|iş merkezi/i, (o) => (o.sector = "ofis")],
  [/otel|turizm|tatil köyü/i, (o) => (o.sector = "otel")],
  [/okul|kolej|üniversite|kampüs|eğitim kurumu/i, (o) => (o.sector = "egitim")],
  [/hırsız|çalın|izinsiz|kablo/i, (o) => o.problem.add("hirsizlik")],
  [/araç giriş|kamyon|tır\b|plaka/i, (o) => o.problem.add("arac")],
  [/yangın/i, (o) => o.problem.add("yangin")],
  [/iş kazası|kaza/i, (o) => o.problem.add("kaza")],
  [/eğitim ver|eğitim eksik|eğitimsiz/i, (o) => o.problem.add("egitim")],
  [/maliyet|pahalı|bütçe/i, (o) => o.problem.add("maliyet")],
  [/yalnız çalış|tek başına|tek personel/i, (o) => o.problem.add("yalniz")],
  [/şube|lokasyon|birden fazla tesis/i, (o) => (o.a.lokasyon = "birkac")],
  [/taşeron|alt işveren/i, (o) => (o.a.taseron = "evet")],
  [/kamera(mız)? yok|kamera sistemi yok/i, (o) => (o.a.kamera = "yok")],
  [/elektri(k|ği) yok|internet yok|altyapı yok/i, (o) => (o.a.altyapi = "yok")],
  [/güvenlik görevlisi yok|bekçi yok|personel(imiz)? yok/i, (o) => (o.a.personel = "yok")],
  [/7\/24|24 saat/i, (o) => (o.a.saat = "evet")],
  [/isg|iş güvenliği|işyeri hekimi|risk değerlendirme|osgb/i, (o) => (o.isg = true)],
  [/güvenlik|kamera|hırsız|alarm|bekçi|giriş kontrol/i, (o) => (o.sec = true)],
];
export function parseNeed(text: string): { sector?: string; answers: Answers; found: string[] } {
  const o: any = { problem: new Set<string>(), a: {} };
  const low = text.toLocaleLowerCase("tr");
  for (const [re, fn] of KW) if (re.test(low)) fn(o);
  const answers: Answers = { ...o.a };
  if (o.problem.size) answers.problem = [...o.problem];
  if (o.isg && o.sec) answers.ilgi = "ikisi"; else if (o.isg) answers.ilgi = "isg"; else if (o.sec) answers.ilgi = "guvenlik";
  const found: string[] = [];
  if (o.sector) found.push("Sektör");
  if (answers.ilgi) found.push("İlgi alanı");
  if (answers.problem) found.push("Öncelikli problemler");
  for (const k of ["kamera", "altyapi", "personel", "saat"]) if (answers[k]) found.push(({ kamera: "Kamera durumu", altyapi: "Altyapı", personel: "Güvenlik personeli", saat: "Çalışma saatleri" } as any)[k]);
  return { sector: o.sector, answers, found };
}

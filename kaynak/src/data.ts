// Solution Advisor — veri modeli ve varsayılan (demo) içerik.
// Buradaki her şey yönetim panelinden düzenlenebilir; kod değişikliği gerekmez.

export type Co = "dt" | "ds" | "osgb";
export type Tier = "temel" | "onerilen" | "ilave";
export type Cond = { q: string; op: "eq" | "ne" | "in" | "has" | "gte" | "lte"; v: string };

export interface Item {
  id: string; co: Co; name: string; short: string;
  desc: string; src: "site" | "bekleniyor" | "genel";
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
  it({ id: "mgs", co: "dt", name: "MGS", short: "Mobil Güvenlik Sistemi", marker: "mgs", src: "site",
    desc: "Mobil Güvenlik Sistemi. Şirket web sitesinde mobil güvenlik sistemleri, sabit altyapısı bulunmayan sahalar için tasarlanan çözüm ailesi olarak tanıtılıyor.",
    related: ["izci", "mia", "mas"], alts: ["izci", "mia"] }),
  it({ id: "izci", co: "dt", name: "MGS İzci", short: "MGS ailesi", marker: "izci",
    desc: "", related: ["mgs"], alts: ["mgs", "mas"] }),
  it({ id: "mia", co: "dt", name: "MIA", short: "Mobil İzleme Aracı", marker: "mia", src: "site",
    desc: "Mobil İzleme Aracı. Römork üzerinde taşınır, sahada hızla yer değiştirebilir ve altyapıya bağlı olmadan çalışır.",
    related: ["mgs", "mas"], alts: ["mgs"] }),
  it({ id: "mas", co: "dt", name: "MAS", short: "Mobil Alarm Standı", marker: "mas", src: "site",
    desc: "Mobil Alarm Standı. Elektrik ve internet bağlantısı olmayan sahada çalışır, düzenli raporlama yapar.",
    related: ["mgs", "mia"], alts: ["izci"] }),
  it({ id: "vision", co: "dt", name: "Desecure Vision", short: "Canlı iletişim", marker: "vision",
    desc: "Şirket web sitesinde canlı iletişim teknolojileri arasında adı geçiyor. Ayrıntılı açıklama katalogla eklenecek.",
    related: ["kamera"] }),
  it({ id: "gate", co: "dt", name: "Gate Defence", short: "Giriş kontrolü", marker: "gate",
    desc: "Araç ve ziyaretçi girişleri için giriş kontrol çözümü. Web sitesinde Giriş Kontrol Sistemleri başlığı altında yer alıyor; ayrıntılar katalogla eklenecek.",
    related: ["kabin"] }),
  it({ id: "kabin", co: "dt", name: "Mobil Güvenlik Kabini", short: "Taşınabilir güvenlik noktası", marker: "kabin", src: "site",
    desc: "Fiziksel ve elektronik güvenliği tek noktada birleştiren taşınabilir güvenlik birimi. Web sitesinde Mobil Güvenlik Kulübesi (MGK) adıyla geçiyor.",
    related: ["gate", "ozel"] }),
  it({ id: "kamera", co: "dt", name: "Güvenlik kameraları", short: "Video gözetim", marker: "kamera", src: "site",
    desc: "Video gözetim ve akıllı kamera çözümü. Kamera tipi sahanın koşullarına göre keşifte belirlenir. Bu kayıt, modeldeki kamera noktaları için web sitesindeki çözüm sayfasından eklendi.",
    related: ["vision", "mgs", "aim"] }),
  it({ id: "aim", co: "dt", name: "Alarm İzleme Merkezi", short: "7/24 uzaktan izleme", src: "site",
    desc: "Tesislerden gelen alarm, görüntü ve sensör olaylarını 7/24 izleyen, doğrulayan ve müdahale ile raporlama sürecini yürüten merkez (şirket web sitesinden özet).",
    related: ["kamera", "mgs", "ozel"] }),
  it({ id: "ozel", co: "ds", name: "Özel güvenlik hizmeti", short: "Fiziki güvenlik", marker: "devriye", src: "site",
    desc: "Desecure'un özel güvenlik (fiziki güvenlik) hizmeti. Desecure, grup içinde fiziki güvenlik şirketi olarak desecure.com.tr adresinde yer alıyor. Hizmet kapsamı ve personel planı keşifte belirlenir; ayrıntılar katalogla eklenecek.",
    related: ["kabin", "aim", "gate"] }),

  it({ id: "uzman", co: "osgb", name: "İş güvenliği uzmanı hizmeti", short: "Uzman görevlendirmesi", src: "genel",
    desc: "İşyeriniz için iş güvenliği uzmanı görevlendirilmesi. Kapsam ve süreler DEOSGB uzmanı tarafından belirlenir.", related: ["hekim", "risk"] }),
  it({ id: "hekim", co: "osgb", name: "İşyeri hekimi hizmeti", short: "Hekim görevlendirmesi", src: "genel",
    desc: "İşyeriniz için işyeri hekimi görevlendirilmesi. Kapsam ve süreler DEOSGB uzmanı tarafından belirlenir.", related: ["uzman"] }),
  it({ id: "risk", co: "osgb", name: "Risk değerlendirmesi", short: "Sahaya özel risk analizi", marker: "risk", src: "genel",
    desc: "İşyerindeki tehlikelerin sahada incelenmesi ve risklerin değerlendirilmesi.", related: ["acil", "uzman"] }),
  it({ id: "acil", co: "osgb", name: "Acil durum planlaması", short: "Plan ve tatbikat", marker: "acil", src: "genel",
    desc: "Acil durumlar için plan hazırlığı. İçerik ve tatbikat kapsamı DEOSGB uzmanı tarafından belirlenir.", related: ["risk", "egitim"] }),
  it({ id: "egitim", co: "osgb", name: "İş sağlığı ve güvenliği eğitimleri", short: "Çalışan eğitimleri", marker: "egitim", src: "genel",
    desc: "Çalışanlarınıza yönelik iş sağlığı ve güvenliği eğitimleri.", related: ["vr", "akademi"], alts: ["vr"] }),
  it({ id: "vr", co: "osgb", name: "VR destekli İSG eğitimleri", short: "Deneyimle öğrenme", marker: "vr", src: "site",
    desc: "Çalışanların tehlikeli senaryoları sanal ortamda, fiziksel risk almadan deneyimlemesini sağlayan eğitimler (deosgb.com.tr özetinden).",
    related: ["egitim", "akademi"], alts: ["egitim"] }),
  it({ id: "akademi", co: "osgb", name: "DEOSGB Akademi", short: "Eğitim programları", desc: "", related: ["egitim", "vr"] }),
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
  { id: "egitimler", text: "Çalışanlarınıza hangi eğitimleri veriyorsunuz?", type: "multi", active: true, sectors: [], showIf: SEC("guvenlik"),
    help: "Birden fazla seçebilirsiniz.",
    opts: [{ v: "temel", l: "Temel İSG" }, { v: "yangin", l: "Yangın" }, { v: "ilkyardim", l: "İlk yardım" }, { v: "ise-ozel", l: "İşe özel eğitimler" }, { v: "yok", l: "Düzenli eğitim yok" }] },
  { id: "problem", text: "İşletmenizde çözmek istediğiniz en önemli problem nedir?", type: "multi", active: true, sectors: [], showIf: [],
    help: "Size en yakın olanları seçin.",
    opts: [{ v: "hirsizlik", l: "Hırsızlık ve izinsiz giriş" }, { v: "arac", l: "Kontrolsüz araç girişi" }, { v: "yangin", l: "Yangın riski" }, { v: "kaza", l: "İş kazaları" }, { v: "egitim", l: "Eğitim eksikliği" }, { v: "maliyet", l: "Güvenlik maliyeti" }] },
];

let rn = 0;
const r = (item: string, tier: Tier, why: string, ...when: [string, Cond["op"], string][]): Rule =>
  ({ id: "k" + ++rn, item, tier, why, active: true, when: when.map(([q, op, v]) => ({ q, op, v })) });

const RULES: Rule[] = [
  r("mgs", "temel", "Sahanızda elektrik veya internet altyapısının eksik olduğunu belirttiniz. Mobil güvenlik sistemleri sabit altyapısı olmayan sahalar için tasarlanıyor.", ["altyapi", "in", "kismi,yok"]),
  r("mgs", "onerilen", "Sahanız yerleşim yerlerinden uzakta. Altyapıdan bağımsız mobil bir sistem bu tür sahalar için değerlendirilebilir.", ["uzak", "eq", "evet"]),
  r("mgs", "onerilen", "Şantiyeler zamanla değişen sahalardır. Taşınabilir bir sistem saha ilerledikçe yer değiştirebilir.", ["sektor", "eq", "santiye"]),
  r("mia", "onerilen", "Sahanız büyük. Römork tabanlı MIA saha içinde hızla yer değiştirebilir.", ["buyukluk", "gte", "2"], ["altyapi", "ne", "tam"]),
  r("mas", "onerilen", "Altyapısı eksik, küçük veya orta ölçekli bir sahanız var. MAS elektrik ve internet olmadan çalışır.", ["buyukluk", "lte", "1"], ["altyapi", "ne", "tam"]),
  r("izci", "ilave", "MGS ailesinin bir üyesi olarak alternatif olabilir. Farkları ürün kataloğu yüklendiğinde burada açıklanacak.", ["uzak", "eq", "evet"], ["buyukluk", "lte", "1"]),
  r("kamera", "temel", "Kamera sisteminizin olmadığını belirttiniz. Kamera tipi ve konumları keşifte sahanıza göre belirlenir.", ["kamera", "eq", "yok"]),
  r("kamera", "onerilen", "Mevcut kamera sisteminizi yetersiz buluyorsunuz. Keşifte eksik noktalar birlikte belirlenir.", ["kamera", "eq", "kismi"]),
  r("kamera", "onerilen", "Hırsızlık ve izinsiz giriş sizin için öncelikli bir problem.", ["problem", "has", "hirsizlik"], ["kamera", "ne", "yok"]),
  r("gate", "temel", "Araç ve ziyaretçi girişlerinde kontrol olmadığını belirttiniz.", ["giris", "eq", "kontrolsuz"]),
  r("gate", "onerilen", "Girişler elle kaydediliyor. Giriş kontrol çözümü bu süreci sistemle yönetmenizi sağlayabilir.", ["giris", "eq", "manuel"]),
  r("gate", "onerilen", "Kontrolsüz araç girişini öncelikli problem olarak seçtiniz.", ["problem", "has", "arac"], ["giris", "eq", "sistem"]),
  r("gate", "ilave", "Ziyaretçi yoğunluğunuz yüksek.", ["ziyaretci", "gte", "2"], ["giris", "eq", "sistem"]),
  r("kabin", "onerilen", "Güvenlik personeliniz var. Mobil Güvenlik Kabini fiziksel ve elektronik güvenliği tek noktada toplar.", ["personel", "in", "var,gunduz"]),
  r("vision", "ilave", "Sahada sürekli güvenlik personeli bulunmuyor. Desecure Vision canlı iletişim teknolojileri arasında yer alıyor; kapsamı katalogla netleşecek.", ["personel", "in", "yok,gunduz"]),

  r("uzman", "temel", "Mevcut bir İSG hizmetiniz olmadığını belirttiniz. Kapsamı DEOSGB uzmanı işyerinize göre değerlendirir.", ["isg", "in", "yok,emin"]),
  r("hekim", "temel", "Mevcut bir İSG hizmetiniz olmadığını belirttiniz. Kapsamı DEOSGB uzmanı işyerinize göre değerlendirir.", ["isg", "in", "yok,emin"]),
  r("risk", "temel", "İş kazalarını öncelikli problem olarak seçtiniz. Risk değerlendirmesi tehlikeleri sahada inceleyerek başlar.", ["problem", "has", "kaza"]),
  r("risk", "onerilen", "Sahanıza özel bir risk değerlendirmesi diğer İSG adımlarına temel oluşturur.", ["ilgi", "ne", "guvenlik"]),
  r("acil", "onerilen", "Yangın riskini öncelikli problem olarak seçtiniz.", ["problem", "has", "yangin"]),
  r("acil", "ilave", "İşletmeniz 24 saat faaliyet gösteriyor. Acil durum planı her vardiyayı kapsayacak şekilde ele alınabilir.", ["saat", "eq", "evet"]),
  r("egitim", "temel", "Çalışanlarınıza düzenli eğitim verilmediğini belirttiniz.", ["egitimler", "has", "yok"]),
  r("egitim", "onerilen", "Eğitim eksikliğini öncelikli problem olarak seçtiniz.", ["problem", "has", "egitim"]),
  r("vr", "onerilen", "VR eğitimleri saha senaryolarını güvenli ve kontrollü bir ortamda deneyimletir. Seçtiğiniz sektörde saha riskleri eğitimin önemli bir parçasıdır.", ["sektor", "in", "ges,res,fabrika,santiye,depo"]),
  r("vr", "ilave", "İş kazalarını öncelikli problem olarak seçtiniz. Deneyime dayalı eğitim değerlendirilebilir.", ["problem", "has", "kaza"]),
  r("aim", "temel", "Sahada sürekli güvenlik personeli bulunmadığını belirttiniz. Alarm İzleme Merkezi tesisten gelen alarm ve görüntüleri 7/24 izler ve doğrular.", ["personel", "in", "yok,gunduz"]),
  r("aim", "onerilen", "Hırsızlık ve izinsiz giriş sizin için öncelikli bir problem. Alarmların 7/24 izlenip doğrulanması müdahale sürecini merkezden yürütür.", ["problem", "has", "hirsizlik"]),
  r("aim", "ilave", "Tesisiniz gece kapalı. Kapalı saatlerde alarm ve görüntüler merkezden izlenebilir.", ["saat", "in", "vardiya,hayir"], ["ilgi", "ne", "isg"]),
  r("ozel", "onerilen", "Güvenlik personelinizin olmadığını belirttiniz. Sahada personel gerekip gerekmediği keşifte değerlendirilir; hizmeti grubun fiziki güvenlik şirketi Desecure verir.", ["personel", "eq", "yok"]),
  r("ozel", "onerilen", "İşletmeniz 24 saat açık, ancak güvenlik personeliniz yalnızca gündüz görev yapıyor.", ["saat", "eq", "evet"], ["personel", "eq", "gunduz"]),
  r("ozel", "ilave", "Ziyaretçi yoğunluğunuz yüksek. Giriş noktalarında güvenlik personeli değerlendirilebilir.", ["ziyaretci", "gte", "2"]),
  r("akademi", "ilave", "Çalışan sayınız yüksek. DEOSGB Akademi'nin kapsamı katalog yüklendiğinde burada açıklanacak.", ["calisan", "gte", "2"]),
];

const SOURCES: Source[] = [
  { id: "katalog-kayit", title: "Ürün ve hizmet kayıtları (bu panel)", text: "", approved: true, builtin: true },
  { id: "kurallar", title: "Eşleştirme kuralları ve gerekçeleri", text: "", approved: true, builtin: true },
  { id: "katalog-pdf", title: "Ürün katalogları (PDF)", text: "Henüz yüklenmedi.", approved: false, builtin: true },
];

export const DEMO_REQS: Req[] = [
  { id: "d1", date: "2026-11-28", company: "Örnek Enerji A.Ş.", person: "—", contact: "—", kind: "Keşif talebi", sector: "ges", items: ["mgs", "kamera", "risk", "vr"], note: "", status: "Yeni", demo: true },
  { id: "d2", date: "2026-11-26", company: "Örnek Lojistik Ltd.", person: "—", contact: "—", kind: "Teklif talebi", sector: "depo", items: ["gate", "kamera", "kabin"], note: "", status: "Görüşülüyor", demo: true },
  { id: "d3", date: "2026-11-21", company: "Örnek Yapı A.Ş.", person: "—", contact: "—", kind: "Keşif talebi", sector: "santiye", items: ["mgs", "mas", "uzman", "hekim", "egitim"], note: "", status: "Keşif planlandı", demo: true },
  { id: "d4", date: "2026-11-18", company: "Örnek Otelcilik A.Ş.", person: "—", contact: "—", kind: "Teklif talebi", sector: "otel", items: ["risk", "acil", "egitim"], note: "", status: "Yeni", demo: true },
];

export const defaultCfg = (): Cfg => JSON.parse(JSON.stringify({
  items: ITEMS, sectors: SECTORS, questions: QUESTIONS, rules: RULES, sources: SOURCES,
  crm: { system: "", endpoint: "", auto: false },
  contact: { dtPhone: "444 76 49", dtMail: "bilgi@desecuretechnology.com", dtWeb: "desecuretechnology.com", osgbPhone: "444 76 89", osgbMail: "bilgi@deosgb.com.tr", osgbWeb: "deosgb.com.tr", dsPhone: "", dsWeb: "desecure.com.tr" },
}));

// Eski kayıtlı ayarlara sonradan eklenen varsayılan kayıtları ekler.
export function migrate(c: Cfg | null): Cfg {
  const d = defaultCfg(); if (!c) return d;
  for (const i of d.items) if (!c.items.some((x) => x.id === i.id)) c.items.push(i);
  const add = ["aim", "ozel"].filter((id) => !c.rules.some((x) => x.item === id));
  for (const r of d.rules) if (add.includes(r.item)) c.rules.push({ ...r, id: r.id + "m" });
  c.contact = { ...d.contact, ...Object.fromEntries(Object.entries(c.contact || {}).filter(([, v]) => v)) } as Cfg["contact"];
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

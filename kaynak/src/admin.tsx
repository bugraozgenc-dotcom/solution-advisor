import React, { useState } from "react";
import { Cfg, Item, Req, Rule, Question, Cond, CO, Co, TIERS, Tier, DEMO_REQS, Source } from "./data";
import { CoTag, Demo, Sheet } from "./app";
import { api, errText } from "./api";

const MODS: [string, string][] = [
  ["urun", "Ürün ve hizmet yönetimi"], ["sektor", "Sektör yönetimi"], ["soru", "Keşif soruları yönetimi"], ["kural", "Ürün eşleştirme kuralları"],
  ["talep", "Müşteri talepleri"], ["firsat", "Potansiyel satış fırsatları"], ["kaynak", "Yapay zekâ bilgi kaynakları"], ["populer", "En çok talep edilen çözümler"],
  ["capraz", "Çapraz satış fırsatları"], ["crm", "CRM entegrasyon ayarları"],
];
const OPS: [Cond["op"], string][] = [["eq", "eşittir"], ["ne", "eşit değildir"], ["in", "şunlardan biri"], ["has", "şunu içerir"], ["gte", "en az"], ["lte", "en çok"]];
const uid = (p: string) => p + Date.now().toString(36);

function F({ label, value, onChange, area, ph }: { label: string; value: string; onChange: (v: string) => void; area?: boolean; ph?: string }) {
  const id = "f-" + label.replace(/\W+/g, "") + Math.abs(hash(label + (ph || "")));
  return <div className="af"><label htmlFor={id}>{label}</label>{area ? <textarea id={id} rows={2} value={value} placeholder={ph} onChange={(e) => onChange(e.target.value)} /> : <input id={id} value={value} placeholder={ph} onChange={(e) => onChange(e.target.value)} />}</div>;
}
const hash = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; };

export function Login({ setup, down, onDone }: { setup: boolean; down?: boolean; onDone: (j: any) => void }) {
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [p2, setP2] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const submit = (e: any) => {
    e.preventDefault(); if (busy) return;
    if (setup && p !== p2) return setErr("Şifreler aynı değil.");
    setBusy(true); setErr("");
    api(setup ? "setup" : "login", { username: u.trim(), password: p }).then(onDone, (x) => setErr(errText(x))).then(() => setBusy(false));
  };
  return (
    <div className="admin login">
      <span className="brand"><i className="sw dt" /><i className="sw ds" /><i className="sw osgb" /><b>Solution Advisor</b></span>
      <h1 className="h1">{setup ? "Yönetici hesabını oluşturun" : "Yönetim paneli girişi"}</h1>
      {down && <div className="note">Sunucuya ulaşılamadı. api.php dosyasının yüklendiğini ve PHP'nin çalıştığını kontrol edin.</div>}
      {setup && <p className="lead">İlk kurulum: panel için kullanıcı adı ve şifre belirleyin. Şifre en az 10 karakter olmalı.</p>}
      <form className="form" onSubmit={submit}>
        <label htmlFor="l-u">Kullanıcı adı</label><input id="l-u" value={u} onChange={(e) => setU(e.target.value)} autoComplete="username" autoCapitalize="none" />
        <label htmlFor="l-p">Şifre</label><input id="l-p" type="password" value={p} onChange={(e) => setP(e.target.value)} autoComplete={setup ? "new-password" : "current-password"} />
        {setup && <><label htmlFor="l-p2">Şifre (tekrar)</label><input id="l-p2" type="password" value={p2} onChange={(e) => setP2(e.target.value)} autoComplete="new-password" /></>}
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn primary" disabled={busy || !u.trim() || !p}>{busy ? "Bekleyin" : setup ? "Hesabı oluştur" : "Giriş yap"}</button>
        <a className="btn link" href="#">Müşteri arayüzüne dön</a>
      </form>
    </div>
  );
}

function ServerSettings({ ai }: { ai?: boolean }) {
  const [s, setS] = useState<any>(null); const [key, setKey] = useState(""); const [msg, setMsg] = useState("");
  const [pw, setPw] = useState({ old: "", neu: "" });
  React.useEffect(() => { api("settings").then(setS).catch((e) => setMsg(errText(e))); }, []);
  if (!s) return <p className="fine">{msg || "Sunucu ayarları yükleniyor"}</p>;
  const saveS = () => api("settings", { notify: s.notify || "", model: s.model || "", ...(key ? { aiKey: key } : {}) }).then((j) => { setS(j); setKey(""); setMsg("Ayarlar kaydedildi."); }, (e) => setMsg(errText(e)));
  return (<>
    <h3>Sunucu ayarları</h3>
    <div className="a-edit open">
      <F label="Yeni talepler bu e-posta adresine bildirilsin" value={s.notify || ""} onChange={(v) => setS({ ...s, notify: v })} ph="satis@firma.com" />
      <F label="Yapay zekâ modeli" value={s.model || ""} onChange={(v) => setS({ ...s, model: v })} />
      <div className="af"><label htmlFor="s-key">Anthropic API anahtarı {s.hasKey ? "(tanımlı; değiştirmek için yenisini yazın)" : "(tanımlı değil; danışman kural tabanlı çalışır)"}</label><input id="s-key" type="password" value={key} onChange={(e) => setKey(e.target.value)} autoComplete="off" placeholder="sk-ant-" /></div>
      <p className="fine">Anahtar yalnızca sunucuda, data klasöründe saklanır; tarayıcıya geri gönderilmez. {s.hasKey && <button className="btn link danger" onClick={() => api("settings", { notify: s.notify || "", model: s.model || "", aiKey: "-" }).then(setS)}>Anahtarı sil</button>}</p>
      <button className="btn ghost" onClick={saveS}>Sunucu ayarlarını kaydet</button>
    </div>
    <h3>Şifre değiştir</h3>
    <div className="a-edit open">
      <div className="af"><label htmlFor="pw-o">Mevcut şifre</label><input id="pw-o" type="password" value={pw.old} onChange={(e) => setPw({ ...pw, old: e.target.value })} autoComplete="current-password" /></div>
      <div className="af"><label htmlFor="pw-n">Yeni şifre (en az 10 karakter)</label><input id="pw-n" type="password" value={pw.neu} onChange={(e) => setPw({ ...pw, neu: e.target.value })} autoComplete="new-password" /></div>
      <button className="btn ghost" disabled={!pw.old || pw.neu.length < 10} onClick={() => api("password", { old: pw.old, password: pw.neu }).then(() => { setPw({ old: "", neu: "" }); setMsg("Şifre değiştirildi."); }, (e) => setMsg(errText(e)))}>Şifreyi değiştir</button>
    </div>
    {msg && <p className="fine" role="status">{msg}</p>}
  </>);
}

export function Admin({ cfg, setCfg, reqs, demo, reset, server, onStatus, onDelete }: { cfg: Cfg; setCfg: (c: Cfg) => void; reqs: Req[]; demo: Req[]; reset: () => void; server?: { user: string; saving: string; logout: () => void }; onStatus: (id: string, s: string) => void; onDelete: (id: string | null) => void }) {
  const [view, setView] = useState<Req | null>(null);
  const [mod, setMod] = useState("urun");
  const [open, setOpen] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const all: Req[] = [...reqs, ...demo];
  const nameOf = (id: string) => cfg.items.find((i) => i.id === id)?.name || id;
  const secOf = (id: string) => cfg.sectors.find((s) => s.id === id)?.name || "Belirtilmedi";
  const upItem = (id: string, p: Partial<Item>) => setCfg({ ...cfg, items: cfg.items.map((i) => (i.id === id ? { ...i, ...p } : i)) });
  const upQ = (id: string, p: Partial<Question>) => setCfg({ ...cfg, questions: cfg.questions.map((q) => (q.id === id ? { ...q, ...p } : q)) });
  const upRule = (id: string, p: Partial<Rule>) => setCfg({ ...cfg, rules: cfg.rules.map((r) => (r.id === id ? { ...r, ...p } : r)) });
  const upSrc = (id: string, p: Partial<Source>) => setCfg({ ...cfg, sources: cfg.sources.map((s) => (s.id === id ? { ...s, ...p } : s)) });
  const qIds = ["sektor", ...cfg.questions.map((q) => q.id)];
  const qText = (id: string) => (id === "sektor" ? "Sektör" : cfg.questions.find((q) => q.id === id)?.text || id);
  const condText = (c: Cond) => `${qText(c.q)} ${OPS.find((o) => o[0] === c.op)?.[1]} "${c.v}"`;

  const counts = new Map<string, { n: number; real: number }>();
  for (const r of all) for (const id of r.items) { const c = counts.get(id) || { n: 0, real: 0 }; c.n++; if (!r.demo) c.real++; counts.set(id, c); }
  const top = [...counts.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 8);
  const maxN = top[0]?.[1].n || 1;
  const cross = all.map((r) => { const cos = new Set(r.items.map((id) => cfg.items.find((i) => i.id === id)?.co).filter(Boolean)); return cos.size === 1 ? { r, has: [...cos][0] as Co } : null; }).filter(Boolean) as { r: Req; has: Co }[];

  const Toggle = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => <button className={"sw-t" + (on ? " on" : "")} role="switch" aria-checked={on} aria-label={label} onClick={() => set(!on)}><i /></button>;

  return (
    <div className="admin">
      <header className="a-top">
        <div><span className="brand"><i className="sw dt" /><i className="sw ds" /><i className="sw osgb" /><b>Solution Advisor</b></span><h1>Yönetim paneli</h1></div>
        <div className="row">{server && <span className="fine">{server.user}{server.saving ? " · " + server.saving : ""}</span>}{server && <button className="btn ghost" onClick={server.logout}>Çıkış yap</button>}<a className="btn ghost" href="#">Müşteri arayüzüne dön</a></div>
      </header>
      <div className="note">{server ? "Değişiklikler sunucuya kaydedilir ve tüm ziyaretçilerin gördüğü müşteri arayüzüne yansır." : "Prototip: değişiklikler yalnızca bu tarayıcıda saklanır ve müşteri arayüzüne anında yansır. Giriş ve sunucu tarafı kayıt, cPanel sürümünde çalışır."}</div>
      <div className="a-grid">
        <nav className="a-nav" aria-label="Modüller">{MODS.map(([k, l]) => <button key={k} className={mod === k ? "on" : ""} onClick={() => { setMod(k); setOpen(null); }}>{l}</button>)}</nav>
        <section className="a-body">
          <h2>{MODS.find((m) => m[0] === mod)![1]}</h2>

          {mod === "urun" && <>
            <p className="fine">Boş bırakılan alanlar müşteri arayüzünde "Katalog bekleniyor" olarak görünür. Teknik özellikleri ürün kataloglarından girin.</p>
            {(["dt", "ds", "osgb"] as const).map((co) => <div key={co} className="a-group"><h3><CoTag co={co} /></h3>
              {cfg.items.filter((i) => i.co === co).map((i) => (
                <div key={i.id} className="a-row">
                  <div className="a-row-h"><button className="a-exp" aria-expanded={open === i.id} onClick={() => setOpen(open === i.id ? null : i.id)}><b>{i.name || "Adsız"}</b><small>{[i.desc, i.uses, i.solves, i.specs, i.infra].filter((x) => !x).length} alan boş</small></button>
                    <Toggle on={i.active} set={(v) => upItem(i.id, { active: v })} label={i.name + " etkin"} /></div>
                  {open === i.id && <div className="a-edit">
                    <F label="Ad" value={i.name} onChange={(v) => upItem(i.id, { name: v })} /><F label="Kısa tanım" value={i.short} onChange={(v) => upItem(i.id, { short: v })} />
                    <F area label="Ürün açıklaması" value={i.desc} onChange={(v) => upItem(i.id, { desc: v })} /><F area label="Kullanım alanları" value={i.uses} onChange={(v) => upItem(i.id, { uses: v })} />
                    <F area label="Çözdüğü problemler" value={i.solves} onChange={(v) => upItem(i.id, { solves: v })} /><F area label="Teknik özellikler" value={i.specs} onChange={(v) => upItem(i.id, { specs: v })} ph="Katalogdan girilecek" />
                    <F area label="Altyapı gereksinimleri" value={i.infra} onChange={(v) => upItem(i.id, { infra: v })} />
                    <F label="Uygun sektörler (kimlikler, virgülle; boş = tümü)" value={i.sectors.join(", ")} onChange={(v) => upItem(i.id, { sectors: v.split(",").map((x) => x.trim()).filter(Boolean) })} ph={cfg.sectors.map((s) => s.id).join(", ")} />
                    <F label="İlişkili ürünler (kimlikler)" value={i.related.join(", ")} onChange={(v) => upItem(i.id, { related: v.split(",").map((x) => x.trim()).filter(Boolean) })} ph={cfg.items.map((x) => x.id).slice(0, 6).join(", ")} />
                    <F label="Alternatifler (kimlikler)" value={i.alts.join(", ")} onChange={(v) => upItem(i.id, { alts: v.split(",").map((x) => x.trim()).filter(Boolean) })} />
                    <p className="fine">Kimlik: <code>{i.id}</code> · Ürün görseli yükleme, dosya depolama bağlandığında eklenecek. Önerilme gerekçesi eşleştirme kurallarından gelir.</p>
                  </div>}
                </div>))}
              <button className="btn ghost" onClick={() => { const id = uid("u"); setCfg({ ...cfg, items: [...cfg.items, { id, co, name: co === "dt" ? "Yeni ürün" : "Yeni hizmet", short: "", desc: "", src: "bekleniyor", uses: "", solves: "", specs: "", infra: "", sectors: [], related: [], alts: [], active: true }] }); setOpen(id); }}>{co === "dt" ? "Yeni ürün ekle" : "Yeni hizmet ekle"}</button>
            </div>)}
          </>}

          {mod === "sektor" && <>
            {cfg.sectors.map((s) => <div key={s.id} className="a-row"><div className="a-row-h"><div className="a-inline"><input aria-label="Sektör adı" value={s.name} onChange={(e) => setCfg({ ...cfg, sectors: cfg.sectors.map((x) => (x.id === s.id ? { ...x, name: e.target.value } : x)) })} /><small><code>{s.id}</code> · illüstrasyon: {s.scene}</small></div>
              <Toggle on={s.active} set={(v) => setCfg({ ...cfg, sectors: cfg.sectors.map((x) => (x.id === s.id ? { ...x, active: v } : x)) })} label={s.name + " etkin"} /></div></div>)}
            <button className="btn ghost" onClick={() => setCfg({ ...cfg, sectors: [...cfg.sectors, { id: uid("s"), name: "Yeni sektör", scene: "diger", unit: "Tesis alanı", active: true }] })}>Yeni sektör ekle</button>
            <p className="fine">Yeni sektörler, özel illüstrasyonu çizilene kadar genel tesis illüstrasyonunu kullanır.</p>
          </>}

          {mod === "soru" && <>
            {cfg.questions.map((q) => <div key={q.id} className="a-row">
              <div className="a-row-h"><button className="a-exp" aria-expanded={open === q.id} onClick={() => setOpen(open === q.id ? null : q.id)}><b>{q.text}</b><small>{({ choice: "Seçim kartı", multi: "Çoklu seçim", slider: "Kaydırıcı", text: "Serbest metin" } as any)[q.type]} · {q.sectors.length ? q.sectors.join(", ") : "tüm sektörler"}</small></button>
                <Toggle on={q.active} set={(v) => upQ(q.id, { active: v })} label={q.text + " etkin"} /></div>
              {open === q.id && <div className="a-edit">
                <F label="Soru metni" value={q.text} onChange={(v) => upQ(q.id, { text: v })} />
                <div className="af"><label htmlFor={"t-" + q.id}>Tür</label><select id={"t-" + q.id} value={q.type} onChange={(e) => upQ(q.id, { type: e.target.value as any })}><option value="choice">Seçim kartı</option><option value="multi">Çoklu seçim</option><option value="slider">Kaydırıcı</option><option value="text">Serbest metin</option></select></div>
                <F area label="Seçenekler (her satıra: değer | etiket)" value={q.opts.map((o) => o.v + " | " + o.l).join("\n")} onChange={(v) => upQ(q.id, { opts: v.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((p) => p[0]).map((p) => ({ v: p[0], l: p[1] || p[0] })) })} />
                <F label="Sektörler (kimlikler; boş = tümü)" value={q.sectors.join(", ")} onChange={(v) => upQ(q.id, { sectors: v.split(",").map((x) => x.trim()).filter(Boolean) })} />
                <p className="fine">Kimlik: <code>{q.id}</code>. Bu soruyu önerilere bağlamak için eşleştirme kurallarında kullanın.</p>
              </div>}
            </div>)}
            <button className="btn ghost" onClick={() => { const id = uid("q"); setCfg({ ...cfg, questions: [...cfg.questions, { id, text: "Yeni soru", type: "choice", opts: [{ v: "evet", l: "Evet" }, { v: "hayir", l: "Hayır" }], sectors: [], showIf: [], active: true }] }); setOpen(id); }}>Yeni keşif sorusu ekle</button>
          </>}

          {mod === "kural" && <>
            <p className="fine">Bir kuralın tüm koşulları sağlandığında ürün, seçilen kategoride ve yazdığınız gerekçeyle önerilir.</p>
            {cfg.rules.map((r) => <div key={r.id} className="a-row">
              <div className="a-row-h"><button className="a-exp" aria-expanded={open === r.id} onClick={() => setOpen(open === r.id ? null : r.id)}><b>{nameOf(r.item)} <span className="tierc">{TIERS[r.tier]}</span></b><small>{r.when.map(condText).join(" ve ") || "Koşulsuz"}</small></button>
                <Toggle on={r.active} set={(v) => upRule(r.id, { active: v })} label="Kural etkin" /></div>
              {open === r.id && <div className="a-edit">
                {r.when.map((c, ci) => <div key={ci} className="cond">
                  <select aria-label="Soru" value={c.q} onChange={(e) => upRule(r.id, { when: r.when.map((x, j) => (j === ci ? { ...x, q: e.target.value } : x)) })}>{qIds.map((id) => <option key={id} value={id}>{qText(id)}</option>)}</select>
                  <select aria-label="Koşul" value={c.op} onChange={(e) => upRule(r.id, { when: r.when.map((x, j) => (j === ci ? { ...x, op: e.target.value as any } : x)) })}>{OPS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
                  <input aria-label="Değer" value={c.v} onChange={(e) => upRule(r.id, { when: r.when.map((x, j) => (j === ci ? { ...x, v: e.target.value } : x)) })} placeholder={(c.q === "sektor" ? cfg.sectors.map((s) => s.id) : cfg.questions.find((q) => q.id === c.q)?.opts.map((o) => o.v) || []).join(", ")} />
                  <button className="btn link" onClick={() => upRule(r.id, { when: r.when.filter((_, j) => j !== ci) })}>Sil</button>
                </div>)}
                <button className="btn link" onClick={() => upRule(r.id, { when: [...r.when, { q: "sektor", op: "eq", v: "" }] })}>Koşul ekle</button>
                <div className="af"><label htmlFor={"ri-" + r.id}>Önerilecek ürün veya hizmet</label><select id={"ri-" + r.id} value={r.item} onChange={(e) => upRule(r.id, { item: e.target.value })}>{cfg.items.map((i) => <option key={i.id} value={i.id}>{i.name} · {CO[i.co].name}</option>)}</select></div>
                <div className="af"><label htmlFor={"rt-" + r.id}>Kategori</label><select id={"rt-" + r.id} value={r.tier} onChange={(e) => upRule(r.id, { tier: e.target.value as Tier })}>{Object.entries(TIERS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
                <F area label="Önerilme gerekçesi (müşteriye gösterilir)" value={r.why} onChange={(v) => upRule(r.id, { why: v })} />
                <button className="btn link danger" onClick={() => setCfg({ ...cfg, rules: cfg.rules.filter((x) => x.id !== r.id) })}>Kuralı sil</button>
              </div>}
            </div>)}
            <button className="btn ghost" onClick={() => { const id = uid("k"); setCfg({ ...cfg, rules: [...cfg.rules, { id, when: [{ q: "sektor", op: "eq", v: "" }], item: cfg.items[0].id, tier: "onerilen", why: "", active: true }] }); setOpen(id); }}>Yeni kural ekle</button>
          </>}

          {mod === "talep" && <>
            {!reqs.length && <p className="empty">{server ? "Henüz talep yok." : "Bu tarayıcıdan henüz gerçek bir talep iletilmedi. Aşağıdakiler örnek kayıtlardır."}</p>}
            <div className="tbl"><table><thead><tr><th>Tarih</th><th>Firma</th><th>Tür</th><th>Sektör</th><th>Çözümler</th><th>Ad soyad</th><th>E-posta</th><th>Telefon</th><th>Not</th><th>Keşif</th></tr></thead><tbody>
              {all.map((r) => <tr key={r.id}><td>{r.date}</td><td>{r.company} {r.demo && <Demo>Demo</Demo>}</td><td>{r.kind}</td><td>{secOf(r.sector)}</td><td>{r.items.map(nameOf).join(", ")}</td><td>{r.demo ? "—" : r.person || "—"}</td><td>{r.demo ? "—" : r.email || (r.phone ? "—" : r.contact) || "—"}</td><td>{r.demo ? "—" : r.phone || "—"}</td><td>{r.note || "—"}</td><td>{r.demo ? "—" : <button className="btn link" onClick={() => setView(r)}>Ayrıntı</button>}</td></tr>)}
            </tbody></table></div>
            {reqs.length > 0 && !server && <button className="btn link danger" onClick={() => onDelete(null)}>Bu tarayıcıdaki gerçek talepleri sil</button>}
            {view && <Sheet title={view.company} onClose={() => setView(null)} tall>
              <p className="fine">{view.date} · {view.kind} · {secOf(view.sector)}</p>
              <dl className="kv"><div><dt>Ad soyad</dt><dd>{view.person || "—"}</dd></div><div><dt>E-posta</dt><dd>{view.email || view.contact || "—"}</dd></div><div><dt>Telefon</dt><dd>{view.phone || "—"}</dd></div>{view.note && <div><dt>Not</dt><dd>{view.note}</dd></div>}</dl>
              <h3 className="h2">Keşif yanıtları</h3>
              {view.profile?.length ? <dl className="kv">{view.profile.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl> : <p className="empty">Keşif yanıtı kaydedilmemiş.</p>}
              {view.need && <><h3 className="h2">Müşterinin kendi ifadesi</h3><p>{view.need}</p></>}
              <h3 className="h2">Paketteki çözümler</h3>
              {view.items.map((id) => <div className="rl" key={id}><div><b>{nameOf(id)}</b><p>{view.why?.[id] || ""}</p></div></div>)}
              <div className="sheet-f"><button className="btn ghost grow danger" onClick={() => { onDelete(view.id); setView(null); }}>Talebi sil</button></div>
            </Sheet>}
          </>}

          {mod === "firsat" && <>
            <p className="fine">Her talep bir fırsattır. Durumu buradan güncelleyebilirsiniz; tutar ve olasılık alanları CRM bağlandığında oradan gelecek.</p>
            {["Yeni", "Görüşülüyor", "Keşif planlandı", "Teklif verildi"].map((stg) => { const l = all.filter((r) => r.status === stg); return <div key={stg} className="a-group"><h3>{stg} <span className="cnt">{l.length}</span></h3>
              {l.map((r) => <div key={r.id} className="a-row"><div className="a-row-h"><div className="a-inline"><b>{r.company} {r.demo && <Demo>Demo</Demo>}</b><small>{secOf(r.sector)} · {r.items.length} çözüm · {r.kind}</small></div>
                {!r.demo && <select aria-label="Durum" value={r.status} onChange={(e) => onStatus(r.id, e.target.value)}>{["Yeni", "Görüşülüyor", "Keşif planlandı", "Teklif verildi"].map((s) => <option key={s}>{s}</option>)}</select>}</div></div>)}
              {!l.length && <p className="empty">Kayıt yok.</p>}</div>; })}
          </>}

          {mod === "kaynak" && <>
            <p className="fine">Danışman yalnızca onaylı kaynaklardaki bilgilere dayanarak yanıt verir. Onayı kaldırdığınız kaynak yanıtlarda kullanılmaz.</p>
            {cfg.sources.map((s) => <div key={s.id} className="a-row"><div className="a-row-h"><div className="a-inline"><b>{s.title}</b><small>{s.builtin ? (s.id === "katalog-pdf" ? "Henüz yüklenmedi. Dosya yükleme sonraki aşamada eklenecek." : "Panel verisinden otomatik oluşur") : s.text.slice(0, 90)}</small></div>
              {s.id !== "katalog-pdf" && <Toggle on={s.approved} set={(v) => upSrc(s.id, { approved: v })} label={s.title + " onaylı"} />}</div>
              {!s.builtin && <div className="a-edit"><F label="Başlık" value={s.title} onChange={(v) => upSrc(s.id, { title: v })} /><F area label="Onaylı metin" value={s.text} onChange={(v) => upSrc(s.id, { text: v })} /><button className="btn link danger" onClick={() => setCfg({ ...cfg, sources: cfg.sources.filter((x) => x.id !== s.id) })}>Kaynağı sil</button></div>}</div>)}
            <button className="btn ghost" onClick={() => setCfg({ ...cfg, sources: [...cfg.sources, { id: uid("n"), title: "Yeni bilgi notu", text: "", approved: false }] })}>Onaylı bilgi notu ekle</button>
          </>}

          {mod === "populer" && <>
            <p className="fine">Taleplerde yer alan çözümlerin sayısı. <Demo>Demo veri içerir</Demo></p>
            <div className="bars">{top.map(([id, c]) => { const it = cfg.items.find((i) => i.id === id); return <div key={id} className="barrow"><span>{nameOf(id)}</span><div className="track"><i className={it?.co || "dt"} style={{ width: (c.n / maxN) * 100 + "%" }} /></div><b>{c.n}</b><small>{c.real} gerçek</small></div>; })}</div>
          </>}

          {mod === "capraz" && <>
            <p className="fine">Yalnızca bir şirketin çözümlerini içeren talepler. Müşteri ilgilenmediği sürece diğer şirketin hizmetleri sunulmaz; bu liste satış ekibi için bir ipucudur.</p>
            {cross.map(({ r, has }) => <div key={r.id} className="a-row"><div className="a-row-h"><div className="a-inline"><b>{r.company} {r.demo && <Demo>Demo</Demo>}</b><small>{secOf(r.sector)} · Talep: {r.items.map(nameOf).join(", ")}</small></div><span className="xs">Mevcut <CoTag co={has} /> → Fırsat {(["dt", "ds", "osgb"] as Co[]).filter((c) => c !== has).map((c) => <CoTag key={c} co={c} />)}</span></div></div>)}
            {!cross.length && <p className="empty">Çapraz satış fırsatı yok.</p>}
          </>}

          {mod === "crm" && <>
            {server && <ServerSettings />}
            <h3>CRM</h3>
            <p className="status-off"><i />Bağlı değil</p>
            <div className="a-edit open">
              <div className="af"><label htmlFor="crm-s">CRM sistemi</label><select id="crm-s" value={cfg.crm.system} onChange={(e) => setCfg({ ...cfg, crm: { ...cfg.crm, system: e.target.value } })}><option value="">Seçin</option><option>Desecure CRM</option><option>Diğer (webhook)</option></select></div>
              <F label="Sunucu uç noktası (webhook adresi)" value={cfg.crm.endpoint} onChange={(v) => setCfg({ ...cfg, crm: { ...cfg.crm, endpoint: v } })} ph="https://" />
              <div className="a-row-h"><span>Yeni talepleri CRM'e otomatik aktar</span><Toggle on={cfg.crm.auto} set={(v) => setCfg({ ...cfg, crm: { ...cfg.crm, auto: v } })} label="Otomatik aktarım" /></div>
              <p className="fine">Bu ayarlar şimdilik yalnızca kaydedilir; aktarım yapılmaz. API anahtarları tarayıcıda saklanmaz. Anahtar, entegrasyon kurulurken sunucu tarafında tanımlanacak.</p>
            </div>
            <h3>İletişim bilgileri (raporda görünür)</h3>
            <div className="a-edit open">
              <F label="Desecure Technology telefon" value={cfg.contact.dtPhone} onChange={(v) => setCfg({ ...cfg, contact: { ...cfg.contact, dtPhone: v } })} /><F label="Desecure Technology e-posta" value={cfg.contact.dtMail} onChange={(v) => setCfg({ ...cfg, contact: { ...cfg.contact, dtMail: v } })} />
              <F label="Desecure telefon" value={cfg.contact.dsPhone} onChange={(v) => setCfg({ ...cfg, contact: { ...cfg.contact, dsPhone: v } })} ph="Henüz girilmedi" /><F label="Desecure web" value={cfg.contact.dsWeb} onChange={(v) => setCfg({ ...cfg, contact: { ...cfg.contact, dsWeb: v } })} />
              <F label="DEOSGB telefon" value={cfg.contact.osgbPhone} onChange={(v) => setCfg({ ...cfg, contact: { ...cfg.contact, osgbPhone: v } })} ph="Henüz girilmedi" /><F label="DEOSGB e-posta" value={cfg.contact.osgbMail} onChange={(v) => setCfg({ ...cfg, contact: { ...cfg.contact, osgbMail: v } })} ph="Henüz girilmedi" /><F label="DEOSGB web" value={cfg.contact.osgbWeb || ""} onChange={(v) => setCfg({ ...cfg, contact: { ...cfg.contact, osgbWeb: v } })} />
            </div>
            <h3>Varsayılanlara dön</h3>
            {confirmReset ? <div className="a-row-h"><span>Tüm ürün, soru ve kural değişiklikleri silinsin mi?</span><span><button className="btn link danger" onClick={() => { reset(); setConfirmReset(false); }}>Evet, sıfırla</button><button className="btn link" onClick={() => setConfirmReset(false)}>Vazgeç</button></span></div>
              : <button className="btn ghost" onClick={() => setConfirmReset(true)}>Panel verisini sıfırla</button>}
          </>}
        </section>
      </div>
    </div>
  );
}

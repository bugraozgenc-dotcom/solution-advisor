import { FONT_R, FONT_B } from "./fontdata";

export interface ReportData {
  date: string; sector: string;
  profile: [string, string][]; needs: string[];
  dt: { name: string; why: string }[]; ds: { name: string; why: string }[]; osgb: { name: string; why: string }[];
  image?: string; imageRatio?: number;
  next: string[]; contact: string[];
}

// Rapor PDF'i. Türkçe karakterler için Be Vietnam Pro gömülür.
export function buildPdf(d: ReportData): Blob {
  const J = (window as any).jspdf?.jsPDF;
  if (!J) throw new Error("PDF kitaplığı yüklenemedi");
  const doc = new J({ unit: "mm", format: "a4" });
  doc.addFileToVFS("r.ttf", FONT_R); doc.addFont("r.ttf", "BVP", "normal");
  doc.addFileToVFS("b.ttf", FONT_B); doc.addFont("b.ttf", "BVP", "bold");
  const M = 18, W = 210 - M * 2; let y = M;
  const need = (h: number) => { if (y + h > 297 - M) { doc.addPage(); y = M; } };
  const text = (s: string, size: number, bold = false, color = [42, 32, 34], indent = 0, gap = 1.5) => {
    doc.setFont("BVP", bold ? "bold" : "normal"); doc.setFontSize(size); doc.setTextColor(color[0], color[1], color[2]);
    const lines: string[] = doc.splitTextToSize(s, W - indent), lh = size * 0.46;
    for (const ln of lines) { need(lh); doc.text(ln, M + indent, y + lh * 0.8); y += lh; }
    y += gap;
  };
  const h2 = (s: string, col = [122, 17, 40]) => { y += 4; need(12); doc.setFillColor(col[0], col[1], col[2]); doc.rect(M, y, 3, 5, "F"); const k = M; (text as any)(s, 13, true, [42, 32, 34], 6, 2.5); void k; };

  doc.setFillColor(122, 17, 40); doc.rect(M, y, 8, 8, "F"); doc.setFillColor(42, 32, 34); doc.rect(M + 8, y, 8, 8, "F"); doc.setFillColor(242, 183, 5); doc.rect(M + 16, y, 8, 8, "F");
  doc.setFont("BVP", "bold"); doc.setFontSize(10); doc.setTextColor(42, 32, 34); doc.text("Solution Advisor", M + 28, y + 5.6);
  doc.setFont("BVP", "normal"); doc.setTextColor(111, 101, 103); doc.text(d.date, 210 - M, y + 5.6, { align: "right" });
  y += 16;
  text("İşletmenize özel çözüm raporu", 22, true, [42, 32, 34], 0, 1);
  text("Desecure Technology, Desecure ve DEOSGB · Prototip çıktısı. Nihai fiyatlandırma ve teknik teklif uzman onayından geçer.", 9, false, [111, 101, 103], 0, 2);

  h2("İşletme profili");
  text("Sektör: " + d.sector, 10.5);
  for (const [k, v] of d.profile) text(k + "  " + v, 10.5);
  if (!d.profile.length) text("Keşif soruları yanıtlanmadı.", 10.5, false, [111, 101, 103]);

  h2("Belirlenen ihtiyaçlar");
  if (d.needs.length) for (const n of d.needs) text("• " + n, 10.5); else text("Belirtilmedi.", 10.5, false, [111, 101, 103]);

  const list = (title: string, items: { name: string; why: string }[], col: number[]) => {
    h2(title, col);
    if (!items.length) { text("Pakette bu başlıkta çözüm yok.", 10.5, false, [111, 101, 103]); return; }
    for (const it of items) { need(14); text(it.name, 11, true, [42, 32, 34], 0, 0.6); text("Neden öneriyoruz: " + it.why, 10, false, [80, 70, 72], 0, 2.5); }
  };
  list("Önerilen ürünler · Desecure Technology", d.dt, [122, 17, 40]);
  if (d.ds.length) list("Önerilen güvenlik hizmetleri · Desecure", d.ds, [42, 32, 34]);
  list("Önerilen İSG hizmetleri · DEOSGB", d.osgb, [242, 183, 5]);

  if (d.image) {
    const ih = W * (d.imageRatio || 0.88) * 0.8, iw = W * 0.8;
    y += 4; need(ih + 22); h2("Temsili tesis görselleştirmesi");
    doc.addImage(d.image, "PNG", M + (W - iw) / 2, y, iw, ih); y += ih + 2;
    text("Bu görsel kavramsal bir çözüm görselleştirmesidir; gerçek mühendislik yerleşim planı değildir.", 9, false, [111, 101, 103]);
  }
  h2("Sonraki adımlar");
  d.next.forEach((n, i) => text(i + 1 + ". " + n, 10.5));
  h2("İletişim bilgileri");
  for (const c of d.contact) text(c, 10.5);
  return doc.output("blob");
}

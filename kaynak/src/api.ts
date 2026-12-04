// Sunucu (cPanel/PHP) bağlantısı. index.html içinde window.SA_API tanımlıysa etkinleşir;
// Claude artifact sürümünde tanımsızdır ve uygulama yalnızca tarayıcıda çalışır.
export const API: string | null = (window as any).SA_API || null;
let csrf = "";
export async function api(action: string, body?: any): Promise<any> {
  const r = await fetch(API + "?a=" + action, {
    method: body ? "POST" : "GET", credentials: "same-origin",
    headers: body ? { "Content-Type": "application/json", "X-SA-CSRF": csrf } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (j && j.csrf) csrf = j.csrf;
  if (!r.ok) throw Object.assign(new Error(j.error || "hata"), { code: j.error || "hata", status: r.status });
  return j;
}
export const ERR: Record<string, string> = {
  rate_limited: "Çok fazla deneme yapıldı. Lütfen bir süre sonra yeniden deneyin.",
  bad_login: "Kullanıcı adı veya şifre hatalı.",
  locked: "Çok fazla hatalı giriş. 10 dakika sonra yeniden deneyin.",
  weak_password: "Şifre en az 10 karakter olmalı.",
  bad_username: "Kullanıcı adı 3–40 karakter olmalı; harf, rakam, nokta, tire kullanabilirsiniz.",
  invalid: "Bilgiler eksik veya hatalı. Lütfen kontrol edin.",
  auth: "Oturumunuz kapanmış. Lütfen yeniden giriş yapın.",
  storage: "Sunucu veriyi kaydedemedi. data klasörünün yazma iznini kontrol edin.",
};
export const errText = (e: any) => ERR[e?.code] || "Sunucuya ulaşılamadı. Lütfen yeniden deneyin.";

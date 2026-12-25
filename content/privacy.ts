import type { Localized } from "@/lib/i18n";
import { SITE } from "@/lib/site";

/**
 * KVKK privacy notice (Aydınlatma Metni), shown at /legal/privacy.
 * Company, address, email and phone come from lib/site.ts.
 */
const COMPANY = SITE.name;
const ADDRESS = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region}`;
const EMAIL = SITE.email;
const PHONE = SITE.phone;
const HOSTING = "Cloudflare, Inc. (Cloudflare Pages)"; // website hosting
const FORM_PROVIDER = "Web3Forms"; // relays form submissions to our mailbox
const MAIL_PROVIDER = "Google Workspace"; // receives the form messages
const COUNTRIES = { tr: "ABD ve Avrupa Birliği ülkeleri", en: "the United States and European Union countries" }; // where those providers store data
const UPDATED = { tr: "25 Aralık 2026", en: "25 December 2026" };

type L = Localized;

export const PRIVACY = {
  title: { tr: "Kişisel Verilerin Korunması Aydınlatma Metni", en: "Privacy Notice" } as L,
  description: {
    tr: "ZKA Investment web sitesi formları üzerinden toplanan kişisel verilere ilişkin aydınlatma metni.",
    en: "How ZKA Investment handles personal data collected through its website forms.",
  } as L,
  body: {
    tr: [
      { p: `Bu metin, web sitemizi kullanırken bizimle paylaştığınız kişisel verileri nasıl işlediğimizi açıklar. 89/2007 sayılı Kişisel Verilerin Korunması Yasası'nın ("Yasa") 13'üncü maddesi ve Bilgilendirme Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Tüzüğü uyarınca hazırlanmıştır.` },
      { h2: "1. Veri sorumlusu (kontrolör)" },
      { p: `Kişisel verilerinizin veri sorumlusu ${COMPANY}'dir. Adres: ${ADDRESS}. E-posta: ${EMAIL}. Telefon: ${PHONE}.` },
      { h2: "2. Topladığımız veriler ve toplama yöntemi" },
      { p: "İletişim ve başvuru formlarını doldurduğunuzda adınızı, e-posta adresinizi, telefon numaranızı ve mesajınızda yazdığınız bilgileri alırız. Bu veriler, formu göndermenizle elektronik ortamda ve otomatik yöntemle elde edilir." },
      { p: "Siteyi ziyaret ettiğinizde IP adresi, ziyaret zamanı ve tarayıcı bilgisi gibi teknik kayıtlar sunucu tarafından otomatik olarak oluşturulur." },
      { p: "Sağlık durumu, dini inanç veya siyasi görüş gibi hassas verileri istemiyoruz. Lütfen bu bilgileri mesajınıza yazmayın." },
      { h2: "3. İşleme amaçları ve hukuki sebepler" },
      { p: "Sorularınızı yanıtlamak ve teklif hazırlamak: talebiniz üzerine sözleşme öncesinde gerekli adımların atılması (Yasa madde 6(2))." },
      { p: "Başvurunuzu değerlendirmek ve sizinle bu konuda iletişim kurmak: talebiniz üzerine sözleşme öncesinde gerekli adımların atılması (Yasa madde 6(2))." },
      { p: "Sitenin güvenliğini sağlamak, kötüye kullanımı önlemek ve olası bir uyuşmazlıkta haklarımızı korumak: temel hak ve özgürlüklerinize zarar vermeyen yasal çıkarlarımız (Yasa madde 6(5))." },
      { p: "Yetkili makamların hukuka uygun taleplerini karşılamak: yasal yükümlülüğümüzün yerine getirilmesi (Yasa madde 6(1))." },
      { p: "Yazılı onayınız olmadan verilerinizi pazarlama amacıyla kullanmayız ve bu amaçla üçüncü kişilerle paylaşmayız." },
      { h2: "4. Veri vermek zorunlu mu?" },
      { p: "Hayır. Form doldurmak için yasal bir yükümlülüğünüz yoktur. Ancak ad ve iletişim bilgisi vermezseniz talebinizi yanıtlayamayabilir veya başvurunuzu değerlendiremeyebiliriz." },
      { h2: "5. Verilerin aktarıldığı alıcılar" },
      { p: `Web sitesi barındırma sağlayıcımız (${HOSTING}): sitenin çalışması ve teknik kayıtların tutulması için.` },
      { p: `Form iletim hizmeti sağlayıcımız (${FORM_PROVIDER}): iletişim ve başvuru formlarına yazdığınız bilgilerin bize e-posta ile iletilmesi için.` },
      { p: `E-posta hizmeti sağlayıcımız (${MAIL_PROVIDER}): form mesajlarının bize ulaşması ve size yanıt verebilmemiz için.` },
      { p: "Yetkili kamu makamları ve mahkemeler: yalnızca mevzuatın gerektirdiği hâllerde." },
      { h2: "6. Yurt dışına aktarım" },
      { p: `Yukarıdaki hizmet sağlayıcıların sunucuları ${COUNTRIES.tr} konumundadır. Bu nedenle verileriniz Kuzey Kıbrıs dışında da saklanabilir. Bu aktarım, Yasa'nın 11'inci maddesindeki kurallara tabidir.` },
      { h2: "7. Saklama süresi" },
      { p: "İletişim ve teklif talepleri, son yazışmadan itibaren 12 ay saklanır. Talebiniz sözleşmeye dönüşürse ilgili kayıtlar mevzuatın öngördüğü süre boyunca tutulur." },
      { p: "Olumlu sonuçlanmayan başvurular 6 ay, teknik kayıtlar en fazla 90 gün saklanır. Süre dolduğunda veriler silinir." },
      { h2: "8. Haklarınız" },
      { p: "Yasa'nın 14'üncü maddesi uyarınca verilerinizin işlenip işlenmediğini, hangi verilerin hangi amaçla işlendiğini, kaynağını ve alıcılarını öğrenebilirsiniz. Verilerinizin düzeltilmesini, silinmesini veya bloke edilmesini ve bu işlemlerin verilerin iletildiği üçüncü kişilere bildirilmesini isteyebilirsiniz." },
      { p: "Yasa'nın 15'inci maddesi uyarınca, kişisel durumunuza ilişkin meşru nedenlerle verilerinizin işlenmesine her zaman itiraz edebilirsiniz." },
      { p: "6698 sayılı Kişisel Verilerin Korunması Kanunu'nun uygulandığı hâllerde, bu Kanun'un 11'inci maddesindeki haklarınız saklıdır." },
      { h2: "9. Başvuru ve şikâyet" },
      { p: `Taleplerinizi yazılı olarak ${ADDRESS} adresine veya ${EMAIL} adresine iletebilirsiniz. Bilgi, düzeltme ve silme taleplerini en geç 30 gün, itirazları ise 15 iş günü içinde yanıtlarız.` },
      { p: "Süresinde yanıt almazsanız veya yanıtı yeterli bulmazsanız KKTC Kişisel Verileri Koruma Kurulu'na (kvkk.gov.ct.tr) başvurabilirsiniz." },
      { h2: "10. Güncellemeler" },
      { p: `Veri işleme amaçlarımız değişirse bu metni güncelleriz ve verilerinizi yeni amaçla işlemeden önce sizi bilgilendiririz. Son güncelleme: ${UPDATED.tr}.` },
    ],
    en: [
      { p: `This notice explains how we handle the personal data you share with us when you use our website. It is issued under Article 13 of the Northern Cyprus Personal Data Protection Law No. 89/2007 (the "Law") and the regulation on the duty to inform made under it.` },
      { h2: "1. Data controller" },
      { p: `${COMPANY} is the controller of your personal data. Address: ${ADDRESS}. Email: ${EMAIL}. Phone: ${PHONE}.` },
      { h2: "2. What we collect and how" },
      { p: "When you complete a contact or application form, we receive your name, email address, phone number and whatever you write in your message. This data is collected electronically, by automated means, when you submit the form." },
      { p: "When you visit the site, the server automatically creates technical records such as your IP address, time of visit and browser details." },
      { p: "We do not ask for sensitive data such as health, religious belief or political opinion. Please leave it out of your message." },
      { h2: "3. Why we use it and on what legal basis" },
      { p: "To answer your questions and prepare quotes: steps taken at your request before a contract (Article 6(2) of the Law)." },
      { p: "To assess your application and contact you about it: steps taken at your request before a contract (Article 6(2) of the Law)." },
      { p: "To keep the site secure, prevent misuse and protect our rights in a dispute: our lawful interests, where your rights and freedoms do not override them (Article 6(5) of the Law)." },
      { p: "To answer lawful requests from public authorities: compliance with our legal obligations (Article 6(1) of the Law)." },
      { p: "We do not use your data for marketing, or share it with third parties for marketing, without your written consent." },
      { h2: "4. Do you have to provide it?" },
      { p: "No. You have no legal obligation to complete a form. Without your name and contact details, though, we may be unable to reply or assess your application." },
      { h2: "5. Who receives it" },
      { p: `Our website hosting provider (${HOSTING}): to run the site and keep its technical records.` },
      { p: `Our form delivery provider (${FORM_PROVIDER}): to send what you write in our contact and application forms to us by email.` },
      { p: `Our email provider (${MAIL_PROVIDER}): to deliver form messages to us and let us reply to you.` },
      { p: "Public authorities and courts: only where the law requires it." },
      { h2: "6. Transfers abroad" },
      { p: `These providers keep their servers in ${COUNTRIES.en}, so your data may be stored outside Northern Cyprus. Such transfers are subject to Article 11 of the Law.` },
      { h2: "7. How long we keep it" },
      { p: "We keep enquiries and quote requests for 12 months after our last correspondence. If your request leads to a contract, we keep the related records for as long as the law requires." },
      { p: "We keep unsuccessful applications for 6 months and technical records for no more than 90 days. We then delete the data." },
      { h2: "8. Your rights" },
      { p: "Under Article 14 of the Law, you can ask whether we process your data, which data we process and why, where it came from and who receives it. You can ask us to correct, delete or block it, and to tell third parties who received it about those changes." },
      { p: "Under Article 15 of the Law, you can object to the processing at any time on legitimate grounds relating to your situation." },
      { p: "Where Türkiye's Personal Data Protection Law No. 6698 applies, you also keep your rights under Article 11 of that law." },
      { h2: "9. Requests and complaints" },
      { p: `Send your request in writing to ${ADDRESS} or by email to ${EMAIL}. We answer access, correction and deletion requests within 30 days, and objections within 15 working days.` },
      { p: "If we do not reply in time, or you are not satisfied with our reply, you can apply to the TRNC Personal Data Protection Board (kvkk.gov.ct.tr)." },
      { h2: "10. Changes" },
      { p: `If our purposes change, we will update this notice and inform you before using your data for a new purpose. Last updated: ${UPDATED.en}.` },
    ],
  },
};

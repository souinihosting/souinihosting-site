
// SOUINIHOSTING static site build: pages + Markdown articles + sitemap.
import fs from "node:fs";
import path from "node:path";

const SITE = "https://souinihosting-site.pages.dev";
const COPY = {"en": {"brand_tag": "Cloud hosting, VPS and dedicated servers", "home_title": "SOUINIHOSTING | Cloud web hosting, VPS and dedicated servers", "home_h1": "Cloud web hosting for launching or moving a site", "home_lead": "Simple web hosting for anyone launching or moving a site. StarterPlus from $3.92/mo, billed yearly at $47.00: 5 domains, 500 email accounts, multilingual control panel, 1-click installer, 99.9% uptime.", "cta_plan": "See the plan", "cta_order": "Order on souini.online", "features_title": "What every StarterPlus account includes", "features": [["ZFS cloud storage and mail", "Accounts run on ZFS cloud storage, with mail on the same platform."], ["Multilingual control panel", "One panel for files, mail, databases, stats and domains, available in many languages."], ["1-click installer and free themes", "Install apps and start a site in a few steps with the built-in installer and free themes."], ["500 e-mail accounts", "Create up to 500 mailboxes on your hosted domains."], ["20 MySQL databases", "InnoDB databases with PHP 4, 5, 7 or 8 selectable per account."], ["Security and speed tools", "ModSecurity, shared SSL IPs and the platform's web accelerator tools."]], "price_title": "One plan, clear price", "price_note": "Price set by our hosting platform, in US dollars, billed yearly.", "plan_name": "StarterPlus", "plan_price": "$3.92", "plan_period": "/mo", "plan_billing": "Billed yearly at $47.00", "plan_items": ["5 hosted domains", "Unlimited subdomains and parked domains", "500 e-mail accounts", "20 MySQL databases", "Unlimited monthly traffic", "Unlimited NVMe disk space", "15 GB VPN traffic", "99.9% server uptime"], "dc_title": "Where your site lives", "dc_text": "Cloud hosting runs in four data centers: Chicago (US), Coventry (UK), Sofia (Bulgaria) and Sydney (Australia). The plan features and the price are the same in every location.", "dc_items": ["Chicago, US", "Coventry, UK", "Sofia, Bulgaria", "Sydney, Australia"], "who_title": "Who we host", "who_text": "Small shops and online stores, bloggers, freelancers, small agencies, restaurants, clinics, teachers, photographers and anyone with a Facebook page who now needs a real site.", "more_title": "VPS and dedicated servers", "more_text": "When a shared plan is not enough, the same platform offers VPS and dedicated servers with a dedicated IP.", "cta_title": "Ready to order?", "cta_text": "Orders, renewals and the client area are handled on souini.online. Write to us first if you want help choosing a plan.", "plans_title": "Hosting plans", "plans_lead": "Cloud web hosting, VPS and dedicated servers from one platform. Prices are set by the platform, in US dollars.", "shared_title": "Cloud web hosting", "shared_note": "The entry plan. Every feature below is included in the price.", "vps_title": "VPS", "vps_price": "$14.50/mo", "vps_items": ["2 CPU cores", "4096 MB RAM", "80 GB disk space", "OpenVZ virtualization", "Dedicated IP"], "dedi_title": "Dedicated servers", "dedi_price": "$76.00/mo", "dedi_items": ["Xeon E3-1260L V5, 2.10 GHz, 4 cores", "16 GB RAM", "2 x 240 GB SSD", "Dedicated IP"], "full_list": "Full plan list and comparison on souini.online", "domains_title": "Domain names", "domains_text": "Domain registration and transfer are available with every cloud plan. The current price list for extensions is published on souini.online.", "domains_link": "See domain prices", "about_title": "About SOUINIHOSTING", "about_lead": "We sell and support cloud web hosting, VPS and dedicated servers. The servers, the control panel and the support desk come from the hosting platform we work with.", "about_blocks": [["What we do", "We help people and small businesses get a site online: choosing a plan, moving an existing site, setting up mail and keeping the account running."], ["The platform behind it", "Hosting runs on 24-core servers with 64 GB RAM, ZFS cloud storage, ModSecurity and shared SSL IPs, with no overselling."], ["Support", "Support is available 24/7 through the platform's help desk, and by e-mail through our sales address."], ["Where we are", "SOUINIHOSTING is based in Morocco and sells to customers worldwide."]], "contact_title": "Contact us", "contact_lead": "Questions about a plan, a migration or an existing account? Write to us and we will answer.", "contact_email_label": "Sales and general questions", "contact_phone_title": "Sales phone lines", "contact_phone_note": "The lines below are the ones published on souini.online.", "contact_account_title": "Existing accounts", "contact_account_text": "For billing, renewals and account changes, sign in to the client area on souini.online.", "contact_account_link": "Open souini.online", "nav_skip": "Skip to content", "foot_company": "SOUINIHOSTING", "foot_company_text": "Cloud web hosting, VPS and dedicated servers.", "foot_nav": "Pages", "foot_contact": "Contact", "foot_langs": "Language", "foot_legal": "Prices and plan features are set by our hosting platform and shown in US dollars. Orders and billing are handled on souini.online.", "rights": "All rights reserved.", "notfound_title": "Page not found", "notfound_text": "That page does not exist. Use the menu to get back to the site.", "notfound_cta": "Back to home"}, "fr": {"brand_tag": "Hebergement cloud, VPS et serveurs dedies", "home_title": "SOUINIHOSTING | Hebergement cloud, VPS et serveurs dedies", "home_h1": "Hebergement cloud pour lancer ou deplacer un site", "home_lead": "Hebergement web simple pour lancer ou deplacer un site. StarterPlus a partir de 3,92 $/mois, facture 47,00 $ par an : 5 domaines, 500 comptes e-mail, panneau multilingue, installation en 1 clic, 99,9 % de disponibilite.", "cta_plan": "Voir l'offre", "cta_order": "Commander sur souini.online", "features_title": "Ce que comprend chaque compte StarterPlus", "features": [["Stockage et mail sur ZFS", "Les comptes tournent sur du stockage cloud ZFS, avec le mail sur la meme plateforme."], ["Panneau de controle multilingue", "Un seul panneau pour les fichiers, le mail, les bases de donnees, les statistiques et les domaines."], ["Installateur en 1 clic et themes gratuits", "Installez des applications et lancez un site en quelques etapes."], ["500 comptes e-mail", "Creez jusqu'a 500 boites mail sur vos domaines heberges."], ["20 bases MySQL", "Bases InnoDB, avec PHP 4, 5, 7 ou 8 au choix par compte."], ["Securite et vitesse", "ModSecurity, IP SSL partagees et les outils d'acceleration de la plateforme."]], "price_title": "Une offre, un prix clair", "price_note": "Prix fixe par notre plateforme d'hebergement, en dollars US, facture annuellement.", "plan_name": "StarterPlus", "plan_price": "3,92 $", "plan_period": "/mois", "plan_billing": "Facture 47,00 $ par an", "plan_items": ["5 domaines heberges", "Sous-domaines et domaines parques illimites", "500 comptes e-mail", "20 bases MySQL", "Trafic mensuel illimite", "Espace disque NVMe illimite", "15 Go de trafic VPN", "99,9 % de disponibilite"], "dc_title": "Ou se trouve votre site", "dc_text": "L'hebergement cloud tourne dans quatre centres de donnees : Chicago (US), Coventry (UK), Sofia (Bulgarie) et Sydney (Australie). Les fonctions et le prix sont les memes dans chaque centre.", "dc_items": ["Chicago, US", "Coventry, UK", "Sofia, Bulgarie", "Sydney, Australie"], "who_title": "Qui nous hebergeons", "who_text": "Petits commerces et boutiques en ligne, blogueurs, freelances, petites agences, restaurants, cabinets, enseignants, photographes et toute personne qui a une page Facebook et veut maintenant un vrai site.", "more_title": "VPS et serveurs dedies", "more_text": "Quand une offre mutualisee ne suffit plus, la meme plateforme propose des VPS et des serveurs dedies avec IP dediee.", "cta_title": "Pret a commander ?", "cta_text": "Les commandes, les renouvellements et l'espace client sont geres sur souini.online. Ecrivez-nous d'abord si vous voulez de l'aide pour choisir.", "plans_title": "Offres d'hebergement", "plans_lead": "Hebergement cloud, VPS et serveurs dedies sur une seule plateforme. Les prix sont fixes par la plateforme, en dollars US.", "shared_title": "Hebergement cloud", "shared_note": "L'offre d'entree. Toutes les fonctions ci-dessous sont comprises dans le prix.", "vps_title": "VPS", "vps_price": "14,50 $/mois", "vps_items": ["2 coeurs CPU", "4096 Mo de RAM", "80 Go d'espace disque", "Virtualisation OpenVZ", "IP dediee"], "dedi_title": "Serveurs dedies", "dedi_price": "76,00 $/mois", "dedi_items": ["Xeon E3-1260L V5, 2,10 GHz, 4 coeurs", "16 Go de RAM", "2 x 240 Go SSD", "IP dediee"], "full_list": "Liste complete et comparaison sur souini.online", "domains_title": "Noms de domaine", "domains_text": "L'enregistrement et le transfert de domaine sont disponibles avec chaque offre cloud. La liste des prix par extension est publiee sur souini.online.", "domains_link": "Voir les prix des domaines", "about_title": "A propos de SOUINIHOSTING", "about_lead": "Nous vendons et accompagnons l'hebergement cloud, les VPS et les serveurs dedies. Les serveurs, le panneau de controle et le support viennent de la plateforme avec laquelle nous travaillons.", "about_blocks": [["Ce que nous faisons", "Nous aidons les particuliers et les petites entreprises a mettre un site en ligne : choisir une offre, deplacer un site existant, configurer le mail et garder le compte en marche."], ["La plateforme derriere", "L'hebergement tourne sur des serveurs 24 coeurs avec 64 Go de RAM, du stockage cloud ZFS, ModSecurity et des IP SSL partagees, sans survente."], ["Support", "Le support est disponible 24h/24 via le help desk de la plateforme, et par e-mail a notre adresse commerciale."], ["Ou nous sommes", "SOUINIHOSTING est base au Maroc et vend dans le monde entier."]], "contact_title": "Nous contacter", "contact_lead": "Une question sur une offre, une migration ou un compte existant ? Ecrivez-nous.", "contact_email_label": "Commercial et questions generales", "contact_phone_title": "Lignes telephoniques commerciales", "contact_phone_note": "Les numeros ci-dessous sont ceux publies sur souini.online.", "contact_account_title": "Comptes existants", "contact_account_text": "Pour la facturation, les renouvellements et les changements de compte, connectez-vous a l'espace client sur souini.online.", "contact_account_link": "Ouvrir souini.online", "nav_skip": "Aller au contenu", "foot_company": "SOUINIHOSTING", "foot_company_text": "Hebergement cloud, VPS et serveurs dedies.", "foot_nav": "Pages", "foot_contact": "Contact", "foot_langs": "Langue", "foot_legal": "Les prix et les fonctions des offres sont fixes par notre plateforme d'hebergement et affiches en dollars US. Les commandes et la facturation sont gerees sur souini.online.", "rights": "Tous droits reserves.", "notfound_title": "Page introuvable", "notfound_text": "Cette page n'existe pas. Utilisez le menu pour revenir au site.", "notfound_cta": "Retour a l'accueil"}, "ar": {"brand_tag": "استضافة سحابية وخوادم VPS ومخصصة", "home_title": "SOUINIHOSTING | استضافة سحابية وخوادم VPS ومخصصة", "home_h1": "استضافة سحابية لإطلاق موقعك أو نقله", "home_lead": "استضافة ويب بسيطة لكل من يريد إطلاق موقع أو نقله. خطة StarterPlus ابتداءً من 3.92 دولار شهرياً، تُفوتر 47.00 دولاراً سنوياً: 5 نطاقات، 500 حساب بريد، لوحة تحكم متعددة اللغات، تثبيت بنقرة واحدة، ونسبة تشغيل 99.9%.", "cta_plan": "اطلع على الخطة", "cta_order": "اطلب من souini.online", "features_title": "ما يشمله كل حساب StarterPlus", "features": [["تخزين وبريد على ZFS", "الحسابات تعمل على تخزين سحابي ZFS، والبريد على نفس المنصة."], ["لوحة تحكم متعددة اللغات", "لوحة واحدة للملفات والبريد وقواعد البيانات والإحصائيات والنطاقات."], ["مثبّت بنقرة واحدة وقوالب مجانية", "ثبّت التطبيقات وأطلق موقعك في خطوات قليلة."], ["500 حساب بريد", "أنشئ حتى 500 صندوق بريد على نطاقاتك المستضافة."], ["20 قاعدة بيانات MySQL", "قواعد InnoDB، مع اختيار PHP 4 أو 5 أو 7 أو 8 لكل حساب."], ["أدوات حماية وسرعة", "ModSecurity وعناوين SSL مشتركة وأدوات تسريع الموقع."]], "price_title": "خطة واحدة بسعر واضح", "price_note": "السعر تحدده منصة الاستضافة التي نعمل معها، بالدولار الأمريكي، ويُفوتر سنوياً.", "plan_name": "StarterPlus", "plan_price": "3.92 $", "plan_period": "/شهرياً", "plan_billing": "تُفوتر 47.00 دولاراً سنوياً", "plan_items": ["5 نطاقات مستضافة", "نطاقات فرعية ونطاقات موقوفة بلا حدود", "500 حساب بريد إلكتروني", "20 قاعدة بيانات MySQL", "ترافيك شهري بلا حدود", "مساحة تخزين NVMe بلا حدود", "15 غيغابايت ترافيك VPN", "نسبة تشغيل 99.9%"], "dc_title": "أين يُستضاف موقعك", "dc_text": "الاستضافة السحابية تعمل في أربعة مراكز بيانات: شيكاغو (الولايات المتحدة)، كوفنتري (المملكة المتحدة)، صوفيا (بلغاريا) وسيدني (أستراليا). الميزات والسعر نفسهان في كل مركز.", "dc_items": ["شيكاغو، الولايات المتحدة", "كوفنتري، المملكة المتحدة", "صوفيا، بلغاريا", "سيدني، أستراليا"], "who_title": "من نستضيف", "who_text": "المتاجر الصغيرة والمتاجر الإلكترونية، المدونون، المستقلون، الوكالات الصغيرة، المطاعم، العيادات، الأساتذة، المصورون، وكل من لديه صفحة على فيسبوك ويحتاج الآن موقعاً حقيقياً.", "more_title": "خوادم VPS ومخصصة", "more_text": "حين لا تكفي الخطة المشتركة، توفر نفس المنصة خوادم VPS وخوادم مخصصة مع عنوان IP خاص.", "cta_title": "جاهز للطلب؟", "cta_text": "الطلبات والتجديد ومنطقة العميل تُدار على souini.online. راسلنا أولاً إن أردت مساعدة في اختيار الخطة.", "plans_title": "خطط الاستضافة", "plans_lead": "استضافة سحابية وخوادم VPS ومخصصة من منصة واحدة. الأسعار تحددها المنصة بالدولار الأمريكي.", "shared_title": "استضافة سحابية", "shared_note": "الخطة الأولى. كل الميزات أدناه مشمولة في السعر.", "vps_title": "VPS", "vps_price": "14.50 $/شهرياً", "vps_items": ["معالجان (2 cores)", "4096 ميغابايت ذاكرة", "80 غيغابايت مساحة", "افتراضية OpenVZ", "عنوان IP خاص"], "dedi_title": "خوادم مخصصة", "dedi_price": "76.00 $/شهرياً", "dedi_items": ["Xeon E3-1260L V5 بسرعة 2.10 غيغاهرتز، 4 أنوية", "16 غيغابايت ذاكرة", "2 × 240 غيغابايت SSD", "عنوان IP خاص"], "full_list": "قائمة الخطط الكاملة والمقارنة على souini.online", "domains_title": "أسماء النطاقات", "domains_text": "تسجيل النطاقات ونقلها متاح مع كل خطة سحابية. قائمة أسعار الامتدادات منشورة على souini.online.", "domains_link": "اطلع على أسعار النطاقات", "about_title": "عن SOUINIHOSTING", "about_lead": "نبيع وندعم الاستضافة السحابية وخوادم VPS والخوادم المخصصة. الخوادم ولوحة التحكم والدعم تأتي من منصة الاستضافة التي نعمل معها.", "about_blocks": [["ما نقوم به", "نساعد الأفراد والمشاريع الصغيرة على إطلاق موقعهم: اختيار الخطة، نقل موقع قائم، إعداد البريد، ومتابعة الحساب."], ["المنصة وراء الخدمة", "الاستضافة تعمل على خوادم بـ24 نواة و64 غيغابايت ذاكرة، وتخزين سحابي ZFS، وModSecurity، وعناوين SSL مشتركة، وبلا بيع مفرط (no overselling)."], ["الدعم", "الدعم متاح على مدار الساعة عبر مكتب المساعدة في المنصة، وبالبريد الإلكتروني عبر عنوان المبيعات."], ["أين نحن", "SOUINIHOSTING مقرها المغرب وتبيع لعملاء في العالم كله."]], "contact_title": "اتصل بنا", "contact_lead": "سؤال عن خطة أو نقل موقع أو حساب قائم؟ راسلنا وسنجيبك.", "contact_email_label": "المبيعات والأسئلة العامة", "contact_phone_title": "أرقام المبيعات", "contact_phone_note": "الأرقام أدناه هي المنشورة على souini.online.", "contact_account_title": "الحسابات القائمة", "contact_account_text": "للفواتير والتجديد وتغييرات الحساب، سجّل الدخول إلى منطقة العميل على souini.online.", "contact_account_link": "فتح souini.online", "nav_skip": "انتقل إلى المحتوى", "foot_company": "SOUINIHOSTING", "foot_company_text": "استضافة سحابية وخوادم VPS ومخصصة.", "foot_nav": "الصفحات", "foot_contact": "التواصل", "foot_langs": "اللغة", "foot_legal": "الأسعار وميزات الخطط تحددها منصة الاستضافة التي نعمل معها وتُعرض بالدولار الأمريكي. الطلبات والفواتير تُدار على souini.online.", "rights": "جميع الحقوق محفوظة.", "notfound_title": "الصفحة غير موجودة", "notfound_text": "هذه الصفحة غير موجودة. استعمل القائمة للرجوع إلى الموقع.", "notfound_cta": "العودة إلى الرئيسية"}};
const PHONES = [["US (toll free)", "+1-855-211-0932"], ["International", "+1-727-546-4678"], ["UK", "+44-20-3695-1294"], ["AU", "+61-2-8417-2372"]];
const EMAIL = "sales@souini.online";
const ORDER_URL = "https://souini.online/";
const COMPARE_URL = "https://souini.online/linux-cloud-web-hosting-services/compare-prices/";
const VPS_URL = "https://souini.online/vps-web-hosting-services/openvz/";
const DOMAINS_URL = "https://souini.online/get-domains/";
const LANGS = ["en", "fr", "ar"];
const LABEL = { en: "EN", fr: "FR", ar: "AR" };
const NAV = {
  en: [["index", "Home"], ["plans", "Hosting plans"], ["about", "About"], ["contact", "Contact"]],
  fr: [["index", "Accueil"], ["plans", "Offres"], ["about", "A propos"], ["contact", "Contact"]],
  ar: [["index", "الرئيسية"], ["plans", "الخطط"], ["about", "من نحن"], ["contact", "اتصل بنا"]],
};
const ARTICLES_LABEL = { en: "Articles", fr: "Articles", ar: "مقالات" };
const READ_MORE = { en: "Read the article", fr: "Lire l'article", ar: "اقرأ المقال" };
const BLOG_TITLE = { en: "Articles", fr: "Articles", ar: "المقالات" };
const BLOG_LEAD = {
  en: "Notes on hosting, domains, mail and running a small site.",
  fr: "Notes sur l'hebergement, les domaines, le mail et la gestion d'un petit site.",
  ar: "ملاحظات عن الاستضافة والنطاقات والبريد وإدارة موقع صغير.",
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

// Small Markdown subset: headings, paragraphs, lists, quotes, rules, bold, italics, links, code.
function markdown(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let para = [];
  let list = null;
  const flushPara = () => { if (para.length) { out.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; } };
  const flushList = () => { if (list) { out.push("<" + list.tag + ">" + list.items.map((i) => "<li>" + inline(i) + "</li>").join("") + "</" + list.tag + ">"); list = null; } };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { flushPara(); flushList(); continue; }
    let m;
    if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      flushPara(); flushList();
      const level = Math.min(m[1].length + 1, 6);
      out.push("<h" + level + ">" + inline(m[2]) + "</h" + level + ">");
    } else if (/^---+$/.test(line)) {
      flushPara(); flushList(); out.push("<hr>");
    } else if ((m = line.match(/^>\s?(.*)$/))) {
      flushPara(); flushList(); out.push("<blockquote><p>" + inline(m[1]) + "</p></blockquote>");
    } else if ((m = line.match(/^[-*]\s+(.*)$/))) {
      flushPara();
      if (!list) list = { tag: "ul", items: [] };
      list.items.push(m[1]);
    } else if ((m = line.match(/^\d+\.\s+(.*)$/))) {
      flushPara();
      if (!list) list = { tag: "ol", items: [] };
      list.items.push(m[1]);
    } else {
      flushList();
      para.push(line.trim());
    }
  }
  flushPara(); flushList();
  return out.join("\n");
}

function frontMatter(text) {
  const meta = {};
  let body = text;
  if (text.startsWith("---")) {
    const end = text.indexOf("\n---", 3);
    if (end > -1) {
      const head = text.slice(3, end).trim();
      body = text.slice(end + 4).replace(/^\n+/, "");
      for (const line of head.split("\n")) {
        const i = line.indexOf(":");
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
      }
    }
  }
  return { meta, body };
}

function readArticles() {
  const dir = path.join("content", "articles");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
    const { meta, body } = frontMatter(fs.readFileSync(path.join(dir, f), "utf8"));
    const slug = meta.slug || f.replace(/\.md$/, "");
    return {
      slug, lang: meta.lang || "en", title: meta.title || slug,
      description: meta.description || "", date: meta.date || "2026-01-01",
      html: markdown(body),
    };
  }).sort((a, b) => (a.date < b.date ? 1 : -1));
}

const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 22h13a6 6 0 0 0 1.2-11.9A8 8 0 0 0 8.4 12 5 5 0 0 0 9 22z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 17.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 20.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const FAVICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0a2540"/><path d="M10 21h12a5 5 0 0 0 1-9.9A7 7 0 0 0 9.4 12 4.2 4.2 0 0 0 10 21z" fill="none" stroke="#4fc3ff" stroke-width="2" stroke-linejoin="round"/><path d="M12 17h8M12 19.5h5" stroke="#12b5a5" stroke-width="1.8" stroke-linecap="round"/></svg>';

const pagePath = (lang, page) => (page === "index" ? (lang === "en" ? "index.html" : lang + ".html") : (lang === "en" ? page + ".html" : lang + "-" + page + ".html"));

function header(lang, page) {
  const nav = NAV[lang].map(([k, label]) => `<a href="${pagePath(lang, k)}"${k === page ? ' class="active"' : ""}>${label}</a>`).join("");
  const langs = LANGS.map((lg) => `<a href="${pagePath(lg, page)}"${lg === lang ? ' class="active"' : ""}>${LABEL[lg]}</a>`).join("");
  return `<header class="site-head"><div class="wrap head-inner">
  <a class="brand" href="${pagePath(lang, "index")}"><span class="brand-mark">${LOGO}</span><span class="brand-name">SOUINI<span>HOSTING</span></span></a>
  <nav class="main-nav">${nav}<a href="/blog/">${ARTICLES_LABEL[lang]}</a></nav>
  <div class="lang-switch">${langs}</div>
</div></header>`;
}

function footer(lang) {
  const t = COPY[lang];
  const nav = NAV[lang].map(([k, label]) => `<li><a href="${pagePath(lang, k)}">${label}</a></li>`).join("") + `<li><a href="/blog/">${ARTICLES_LABEL[lang]}</a></li>`;
  const langs = LANGS.map((lg) => `<li><a href="${pagePath(lg, "index")}">${LABEL[lg]}</a></li>`).join("");
  return `<footer class="site-foot"><div class="wrap foot-grid">
  <div><div class="brand-name small">SOUINI<span>HOSTING</span></div><p class="muted">${esc(t.foot_company_text)}</p></div>
  <div><h4>${esc(t.foot_nav)}</h4><ul>${nav}</ul></div>
  <div><h4>${esc(t.foot_contact)}</h4><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="${ORDER_URL}" target="_blank" rel="noopener">souini.online</a></li></ul></div>
  <div><h4>${esc(t.foot_langs)}</h4><ul>${langs}</ul></div>
</div><div class="wrap foot-legal"><p>${esc(t.foot_legal)}</p><p>&copy; 2026 SOUINIHOSTING. ${esc(t.rights)}</p></div></footer>`;
}

function shell(lang, page, title, description, body, extraHead = "") {
  const dir = lang === "ar" ? "rtl" : "ltr";
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="7vjmT6gnjMRL1qKNvgzZPh3hfTfeMMsUhv1iPY50VPk" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}/${page === "blog/" ? "blog/" : (page === "index" && lang === "en" ? "" : pagePath(lang, page))}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0a2540">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
${extraHead}</head>
<body>
<a class="skip" href="#main">${esc(COPY[lang].nav_skip)}</a>
${header(lang, page)}
<main id="main">
${body}
</main>
${footer(lang)}
</body>
</html>
`;
}

function planCard(lang) {
  const t = COPY[lang];
  const items = t.plan_items.map((i) => `<li>${esc(i)}</li>`).join("");
  return `<div class="plan-card"><div class="plan-head"><h3>${esc(t.plan_name)}</h3>
  <div class="plan-price"><span class="amount">${esc(t.plan_price)}</span><span class="period">${esc(t.plan_period)}</span></div>
  <p class="plan-billing">${esc(t.plan_billing)}</p></div>
  <ul class="plan-list">${items}</ul>
  <a class="btn btn-solid" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a></div>`;
}

function articleList(lang, items, limit) {
  if (!items.length) return "";
  const rows = items.slice(0, limit || items.length).map((a) => `<article class="card article-card">
    <p class="article-date">${esc(a.date)}</p>
    <h3><a href="/blog/${a.slug}/">${esc(a.title)}</a></h3>
    <p>${esc(a.description)}</p>
    <a class="link" href="/blog/${a.slug}/">${READ_MORE[lang]} &rarr;</a>
  </article>`).join("");
  return `<div class="grid three">${rows}</div>`;
}

function homeBody(lang, articles) {
  const t = COPY[lang];
  const feats = t.features.map(([h, p]) => `<article class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("");
  const dc = t.dc_items.map((d) => `<li>${esc(d)}</li>`).join("");
  const latest = articles.filter((a) => a.lang === lang);
  return `<section class="hero"><div class="wrap hero-inner">
  <div class="hero-copy"><p class="eyebrow">${esc(t.brand_tag)}</p><h1>${esc(t.home_h1)}</h1>
  <p class="lead">${esc(t.home_lead)}</p>
  <div class="hero-actions"><a class="btn btn-solid" href="${pagePath(lang, "plans")}">${esc(t.cta_plan)}</a>
  <a class="btn btn-ghost" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a></div></div>
  ${planCard(lang)}</div></section>
<section class="section"><div class="wrap"><h2>${esc(t.features_title)}</h2><div class="grid three">${feats}</div></div></section>
<section class="section alt"><div class="wrap two-col"><div><h2>${esc(t.dc_title)}</h2><p>${esc(t.dc_text)}</p></div><ul class="dc-list">${dc}</ul></div></section>
<section class="section"><div class="wrap two-col"><div><h2>${esc(t.who_title)}</h2><p>${esc(t.who_text)}</p></div>
<div><h2>${esc(t.more_title)}</h2><p>${esc(t.more_text)}</p><a class="link" href="${pagePath(lang, "plans")}">${esc(t.cta_plan)} &rarr;</a></div></div></section>
${latest.length ? `<section class="section alt"><div class="wrap"><h2>${esc(ARTICLES_LABEL[lang])}</h2>${articleList(lang, latest, 3)}<p style="margin-top:26px"><a class="link" href="/blog/">${esc(BLOG_TITLE[lang])} &rarr;</a></p></div></section>` : ""}
<section class="section cta-band"><div class="wrap cta-inner"><div><h2>${esc(t.cta_title)}</h2><p>${esc(t.cta_text)}</p></div>
<div class="cta-actions"><a class="btn btn-solid" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a>
<a class="btn btn-ghost" href="${pagePath(lang, "contact")}">${esc(t.contact_title)}</a></div></div></section>`;
}

function plansBody(lang) {
  const t = COPY[lang];
  const planItems = t.plan_items.map((i) => `<li>${esc(i)}</li>`).join("");
  const vps = t.vps_items.map((i) => `<li>${esc(i)}</li>`).join("");
  const dedi = t.dedi_items.map((i) => `<li>${esc(i)}</li>`).join("");
  return `<section class="page-head"><div class="wrap"><h1>${esc(t.plans_title)}</h1><p class="lead">${esc(t.plans_lead)}</p></div></section>
<section class="section"><div class="wrap"><h2>${esc(t.shared_title)}</h2><p class="muted">${esc(t.shared_note)}</p>
<div class="plan-wide"><div class="plan-wide-head"><div><h3>${esc(t.plan_name)}</h3><p class="plan-billing">${esc(t.plan_billing)}</p></div>
<div class="plan-price"><span class="amount">${esc(t.plan_price)}</span><span class="period">${esc(t.plan_period)}</span></div></div>
<ul class="plan-list two">${planItems}</ul><p class="fineprint">${esc(t.price_note)}</p>
<div class="row-actions"><a class="btn btn-solid" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a>
<a class="btn btn-ghost" href="${COMPARE_URL}" target="_blank" rel="noopener">${esc(t.full_list)}</a></div></div></div></section>
<section class="section alt"><div class="wrap grid two">
<article class="card tall"><h3>${esc(t.vps_title)}</h3><p class="price-inline">${esc(t.vps_price)}</p><ul class="plan-list">${vps}</ul><a class="link" href="${VPS_URL}" target="_blank" rel="noopener">souini.online &rarr;</a></article>
<article class="card tall"><h3>${esc(t.dedi_title)}</h3><p class="price-inline">${esc(t.dedi_price)}</p><ul class="plan-list">${dedi}</ul><a class="link" href="${ORDER_URL}" target="_blank" rel="noopener">souini.online &rarr;</a></article>
</div></section>
<section class="section"><div class="wrap"><h2>${esc(t.domains_title)}</h2><p>${esc(t.domains_text)}</p>
<a class="link" href="${DOMAINS_URL}" target="_blank" rel="noopener">${esc(t.domains_link)} &rarr;</a></div></section>`;
}

function aboutBody(lang) {
  const t = COPY[lang];
  const blocks = t.about_blocks.map(([h, p]) => `<article class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("");
  return `<section class="page-head"><div class="wrap"><h1>${esc(t.about_title)}</h1><p class="lead">${esc(t.about_lead)}</p></div></section>
<section class="section"><div class="wrap grid two">${blocks}</div></section>
<section class="section alt"><div class="wrap cta-inner"><div><h2>${esc(t.cta_title)}</h2><p>${esc(t.cta_text)}</p></div>
<div class="cta-actions"><a class="btn btn-solid" href="${pagePath(lang, "contact")}">${esc(t.contact_title)}</a>
<a class="btn btn-ghost" href="${pagePath(lang, "plans")}">${esc(t.cta_plan)}</a></div></div></section>`;
}

const FORM_TEXT = {
  en: { name: "Your name", email: "Your e-mail", message: "Your message", send: "Check message", hint: "The form checks your message on our server, then opens your mail app with the text ready to send.", ok: "Checked on our server at", ref: "Reference", mail: "Open mail app" },
  fr: { name: "Votre nom", email: "Votre e-mail", message: "Votre message", send: "Verifier le message", hint: "Le formulaire verifie votre message sur notre serveur, puis ouvre votre application mail avec le texte pret a envoyer.", ok: "Verifie sur notre serveur a", ref: "Reference", mail: "Ouvrir l'application mail" },
  ar: { name: "اسمك", email: "بريدك الإلكتروني", message: "رسالتك", send: "تحقق من الرسالة", hint: "يتحقق النموذج من رسالتك على خادمنا، ثم يفتح تطبيق البريد لديك والنص جاهز للإرسال.", ok: "تم التحقق على خادمنا في", ref: "المرجع", mail: "فتح تطبيق البريد" },
};

function contactBody(lang) {
  const t = COPY[lang];
  const f = FORM_TEXT[lang];
  const phones = PHONES.map(([lbl, num]) => `<li><span class="label">${esc(lbl)}</span><a href="tel:${num.replace(/[^+0-9]/g, "")}">${esc(num)}</a></li>`).join("");
  return `<section class="page-head"><div class="wrap"><h1>${esc(t.contact_title)}</h1><p class="lead">${esc(t.contact_lead)}</p></div></section>
<section class="section"><div class="wrap grid two">
<article class="card tall"><h3>${esc(t.contact_email_label)}</h3><p><a class="big-mail" href="mailto:${EMAIL}">${EMAIL}</a></p></article>
<article class="card tall"><h3>${esc(t.contact_phone_title)}</h3><ul class="phone-list">${phones}</ul><p class="fineprint">${esc(t.contact_phone_note)}</p></article>
</div></section>
<section class="section alt"><div class="wrap"><h2>${esc(t.contact_title)}</h2>
<form class="contact-form" id="contact-form" novalidate>
  <label>${esc(f.name)}<input name="name" type="text" required maxlength="80"></label>
  <label>${esc(f.email)}<input name="email" type="email" required maxlength="120"></label>
  <label>${esc(f.message)}<textarea name="message" rows="6" required maxlength="4000"></textarea></label>
  <button class="btn btn-solid" type="submit">${esc(f.send)}</button>
  <p class="fineprint">${esc(f.hint)}</p>
  <div class="form-result" id="form-result" role="status" aria-live="polite"></div>
</form>
</div></section>
<script>
document.getElementById('contact-form').addEventListener('submit', async function (ev) {
  ev.preventDefault();
  var form = ev.target, out = document.getElementById('form-result');
  var data = { name: form.name.value, email: form.email.value, message: form.message.value };
  out.textContent = '';
  try {
    var res = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
    var json = await res.json();
    if (!res.ok) { out.textContent = json.error || 'Error'; return; }
    var body = data.name + ' <' + data.email + '>\\n\\n' + data.message + '\\n\\nRef: ' + json.reference;
    out.innerHTML = '<p>' + ${JSON.stringify(f.ok)} + ' ' + json.checked_at + ' · ' + ${JSON.stringify(f.ref)} + ' ' + json.reference + '</p>' +
      '<a class="btn btn-ghost" href="mailto:${EMAIL}?subject=' + encodeURIComponent('Website message ' + json.reference) + '&body=' + encodeURIComponent(body) + '">' + ${JSON.stringify(f.mail)} + '</a>';
  } catch (e) { out.textContent = 'Error: ' + e.message; }
});
</script>`;
}

function articlePage(article, all) {
  const t = COPY[article.lang];
  const related = all.filter((a) => a.lang === article.lang && a.slug !== article.slug).slice(0, 3);
  const jsonld = JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.description, datePublished: article.date, author: { "@type": "Organization", name: "SOUINIHOSTING" }, publisher: { "@type": "Organization", name: "SOUINIHOSTING" }, mainEntityOfPage: SITE + "/blog/" + article.slug + "/" });
  const body = `<section class="page-head"><div class="wrap"><p class="article-date">${esc(article.date)}</p><h1>${esc(article.title)}</h1><p class="lead">${esc(article.description)}</p></div></section>
<section class="section"><div class="wrap article-body">${article.html}
<p style="margin-top:34px"><a class="link" href="/blog/">&larr; ${esc(BLOG_TITLE[article.lang])}</a></p></div></section>
${related.length ? `<section class="section alt"><div class="wrap"><h2>${esc(ARTICLES_LABEL[article.lang])}</h2>${articleList(article.lang, related)}</div></section>` : ""}`;
  return `<!doctype html>
<html lang="${article.lang}" dir="${article.lang === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="7vjmT6gnjMRL1qKNvgzZPh3hfTfeMMsUhv1iPY50VPk" />
<title>${esc(article.title)} | SOUINIHOSTING</title>
<meta name="description" content="${esc(article.description)}">
<link rel="canonical" href="${SITE}/blog/${article.slug}/">
<meta property="og:title" content="${esc(article.title)}">
<meta property="og:description" content="${esc(article.description)}">
<meta property="og:type" content="article">
<meta property="article:published_time" content="${esc(article.date)}">
<meta name="theme-color" content="#0a2540">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${jsonld}</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.nav_skip)}</a>
${header(article.lang, "index")}
<main id="main">
${body}
</main>
${footer(article.lang)}
</body>
</html>
`;
}

function blogIndex(articles) {
  const rows = articles.map((a) => `<article class="card article-card"><p class="article-date">${esc(a.date)}</p><h3><a href="/blog/${a.slug}/">${esc(a.title)}</a></h3><p>${esc(a.description)}</p><a class="link" href="/blog/${a.slug}/">Read the article &rarr;</a></article>`).join("");
  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="7vjmT6gnjMRL1qKNvgzZPh3hfTfeMMsUhv1iPY50VPk" />
<title>${BLOG_TITLE.en} | SOUINIHOSTING</title>
<meta name="description" content="${esc(BLOG_LEAD.en)}">
<link rel="canonical" href="${SITE}/blog/">
<meta name="theme-color" content="#0a2540">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<a class="skip" href="#main">${esc(COPY.en.nav_skip)}</a>
${header("en", "index")}
<main id="main">
<section class="page-head"><div class="wrap"><h1>${esc(BLOG_TITLE.en)}</h1><p class="lead">${esc(BLOG_LEAD.en)}</p></div></section>
<section class="section"><div class="wrap"><div class="grid three">${rows || "<p>No articles yet.</p>"}</div></div></section>
</main>
${footer("en")}
</body>
</html>
`;
}

function writeFile(rel, content) {
  const full = path.join("dist", rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

function main() {
  fs.rmSync("dist", { recursive: true, force: true });
  const articles = readArticles();
  const urls = [];
  for (const lang of LANGS) {
    const t = COPY[lang];
    writeFile(pagePath(lang, "index"), shell(lang, "index", t.home_title, t.home_lead, homeBody(lang, articles)));
    writeFile(pagePath(lang, "plans"), shell(lang, "plans", t.plans_title + " | SOUINIHOSTING", t.plans_lead, plansBody(lang)));
    writeFile(pagePath(lang, "about"), shell(lang, "about", t.about_title + " | SOUINIHOSTING", t.about_lead, aboutBody(lang)));
    writeFile(pagePath(lang, "contact"), shell(lang, "contact", t.contact_title + " | SOUINIHOSTING", t.contact_lead, contactBody(lang)));
    for (const p of ["index", "plans", "about", "contact"]) urls.push(p === "index" ? (lang === "en" ? "" : lang + ".html") : pagePath(lang, p));
  }
  writeFile("blog/index.html", blogIndex(articles));
  urls.push("blog/");
  for (const a of articles) {
    writeFile("blog/" + a.slug + "/index.html", articlePage(a, articles));
    urls.push("blog/" + a.slug + "/");
  }
  writeFile("styles.css", fs.readFileSync("styles.css", "utf8"));
  writeFile("favicon.svg", FAVICON);
  writeFile("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "/sitemap.xml\n");
  const today = new Date().toISOString().slice(0, 10);
  writeFile("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => "  <url><loc>" + SITE + "/" + u + "</loc><lastmod>" + today + "</lastmod></url>").join("\n") + "\n</urlset>\n");
  writeFile("404.html", shell("en", "index", "Page not found", "That page does not exist.", `<section class="page-head"><div class="wrap"><h1>Page not found</h1><p class="lead">That page does not exist.</p><p style="margin-top:24px"><a class="btn btn-solid" href="/">Back to home</a></p></div></section>`));
  console.log("built " + urls.length + " pages, " + articles.length + " articles");
}

main();

// SOUINIHOSTING static site build: pages + Markdown articles + sitemap.
import fs from "node:fs";
import path from "node:path";

const SITE = "https://souinihosting-site.pages.dev";
const COPY = {"en": {"brand_tag": "Cloud hosting, VPS and dedicated servers", "home_title": "SOUINIHOSTING | Cloud web hosting, VPS and dedicated servers", "home_h1": "Cloud web hosting for launching or moving a site", "home_lead": "Simple web hosting for anyone launching or moving a site. StarterPlus from $3.92/mo, billed yearly at $47.00: 5 domains, 500 email accounts, multilingual control panel, 1-click installer, 99.9% uptime.", "cta_plan": "See the plan", "cta_order": "Order on souini.online", "features_title": "What every StarterPlus account includes", "features": [["ZFS cloud storage and mail", "Accounts run on ZFS cloud storage, with mail on the same platform."], ["Multilingual control panel", "One panel for files, mail, databases, stats and domains, available in many languages."], ["1-click installer and free themes", "Install apps and start a site in a few steps with the built-in installer and free themes."], ["500 e-mail accounts", "Create up to 500 mailboxes on your hosted domains."], ["20 MySQL databases", "InnoDB databases with PHP 4, 5, 7 or 8 selectable per account."], ["Security and speed tools", "ModSecurity, shared SSL IPs and the platform's web accelerator tools."]], "price_title": "One plan, clear price", "price_note": "Price set by our hosting platform, in US dollars, billed yearly.", "plan_name": "StarterPlus", "plan_price": "$3.92", "plan_period": "/mo", "plan_billing": "Billed yearly at $47.00", "plan_items": ["5 hosted domains", "Unlimited subdomains and parked domains", "500 e-mail accounts", "20 MySQL databases", "Unlimited monthly traffic", "Unlimited NVMe disk space", "15 GB VPN traffic", "99.9% server uptime"], "dc_title": "Where your site lives", "dc_text": "Cloud hosting runs in four data centers: Chicago (US), Coventry (UK), Sofia (Bulgaria) and Sydney (Australia). The plan features and the price are the same in every location.", "dc_items": ["Chicago, US", "Coventry, UK", "Sofia, Bulgaria", "Sydney, Australia"], "who_title": "Who we host", "who_text": "Small shops and online stores, bloggers, freelancers, small agencies, restaurants, clinics, teachers, photographers and anyone with a Facebook page who now needs a real site.", "more_title": "VPS and dedicated servers", "more_text": "When a shared plan is not enough, the same platform offers VPS and dedicated servers with a dedicated IP.", "cta_title": "Ready to order?", "cta_text": "Orders, renewals and the client area are handled on souini.online. Write to us first if you want help choosing a plan.", "plans_title": "Hosting plans", "plans_lead": "Cloud web hosting, VPS and dedicated servers from one platform. Prices are set by the platform, in US dollars.", "shared_title": "Cloud web hosting", "shared_note": "The entry plan. Every feature below is included in the price.", "vps_title": "VPS", "vps_price": "$14.50/mo", "vps_items": ["2 CPU cores", "4096 MB RAM", "80 GB disk space", "OpenVZ virtualization", "Dedicated IP"], "dedi_title": "Dedicated servers", "dedi_price": "$76.00/mo", "dedi_items": ["Xeon E3-1260L V5, 2.10 GHz, 4 cores", "16 GB RAM", "2 x 240 GB SSD", "Dedicated IP"], "full_list": "Full plan list and comparison on souini.online", "domains_title": "Domain names", "domains_text": "Domain registration and transfer are available with every cloud plan. The current price list for extensions is published on souini.online.", "domains_link": "See domain prices", "about_title": "About SOUINIHOSTING", "about_lead": "We sell and support cloud web hosting, VPS and dedicated servers. The servers, the control panel and the support desk come from the hosting platform we work with.", "about_blocks": [["What we do", "We help people and small businesses get a site online: choosing a plan, moving an existing site, setting up mail and keeping the account running."], ["The platform behind it", "Hosting runs on 24-core servers with 64 GB RAM, ZFS cloud storage, ModSecurity and shared SSL IPs, with no overselling."], ["Support", "Support is available 24/7 through the platform's help desk, and by e-mail through our sales address."], ["Where we are", "SOUINIHOSTING is based in Morocco and sells to customers worldwide."]], "contact_title": "Contact us", "contact_lead": "Questions about a plan, a migration or an existing account? Write to us and we will answer.", "contact_email_label": "Sales and general questions", "contact_phone_title": "Sales phone lines", "contact_phone_note": "The lines below are the ones published on souini.online.", "contact_account_title": "Existing accounts", "contact_account_text": "For billing, renewals and account changes, sign in to the client area on souini.online.", "contact_account_link": "Open souini.online", "nav_skip": "Skip to content", "foot_company": "SOUINIHOSTING", "foot_company_text": "Cloud web hosting, VPS and dedicated servers.", "foot_nav": "Pages", "foot_contact": "Contact", "foot_langs": "Language", "foot_legal": "Prices and plan features are set by our hosting platform and shown in US dollars. Orders and billing are handled on souini.online.", "rights": "All rights reserved.", "notfound_title": "Page not found", "notfound_text": "That page does not exist. Use the menu to get back to the site.", "notfound_cta": "Back to home"}, "fr": {"brand_tag": "Hebergement cloud, VPS et serveurs dedies", "home_title": "SOUINIHOSTING | Hebergement cloud, VPS et serveurs dedies", "home_h1": "Hebergement cloud pour lancer ou deplacer un site", "home_lead": "Hebergement web simple pour lancer ou deplacer un site. StarterPlus a partir de 3,92 $/mois, facture 47,00 $ par an : 5 domaines, 500 comptes e-mail, panneau multilingue, installation en 1 clic, 99,9 % de disponibilite.", "cta_plan": "Voir l'offre", "cta_order": "Commander sur souini.online", "features_title": "Ce que comprend chaque compte StarterPlus", "features": [["Stockage et mail sur ZFS", "Les comptes tournent sur du stockage cloud ZFS, avec le mail sur la meme plateforme."], ["Panneau de controle multilingue", "Un seul panneau pour les fichiers, le mail, les bases de donnees, les statistiques et les domaines."], ["Installateur en 1 clic et themes gratuits", "Installez des applications et lancez un site en quelques etapes."], ["500 comptes e-mail", "Creez jusqu'a 500 boites mail sur vos domaines heberges."], ["20 bases MySQL", "Bases InnoDB, avec PHP 4, 5, 7 ou 8 au choix par compte."], ["Securite et vitesse", "ModSecurity, IP SSL partagees et les outils d'acceleration de la plateforme."]], "price_title": "Une offre, un prix clair", "price_note": "Prix fixe par notre plateforme d'hebergement, en dollars US, facture annuellement.", "plan_name": "StarterPlus", "plan_price": "3,92 $", "plan_period": "/mois", "plan_billing": "Facture 47,00 $ par an", "plan_items": ["5 domaines heberges", "Sous-domaines et domaines parques illimites", "500 comptes e-mail", "20 bases MySQL", "Trafic mensuel illimite", "Espace disque NVMe illimite", "15 Go de trafic VPN", "99,9 % de disponibilite"], "dc_title": "Ou se trouve votre site", "dc_text": "L'hebergement cloud tourne dans quatre centres de donnees : Chicago (US), Coventry (UK), Sofia (Bulgarie) et Sydney (Australie). Les fonctions et le prix sont les memes dans chaque centre.", "dc_items": ["Chicago, US", "Coventry, UK", "Sofia, Bulgarie", "Sydney, Australie"], "who_title": "Qui nous hebergeons", "who_text": "Petits commerces et boutiques en ligne, blogueurs, freelances, petites agences, restaurants, cabinets, enseignants, photographes et toute personne qui a une page Facebook et veut maintenant un vrai site.", "more_title": "VPS et serveurs dedies", "more_text": "Quand une offre mutualisee ne suffit plus, la meme plateforme propose des VPS et des serveurs dedies avec IP dediee.", "cta_title": "Pret a commander ?", "cta_text": "Les commandes, les renouvellements et l'espace client sont geres sur souini.online. Ecrivez-nous d'abord si vous voulez de l'aide pour choisir.", "plans_title": "Offres d'hebergement", "plans_lead": "Hebergement cloud, VPS et serveurs dedies sur une seule plateforme. Les prix sont fixes par la plateforme, en dollars US.", "shared_title": "Hebergement cloud", "shared_note": "L'offre d'entree. Toutes les fonctions ci-dessous sont comprises dans le prix.", "vps_title": "VPS", "vps_price": "14,50 $/mois", "vps_items": ["2 coeurs CPU", "4096 Mo de RAM", "80 Go d'espace disque", "Virtualisation OpenVZ", "IP dediee"], "dedi_title": "Serveurs dedies", "dedi_price": "76,00 $/mois", "dedi_items": ["Xeon E3-1260L V5, 2,10 GHz, 4 coeurs", "16 Go de RAM", "2 x 240 Go SSD", "IP dediee"], "full_list": "Liste complete et comparaison sur souini.online", "domains_title": "Noms de domaine", "domains_text": "L'enregistrement et le transfert de domaine sont disponibles avec chaque offre cloud. La liste des prix par extension est publiee sur souini.online.", "domains_link": "Voir les prix des domaines", "about_title": "A propos de SOUINIHOSTING", "about_lead": "Nous vendons et accompagnons l'hebergement cloud, les VPS et les serveurs dedies. Les serveurs, le panneau de controle et le support viennent de la plateforme avec laquelle nous travaillons.", "about_blocks": [["Ce que nous faisons", "Nous aidons les particuliers et les petites entreprises a mettre un site en ligne : choisir une offre, deplacer un site existant, configurer le mail et garder le compte en marche."], ["La plateforme derriere", "L'hebergement tourne sur des serveurs 24 coeurs avec 64 Go de RAM, du stockage cloud ZFS, ModSecurity et des IP SSL partagees, sans survente."], ["Support", "Le support est disponible 24h/24 via le help desk de la plateforme, et par e-mail a notre adresse commerciale."], ["Ou nous sommes", "SOUINIHOSTING est base au Maroc et vend dans le monde entier."]], "contact_title": "Nous contacter", "contact_lead": "Une question sur une offre, une migration ou un compte existant ? Ecrivez-nous.", "contact_email_label": "Commercial et questions generales", "contact_phone_title": "Lignes telephoniques commerciales", "contact_phone_note": "Les numeros ci-dessous sont ceux publies sur souini.online.", "contact_account_title": "Comptes existants", "contact_account_text": "Pour la facturation, les renouvellements et les changements de compte, connectez-vous a l'espace client sur souini.online.", "contact_account_link": "Ouvrir souini.online", "nav_skip": "Aller au contenu", "foot_company": "SOUINIHOSTING", "foot_company_text": "Hebergement cloud, VPS et serveurs dedies.", "foot_nav": "Pages", "foot_contact": "Contact", "foot_langs": "Langue", "foot_legal": "Les prix et les fonctions des offres sont fixes par notre plateforme d'hebergement et affiches en dollars US. Les commandes et la facturation sont gerees sur souini.online.", "rights": "Tous droits reserves.", "notfound_title": "Page introuvable", "notfound_text": "Cette page n'existe pas. Utilisez le menu pour revenir au site.", "notfound_cta": "Retour a l'accueil"}, "ar": {"brand_tag": "استضافة سحابية وخوادم VPS ومخصصة", "home_title": "SOUINIHOSTING | استضافة سحابية وخوادم VPS ومخصصة", "home_h1": "استضافة سحابية لإطلاق موقعك أو نقله", "home_lead": "استضافة ويب بسيطة لكل من يريد إطلاق موقع أو نقله. خطة StarterPlus ابتداءً من 3.92 دولار شهرياً، تُفوتر 47.00 دولاراً سنوياً: 5 نطاقات، 500 حساب بريد، لوحة تحكم متعددة اللغات، تثبيت بنقرة واحدة، ونسبة تشغيل 99.9%.", "cta_plan": "اطلع على الخطة", "cta_order": "اطلب من souini.online", "features_title": "ما يشمله كل حساب StarterPlus", "features": [["تخزين وبريد على ZFS", "الحسابات تعمل على تخزين سحابي ZFS، والبريد على نفس المنصة."], ["لوحة تحكم متعددة اللغات", "لوحة واحدة للملفات والبريد وقواعد البيانات والإحصائيات والنطاقات."], ["مثبّت بنقرة واحدة وقوالب مجانية", "ثبّت التطبيقات وأطلق موقعك في خطوات قليلة."], ["500 حساب بريد", "أنشئ حتى 500 صندوق بريد على نطاقاتك المستضافة."], ["20 قاعدة بيانات MySQL", "قواعد InnoDB، مع اختيار PHP 4 أو 5 أو 7 أو 8 لكل حساب."], ["أدوات حماية وسرعة", "ModSecurity وعناوين SSL مشتركة وأدوات تسريع الموقع."]], "price_title": "خطة واحدة بسعر واضح", "price_note": "السعر تحدده منصة الاستضافة التي نعمل معها، بالدولار الأمريكي، ويُفوتر سنوياً.", "plan_name": "StarterPlus", "plan_price": "3.92 $", "plan_period": "/شهرياً", "plan_billing": "تُفوتر 47.00 دولاراً سنوياً", "plan_items": ["5 نطاقات مستضافة", "نطاقات فرعية ونطاقات موقوفة بلا حدود", "500 حساب بريد إلكتروني", "20 قاعدة بيانات MySQL", "ترافيك شهري بلا حدود", "مساحة تخزين NVMe بلا حدود", "15 غيغابايت ترافيك VPN", "نسبة تشغيل 99.9%"], "dc_title": "أين يُستضاف موقعك", "dc_text": "الاستضافة السحابية تعمل في أربعة مراكز بيانات: شيكاغو (الولايات المتحدة)، كوفنتري (المملكة المتحدة)، صوفيا (بلغاريا) وسيدني (أستراليا). الميزات والسعر نفسهان في كل مركز.", "dc_items": ["شيكاغو، الولايات المتحدة", "كوفنتري، المملكة المتحدة", "صوفيا، بلغاريا", "سيدني، أستراليا"], "who_title": "من نستضيف", "who_text": "المتاجر الصغيرة والمتاجر الإلكترونية، المدونون، المستقلون، الوكالات الصغيرة، المطاعم، العيادات، الأساتذة، المصورون، وكل من لديه صفحة على فيسبوك ويحتاج الآن موقعاً حقيقياً.", "more_title": "خوادم VPS ومخصصة", "more_text": "حين لا تكفي الخطة المشتركة، توفر نفس المنصة خوادم VPS وخوادم مخصصة مع عنوان IP خاص.", "cta_title": "جاهز للطلب؟", "cta_text": "الطلبات والتجديد ومنطقة العميل تُدار على souini.online. راسلنا أولاً إن أردت مساعدة في اختيار الخطة.", "plans_title": "خطط الاستضافة", "plans_lead": "استضافة سحابية وخوادم VPS ومخصصة من منصة واحدة. الأسعار تحددها المنصة بالدولار الأمريكي.", "shared_title": "استضافة سحابية", "shared_note": "الخطة الأولى. كل الميزات أدناه مشمولة في السعر.", "vps_title": "VPS", "vps_price": "14.50 $/شهرياً", "vps_items": ["معالجان (2 cores)", "4096 ميغابايت ذاكرة", "80 غيغابايت مساحة", "افتراضية OpenVZ", "عنوان IP خاص"], "dedi_title": "خوادم مخصصة", "dedi_price": "76.00 $/شهرياً", "dedi_items": ["Xeon E3-1260L V5 بسرعة 2.10 غيغاهرتز، 4 أنوية", "16 غيغابايت ذاكرة", "2 × 240 غيغابايت SSD", "عنوان IP خاص"], "full_list": "قائمة الخطط الكاملة والمقارنة على souini.online", "domains_title": "أسماء النطاقات", "domains_text": "تسجيل النطاقات ونقلها متاح مع كل خطة سحابية. قائمة أسعار الامتدادات منشورة على souini.online.", "domains_link": "اطلع على أسعار النطاقات", "about_title": "عن SOUINIHOSTING", "about_lead": "نبيع وندعم الاستضافة السحابية وخوادم VPS والخوادم المخصصة. الخوادم ولوحة التحكم والدعم تأتي من منصة الاستضافة التي نعمل معها.", "about_blocks": [["ما نقوم به", "نساعد الأفراد والمشاريع الصغيرة على إطلاق موقعهم: اختيار الخطة، نقل موقع قائم، إعداد البريد، ومتابعة الحساب."], ["المنصة وراء الخدمة", "الاستضافة تعمل على خوادم بـ24 نواة و64 غيغابايت ذاكرة، وتخزين سحابي ZFS، وModSecurity، وعناوين SSL مشتركة، وبلا بيع مفرط (no overselling)."], ["الدعم", "الدعم متاح على مدار الساعة عبر مكتب المساعدة في المنصة، وبالبريد الإلكتروني عبر عنوان المبيعات."], ["أين نحن", "SOUINIHOSTING مقرها المغرب وتبيع لعملاء في العالم كله."]], "contact_title": "اتصل بنا", "contact_lead": "سؤال عن خطة أو نقل موقع أو حساب قائم؟ راسلنا وسنجيبك.", "contact_email_label": "المبيعات والأسئلة العامة", "contact_phone_title": "أرقام المبيعات", "contact_phone_note": "الأرقام أدناه هي المنشورة على souini.online.", "contact_account_title": "الحسابات القائمة", "contact_account_text": "للفواتير والتجديد وتغييرات الحساب، سجّل الدخول إلى منطقة العميل على souini.online.", "contact_account_link": "فتح souini.online", "nav_skip": "انتقل إلى المحتوى", "foot_company": "SOUINIHOSTING", "foot_company_text": "استضافة سحابية وخوادم VPS ومخصصة.", "foot_nav": "الصفحات", "foot_contact": "التواصل", "foot_langs": "اللغة", "foot_legal": "الأسعار وميزات الخطط تحددها منصة الاستضافة التي نعمل معها وتُعرض بالدولار الأمريكي. الطلبات والفواتير تُدار على souini.online.", "rights": "جميع الحقوق محفوظة.", "notfound_title": "الصفحة غير موجودة", "notfound_text": "هذه الصفحة غير موجودة. استعمل القائمة للرجوع إلى الموقع.", "notfound_cta": "العودة إلى الرئيسية"}};
const PHONES = [["US (toll free)", "+1-855-211-0932"], ["International", "+1-727-546-4678"], ["UK", "+44-20-3695-1294"], ["AU", "+61-2-8417-2372"]];
const EMAIL = "sales@souini.online";
const ORDER_URL = "https://souini.online/";
const COMPARE_URL = "https://souini.online/linux-cloud-web-hosting-services/compare-prices/";
const VPS_URL = "https://souini.online/vps-web-hosting-services/openvz/";
const DOMAINS_URL = "https://souini.online/get-domains/";
const LANGS = ["en", "fr", "ar"];
const LABEL = { en: "EN", fr: "FR", ar: "AR" };
const NAV = {
  en: [["index", "Home"], ["plans", "Hosting plans"], ["about", "About"], ["contact", "Contact"]],
  fr: [["index", "Accueil"], ["plans", "Offres"], ["about", "A propos"], ["contact", "Contact"]],
  ar: [["index", "الرئيسية"], ["plans", "الخطط"], ["about", "من نحن"], ["contact", "اتصل بنا"]],
};
const ARTICLES_LABEL = { en: "Articles", fr: "Articles", ar: "مقالات" };
const READ_MORE = { en: "Read the article", fr: "Lire l'article", ar: "اقرأ المقال" };
const BLOG_TITLE = { en: "Articles", fr: "Articles", ar: "المقالات" };
const BLOG_LEAD = {
  en: "Notes on hosting, domains, mail and running a small site.",
  fr: "Notes sur l'hebergement, les domaines, le mail et la gestion d'un petit site.",
  ar: "ملاحظات عن الاستضافة والنطاقات والبريد وإدارة موقع صغير.",
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

// Small Markdown subset: headings, paragraphs, lists, quotes, rules, bold, italics, links, code.
function markdown(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let para = [];
  let list = null;
  const flushPara = () => { if (para.length) { out.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; } };
  const flushList = () => { if (list) { out.push("<" + list.tag + ">" + list.items.map((i) => "<li>" + inline(i) + "</li>").join("") + "</" + list.tag + ">"); list = null; } };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { flushPara(); flushList(); continue; }
    let m;
    if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      flushPara(); flushList();
      const level = Math.min(m[1].length + 1, 6);
      out.push("<h" + level + ">" + inline(m[2]) + "</h" + level + ">");
    } else if (/^---+$/.test(line)) {
      flushPara(); flushList(); out.push("<hr>");
    } else if ((m = line.match(/^>\s?(.*)$/))) {
      flushPara(); flushList(); out.push("<blockquote><p>" + inline(m[1]) + "</p></blockquote>");
    } else if ((m = line.match(/^[-*]\s+(.*)$/))) {
      flushPara();
      if (!list) list = { tag: "ul", items: [] };
      list.items.push(m[1]);
    } else if ((m = line.match(/^\d+\.\s+(.*)$/))) {
      flushPara();
      if (!list) list = { tag: "ol", items: [] };
      list.items.push(m[1]);
    } else {
      flushList();
      para.push(line.trim());
    }
  }
  flushPara(); flushList();
  return out.join("\n");
}

function frontMatter(text) {
  const meta = {};
  let body = text;
  if (text.startsWith("---")) {
    const end = text.indexOf("\n---", 3);
    if (end > -1) {
      const head = text.slice(3, end).trim();
      body = text.slice(end + 4).replace(/^\n+/, "");
      for (const line of head.split("\n")) {
        const i = line.indexOf(":");
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
      }
    }
  }
  return { meta, body };
}

function readArticles() {
  const dir = path.join("content", "articles");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
    const { meta, body } = frontMatter(fs.readFileSync(path.join(dir, f), "utf8"));
    const slug = meta.slug || f.replace(/\.md$/, "");
    return {
      slug, lang: meta.lang || "en", title: meta.title || slug,
      description: meta.description || "", date: meta.date || "2026-01-01",
      html: markdown(body),
    };
  }).sort((a, b) => (a.date < b.date ? 1 : -1));
}

const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 22h13a6 6 0 0 0 1.2-11.9A8 8 0 0 0 8.4 12 5 5 0 0 0 9 22z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 17.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 20.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const FAVICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0a2540"/><path d="M10 21h12a5 5 0 0 0 1-9.9A7 7 0 0 0 9.4 12 4.2 4.2 0 0 0 10 21z" fill="none" stroke="#4fc3ff" stroke-width="2" stroke-linejoin="round"/><path d="M12 17h8M12 19.5h5" stroke="#12b5a5" stroke-width="1.8" stroke-linecap="round"/></svg>';

const pagePath = (lang, page) => (page === "index" ? (lang === "en" ? "index.html" : lang + ".html") : (lang === "en" ? page + ".html" : lang + "-" + page + ".html"));

function header(lang, page) {
  const nav = NAV[lang].map(([k, label]) => `<a href="${pagePath(lang, k)}"${k === page ? ' class="active"' : ""}>${label}</a>`).join("");
  const langs = LANGS.map((lg) => `<a href="${pagePath(lg, page)}"${lg === lang ? ' class="active"' : ""}>${LABEL[lg]}</a>`).join("");
  return `<header class="site-head"><div class="wrap head-inner">
  <a class="brand" href="${pagePath(lang, "index")}"><span class="brand-mark">${LOGO}</span><span class="brand-name">SOUINI<span>HOSTING</span></span></a>
  <nav class="main-nav">${nav}<a href="/blog/">${ARTICLES_LABEL[lang]}</a></nav>
  <div class="lang-switch">${langs}</div>
</div></header>`;
}

function footer(lang) {
  const t = COPY[lang];
  const nav = NAV[lang].map(([k, label]) => `<li><a href="${pagePath(lang, k)}">${label}</a></li>`).join("") + `<li><a href="/blog/">${ARTICLES_LABEL[lang]}</a></li>`;
  const langs = LANGS.map((lg) => `<li><a href="${pagePath(lg, "index")}">${LABEL[lg]}</a></li>`).join("");
  return `<footer class="site-foot"><div class="wrap foot-grid">
  <div><div class="brand-name small">SOUINI<span>HOSTING</span></div><p class="muted">${esc(t.foot_company_text)}</p></div>
  <div><h4>${esc(t.foot_nav)}</h4><ul>${nav}</ul></div>
  <div><h4>${esc(t.foot_contact)}</h4><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="${ORDER_URL}" target="_blank" rel="noopener">souini.online</a></li></ul></div>
  <div><h4>${esc(t.foot_langs)}</h4><ul>${langs}</ul></div>
</div><div class="wrap foot-legal"><p>${esc(t.foot_legal)}</p><p>&copy; 2026 SOUINIHOSTING. ${esc(t.rights)}</p></div></footer>`;
}

function shell(lang, page, title, description, body, extraHead = "") {
  const dir = lang === "ar" ? "rtl" : "ltr";
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}/${page === "blog/" ? "blog/" : (page === "index" && lang === "en" ? "" : pagePath(lang, page))}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0a2540">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
${extraHead}</head>
<body>
<a class="skip" href="#main">${esc(COPY[lang].nav_skip)}</a>
${header(lang, page)}
<main id="main">
${body}
</main>
${footer(lang)}
</body>
</html>
`;
}

function planCard(lang) {
  const t = COPY[lang];
  const items = t.plan_items.map((i) => `<li>${esc(i)}</li>`).join("");
  return `<div class="plan-card"><div class="plan-head"><h3>${esc(t.plan_name)}</h3>
  <div class="plan-price"><span class="amount">${esc(t.plan_price)}</span><span class="period">${esc(t.plan_period)}</span></div>
  <p class="plan-billing">${esc(t.plan_billing)}</p></div>
  <ul class="plan-list">${items}</ul>
  <a class="btn btn-solid" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a></div>`;
}

function articleList(lang, items, limit) {
  if (!items.length) return "";
  const rows = items.slice(0, limit || items.length).map((a) => `<article class="card article-card">
    <p class="article-date">${esc(a.date)}</p>
    <h3><a href="/blog/${a.slug}/">${esc(a.title)}</a></h3>
    <p>${esc(a.description)}</p>
    <a class="link" href="/blog/${a.slug}/">${READ_MORE[lang]} &rarr;</a>
  </article>`).join("");
  return `<div class="grid three">${rows}</div>`;
}

function homeBody(lang, articles) {
  const t = COPY[lang];
  const feats = t.features.map(([h, p]) => `<article class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("");
  const dc = t.dc_items.map((d) => `<li>${esc(d)}</li>`).join("");
  const latest = articles.filter((a) => a.lang === lang);
  return `<section class="hero"><div class="wrap hero-inner">
  <div class="hero-copy"><p class="eyebrow">${esc(t.brand_tag)}</p><h1>${esc(t.home_h1)}</h1>
  <p class="lead">${esc(t.home_lead)}</p>
  <div class="hero-actions"><a class="btn btn-solid" href="${pagePath(lang, "plans")}">${esc(t.cta_plan)}</a>
  <a class="btn btn-ghost" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a></div></div>
  ${planCard(lang)}</div></section>
<section class="section"><div class="wrap"><h2>${esc(t.features_title)}</h2><div class="grid three">${feats}</div></div></section>
<section class="section alt"><div class="wrap two-col"><div><h2>${esc(t.dc_title)}</h2><p>${esc(t.dc_text)}</p></div><ul class="dc-list">${dc}</ul></div></section>
<section class="section"><div class="wrap two-col"><div><h2>${esc(t.who_title)}</h2><p>${esc(t.who_text)}</p></div>
<div><h2>${esc(t.more_title)}</h2><p>${esc(t.more_text)}</p><a class="link" href="${pagePath(lang, "plans")}">${esc(t.cta_plan)} &rarr;</a></div></div></section>
${latest.length ? `<section class="section alt"><div class="wrap"><h2>${esc(ARTICLES_LABEL[lang])}</h2>${articleList(lang, latest, 3)}<p style="margin-top:26px"><a class="link" href="/blog/">${esc(BLOG_TITLE[lang])} &rarr;</a></p></div></section>` : ""}
<section class="section cta-band"><div class="wrap cta-inner"><div><h2>${esc(t.cta_title)}</h2><p>${esc(t.cta_text)}</p></div>
<div class="cta-actions"><a class="btn btn-solid" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a>
<a class="btn btn-ghost" href="${pagePath(lang, "contact")}">${esc(t.contact_title)}</a></div></div></section>`;
}

function plansBody(lang) {
  const t = COPY[lang];
  const planItems = t.plan_items.map((i) => `<li>${esc(i)}</li>`).join("");
  const vps = t.vps_items.map((i) => `<li>${esc(i)}</li>`).join("");
  const dedi = t.dedi_items.map((i) => `<li>${esc(i)}</li>`).join("");
  return `<section class="page-head"><div class="wrap"><h1>${esc(t.plans_title)}</h1><p class="lead">${esc(t.plans_lead)}</p></div></section>
<section class="section"><div class="wrap"><h2>${esc(t.shared_title)}</h2><p class="muted">${esc(t.shared_note)}</p>
<div class="plan-wide"><div class="plan-wide-head"><div><h3>${esc(t.plan_name)}</h3><p class="plan-billing">${esc(t.plan_billing)}</p></div>
<div class="plan-price"><span class="amount">${esc(t.plan_price)}</span><span class="period">${esc(t.plan_period)}</span></div></div>
<ul class="plan-list two">${planItems}</ul><p class="fineprint">${esc(t.price_note)}</p>
<div class="row-actions"><a class="btn btn-solid" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a>
<a class="btn btn-ghost" href="${COMPARE_URL}" target="_blank" rel="noopener">${esc(t.full_list)}</a></div></div></div></section>
<section class="section alt"><div class="wrap grid two">
<article class="card tall"><h3>${esc(t.vps_title)}</h3><p class="price-inline">${esc(t.vps_price)}</p><ul class="plan-list">${vps}</ul><a class="link" href="${VPS_URL}" target="_blank" rel="noopener">souini.online &rarr;</a></article>
<article class="card tall"><h3>${esc(t.dedi_title)}</h3><p class="price-inline">${esc(t.dedi_price)}</p><ul class="plan-list">${dedi}</ul><a class="link" href="${ORDER_URL}" target="_blank" rel="noopener">souini.online &rarr;</a></article>
</div></section>
<section class="section"><div class="wrap"><h2>${esc(t.domains_title)}</h2><p>${esc(t.domains_text)}</p>
<a class="link" href="${DOMAINS_URL}" target="_blank" rel="noopener">${esc(t.domains_link)} &rarr;</a></div></section>`;
}

function aboutBody(lang) {
  const t = COPY[lang];
  const blocks = t.about_blocks.map(([h, p]) => `<article class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("");
  return `<section class="page-head"><div class="wrap"><h1>${esc(t.about_title)}</h1><p class="lead">${esc(t.about_lead)}</p></div></section>
<section class="section"><div class="wrap grid two">${blocks}</div></section>
<section class="section alt"><div class="wrap cta-inner"><div><h2>${esc(t.cta_title)}</h2><p>${esc(t.cta_text)}</p></div>
<div class="cta-actions"><a class="btn btn-solid" href="${pagePath(lang, "contact")}">${esc(t.contact_title)}</a>
<a class="btn btn-ghost" href="${pagePath(lang, "plans")}">${esc(t.cta_plan)}</a></div></div></section>`;
}

const FORM_TEXT = {
  en: { name: "Your name", email: "Your e-mail", message: "Your message", send: "Check message", hint: "The form checks your message on our server, then opens your mail app with the text ready to send.", ok: "Checked on our server at", ref: "Reference", mail: "Open mail app" },
  fr: { name: "Votre nom", email: "Votre e-mail", message: "Votre message", send: "Verifier le message", hint: "Le formulaire verifie votre message sur notre serveur, puis ouvre votre application mail avec le texte pret a envoyer.", ok: "Verifie sur notre serveur a", ref: "Reference", mail: "Ouvrir l'application mail" },
  ar: { name: "اسمك", email: "بريدك الإلكتروني", message: "رسالتك", send: "تحقق من الرسالة", hint: "يتحقق النموذج من رسالتك على خادمنا، ثم يفتح تطبيق البريد لديك والنص جاهز للإرسال.", ok: "تم التحقق على خادمنا في", ref: "المرجع", mail: "فتح تطبيق البريد" },
};

function contactBody(lang) {
  const t = COPY[lang];
  const f = FORM_TEXT[lang];
  const phones = PHONES.map(([lbl, num]) => `<li><span class="label">${esc(lbl)}</span><a href="tel:${num.replace(/[^+0-9]/g, "")}">${esc(num)}</a></li>`).join("");
  return `<section class="page-head"><div class="wrap"><h1>${esc(t.contact_title)}</h1><p class="lead">${esc(t.contact_lead)}</p></div></section>
<section class="section"><div class="wrap grid two">
<article class="card tall"><h3>${esc(t.contact_email_label)}</h3><p><a class="big-mail" href="mailto:${EMAIL}">${EMAIL}</a></p></article>
<article class="card tall"><h3>${esc(t.contact_phone_title)}</h3><ul class="phone-list">${phones}</ul><p class="fineprint">${esc(t.contact_phone_note)}</p></article>
</div></section>
<section class="section alt"><div class="wrap"><h2>${esc(t.contact_title)}</h2>
<form class="contact-form" id="contact-form" novalidate>
  <label>${esc(f.name)}<input name="name" type="text" required maxlength="80"></label>
  <label>${esc(f.email)}<input name="email" type="email" required maxlength="120"></label>
  <label>${esc(f.message)}<textarea name="message" rows="6" required maxlength="4000"></textarea></label>
  <button class="btn btn-solid" type="submit">${esc(f.send)}</button>
  <p class="fineprint">${esc(f.hint)}</p>
  <div class="form-result" id="form-result" role="status" aria-live="polite"></div>
</form>
</div></section>
<script>
document.getElementById('contact-form').addEventListener('submit', async function (ev) {
  ev.preventDefault();
  var form = ev.target, out = document.getElementById('form-result');
  var data = { name: form.name.value, email: form.email.value, message: form.message.value };
  out.textContent = '';
  try {
    var res = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
    var json = await res.json();
    if (!res.ok) { out.textContent = json.error || 'Error'; return; }
    var body = data.name + ' <' + data.email + '>\\n\\n' + data.message + '\\n\\nRef: ' + json.reference;
    out.innerHTML = '<p>' + ${JSON.stringify(f.ok)} + ' ' + json.checked_at + ' · ' + ${JSON.stringify(f.ref)} + ' ' + json.reference + '</p>' +
      '<a class="btn btn-ghost" href="mailto:${EMAIL}?subject=' + encodeURIComponent('Website message ' + json.reference) + '&body=' + encodeURIComponent(body) + '">' + ${JSON.stringify(f.mail)} + '</a>';
  } catch (e) { out.textContent = 'Error: ' + e.message; }
});
</script>`;
}

function articlePage(article, all) {
  const t = COPY[article.lang];
  const related = all.filter((a) => a.lang === article.lang && a.slug !== article.slug).slice(0, 3);
  const jsonld = JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.description, datePublished: article.date, author: { "@type": "Organization", name: "SOUINIHOSTING" }, publisher: { "@type": "Organization", name: "SOUINIHOSTING" }, mainEntityOfPage: SITE + "/blog/" + article.slug + "/" });
  const body = `<section class="page-head"><div class="wrap"><p class="article-date">${esc(article.date)}</p><h1>${esc(article.title)}</h1><p class="lead">${esc(article.description)}</p></div></section>
<section class="section"><div class="wrap article-body">${article.html}
<p style="margin-top:34px"><a class="link" href="/blog/">&larr; ${esc(BLOG_TITLE[article.lang])}</a></p></div></section>
${related.length ? `<section class="section alt"><div class="wrap"><h2>${esc(ARTICLES_LABEL[article.lang])}</h2>${articleList(article.lang, related)}</div></section>` : ""}`;
  return `<!doctype html>
<html lang="${article.lang}" dir="${article.lang === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(article.title)} | SOUINIHOSTING</title>
<meta name="description" content="${esc(article.description)}">
<link rel="canonical" href="${SITE}/blog/${article.slug}/">
<meta property="og:title" content="${esc(article.title)}">
<meta property="og:description" content="${esc(article.description)}">
<meta property="og:type" content="article">
<meta property="article:published_time" content="${esc(article.date)}">
<meta name="theme-color" content="#0a2540">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${jsonld}</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.nav_skip)}</a>
${header(article.lang, "index")}
<main id="main">
${body}
</main>
${footer(article.lang)}
</body>
</html>
`;
}

function blogIndex(articles) {
  const rows = articles.map((a) => `<article class="card article-card"><p class="article-date">${esc(a.date)}</p><h3><a href="/blog/${a.slug}/">${esc(a.title)}</a></h3><p>${esc(a.description)}</p><a class="link" href="/blog/${a.slug}/">Read the article &rarr;</a></article>`).join("");
  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${BLOG_TITLE.en} | SOUINIHOSTING</title>
<meta name="description" content="${esc(BLOG_LEAD.en)}">
<link rel="canonical" href="${SITE}/blog/">
<meta name="theme-color" content="#0a2540">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<a class="skip" href="#main">${esc(COPY.en.nav_skip)}</a>
${header("en", "index")}
<main id="main">
<section class="page-head"><div class="wrap"><h1>${esc(BLOG_TITLE.en)}</h1><p class="lead">${esc(BLOG_LEAD.en)}</p></div></section>
<section class="section"><div class="wrap"><div class="grid three">${rows || "<p>No articles yet.</p>"}</div></div></section>
</main>
${footer("en")}
</body>
</html>
`;
}

function writeFile(rel, content) {
  const full = path.join("dist", rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

function main() {
  fs.rmSync("dist", { recursive: true, force: true });
  const articles = readArticles();
  const urls = [];
  for (const lang of LANGS) {
    const t = COPY[lang];
    writeFile(pagePath(lang, "index"), shell(lang, "index", t.home_title, t.home_lead, homeBody(lang, articles)));
    writeFile(pagePath(lang, "plans"), shell(lang, "plans", t.plans_title + " | SOUINIHOSTING", t.plans_lead, plansBody(lang)));
    writeFile(pagePath(lang, "about"), shell(lang, "about", t.about_title + " | SOUINIHOSTING", t.about_lead, aboutBody(lang)));
    writeFile(pagePath(lang, "contact"), shell(lang, "contact", t.contact_title + " | SOUINIHOSTING", t.contact_lead, contactBody(lang)));
    for (const p of ["index", "plans", "about", "contact"]) urls.push(p === "index" ? (lang === "en" ? "" : lang + ".html") : pagePath(lang, p));
  }
  writeFile("blog/index.html", blogIndex(articles));
  urls.push("blog/");
  for (const a of articles) {
    writeFile("blog/" + a.slug + "/index.html", articlePage(a, articles));
    urls.push("blog/" + a.slug + "/");
  }
  writeFile("styles.css", fs.readFileSync("styles.css", "utf8"));
  writeFile("favicon.svg", FAVICON);
  writeFile("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "/sitemap.xml\n");
  const today = new Date().toISOString().slice(0, 10);
  writeFile("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => "  <url><loc>" + SITE + "/" + u + "</loc><lastmod>" + today + "</lastmod></url>").join("\n") + "\n</urlset>\n");
  writeFile("404.html", shell("en", "index", "Page not found", "That page does not exist.", `<section class="page-head"><div class="wrap"><h1>Page not found</h1><p class="lead">That page does not exist.</p><p style="margin-top:24px"><a class="btn btn-solid" href="/">Back to home</a></p></div></section>`));
  console.log("built " + urls.length + " pages, " + articles.length + " articles");
}

main();

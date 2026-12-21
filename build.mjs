
// SOUINIHOSTING static site build: pages + Markdown articles + sitemap.
import fs from "node:fs";
import path from "node:path";

const SITE = "https://souinihosting-site.pages.dev";
const COPY = {"en": {"brand_tag": "Cloud hosting, VPS and dedicated servers", "home_title": "SOUINIHOSTING | Cloud web hosting, VPS and dedicated servers", "home_h1": "Cloud web hosting for launching or moving a site", "home_lead": "Simple web hosting for anyone launching or moving a site. StarterPlus from $3.92/mo, billed yearly at $47.00: 5 domains, 500 email accounts, multilingual control panel, 1-click installer, 99.9% uptime.", "cta_plan": "See the plan", "cta_order": "Order on souini.online", "features_title": "What every StarterPlus account includes", "features": [["ZFS cloud storage and mail", "Accounts run on ZFS cloud storage, with mail on the same platform."], ["Multilingual control panel", "One panel for files, mail, databases, stats and domains, available in many languages."], ["1-click installer and free themes", "Install apps and start a site in a few steps with the built-in installer and free themes."], ["500 e-mail accounts", "Create up to 500 mailboxes on your hosted domains."], ["20 MySQL databases", "InnoDB databases with PHP 4, 5, 7 or 8 selectable per account."], ["Security and speed tools", "ModSecurity, shared SSL IPs and the platform's web accelerator tools."]], "price_title": "One plan, clear price", "price_note": "Price set by our hosting platform, in US dollars, billed yearly.", "plan_name": "StarterPlus", "plan_price": "$3.92", "plan_period": "/mo", "plan_billing": "Billed yearly at $47.00", "plan_items": ["5 hosted domains", "Unlimited subdomains and parked domains", "500 e-mail accounts", "20 MySQL databases", "Unlimited monthly traffic", "Unlimited NVMe disk space", "15 GB VPN traffic", "99.9% server uptime"], "dc_title": "Where your site lives", "dc_text": "Cloud hosting runs in five data centers: Chicago (US), Coventry (UK), Pori (Finland), Sofia (Bulgaria) and Sydney (Australia). The plan features and the price are the same in every location.", "dc_items": ["Chicago, US", "Coventry, UK", "Pori, Finland", "Sofia, Bulgaria", "Sydney, Australia"], "who_title": "Who we host", "who_text": "Small shops and online stores, bloggers, freelancers, small agencies, restaurants, clinics, teachers, photographers and anyone with a Facebook page who now needs a real site.", "more_title": "VPS and dedicated servers", "more_text": "When a shared plan is not enough, the same platform offers VPS and dedicated servers with a dedicated IP.", "cta_title": "Ready to order?", "cta_text": "Orders, renewals and the client area are handled on souini.online. Write to us first if you want help choosing a plan.", "plans_title": "Hosting plans", "plans_lead": "Cloud web hosting, VPS and dedicated servers from one platform. Prices are set by the platform, in US dollars.", "shared_title": "Cloud web hosting", "shared_note": "The entry plan. Every feature below is included in the price.", "vps_title": "VPS", "vps_price": "$14.50/mo", "vps_items": ["2 CPU cores", "4096 MB RAM", "80 GB disk space", "OpenVZ virtualization", "Dedicated IP"], "dedi_title": "Dedicated servers", "dedi_price": "$76.00/mo", "dedi_items": ["Xeon E3-1260L V5, 2.10 GHz, 4 cores", "16 GB RAM", "2 x 240 GB SSD", "Dedicated IP"], "full_list": "Full plan list and comparison on souini.online", "domains_title": "Domain names", "domains_text": "Domain registration and transfer are available with every cloud plan. The current price list for extensions is published on souini.online.", "domains_link": "See domain prices", "about_title": "About SOUINIHOSTING", "about_lead": "We sell and support cloud web hosting, VPS and dedicated servers. The servers, the control panel and the support desk come from the hosting platform we work with.", "about_blocks": [["What we do", "We help people and small businesses get a site online: choosing a plan, moving an existing site, setting up mail and keeping the account running."], ["The platform behind it", "Hosting runs on 24-core servers with 64 GB RAM, ZFS cloud storage, ModSecurity and shared SSL IPs, with no overselling."], ["Support", "Support is available 24/7 through the platform's help desk, and by e-mail through our sales address."], ["Where we are", "SOUINIHOSTING is based in Morocco and sells to customers worldwide."]], "contact_title": "Contact us", "contact_lead": "Questions about a plan, a migration or an existing account? Write to us and we will answer.", "contact_email_label": "Sales and general questions", "contact_phone_title": "Sales phone lines", "contact_phone_note": "The lines below are the ones published on souini.online.", "contact_account_title": "Existing accounts", "contact_account_text": "For billing, renewals and account changes, sign in to the client area on souini.online.", "contact_account_link": "Open souini.online", "nav_skip": "Skip to content", "foot_company": "SOUINIHOSTING", "foot_company_text": "Cloud web hosting, VPS and dedicated servers.", "foot_nav": "Pages", "foot_contact": "Contact", "foot_langs": "Language", "foot_legal": "Prices and plan features are set by our hosting platform and shown in US dollars. Orders and billing are handled on souini.online.", "rights": "All rights reserved.", "notfound_title": "Page not found", "notfound_text": "That page does not exist. Use the menu to get back to the site.", "notfound_cta": "Back to home"}, "fr": {"brand_tag": "Hebergement cloud, VPS et serveurs dedies", "home_title": "SOUINIHOSTING | Hebergement cloud, VPS et serveurs dedies", "home_h1": "Hebergement cloud pour lancer ou deplacer un site", "home_lead": "Hebergement web simple pour lancer ou deplacer un site. StarterPlus a partir de 3,92 $/mois, facture 47,00 $ par an : 5 domaines, 500 comptes e-mail, panneau multilingue, installation en 1 clic, 99,9 % de disponibilite.", "cta_plan": "Voir l'offre", "cta_order": "Commander sur souini.online", "features_title": "Ce que comprend chaque compte StarterPlus", "features": [["Stockage et mail sur ZFS", "Les comptes tournent sur du stockage cloud ZFS, avec le mail sur la meme plateforme."], ["Panneau de controle multilingue", "Un seul panneau pour les fichiers, le mail, les bases de donnees, les statistiques et les domaines."], ["Installateur en 1 clic et themes gratuits", "Installez des applications et lancez un site en quelques etapes."], ["500 comptes e-mail", "Creez jusqu'a 500 boites mail sur vos domaines heberges."], ["20 bases MySQL", "Bases InnoDB, avec PHP 4, 5, 7 ou 8 au choix par compte."], ["Securite et vitesse", "ModSecurity, IP SSL partagees et les outils d'acceleration de la plateforme."]], "price_title": "Une offre, un prix clair", "price_note": "Prix fixe par notre plateforme d'hebergement, en dollars US, facture annuellement.", "plan_name": "StarterPlus", "plan_price": "3,92 $", "plan_period": "/mois", "plan_billing": "Facture 47,00 $ par an", "plan_items": ["5 domaines heberges", "Sous-domaines et domaines parques illimites", "500 comptes e-mail", "20 bases MySQL", "Trafic mensuel illimite", "Espace disque NVMe illimite", "15 Go de trafic VPN", "99,9 % de disponibilite"], "dc_title": "Ou se trouve votre site", "dc_text": "L'hebergement cloud tourne dans cinq centres de donnees : Chicago (US), Coventry (UK), Pori (Finlande), Sofia (Bulgarie) et Sydney (Australie). Les fonctions et le prix sont les memes dans chaque centre.", "dc_items": ["Chicago, US", "Coventry, UK", "Pori, Finlande", "Sofia, Bulgarie", "Sydney, Australie"], "who_title": "Qui nous hebergeons", "who_text": "Petits commerces et boutiques en ligne, blogueurs, freelances, petites agences, restaurants, cabinets, enseignants, photographes et toute personne qui a une page Facebook et veut maintenant un vrai site.", "more_title": "VPS et serveurs dedies", "more_text": "Quand une offre mutualisee ne suffit plus, la meme plateforme propose des VPS et des serveurs dedies avec IP dediee.", "cta_title": "Pret a commander ?", "cta_text": "Les commandes, les renouvellements et l'espace client sont geres sur souini.online. Ecrivez-nous d'abord si vous voulez de l'aide pour choisir.", "plans_title": "Offres d'hebergement", "plans_lead": "Hebergement cloud, VPS et serveurs dedies sur une seule plateforme. Les prix sont fixes par la plateforme, en dollars US.", "shared_title": "Hebergement cloud", "shared_note": "L'offre d'entree. Toutes les fonctions ci-dessous sont comprises dans le prix.", "vps_title": "VPS", "vps_price": "14,50 $/mois", "vps_items": ["2 coeurs CPU", "4096 Mo de RAM", "80 Go d'espace disque", "Virtualisation OpenVZ", "IP dediee"], "dedi_title": "Serveurs dedies", "dedi_price": "76,00 $/mois", "dedi_items": ["Xeon E3-1260L V5, 2,10 GHz, 4 coeurs", "16 Go de RAM", "2 x 240 Go SSD", "IP dediee"], "full_list": "Liste complete et comparaison sur souini.online", "domains_title": "Noms de domaine", "domains_text": "L'enregistrement et le transfert de domaine sont disponibles avec chaque offre cloud. La liste des prix par extension est publiee sur souini.online.", "domains_link": "Voir les prix des domaines", "about_title": "A propos de SOUINIHOSTING", "about_lead": "Nous vendons et accompagnons l'hebergement cloud, les VPS et les serveurs dedies. Les serveurs, le panneau de controle et le support viennent de la plateforme avec laquelle nous travaillons.", "about_blocks": [["Ce que nous faisons", "Nous aidons les particuliers et les petites entreprises a mettre un site en ligne : choisir une offre, deplacer un site existant, configurer le mail et garder le compte en marche."], ["La plateforme derriere", "L'hebergement tourne sur des serveurs 24 coeurs avec 64 Go de RAM, du stockage cloud ZFS, ModSecurity et des IP SSL partagees, sans survente."], ["Support", "Le support est disponible 24h/24 via le help desk de la plateforme, et par e-mail a notre adresse commerciale."], ["Ou nous sommes", "SOUINIHOSTING est base au Maroc et vend dans le monde entier."]], "contact_title": "Nous contacter", "contact_lead": "Une question sur une offre, une migration ou un compte existant ? Ecrivez-nous.", "contact_email_label": "Commercial et questions generales", "contact_phone_title": "Lignes telephoniques commerciales", "contact_phone_note": "Les numeros ci-dessous sont ceux publies sur souini.online.", "contact_account_title": "Comptes existants", "contact_account_text": "Pour la facturation, les renouvellements et les changements de compte, connectez-vous a l'espace client sur souini.online.", "contact_account_link": "Ouvrir souini.online", "nav_skip": "Aller au contenu", "foot_company": "SOUINIHOSTING", "foot_company_text": "Hebergement cloud, VPS et serveurs dedies.", "foot_nav": "Pages", "foot_contact": "Contact", "foot_langs": "Langue", "foot_legal": "Les prix et les fonctions des offres sont fixes par notre plateforme d'hebergement et affiches en dollars US. Les commandes et la facturation sont gerees sur souini.online.", "rights": "Tous droits reserves.", "notfound_title": "Page introuvable", "notfound_text": "Cette page n'existe pas. Utilisez le menu pour revenir au site.", "notfound_cta": "Retour a l'accueil"}, "ar": {"brand_tag": "استضافة سحابية وخوادم VPS ومخصصة", "home_title": "SOUINIHOSTING | استضافة سحابية وخوادم VPS ومخصصة", "home_h1": "استضافة سحابية لإطلاق موقعك أو نقله", "home_lead": "استضافة ويب بسيطة لكل من يريد إطلاق موقع أو نقله. خطة StarterPlus ابتداءً من 3.92 دولار شهرياً، تُفوتر 47.00 دولاراً سنوياً: 5 نطاقات، 500 حساب بريد، لوحة تحكم متعددة اللغات، تثبيت بنقرة واحدة، ونسبة تشغيل 99.9%.", "cta_plan": "اطلع على الخطة", "cta_order": "اطلب من souini.online", "features_title": "ما يشمله كل حساب StarterPlus", "features": [["تخزين وبريد على ZFS", "الحسابات تعمل على تخزين سحابي ZFS، والبريد على نفس المنصة."], ["لوحة تحكم متعددة اللغات", "لوحة واحدة للملفات والبريد وقواعد البيانات والإحصائيات والنطاقات."], ["مثبّت بنقرة واحدة وقوالب مجانية", "ثبّت التطبيقات وأطلق موقعك في خطوات قليلة."], ["500 حساب بريد", "أنشئ حتى 500 صندوق بريد على نطاقاتك المستضافة."], ["20 قاعدة بيانات MySQL", "قواعد InnoDB، مع اختيار PHP 4 أو 5 أو 7 أو 8 لكل حساب."], ["أدوات حماية وسرعة", "ModSecurity وعناوين SSL مشتركة وأدوات تسريع الموقع."]], "price_title": "خطة واحدة بسعر واضح", "price_note": "السعر تحدده منصة الاستضافة التي نعمل معها، بالدولار الأمريكي، ويُفوتر سنوياً.", "plan_name": "StarterPlus", "plan_price": "3.92 $", "plan_period": "/شهرياً", "plan_billing": "تُفوتر 47.00 دولاراً سنوياً", "plan_items": ["5 نطاقات مستضافة", "نطاقات فرعية ونطاقات موقوفة بلا حدود", "500 حساب بريد إلكتروني", "20 قاعدة بيانات MySQL", "ترافيك شهري بلا حدود", "مساحة تخزين NVMe بلا حدود", "15 غيغابايت ترافيك VPN", "نسبة تشغيل 99.9%"], "dc_title": "أين يُستضاف موقعك", "dc_text": "الاستضافة السحابية تعمل في خمسة مراكز بيانات: شيكاغو (الولايات المتحدة)، كوفنتري (المملكة المتحدة)، بورى (فنلندا)، صوفيا (بلغاريا) وسيدني (أستراليا). الميزات والسعر نفسهان في كل مركز.", "dc_items": ["شيكاغو، الولايات المتحدة", "كوفنتري، المملكة المتحدة", "بورى، فنلندا", "صوفيا، بلغاريا", "سيدني، أستراليا"], "who_title": "من نستضيف", "who_text": "المتاجر الصغيرة والمتاجر الإلكترونية، المدونون، المستقلون، الوكالات الصغيرة، المطاعم، العيادات، الأساتذة، المصورون، وكل من لديه صفحة على فيسبوك ويحتاج الآن موقعاً حقيقياً.", "more_title": "خوادم VPS ومخصصة", "more_text": "حين لا تكفي الخطة المشتركة، توفر نفس المنصة خوادم VPS وخوادم مخصصة مع عنوان IP خاص.", "cta_title": "جاهز للطلب؟", "cta_text": "الطلبات والتجديد ومنطقة العميل تُدار على souini.online. راسلنا أولاً إن أردت مساعدة في اختيار الخطة.", "plans_title": "خطط الاستضافة", "plans_lead": "استضافة سحابية وخوادم VPS ومخصصة من منصة واحدة. الأسعار تحددها المنصة بالدولار الأمريكي.", "shared_title": "استضافة سحابية", "shared_note": "الخطة الأولى. كل الميزات أدناه مشمولة في السعر.", "vps_title": "VPS", "vps_price": "14.50 $/شهرياً", "vps_items": ["معالجان (2 cores)", "4096 ميغابايت ذاكرة", "80 غيغابايت مساحة", "افتراضية OpenVZ", "عنوان IP خاص"], "dedi_title": "خوادم مخصصة", "dedi_price": "76.00 $/شهرياً", "dedi_items": ["Xeon E3-1260L V5 بسرعة 2.10 غيغاهرتز، 4 أنوية", "16 غيغابايت ذاكرة", "2 × 240 غيغابايت SSD", "عنوان IP خاص"], "full_list": "قائمة الخطط الكاملة والمقارنة على souini.online", "domains_title": "أسماء النطاقات", "domains_text": "تسجيل النطاقات ونقلها متاح مع كل خطة سحابية. قائمة أسعار الامتدادات منشورة على souini.online.", "domains_link": "اطلع على أسعار النطاقات", "about_title": "عن SOUINIHOSTING", "about_lead": "نبيع وندعم الاستضافة السحابية وخوادم VPS والخوادم المخصصة. الخوادم ولوحة التحكم والدعم تأتي من منصة الاستضافة التي نعمل معها.", "about_blocks": [["ما نقوم به", "نساعد الأفراد والمشاريع الصغيرة على إطلاق موقعهم: اختيار الخطة، نقل موقع قائم، إعداد البريد، ومتابعة الحساب."], ["المنصة وراء الخدمة", "الاستضافة تعمل على خوادم بـ24 نواة و64 غيغابايت ذاكرة، وتخزين سحابي ZFS، وModSecurity، وعناوين SSL مشتركة، وبلا بيع مفرط (no overselling)."], ["الدعم", "الدعم متاح على مدار الساعة عبر مكتب المساعدة في المنصة، وبالبريد الإلكتروني عبر عنوان المبيعات."], ["أين نحن", "SOUINIHOSTING مقرها المغرب وتبيع لعملاء في العالم كله."]], "contact_title": "اتصل بنا", "contact_lead": "سؤال عن خطة أو نقل موقع أو حساب قائم؟ راسلنا وسنجيبك.", "contact_email_label": "المبيعات والأسئلة العامة", "contact_phone_title": "أرقام المبيعات", "contact_phone_note": "الأرقام أدناه هي المنشورة على souini.online.", "contact_account_title": "الحسابات القائمة", "contact_account_text": "للفواتير والتجديد وتغييرات الحساب، سجّل الدخول إلى منطقة العميل على souini.online.", "contact_account_link": "فتح souini.online", "nav_skip": "انتقل إلى المحتوى", "foot_company": "SOUINIHOSTING", "foot_company_text": "استضافة سحابية وخوادم VPS ومخصصة.", "foot_nav": "الصفحات", "foot_contact": "التواصل", "foot_langs": "اللغة", "foot_legal": "الأسعار وميزات الخطط تحددها منصة الاستضافة التي نعمل معها وتُعرض بالدولار الأمريكي. الطلبات والفواتير تُدار على souini.online.", "rights": "جميع الحقوق محفوظة.", "notfound_title": "الصفحة غير موجودة", "notfound_text": "هذه الصفحة غير موجودة. استعمل القائمة للرجوع إلى الموقع.", "notfound_cta": "العودة إلى الرئيسية"}};
const PHONES = [["US (toll free)", "+1-855-211-0932"], ["International", "+1-727-546-4678"], ["UK", "+44-20-3695-1294"], ["AU", "+61-2-8417-2372"]];
const EMAIL = "sales@souini.online";
const ORDER_URL = "https://souini.online/";
const COMPARE_URL = "https://souini.online/linux-cloud-web-hosting-services/compare-prices/";
const VPS_URL = "https://souini.online/vps-web-hosting-services/openvz/";
const DOMAINS_URL = "https://souini.online/get-domains/";
const LANGS = ["en", "fr", "ar"];
const LABEL = { en: "EN", fr: "FR", ar: "AR" };
const SEO = {"/": {"t": "SOUINIHOSTING | Cloud Hosting, VPS & Dedicated Servers", "d": "Cloud web hosting, VPS and dedicated servers. StarterPlus from $3.92/mo ($47.00/yr): 5 domains, 500 email accounts, 1-click installer, 99.9% uptime.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/\">"}, "/plans": {"t": "Hosting Plans: Cloud, VPS & Dedicated | SOUINIHOSTING", "d": "Cloud web hosting (StarterPlus from $3.92/mo), VPS ($14.50/mo) and dedicated servers ($76.00/mo) on one platform. Prices in USD.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/plans\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr-plans\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar-plans\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/plans\">"}, "/about": {"t": "About Us | SOUINIHOSTING", "d": "Morocco-based reseller selling cloud hosting, VPS and dedicated servers worldwide on 24-core, 64 GB RAM ZFS servers with 24/7 platform support.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/about\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr-about\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar-about\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/about\">"}, "/contact": {"t": "Contact Us | SOUINIHOSTING", "d": "Questions about a plan, migration or existing account? Email sales@souini.online or call our US, UK, AU or international sales lines.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/contact\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr-contact\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar-contact\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/contact\">"}, "/fr": {"t": "SOUINIHOSTING | Hébergement cloud, VPS et dédiés", "d": "Hébergement web simple pour lancer ou déplacer un site. StarterPlus dès 3,92 $/mois (47,00 $/an) : 5 domaines, 500 e-mails, 99,9 % de disponibilité.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/\">"}, "/fr-plans": {"t": "Offres d'hébergement | SOUINIHOSTING", "d": "Hébergement cloud (StarterPlus à 3,92 $/mois), VPS (14,50 $/mois) et serveurs dédiés (76,00 $/mois) sur une plateforme. Prix en dollars US.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/plans\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr-plans\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar-plans\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/plans\">"}, "/fr-about": {"t": "À propos | SOUINIHOSTING", "d": "Basé au Maroc, SOUINIHOSTING vend hébergement cloud, VPS et serveurs dédiés dans le monde entier sur serveurs 24 cœurs ZFS avec support 24/7.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/about\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr-about\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar-about\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/about\">"}, "/fr-contact": {"t": "Nous contacter | SOUINIHOSTING", "d": "Question sur une offre, une migration ou un compte ? Écrivez à sales@souini.online ou appelez nos lignes commerciales (US, UK, AU, intl).", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/contact\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr-contact\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar-contact\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/contact\">"}, "/ar": {"t": "SOUINIHOSTING | استضافة سحابية وخوادم VPS ومخصصة", "d": "استضافة ويب لإطلاق موقعك أو نقله. StarterPlus من 3.92 $/شهرياً (47.00 $/سنوياً): 5 نطاقات، 500 حساب بريد، لوحة متعددة اللغات، تشغيل 99.9%.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/\">"}, "/ar-plans": {"t": "خطط الاستضافة | SOUINIHOSTING", "d": "استضافة سحابية (StarterPlus من 3.92 $/شهرياً) وخوادم VPS (14.50 $/شهرياً) ومخصصة (76.00 $/شهرياً) من منصة واحدة بالدولار الأمريكي.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/plans\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr-plans\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar-plans\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/plans\">"}, "/ar-about": {"t": "عن SOUINIHOSTING | خوادم واستضافة سحابية", "d": "مقرنا المغرب ونبيع الاستضافة السحابية وخوادم VPS والمخصصة عالمياً على خوادم 24 نواة و64 غيغابايت ذاكرة ZFS مع دعم على مدار الساعة.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/about\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr-about\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar-about\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/about\">"}, "/ar-contact": {"t": "اتصل بنا | SOUINIHOSTING", "d": "لديك سؤال عن خطة أو نقل موقع أو حساب قائم؟ راسل sales@souini.online أو اتصل بأرقام المبيعات الدولية والأمريكية والبريطانية والأسترالية.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/contact\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr-contact\">\n<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/ar-contact\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/contact\">"}, "/plans/starterplus/": {"t": "StarterPlus Hosting ($3.92/mo) | SOUINIHOSTING", "d": "Cloud hosting for a small business: 5 domains, 500 mailboxes, 20 MySQL databases, NVMe storage and 24/7 support. 3.92 USD/mo, 47.00 USD/yr.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/plans/starterplus/\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr/plans/starterplus/\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/plans/starterplus/\">"}, "/plans/professional/": {"t": "Professional Hosting ($8.67/mo) | SOUINIHOSTING", "d": "Unlimited domains, mailboxes and MySQL databases, with Python, PHP, PostgreSQL, Varnish and Node.js. 8.67 USD a month, 104.00 USD a year.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/plans/professional/\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr/plans/professional/\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/plans/professional/\">"}, "/plans/": {"t": "Compare Cloud Plans | SOUINIHOSTING", "d": "Compare StarterPlus (3.92 USD/mo) and Professional (8.67 USD/mo), billed yearly with 24/7 support and a 30-day money-back guarantee.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/plans/\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr/plans/\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/plans/\">"}, "/fr/plans/starterplus/": {"t": "Hébergement StarterPlus (3,92 USD/mois) | SOUINIHOSTING", "d": "Hébergement cloud pour petite entreprise : 5 domaines, 500 boîtes mail, 20 bases MySQL, NVMe et support 24/7. 3,92 USD/mois, 47,00 $/an.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/plans/starterplus/\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr/plans/starterplus/\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/plans/starterplus/\">"}, "/fr/plans/professional/": {"t": "Hébergement Professional (8,67 USD/mois) | SOUINIHOSTING", "d": "Domaines, boîtes mail et bases MySQL illimités, avec Python, PHP, PostgreSQL, Varnish et Node.js. 8,67 USD par mois, 104,00 USD par an.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/plans/professional/\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr/plans/professional/\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/plans/professional/\">"}, "/fr/plans/": {"t": "Comparer les offres cloud | SOUINIHOSTING", "d": "Comparez StarterPlus (3,92 USD/mois) et Professional (8,67 USD/mois), facturées à l'année avec support 24/7 et garantie de 30 jours.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/plans/\">\n<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/fr/plans/\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://souinihosting-site.pages.dev/plans/\">"}, "/blog/": {"t": "Articles on Hosting, Domains & Mail | SOUINIHOSTING", "d": "Practical articles in English, French and Arabic on web hosting, domains, email, SSL, backups, security and running a small business site.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/\">"}, "/blog/fr-visites-sans-messages/": {"t": "Visites sans messages : cinq causes | SOUINIHOSTING", "d": "Du trafic qui ne convertit pas n'est pas un problème de référencement. Cinq causes concrètes, dans l'ordre où on les trouve, et le test qui les sépare.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-visites-sans-messages/\">"}, "/blog/en-forgotten-plugins-cost/": {"t": "The Quiet Cost of Forgotten Plugins | SOUINIHOSTING", "d": "Forgotten plugins slow page loads, bloat your database and add update work. Learn how to spot the ones costing you and remove them safely.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/en-forgotten-plugins-cost/\">"}, "/blog/ar-naql-albared-ila-nitaq/": {"t": "كيف تنقل بريدك إلى نطاقك دون أن تفقد رسالة | SOUINIHOSTING", "d": "نقل صناديق البريد من حساب مجاني إلى نطاقك الخاص: الترتيب الصحيح، والسجلات التي تمنع ضياع الرسائل، وما تتحقق منه قبل أن تحذف الحساب القديم.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-naql-albared-ila-nitaq/\">"}, "/blog/fr-renouvellement-ssl/": {"t": "Renouvellement SSL : 3 pannes | SOUINIHOSTING", "d": "Un certificat qui expire un samedi soir coupe le site sans prévenir. Les trois pannes de renouvellement les plus fréquentes, et comment les voir venir.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-renouvellement-ssl/\">"}, "/blog/en-404-redirects-and-rotten-links/": {"t": "404 Pages, Redirects & Broken Links | SOUINIHOSTING", "d": "Dead links cost you customers quietly. How to find them, what to redirect and what to let die, and the one habit that keeps a site's links healthy.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/en-404-redirects-and-rotten-links/\">"}, "/blog/ar-tajdid-alkhidma-wa-alfatoura/": {"t": "التجديد والفاتورة: تجنب انقطاع الخدمة | SOUINIHOSTING", "d": "معظم حالات إيقاف المواقع لا علاقة لها بالخادم: بطاقة منتهية، أو بريد لا تقرأه، أو تجديد لم يُدفع. كيف تُغلق هذه الثغرة مرة واحدة.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-tajdid-alkhidma-wa-alfatoura/\">"}, "/blog/fr-ressources-illimitees-ce-qu-elles-cachent/": {"t": "« Ressources illimitées » : les limites | SOUINIHOSTING", "d": "Un hébergement annoncé illimité a toujours des limites écrites ailleurs. Lesquelles vérifier, où les lire et savoir si votre site les atteindra.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-ressources-illimitees-ce-qu-elles-cachent/\">"}, "/blog/en-does-a-small-site-need-a-cdn/": {"t": "Does a Small Site Need a CDN? | SOUINIHOSTING", "d": "A CDN helps some small sites a lot and costs others money for nothing. Three signals that say yes, three that say no, and what to measure first.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/en-does-a-small-site-need-a-cdn/\">"}, "/blog/ar-mata-tantakil-ila-vps/": {"t": "متى تنتقل من الاستضافة المشتركة إلى VPS | SOUINIHOSTING", "d": "خمس علامات تقول إن الوقت حان، وثلاثة أسباب تجعل الانتقال خطأً، وما تحسبه قبل أن تدفع أكثر.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-mata-tantakil-ila-vps/\">"}, "/blog/fr-tester-ses-sauvegardes/": {"t": "Tester ses sauvegardes avant la panne | SOUINIHOSTING", "d": "Une sauvegarde non testée n'est pas une protection. Ce que vérifie une restauration d'essai et comment la faire sans toucher à la production.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-tester-ses-sauvegardes/\">"}, "/blog/en-what-a-staging-copy-buys-you/": {"t": "What a Staging Copy Buys You | SOUINIHOSTING", "d": "A staging copy helps catch broken updates before launch. See what it catches, what it misses and how to run one without a second hosting plan.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/en-what-a-staging-copy-buys-you/\">"}, "/blog/ar-awal-yawm-fi-lawhat-alistidaafa/": {"t": "أول يوم على لوحة الاستضافة: 10 إعدادات | SOUINIHOSTING", "d": "ساعة واحدة في اليوم الأول توفّر عليك أسابيع من المشاكل: البريد، والنسخ الاحتياطي، والشهادة، والحدود، وما يجب أن تكتبه في مكان تجده بعد ستة أشهر.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-awal-yawm-fi-lawhat-alistidaafa/\">"}, "/blog/fr-ou-passe-votre-espace-disque/": {"t": "Espace disque plein : où vont vos Go | SOUINIHOSTING", "d": "Le site pèse 200 Mo et le compte affiche 4 Go. Les coupables habituels, dans l'ordre, et la commande qui donne la réponse en une minute.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-ou-passe-votre-espace-disque/\">"}, "/blog/fr-ce-que-votre-facture-ne-dit-pas/": {"t": "Facture d'hébergement : les oublis | SOUINIHOSTING", "d": "Limites en chiffres, endroit des sauvegardes, durée de migration : ce qu'une facture d'hébergement ne dit jamais, et les questions à poser avant de payer.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-ce-que-votre-facture-ne-dit-pas/\">"}, "/blog/en-reading-a-server-error-log/": {"t": "Reading a Server Error Log | SOUINIHOSTING", "d": "The log is the only honest witness to what the server did at three in the morning. How to read it without drowning in ten thousand lines.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/en-reading-a-server-error-log/\">"}, "/blog/en-phishing-email-hosting-account/": {"t": "Spot Hosting Account Phishing Emails | SOUINIHOSTING", "d": "Hosting logins are worth stealing, so the emails that target them look like the real thing. Four checks that settle it before you click.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/en-phishing-email-hosting-account/\">"}, "/blog/ar-qiraat-taqarir-alzwwar/": {"t": "كيف تقرأ تقارير الزوار في لوحة الاستضافة | SOUINIHOSTING", "d": "إحصائيات المستضيف أداة قياس سريعة لا أداة تحليل: ما تعطيه، وما لا تعطيه، وثلاثة أخطاء شائعة في قراءتها.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-qiraat-taqarir-alzwwar/\">"}, "/blog/ar-chat-vs-ticket/": {"t": "متى تكتب في الدردشة ومتى ترسل تذكرة دعم | SOUINIHOSTING", "d": "الفرق بين قناة سريعة وقناة تُتابع، وكيف تكتب رسالة دعم تصل إلى الحل من المرة الأولى.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-chat-vs-ticket/\">"}, "/blog/should-you-show-prices-on-your-website/": {"t": "Should You Show Prices on Your Website? | SOUINIHOSTING", "d": "Hiding the price loses more customers than it protects. What to publish, how to word a range, and the three cases where hiding it is still the right call.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/should-you-show-prices-on-your-website/\">"}, "/blog/fr-quelle-adresse-email-professionnelle/": {"t": "Quelle adresse e-mail pro choisir | SOUINIHOSTING", "d": "contact@, info@ ou prenom@ : quelles adresses créer au départ, lesquelles éviter et comment organiser vos boîtes mail sans rien perdre.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-quelle-adresse-email-professionnelle/\">"}, "/blog/fr-petit-site-gros-trafic/": {"t": "Petit site, gros trafic : ce qui casse | SOUINIHOSTING", "d": "Un pic de trafic fait tomber un site rarement à cause du CPU. Voici l'ordre réel des ruptures et trois chiffres à mesurer avant de payer plus.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-petit-site-gros-trafic/\">"}, "/blog/en-php-version-changed/": {"t": "When Your Host Changes Your PHP Version | SOUINIHOSTING", "d": "Hosts move PHP branches on their own. Here is what breaks when they do, and the five-minute check that catches it before your visitors do.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/en-php-version-changed/\">"}, "/blog/ar-kitabat-safhat-khadama/": {"t": "كيف تكتب صفحة خدمة تجلب العملاء | SOUINIHOSTING", "d": "بنية صفحة خدمة واحدة واضحة: لمن هي، ماذا تشمل، كم تكلف، وكيف يطلبها الزائر. مع الأخطاء التي تجعل الصفحة تُقرأ ولا تُترجم إلى طلبات.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-kitabat-safhat-khadama/\">"}, "/blog/ar-cache-stale-pages/": {"t": "لماذا يرى زوارك نسخة الأمس من موقعك | SOUINIHOSTING", "d": "أربع طبقات كاش تخدم الزائر نسخة محفوظة، وكيف تتحقق من أيها المسؤول في دقيقتين بعد كل نشر.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-cache-stale-pages/\">"}, "/blog/fr-combien-de-temps-pour-un-site/": {"t": "Délai pour lancer un site vitrine | SOUINIHOSTING", "d": "Planning réaliste d'un site de cinq à dix pages : ce qui prend du temps, ce qui va vite et ce qu'il faut préparer pour ne pas bloquer le projet.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-combien-de-temps-pour-un-site/\">"}, "/blog/five-security-settings-for-a-small-business-site/": {"t": "5 Security Settings for Small Sites | SOUINIHOSTING", "d": "Simple fixes that stop most break-ins: updates, unique passwords with 2FA, fewer add-ons, real backups and alerts when something changes.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/five-security-settings-for-a-small-business-site/\">"}, "/blog/ar-shahadat-ssl-wa-ahammiyatuha/": {"t": "شهادة SSL: أهميتها وماذا يحدث بدونها | SOUINIHOSTING", "d": "ماذا تعني علامة القفل في المتصفح، وكيف تعمل الشهادة، ولماذا ترفض المتصفحات الموقع بدونها، وكيف تفعّلها على نطاقك في دقائق.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-shahadat-ssl-wa-ahammiyatuha/\">"}, "/blog/why-your-contact-form-emails-land-in-spam/": {"t": "Why Contact Form Emails Hit Spam | SOUINIHOSTING", "d": "Your form submits, yet the email never arrives. Learn what sending domain, SPF, DKIM and DMARC do, and how to test your mail in ten minutes.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/why-your-contact-form-emails-land-in-spam/\">"}, "/blog/fr-changer-hebergeur-email/": {"t": "Changer d'hébergeur e-mail sans perte | SOUINIHOSTING", "d": "Étapes pour migrer vos boîtes mail : inventaire, copie des messages, bascule des MX et période où les deux systèmes restent actifs.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-changer-hebergeur-email/\">"}, "/blog/ar-lmada-la-yazhar-mawqieuk-fi-google/": {"t": "لماذا لا يظهر موقعك في نتائج جوجل | SOUINIHOSTING", "d": "الموقع يعمل لكن لا أحد يجده؟ الأسباب الشائعة التي تمنع الفهرسة، وكيف تتأكد من كل واحد منها في دقائق، وما تفعله بعد ذلك.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-lmada-la-yazhar-mawqieuk-fi-google/\">"}, "/blog/fr-nom-de-domaine-expire/": {"t": "Nom de domaine expiré : quoi faire | SOUINIHOSTING", "d": "Pourquoi un domaine expire sans prévenir, la période de grâce pour agir et comment éviter de perdre votre nom par oubli de renouvellement.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-nom-de-domaine-expire/\">"}, "/blog/before-you-publish-a-new-website/": {"t": "10 Checks Before Launching a Website | SOUINIHOSTING", "d": "A pre-launch checklist covering links, forms, mail, redirects, backups, search settings and the small details that finish a new site.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/before-you-publish-a-new-website/\">"}, "/blog/ar-itlaq-matjar-iliktruni/": {"t": "إطلاق متجر إلكتروني صغير بأقل تكلفة | SOUINIHOSTING", "d": "الخطوات التي تحتاجها فعلاً لفتح متجر صغير: النطاق، الاستضافة، المنصة، الدفع، والشحن، وما يمكن تأجيله إلى ما بعد أول طلب.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-itlaq-matjar-iliktruni/\">"}, "/blog/when-your-website-goes-down/": {"t": "What to Do When Your Site Goes Down | SOUINIHOSTING", "d": "An order of operations for the first ten minutes of an outage: check from outside, read the error, review changes and document evidence.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/when-your-website-goes-down/\">"}, "/blog/fr-mutualise-vps-serveur-dedie/": {"t": "Mutualisé, VPS ou dédié : choisir | SOUINIHOSTING", "d": "Ce que chaque type d'hébergement partage réellement, les trois questions qui décident, et pourquoi un site vitrine n'a pas besoin d'une machine entière.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-mutualise-vps-serveur-dedie/\">"}, "/blog/ar-mawqie-bati-asbab-wa-hulul/": {"t": "موقعك بطيء؟ سبعة أسباب شائعة وكيف تحلها | SOUINIHOSTING", "d": "لماذا يصبح الموقع بطيئاً، وكيف تقيس السرعة فعلاً، وما الإصلاحات التي تعطي أكبر فرق قبل أن تدفع مقابل ترقية الخادم.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-mawqie-bati-asbab-wa-hulul/\">"}, "/blog/professional-email-on-your-own-domain/": {"t": "Business Email on Your Own Domain | SOUINIHOSTING", "d": "Why sales@yourcompany reads differently from a free mailbox, how mail on a domain actually works, and the steps to set it up without losing messages.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/professional-email-on-your-own-domain/\">"}, "/blog/fr-choisir-un-nom-de-domaine/": {"t": "Choisir un nom de domaine | SOUINIHOSTING", "d": "Extension, longueur, prononciation, historique et titulaire du compte : les points à vérifier avant d'enregistrer le nom de votre entreprise.", "hl": "<link rel=\"alternate\" hreflang=\"fr\" href=\"https://souinihosting-site.pages.dev/blog/fr-choisir-un-nom-de-domaine/\">"}, "/blog/ar-himayat-almawqie-min-fiqdan-albayanat/": {"t": "النسخ الاحتياطي: لا تفقد موقعك بيوم واحد | SOUINIHOSTING", "d": "ما الذي يمكن أن يضيع من موقعك، وكيف تصنع نسخة احتياطية تعمل فعلاً، وكم مرة تأخذها، وكيف تتأكد أنها قابلة للاستعادة قبل أن تحتاجها.", "hl": "<link rel=\"alternate\" hreflang=\"ar\" href=\"https://souinihosting-site.pages.dev/blog/ar-himayat-almawqie-min-fiqdan-albayanat/\">"}, "/blog/choose-a-web-hosting-plan/": {"t": "How to Choose a Web Hosting Plan | SOUINIHOSTING", "d": "What to look at before you buy hosting: disk and traffic limits, mail accounts, databases, the control panel, and the price you actually pay in year one.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/choose-a-web-hosting-plan/\">"}, "/blog/move-a-website-without-downtime/": {"t": "Move a Website Without Downtime | SOUINIHOSTING", "d": "A practical migration order: copy files, copy the database, test on the new server, then switch DNS and wait for propagation.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/move-a-website-without-downtime/\">"}, "/blog/why-a-company-needs-a-real-site/": {"t": "A Facebook Page Is Not a Website | SOUINIHOSTING", "d": "A page on a social network is rented space. A site on your own domain is the one place you control: your address, your prices, your archive, your e-mail.", "hl": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://souinihosting-site.pages.dev/blog/why-a-company-needs-a-real-site/\">"}};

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
      image: meta.image || "",
      html: markdown(body),
    };
  }).sort((a, b) => (a.date < b.date ? 1 : -1));
}

const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 22h13a6 6 0 0 0 1.2-11.9A8 8 0 0 0 8.4 12 5 5 0 0 0 9 22z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 17.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 20.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const FAVICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0a2540"/><path d="M10 21h12a5 5 0 0 0 1-9.9A7 7 0 0 0 9.4 12 4.2 4.2 0 0 0 10 21z" fill="none" stroke="#4fc3ff" stroke-width="2" stroke-linejoin="round"/><path d="M12 17h8M12 19.5h5" stroke="#12b5a5" stroke-width="1.8" stroke-linecap="round"/></svg>';

const pagePath = (lang, page) => (page === "index" ? (lang === "en" ? "index.html" : lang + ".html") : (lang === "en" ? page + ".html" : lang + "-" + page + ".html"));

const finalPath = (lang, page) =>
  page === "404" ? null :
  page === "index" ? (lang === "en" ? "/" : "/" + lang) :
  page === "plans" ? (lang === "en" ? "/plans" : "/" + lang + "-plans") :
  (lang === "en" ? "/" + page : "/" + lang + "-" + page);

const plansHref = (lang) => finalPath(lang, "plans");

function header(lang, page) {
  const nav = NAV[lang].map(([k, label]) => `<a href="${finalPath(lang, k)}"${k === page ? ' class="active"' : ""}>${label}</a>`).join("");
  const langs = LANGS.map((lg) => `<a href="${finalPath(lg, page === "404" ? "index" : page)}"${lg === lang ? ' class="active"' : ""}>${LABEL[lg]}</a>`).join("");
  return `<header class="site-head"><div class="wrap head-inner">
  <a class="brand" href="${finalPath(lang, "index")}"><span class="brand-mark">${LOGO}</span><span class="brand-name">SOUINI<span>HOSTING</span></span></a>
  <nav class="main-nav">${nav}<a href="/blog/">${ARTICLES_LABEL[lang]}</a></nav>
  <div class="lang-switch">${langs}</div>
</div></header>`;
}

function footer(lang) {
  const t = COPY[lang];
  const nav = NAV[lang].map(([k, label]) => `<li><a href="${finalPath(lang, k)}">${label}</a></li>`).join("") + `<li><a href="/blog/">${ARTICLES_LABEL[lang]}</a></li>`;
  const langs = LANGS.map((lg) => `<li><a href="${finalPath(lg, "index")}">${LABEL[lg]}</a></li>`).join("");
  return `<footer class="site-foot"><div class="wrap foot-grid">
  <div><div class="brand-name small">SOUINI<span>HOSTING</span></div><p class="muted">${esc(t.foot_company_text)}</p></div>
  <div><h4>${esc(t.foot_nav)}</h4><ul>${nav}</ul></div>
  <div><h4>${esc(t.foot_contact)}</h4><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="${ORDER_URL}" target="_blank" rel="noopener">souini.online</a></li></ul></div>
  <div><h4>${esc(t.foot_langs)}</h4><ul>${langs}</ul></div>
</div><div class="wrap foot-legal"><p>${esc(t.foot_legal)}</p><p>&copy; 2026 SOUINIHOSTING. ${esc(t.rights)}</p></div></footer>`;
}

function shell(lang, page, title, description, body, extraHead = "") {
  const dir = lang === "ar" ? "rtl" : "ltr";
  const fp = finalPath(lang, page);
  const seo = fp ? SEO[fp] : null;
  if (seo && seo.t) title = seo.t;
  if (seo && seo.d) description = seo.d;
  const canonical = fp ? `<link rel="canonical" href="${SITE}${fp}">` : "";
  const alternates = seo && seo.hl ? seo.hl : "";
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="7vjmT6gnjMRL1qKNvgzZPh3hfTfeMMsUhv1iPY50VPk" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${canonical}
${alternates}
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
  <div class="hero-actions"><a class="btn btn-solid" href="${plansHref(lang)}">${esc(t.cta_plan)}</a>
  <a class="btn btn-ghost" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a></div></div>
  ${planCard(lang)}</div></section>
<section class="section"><div class="wrap"><h2>${esc(t.features_title)}</h2><div class="grid three">${feats}</div></div></section>
<section class="section alt"><div class="wrap two-col"><div><h2>${esc(t.dc_title)}</h2><p>${esc(t.dc_text)}</p></div><ul class="dc-list">${dc}</ul></div></section>
<section class="section"><div class="wrap two-col"><div><h2>${esc(t.who_title)}</h2><p>${esc(t.who_text)}</p></div>
<div><h2>${esc(t.more_title)}</h2><p>${esc(t.more_text)}</p><a class="link" href="${plansHref(lang)}">${esc(t.cta_plan)} &rarr;</a></div></div></section>
${latest.length ? `<section class="section alt"><div class="wrap"><h2>${esc(ARTICLES_LABEL[lang])}</h2>${articleList(lang, latest, 3)}<p style="margin-top:26px"><a class="link" href="/blog/">${esc(BLOG_TITLE[lang])} &rarr;</a></p></div></section>` : ""}
<section class="section cta-band"><div class="wrap cta-inner"><div><h2>${esc(t.cta_title)}</h2><p>${esc(t.cta_text)}</p></div>
<div class="cta-actions"><a class="btn btn-solid" href="${ORDER_URL}" target="_blank" rel="noopener">${esc(t.cta_order)}</a>
<a class="btn btn-ghost" href="${finalPath(lang, "contact")}">${esc(t.contact_title)}</a></div></div></section>`;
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
<div class="cta-actions"><a class="btn btn-solid" href="${finalPath(lang, "contact")}">${esc(t.contact_title)}</a>
<a class="btn btn-ghost" href="${finalPath(lang, "plans")}">${esc(t.cta_plan)}</a></div></div></section>`;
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
  const cover = article.image ? `<figure class="article-cover"><img src="${esc(article.image)}" alt="${esc(article.title)}" width="1200" height="675" decoding="async"></figure>` : "";
  const body = `<section class="page-head"><div class="wrap"><p class="article-date">${esc(article.date)}</p><h1>${esc(article.title)}</h1><p class="lead">${esc(article.description)}</p></div></section>
<section class="section"><div class="wrap article-body">${cover}
${article.html}
<p style="margin-top:34px"><a class="link" href="/blog/">&larr; ${esc(BLOG_TITLE[article.lang])}</a></p></div></section>
${related.length ? `<section class="section alt"><div class="wrap"><h2>${esc(ARTICLES_LABEL[article.lang])}</h2>${articleList(article.lang, related)}</div></section>` : ""}`;
  return `<!doctype html>
<html lang="${article.lang}" dir="${article.lang === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="7vjmT6gnjMRL1qKNvgzZPh3hfTfeMMsUhv1iPY50VPk" />
<title>${esc((SEO["/blog/" + article.slug + "/"] || {}).t || article.title + " | SOUINIHOSTING")}</title>
<meta name="description" content="${esc((SEO["/blog/" + article.slug + "/"] || {}).d || article.description)}">
<link rel="canonical" href="${SITE}/blog/${article.slug}/">
${(SEO["/blog/" + article.slug + "/"] || {}).hl || `<link rel="alternate" hreflang="${article.lang}" href="${SITE}/blog/${article.slug}/">`}
<meta property="og:title" content="${esc(article.title)}">
<meta property="og:description" content="${esc(article.description)}">
<meta property="og:type" content="article">
${article.image ? `<meta property="og:image" content="${SITE}${esc(article.image)}">` : ""}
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
  const rows = articles.map((a) => `<article class="card article-card">${a.image ? `<img class="card-thumb" src="${esc(a.image)}" alt="" width="1200" height="675" loading="lazy" decoding="async">` : ""}<p class="article-date">${esc(a.date)}</p><h3><a href="/blog/${a.slug}/">${esc(a.title)}</a></h3><p>${esc(a.description)}</p><a class="link" href="/blog/${a.slug}/">Read the article &rarr;</a></article>`).join("");
  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="7vjmT6gnjMRL1qKNvgzZPh3hfTfeMMsUhv1iPY50VPk" />
<title>${esc(SEO["/blog/"] ? SEO["/blog/"].t : BLOG_TITLE.en + " | SOUINIHOSTING")}</title>
<meta name="description" content="${esc(SEO["/blog/"] ? SEO["/blog/"].d : BLOG_LEAD.en)}">
<link rel="canonical" href="${SITE}/blog/">
${SEO["/blog/"] ? SEO["/blog/"].hl : ""}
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

// ---- Plan pages: /plans/ and /fr/plans/ ----
const PLANS = {
  en: {
    indexTitle: "Cloud hosting plans: StarterPlus and Professional | Souini Hosting",
    indexDesc: "Two cloud hosting plans side by side: StarterPlus at 3.92 USD a month, Professional at 8.67 USD a month, both billed yearly with a 30-day money-back guarantee.",
    indexH1: "Two plans, side by side",
    indexLead: "Both plans run on the same platform, in the same five data centres, with the same 24/7 support and 30-day money-back guarantee. The difference is how many sites you run and what they need.",
    specsTitle: "What is included",
    dcTitle: "Where your site lives",
    dcText: "Choose a data centre in Chicago, Coventry, Pori, Sofia or Sydney. The plan features and the price are the same in every location.",
    compareTitle: "Compare the two plans",
    orderNote: "Orders, renewals and the client area are handled on souini.online.",
    starterplus: {
      name: "StarterPlus",
      buyer: "For a business that runs a handful of websites.",
      title: "StarterPlus Cloud Hosting, 3.92 USD a Month | Souini Hosting",
      desc: "Cloud hosting for a small business: 5 domains, 500 mailboxes, 20 MySQL databases, NVMe storage and 24/7 support. 3.92 USD a month, 47.00 a year.",
      h1: "StarterPlus: cloud hosting for a business with a few sites",
      intro: "StarterPlus is the plan for a business that runs a handful of websites and wants one bill instead of five. It carries five hosted domains, unlimited subdomains, 500 email accounts and 20 MySQL databases, on NVMe storage with no disk-space cap and no monthly traffic cap.\n\nEverything you need to publish is already inside the price: the multi-language control panel, a one-click installer for more than 40 applications, ModSecurity, WHOIS privacy, storage and mail on ZFS, and the choice of a data centre in Chicago, Coventry, Pori, Sofia or Sydney.\n\nYou pay 47.00 USD once for twelve months, which is 3.92 USD a month, and the plan is covered by a 30-day money-back guarantee. Support is available around the clock, and the helpdesk answers a ticket in under an hour.\n\nIt suits a studio, a shop with a catalogue site, a consultant running a few client domains, or anyone moving off a host that charges per site. When five domains is no longer enough, Professional lifts the limits without a migration.",
      price: "$3.92", period: "/mo", billing: "Billed yearly at $47.00",
      cta: "Order StarterPlus, 47.00 USD a year",
      secondary: "See everything the plan includes",
      order: "https://souini.online/order/?s_l=en&s_id=292794&plan=1",
      trust: ["30-day money-back guarantee", "99.9% uptime", "Support 24/7", "Ticket reply under one hour"],
      specs: [["Hosted domains", "5"], ["Subdomains", "Unlimited"], ["E-mail accounts", "500"], ["MySQL databases", "20"], ["Storage", "NVMe, no disk-space cap"], ["Monthly traffic", "No cap"], ["VPN traffic", "15 GB"], ["Control panel", "Multilingual"], ["Installer", "1-click, more than 40 applications"], ["Security", "ModSecurity, WHOIS privacy"], ["Storage and mail", "ZFS"], ["Uptime", "99.9%"], ["Support", "24/7, ticket reply under one hour"]],
      ld: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "StarterPlus Cloud Web Hosting",
  "description": "Cloud hosting with 5 hosted domains, unlimited subdomains, 500 email accounts, 20 MySQL databases, NVMe storage and unlimited monthly traffic. Billed 47.00 USD for 12 months.",
  "image": "https://souini.online/template2/img/cloud-hosting-03.png",
  "brand": { "@type": "Brand", "name": "Souini Hosting" },
  "offers": {
    "@type": "Offer",
    "url": "https://souini.online/linux-cloud-web-hosting-services/starterplus/",
    "price": "47.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": { "@type": "Organization", "name": "Souini Hosting" },
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": "3.92",
      "priceCurrency": "USD",
      "unitCode": "MON",
      "billingDuration": { "@type": "QuantitativeValue", "value": 12, "unitCode": "MON" }
    }
  }
}
</script>`
    },
    professional: {
      name: "Professional",
      buyer: "For a business that has stopped counting its sites.",
      title: "Professional Hosting, 8.67 USD a Month | Souini Hosting",
      desc: "Unlimited domains, mailboxes and MySQL databases, with Python, PHP, PostgreSQL, Varnish and Node.js. 8.67 USD a month, 104.00 USD a year.",
      h1: "Professional: cloud hosting for many sites, one account",
      intro: "Professional is for the business that has stopped counting sites. Domains, mailboxes, MySQL databases, subdomains and FTP accounts are all unlimited, on NVMe storage with no disk-space cap and no monthly traffic cap, plus 25 GB of VPN traffic.\n\nIt is the plan for work that needs more than a website. PHP, Python and Perl run alongside MySQL and PostgreSQL, with more than 9,000 Perl modules available, InnoDB tables and external MySQL connections. Memcached, Varnish and Node.js are built into the control panel to cache what a dynamic site serves most often.\n\nYou pay 104.00 USD once for twelve months, which is 8.67 USD a month, covered by the same 30-day money-back guarantee as every other plan. Support is available around the clock, the helpdesk answers a ticket in under an hour, and the platform carries a 99.9% uptime guarantee.\n\nIt suits a small agency hosting client sites, an online shop with a growing catalogue, a community site, or a developer who wants one account for several projects. Everything in StarterPlus is here with the ceilings removed.",
      price: "$8.67", period: "/mo", billing: "Billed yearly at $104.00",
      cta: "Order Professional, 104.00 USD a year",
      secondary: "Compare Professional with StarterPlus",
      order: "https://souini.online/order/?s_l=en&s_id=292794&plan=2",
      trust: ["30-day money-back guarantee", "99.9% uptime", "Support 24/7", "Ticket reply under one hour"],
      specs: [["Hosted domains", "Unlimited"], ["Subdomains", "Unlimited"], ["E-mail accounts", "Unlimited"], ["MySQL databases", "Unlimited"], ["FTP accounts", "Unlimited"], ["Storage", "NVMe, no disk-space cap"], ["Monthly traffic", "No cap"], ["VPN traffic", "25 GB"], ["Languages", "PHP, Python, Perl"], ["Databases", "MySQL, PostgreSQL, InnoDB, external MySQL connections"], ["Perl modules", "More than 9,000"], ["Accelerators", "Memcached, Varnish, Node.js"], ["Uptime", "99.9%"], ["Support", "24/7, ticket reply under one hour"]],
      ld: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Professional Cloud Web Hosting",
  "description": "Cloud hosting with unlimited hosted domains, unlimited email accounts, unlimited MySQL databases, 25 GB VPN traffic, PHP, Python, Perl, PostgreSQL, Varnish and Node.js. Billed 104.00 USD for 12 months.",
  "image": "https://souini.online/template2/img/hosting-platform-03.png",
  "brand": { "@type": "Brand", "name": "Souini Hosting" },
  "offers": {
    "@type": "Offer",
    "url": "https://souini.online/linux-cloud-web-hosting-services/professional/",
    "price": "104.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": { "@type": "Organization", "name": "Souini Hosting" },
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": "8.67",
      "priceCurrency": "USD",
      "unitCode": "MON",
      "billingDuration": { "@type": "QuantitativeValue", "value": 12, "unitCode": "MON" }
    }
  }
}
</script>`
    }
  },
  fr: {
    indexTitle: "Hébergement cloud : StarterPlus et Professional | Souini Hosting",
    indexDesc: "Deux offres d'hébergement cloud côte à côte : StarterPlus à 3,92 USD par mois, Professional à 8,67 USD par mois, facturées annuellement avec une garantie de remboursement de 30 jours.",
    indexH1: "Deux offres, côte à côte",
    indexLead: "Les deux offres tournent sur la même plateforme, dans les mêmes cinq centres de données, avec le même support 24/7 et la même garantie de remboursement de 30 jours. La différence tient au nombre de sites et à leurs besoins.",
    specsTitle: "Ce qui est compris",
    dcTitle: "Où se trouve votre site",
    dcText: "Choisissez un centre de données à Chicago, Coventry, Pori, Sofia ou Sydney. Les fonctions et le prix sont les mêmes dans chaque centre.",
    compareTitle: "Comparer les deux offres",
    orderNote: "Les commandes, les renouvellements et l'espace client sont gérés sur souini.online.",
    starterplus: {
      name: "StarterPlus",
      buyer: "Pour une entreprise qui gère quelques sites.",
      title: "Hébergement StarterPlus 3,92 USD/mois | Souini Hosting",
      desc: "Hébergement cloud pour une petite entreprise: 5 domaines, 500 boîtes mail, 20 bases MySQL, NVMe et support 24/7. 3,92 USD par mois, 47,00 par an.",
      h1: "StarterPlus: l'hébergement cloud d'une entreprise qui gère quelques sites",
      intro: "StarterPlus est le forfait d'une entreprise qui gère quelques sites et préfère une seule facture. Il comprend cinq domaines hébergés, un nombre illimité de sous-domaines, 500 comptes e-mail et 20 bases de données MySQL, sur stockage NVMe sans quota d'espace disque ni plafond de trafic mensuel.\n\nTout ce qu'il faut pour publier est déjà compris dans le prix: le panneau de contrôle multilingue, un installateur en un clic pour plus de 40 applications, ModSecurity, la protection des données WHOIS, le stockage et la messagerie sur ZFS, et le choix d'un centre de données à Chicago, Coventry, Pori, Sofia ou Sydney.\n\nVous payez 47,00 USD une fois pour douze mois, soit 3,92 USD par mois, et le forfait est couvert par une garantie de remboursement de 30 jours. Le support est disponible 24/7 et le délai de réponse à un ticket est inférieur à une heure.\n\nIl convient à un studio, à une boutique avec un site catalogue, à un consultant qui gère les domaines de ses clients, ou à quiconque quitte un hébergeur qui facture au site. Quand cinq domaines ne suffisent plus, Professional relève les limites sans migration.",
      price: "3,92 $", period: "/mois", billing: "Facturé 47,00 $ par an",
      cta: "Commander StarterPlus, 47,00 USD par an",
      secondary: "Voir tout ce que le forfait comprend",
      order: "https://souini.online/order/?s_l=fr&s_id=292794&plan=1",
      trust: ["Garantie de remboursement de 30 jours", "Disponibilité 99,9 %", "Support 24/7", "Réponse à un ticket en moins d'une heure"],
      specs: [["Domaines hébergés", "5"], ["Sous-domaines", "Illimités"], ["Comptes e-mail", "500"], ["Bases MySQL", "20"], ["Stockage", "NVMe, sans quota d'espace disque"], ["Trafic mensuel", "Sans plafond"], ["Trafic VPN", "15 Go"], ["Panneau de contrôle", "Multilingue"], ["Installateur", "1 clic, plus de 40 applications"], ["Sécurité", "ModSecurity, protection WHOIS"], ["Stockage et messagerie", "ZFS"], ["Disponibilité", "99,9 %"], ["Support", "24/7, réponse à un ticket en moins d'une heure"]],
      ld: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "StarterPlus Cloud Web Hosting",
  "description": "Cloud hosting with 5 hosted domains, unlimited subdomains, 500 email accounts, 20 MySQL databases, NVMe storage and unlimited monthly traffic. Billed 47.00 USD for 12 months.",
  "image": "https://souini.online/template2/img/cloud-hosting-03.png",
  "brand": { "@type": "Brand", "name": "Souini Hosting" },
  "offers": {
    "@type": "Offer",
    "url": "https://souini.online/linux-cloud-web-hosting-services/starterplus/",
    "price": "47.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": { "@type": "Organization", "name": "Souini Hosting" },
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": "3.92",
      "priceCurrency": "USD",
      "unitCode": "MON",
      "billingDuration": { "@type": "QuantitativeValue", "value": 12, "unitCode": "MON" }
    }
  }
}
</script>`
    },
    professional: {
      name: "Professional",
      buyer: "Pour une entreprise qui a cessé de compter ses sites.",
      title: "Hébergement Professional 8,67 USD/mois | Souini Hosting",
      desc: "Domaines, boîtes mail et bases MySQL illimités, avec Python, PHP, PostgreSQL, Varnish et Node.js. 8,67 USD par mois, 104,00 USD par an.",
      h1: "Professional: l'hébergement cloud de plusieurs sites sur un seul compte",
      intro: "Professional s'adresse à l'entreprise qui a cessé de compter ses sites. Les domaines, les boîtes mail, les bases MySQL, les sous-domaines et les comptes FTP sont illimités, sur stockage NVMe sans quota d'espace disque ni plafond de trafic mensuel, avec 25 Go de trafic VPN.\n\nC'est le forfait d'un travail qui va au-delà d'un site vitrine. PHP, Python et Perl tournent aux côtés de MySQL et PostgreSQL, avec plus de 9 000 modules Perl, les tables InnoDB et les connexions MySQL externes. Memcached, Varnish et Node.js sont intégrés au panneau de contrôle pour mettre en cache ce qu'un site dynamique sert le plus souvent.\n\nVous payez 104,00 USD une fois pour douze mois, soit 8,67 USD par mois, avec la même garantie de remboursement de 30 jours que les autres forfaits. Le support est disponible 24/7, le délai de réponse à un ticket est inférieur à une heure, et la plateforme est couverte par une garantie de disponibilité de 99,9 %.\n\nIl convient à une petite agence qui héberge les sites de ses clients, à une boutique en ligne dont le catalogue grandit, à un site communautaire, ou à un développeur qui veut un seul compte pour plusieurs projets. Tout StarterPlus est ici, sans les plafonds.",
      price: "8,67 $", period: "/mois", billing: "Facturé 104,00 $ par an",
      cta: "Commander Professional, 104,00 USD par an",
      secondary: "Comparer Professional et StarterPlus",
      order: "https://souini.online/order/?s_l=fr&s_id=292794&plan=2",
      trust: ["Garantie de remboursement de 30 jours", "Disponibilité 99,9 %", "Support 24/7", "Réponse à un ticket en moins d'une heure"],
      specs: [["Domaines hébergés", "Illimités"], ["Sous-domaines", "Illimités"], ["Comptes e-mail", "Illimités"], ["Bases MySQL", "Illimitées"], ["Comptes FTP", "Illimités"], ["Stockage", "NVMe, sans quota d'espace disque"], ["Trafic mensuel", "Sans plafond"], ["Trafic VPN", "25 Go"], ["Langages", "PHP, Python, Perl"], ["Bases de données", "MySQL, PostgreSQL, InnoDB, connexions MySQL externes"], ["Modules Perl", "Plus de 9 000"], ["Accélérateurs", "Memcached, Varnish, Node.js"], ["Disponibilité", "99,9 %"], ["Support", "24/7, réponse à un ticket en moins d'une heure"]],
      ld: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Professional Cloud Web Hosting",
  "description": "Cloud hosting with unlimited hosted domains, unlimited email accounts, unlimited MySQL databases, 25 GB VPN traffic, PHP, Python, Perl, PostgreSQL, Varnish and Node.js. Billed 104.00 USD for 12 months.",
  "image": "https://souini.online/template2/img/hosting-platform-03.png",
  "brand": { "@type": "Brand", "name": "Souini Hosting" },
  "offers": {
    "@type": "Offer",
    "url": "https://souini.online/linux-cloud-web-hosting-services/professional/",
    "price": "104.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": { "@type": "Organization", "name": "Souini Hosting" },
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": "8.67",
      "priceCurrency": "USD",
      "unitCode": "MON",
      "billingDuration": { "@type": "QuantitativeValue", "value": 12, "unitCode": "MON" }
    }
  }
}
</script>`
    }
  }
};

const PLAN_KEYS = ["starterplus", "professional"];

function planPath(lang, key) {
  return (lang === "en" ? "/plans/" : "/fr/plans/") + (key ? key + "/" : "");
}

function planShell(lang, path, title, desc, body, extraHead) {
  return `<!doctype html>
<html lang="${lang}" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc((SEO[path] || {}).t || title)}</title>
<meta name="description" content="${esc((SEO[path] || {}).d || desc)}">
<link rel="canonical" href="${SITE}${path}">
${(SEO[path] || {}).hl || ""}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="product">
<meta name="theme-color" content="#0a2540">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
${extraHead || ""}</head>
<body>
<a class="skip" href="#main">${esc(COPY[lang].nav_skip)}</a>
${header(lang, "plans")}
<main id="main">
${body}
</main>
${footer(lang)}
</body>
</html>
`;
}

function planPage(lang, key) {
  const t = PLANS[lang][key];
  const otherKey = key === "starterplus" ? "professional" : "starterplus";
  const other = PLANS[lang][otherKey];
  const home = finalPath(lang, "index");
  const idx = planPath(lang);
  const intro = t.intro.split("\n\n").map((p) => `<p>${esc(p)}</p>`).join("");
  const rows = t.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("");
  const trust = t.trust.map((x) => `<li>${esc(x)}</li>`).join("");
  const body = `<section class="page-head"><div class="wrap">
  <p class="article-date"><a href="${home}">${lang === "en" ? "Home" : "Accueil"}</a> / <a href="${idx}">${lang === "en" ? "Plans" : "Offres"}</a> / ${esc(t.name)}</p>
  <h1>${esc(t.h1)}</h1>
  <p class="lead">${esc(t.buyer)}</p>
</div></section>
<section class="section"><div class="wrap plan-page">
  <div class="plan-hero">
    <div class="plan-card">
      <div class="plan-head"><h2 class="plan-name">${esc(t.name)}</h2>
      <div class="plan-price"><span class="amount">${esc(t.price)}</span><span class="period">${esc(t.period)}</span></div>
      <p class="plan-billing">${esc(t.billing)}</p></div>
      <a class="btn btn-solid" href="${t.order}" target="_blank" rel="noopener">${esc(t.cta)}</a>
      <p class="fineprint">${esc(t.trust[0])}.</p>
    </div>
    <div class="plan-intro">${intro}</div>
  </div>
  <ul class="trust-row">${trust}</ul>
  <h2 id="specs">${esc(PLANS[lang].specsTitle)}</h2>
  <table class="spec-table"><tbody>${rows}</tbody></table>
  <h2>${esc(PLANS[lang].dcTitle)}</h2>
  <p>${esc(PLANS[lang].dcText)}</p>
  <div class="plan-links">
    <a class="btn btn-ghost" href="${planPath(lang, otherKey)}">${esc(t.secondary)}</a>
    <a class="link" href="${idx}">${esc(PLANS[lang].compareTitle)} &rarr;</a>
  </div>
  <p class="fineprint" style="margin-top:26px">${esc(PLANS[lang].orderNote)}</p>
</div></section>`;
  return planShell(lang, planPath(lang, key), t.title, t.desc, body, t.ld);
}

function plansIndexPage(lang) {
  const t = PLANS[lang];
  const home = finalPath(lang, "index");
  const cards = PLAN_KEYS.map((key) => {
    const p = t[key];
    const lines = p.specs.slice(0, 5).map(([k, v]) => `<li><strong>${esc(k)}:</strong> ${esc(v)}</li>`).join("");
    return `<article class="card tall">
      <h2>${esc(p.name)}</h2>
      <p class="lead">${esc(p.buyer)}</p>
      <div class="plan-price"><span class="amount">${esc(p.price)}</span><span class="period">${esc(p.period)}</span></div>
      <p class="plan-billing">${esc(p.billing)}</p>
      <ul class="plan-list">${lines}</ul>
      <a class="btn btn-solid" href="${planPath(lang, key)}">${lang === "en" ? "See the " + esc(p.name) + " plan" : "Voir l'offre " + esc(p.name)}</a>
      <a class="link" href="${p.order}" target="_blank" rel="noopener">${esc(p.cta)}</a>
    </article>`;
  }).join("");
  const body = `<section class="page-head"><div class="wrap">
  <p class="article-date"><a href="${home}">${lang === "en" ? "Home" : "Accueil"}</a></p>
  <h1>${esc(t.indexH1)}</h1>
  <p class="lead">${esc(t.indexLead)}</p>
</div></section>
<section class="section"><div class="wrap"><div class="grid two">${cards}</div></div></section>
<section class="section alt"><div class="wrap"><h2>${esc(t.dcTitle)}</h2><p>${esc(t.dcText)}</p>
<p class="fineprint" style="margin-top:18px">${esc(t.orderNote)}</p></div></section>`;
  return planShell(lang, planPath(lang), t.indexTitle, t.indexDesc, body, "");
}

function writeImages() {
  const src = path.join("assets", "blog");
  if (!fs.existsSync(src)) return;
  const out = path.join("dist", "img", "blog");
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(src)) {
    if (f.endsWith(".b64")) {
      const data = fs.readFileSync(path.join(src, f), "utf8").replace(/\s+/g, "");
      fs.writeFileSync(path.join(out, f.replace(/\.b64$/, "")), Buffer.from(data, "base64"));
    } else if (/\.(jpe?g|png|webp|svg)$/i.test(f)) {
      fs.copyFileSync(path.join(src, f), path.join(out, f));
    }
  }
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
    for (const p of ["index", "plans", "about", "contact"]) urls.push(finalPath(lang, p).replace(/^\//, ""));
  }
  for (const lang of ["en", "fr"]) {
    for (const key of PLAN_KEYS) {
      writeFile(planPath(lang, key).slice(1) + "index.html", planPage(lang, key));
      urls.push(planPath(lang, key).slice(1));
    }
    writeFile(planPath(lang).slice(1) + "index.html", plansIndexPage(lang));
    urls.push(planPath(lang).slice(1));
  }
  writeFile("blog/index.html", blogIndex(articles));
  urls.push("blog/");
  for (const a of articles) {
    writeFile("blog/" + a.slug + "/index.html", articlePage(a, articles));
    urls.push("blog/" + a.slug + "/");
  }
  writeImages();
  writeFile("styles.css", fs.readFileSync("styles.css", "utf8"));
  writeFile("favicon.svg", FAVICON);
  writeFile("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "/sitemap.xml\n");
  const today = new Date().toISOString().slice(0, 10);
  writeFile("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => "  <url><loc>" + SITE + "/" + u + "</loc><lastmod>" + today + "</lastmod></url>").join("\n") + "\n</urlset>\n");
  writeFile("404.html", shell("en", "404", "Page not found", "That page does not exist.", `<section class="page-head"><div class="wrap"><h1>Page not found</h1><p class="lead">That page does not exist.</p><p style="margin-top:24px"><a class="btn btn-solid" href="/">Back to home</a></p></div></section>`, '<meta name="robots" content="noindex">'));
  console.log("built " + urls.length + " pages, " + articles.length + " articles");
}

main();


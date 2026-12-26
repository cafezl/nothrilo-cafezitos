"use strict";
const catalog = {
  "ui": {
    "pt": {
      "home": "Início",
      "catalog": "Catálogo",
      "saved": "Favoritos",
      "lang": "Idioma",
      "light": "Tema claro",
      "dark": "Tema escuro",
      "edition": "Especial de Natal",
      "intro": "Explore os projetos do Cafezl para Roblox, com menus traduzidos em 7 idiomas.",
      "explore": "Explorar catálogo",
      "videos": "Vídeos",
      "search": "Buscar projeto ou jogo",
      "all": "Todos",
      "adventure": "Aventura",
      "survival": "Sobrevivência",
      "tycoon": "Tycoon",
      "see": "Ver detalhes",
      "back": "Voltar ao catálogo",
      "fav": "Adicionar aos favoritos",
      "unfav": "Remover dos favoritos",
      "about": "Destaques",
      "play": "Abrir no Roblox",
      "video": "Ver gameplay",
      "publication": "Publicação",
      "languages": "Idiomas",
      "region": "País ou região",
      "translations": "7 idiomas de interface",
      "translationNote": "As bandeiras mostram as regiões. Algumas regiões compartilham o mesmo idioma.",
      "start": "O menu começa em português do Brasil. Para mudar, use a bandeira no canto superior esquerdo.",
      "controls": "Controles",
      "device": "Teclado, toque e controle",
      "shortcut": "L3 + R3 abre ou minimiza o menu.",
      "clear": "Limpar filtros",
      "empty": "Nenhum projeto encontrado",
      "noFav": "Use o coração para guardar seus projetos favoritos neste navegador.",
      "close": "Fechar",
      "more": "Ver projetos",
      "by": "Criado por Cafezl",
      "skip": "Ir para o catálogo",
      "results": "Resultados",
      "settings": "Preferências",
      "motionOn": "Ativar neve",
      "motionOff": "Pausar neve",
      "type": "Tipo de jogo",
      "copy": "Copiar link",
      "copied": "Link copiado",
      "previous": "Anterior",
      "next": "Próximo",
      "watch": "Com vídeo",
      "featured": "Em destaque",
      "desc": "Descrição",
      "controlsTitle": "Como navegar",
      "choose": "Escolha um idioma",
      "visit": "Visitar canal",
      "catalogTitle": "Projetos",
      "menu": "Menu",
      "local": "Os favoritos ficam salvos neste navegador.",
      "soon": "Mais projetos em breve",
      "summary": "38 países · 40 opções regionais",
      "langLabel": "Português",
      "action": "Ação",
      "postSoon": "Em breve",
      "working": "Funcionando"
    },
    "en": {
      "home": "Home",
      "catalog": "Catalog",
      "saved": "Favorites",
      "lang": "Language",
      "light": "Light theme",
      "dark": "Dark theme",
      "edition": "Christmas Special",
      "intro": "Explore Cafezl’s Roblox collection. Six menus with translations in seven languages.",
      "explore": "Explore the catalog",
      "videos": "Videos",
      "search": "Search for a project or game",
      "all": "All",
      "adventure": "Adventure",
      "survival": "Survival",
      "tycoon": "Tycoon",
      "see": "View details",
      "back": "Back to catalog",
      "fav": "Add to favorites",
      "unfav": "Remove from favorites",
      "about": "Highlights",
      "play": "Open in Roblox",
      "video": "Watch gameplay",
      "publication": "Post",
      "languages": "Languages",
      "region": "Country or region",
      "translations": "7 interface languages",
      "translationNote": "Flags represent regions. Some regions share a language.",
      "start": "The menu opens in Brazilian Portuguese. Use the flag in the top left to switch languages.",
      "controls": "Controls",
      "device": "Keyboard, touch, and controller",
      "shortcut": "L3 + R3 opens or minimizes the menu.",
      "clear": "Clear filters",
      "empty": "No projects found",
      "noFav": "Select the heart to save your favorite projects in this browser.",
      "close": "Close",
      "more": "View projects",
      "by": "Created by Cafezl",
      "skip": "Skip to catalog",
      "results": "Results",
      "settings": "Preferences",
      "motionOn": "Turn on snow",
      "motionOff": "Pause snow",
      "type": "Game genre",
      "copy": "Copy link",
      "copied": "Link copied",
      "previous": "Previous",
      "next": "Next",
      "watch": "With video",
      "featured": "Featured",
      "desc": "Description",
      "controlsTitle": "How to navigate",
      "choose": "Choose a language",
      "visit": "Visit channel",
      "catalogTitle": "Projects",
      "menu": "Menu",
      "local": "Favorites are saved in this browser.",
      "soon": "More projects coming soon",
      "summary": "38 countries · 40 regional options",
      "langLabel": "English",
      "action": "Action",
      "postSoon": "Coming soon",
      "working": "Working"
    },
    "es": {
      "home": "Inicio",
      "catalog": "Catálogo",
      "saved": "Favoritos",
      "lang": "Idioma",
      "light": "Tema claro",
      "dark": "Tema oscuro",
      "edition": "Especial de Navidad",
      "intro": "Conoce los proyectos de Cafezl para Roblox. Seis menús traducidos a siete idiomas.",
      "explore": "Explorar el catálogo",
      "videos": "Videos",
      "search": "Buscar un proyecto o juego",
      "all": "Todos",
      "adventure": "Aventura",
      "survival": "Supervivencia",
      "tycoon": "Tycoon",
      "see": "Ver detalles",
      "back": "Volver al catálogo",
      "fav": "Agregar a favoritos",
      "unfav": "Quitar de favoritos",
      "about": "Lo más destacado",
      "play": "Abrir en Roblox",
      "video": "Ver gameplay",
      "publication": "Publicación",
      "languages": "Idiomas",
      "region": "País o región",
      "translations": "Interfaz en 7 idiomas",
      "translationNote": "Las banderas representan regiones. Algunas comparten el mismo idioma.",
      "start": "El menú se abre en portugués de Brasil. Usa la bandera de la esquina superior izquierda para cambiar el idioma.",
      "controls": "Controles",
      "device": "Teclado, pantalla táctil y mando",
      "shortcut": "L3 + R3 abre o minimiza el menú.",
      "clear": "Borrar filtros",
      "empty": "No se encontraron proyectos",
      "noFav": "Usa el corazón para guardar tus proyectos favoritos en este navegador.",
      "close": "Cerrar",
      "more": "Ver proyectos",
      "by": "Creado por Cafezl",
      "skip": "Ir al catálogo",
      "results": "Resultados",
      "settings": "Preferencias",
      "motionOn": "Activar nieve",
      "motionOff": "Pausar nieve",
      "type": "Género del juego",
      "copy": "Copiar enlace",
      "copied": "Enlace copiado",
      "previous": "Anterior",
      "next": "Siguiente",
      "watch": "Con video",
      "featured": "Destacado",
      "desc": "Descripción",
      "controlsTitle": "Cómo navegar",
      "choose": "Elige un idioma",
      "visit": "Visitar el canal",
      "catalogTitle": "Proyectos",
      "menu": "Menú",
      "local": "Los favoritos se guardan en este navegador.",
      "soon": "Pronto habrá más proyectos",
      "summary": "38 países · 40 opciones regionales",
      "langLabel": "Español",
      "action": "Acción",
      "postSoon": "Próximamente",
      "working": "Funcionando"
    },
    "fr": {
      "home": "Accueil",
      "catalog": "Catalogue",
      "saved": "Favoris",
      "lang": "Langue",
      "light": "Thème clair",
      "dark": "Thème sombre",
      "edition": "Spécial Noël",
      "intro": "Découvrez les projets Roblox de Cafezl. Six menus traduits en sept langues.",
      "explore": "Explorer le catalogue",
      "videos": "Vidéos",
      "search": "Chercher un projet ou un jeu",
      "all": "Tous",
      "adventure": "Aventure",
      "survival": "Survie",
      "tycoon": "Tycoon",
      "see": "Voir les détails",
      "back": "Retour au catalogue",
      "fav": "Ajouter aux favoris",
      "unfav": "Retirer des favoris",
      "about": "Points forts",
      "play": "Ouvrir dans Roblox",
      "video": "Voir le gameplay",
      "publication": "Publication",
      "languages": "Langues",
      "region": "Pays ou région",
      "translations": "Interface en 7 langues",
      "translationNote": "Les drapeaux représentent les régions. Certaines partagent la même langue.",
      "start": "Le menu s’ouvre en portugais du Brésil. Pour changer de langue, utilise le drapeau en haut à gauche.",
      "controls": "Commandes",
      "device": "Clavier, écran tactile et manette",
      "shortcut": "L3 + R3 ouvre ou réduit le menu.",
      "clear": "Effacer les filtres",
      "empty": "Aucun projet trouvé",
      "noFav": "Sélectionne le cœur pour enregistrer tes projets favoris dans ce navigateur.",
      "close": "Fermer",
      "more": "Voir les projets",
      "by": "Créé par Cafezl",
      "skip": "Aller au catalogue",
      "results": "Résultats",
      "settings": "Préférences",
      "motionOn": "Activer la neige",
      "motionOff": "Mettre la neige en pause",
      "type": "Genre de jeu",
      "copy": "Copier le lien",
      "copied": "Lien copié",
      "previous": "Précédent",
      "next": "Suivant",
      "watch": "Avec vidéo",
      "featured": "À la une",
      "desc": "Description",
      "controlsTitle": "Comment naviguer",
      "choose": "Choisis une langue",
      "visit": "Voir la chaîne",
      "catalogTitle": "Projets",
      "menu": "Menu",
      "local": "Les favoris sont enregistrés dans ce navigateur.",
      "soon": "D’autres projets arrivent bientôt",
      "summary": "38 pays · 40 options régionales",
      "langLabel": "Français",
      "action": "Action",
      "postSoon": "Bientôt",
      "working": "Fonctionne"
    },
    "ja": {
      "home": "ホーム",
      "catalog": "カタログ",
      "saved": "お気に入り",
      "lang": "言語",
      "light": "ライトモード",
      "dark": "ダークモード",
      "edition": "クリスマス特集",
      "intro": "Cafezl の Roblox プロジェクトをチェック。6つのメニューが7言語に対応しています。",
      "explore": "カタログを見る",
      "videos": "動画",
      "search": "プロジェクトやゲームを検索",
      "all": "すべて",
      "adventure": "アドベンチャー",
      "survival": "サバイバル",
      "tycoon": "タイクーン",
      "see": "詳細を見る",
      "back": "カタログに戻る",
      "fav": "お気に入りに追加",
      "unfav": "お気に入りから削除",
      "about": "注目の機能",
      "play": "Robloxで開く",
      "video": "プレイ動画を見る",
      "publication": "投稿",
      "languages": "対応言語",
      "region": "国または地域",
      "translations": "7言語に対応",
      "translationNote": "旗は地域を表しています。同じ言語を使う地域もあります。",
      "start": "メニューの初期言語はポルトガル語（ブラジル）です。左上の旗から言語を変更できます。",
      "controls": "操作方法",
      "device": "キーボード・タッチ・コントローラー",
      "shortcut": "L3とR3を同時に押すと、メニューを開くか最小化できます。",
      "clear": "絞り込みを解除",
      "empty": "プロジェクトが見つかりません",
      "noFav": "ハートを押すと、お気に入りのプロジェクトをこのブラウザに保存できます。",
      "close": "閉じる",
      "more": "プロジェクトを見る",
      "by": "Cafezl 制作",
      "skip": "カタログへ移動",
      "results": "検索結果",
      "settings": "設定",
      "motionOn": "雪を降らせる",
      "motionOff": "雪を一時停止",
      "type": "ゲームのジャンル",
      "copy": "リンクをコピー",
      "copied": "リンクをコピーしました",
      "previous": "前へ",
      "next": "次へ",
      "watch": "動画あり",
      "featured": "おすすめ",
      "desc": "説明",
      "controlsTitle": "メニューの使い方",
      "choose": "言語を選択",
      "visit": "チャンネルを見る",
      "catalogTitle": "プロジェクト",
      "menu": "メニュー",
      "local": "お気に入りはこのブラウザに保存されます。",
      "soon": "新しいプロジェクトも近日公開",
      "summary": "38か国・40の地域設定",
      "langLabel": "日本語",
      "action": "アクション",
      "postSoon": "近日公開",
      "working": "動作中"
    },
    "hi": {
      "home": "होम",
      "catalog": "कैटलॉग",
      "saved": "पसंदीदा",
      "lang": "भाषा",
      "light": "लाइट थीम",
      "dark": "डार्क थीम",
      "edition": "क्रिसमस स्पेशल",
      "intro": "Roblox के लिए Cafezl के छह मेन्यू देखें, जो सात भाषाओं में उपलब्ध हैं।",
      "explore": "कैटलॉग देखें",
      "videos": "वीडियो",
      "search": "प्रोजेक्ट या गेम खोजें",
      "all": "सभी",
      "adventure": "एडवेंचर",
      "survival": "सर्वाइवल",
      "tycoon": "टाइकून",
      "see": "विवरण देखें",
      "back": "कैटलॉग पर लौटें",
      "fav": "पसंदीदा में जोड़ें",
      "unfav": "पसंदीदा से हटाएँ",
      "about": "खास बातें",
      "play": "Roblox में खोलें",
      "video": "गेमप्ले देखें",
      "publication": "पोस्ट",
      "languages": "भाषाएँ",
      "region": "देश या क्षेत्र",
      "translations": "7 भाषाओं में इंटरफ़ेस",
      "translationNote": "झंडे अलग-अलग क्षेत्रों के हैं। कुछ क्षेत्रों में एक ही भाषा इस्तेमाल होती है।",
      "start": "मेन्यू शुरू में ब्राज़ीली पुर्तगाली में खुलता है। भाषा बदलने के लिए ऊपर बाईं ओर झंडा चुनें।",
      "controls": "कंट्रोल",
      "device": "कीबोर्ड, टच और कंट्रोलर",
      "shortcut": "मेन्यू खोलने या छोटा करने के लिए L3 और R3 एक साथ दबाएँ।",
      "clear": "फ़िल्टर हटाएँ",
      "empty": "कोई प्रोजेक्ट नहीं मिला",
      "noFav": "अपने पसंदीदा प्रोजेक्ट इस ब्राउज़र में सेव करने के लिए दिल का निशान चुनें।",
      "close": "बंद करें",
      "more": "प्रोजेक्ट देखें",
      "by": "Cafezl ने बनाया",
      "skip": "कैटलॉग पर जाएँ",
      "results": "नतीजे",
      "settings": "सेटिंग्स",
      "motionOn": "बर्फ़बारी चालू करें",
      "motionOff": "बर्फ़बारी रोकें",
      "type": "गेम का प्रकार",
      "copy": "लिंक कॉपी करें",
      "copied": "लिंक कॉपी हो गया",
      "previous": "पिछला",
      "next": "अगला",
      "watch": "वीडियो वाले",
      "featured": "खास पेशकश",
      "desc": "विवरण",
      "controlsTitle": "मेन्यू कैसे इस्तेमाल करें",
      "choose": "भाषा चुनें",
      "visit": "चैनल देखें",
      "catalogTitle": "प्रोजेक्ट",
      "menu": "मेन्यू",
      "local": "पसंदीदा प्रोजेक्ट इस ब्राउज़र में सेव होते हैं।",
      "soon": "जल्द ही और प्रोजेक्ट आएँगे",
      "summary": "38 देश · 40 क्षेत्रीय विकल्प",
      "langLabel": "हिन्दी",
      "action": "एक्शन",
      "postSoon": "जल्द आ रहा है",
      "working": "चल रहा है"
    },
    "fa": {
      "home": "خانه",
      "catalog": "فهرست",
      "saved": "علاقه‌مندی‌ها",
      "lang": "زبان",
      "light": "تم روشن",
      "dark": "تم تیره",
      "edition": "ویژهٔ کریسمس",
      "intro": "با پروژه‌های روبلاکس Cafezl آشنا شوید. شش منو با ترجمه به هفت زبان.",
      "explore": "مشاهدهٔ فهرست",
      "videos": "ویدیوها",
      "search": "جستجوی پروژه یا بازی",
      "all": "همه",
      "adventure": "ماجراجویی",
      "survival": "بقا",
      "tycoon": "تایکون",
      "see": "مشاهدهٔ جزئیات",
      "back": "بازگشت به فهرست",
      "fav": "افزودن به علاقه‌مندی‌ها",
      "unfav": "حذف از علاقه‌مندی‌ها",
      "about": "ویژگی‌های اصلی",
      "play": "باز کردن در Roblox",
      "video": "تماشای گیم‌پلی",
      "publication": "پست",
      "languages": "زبان‌ها",
      "region": "کشور یا منطقه",
      "translations": "رابط کاربری به ۷ زبان",
      "translationNote": "پرچم‌ها نشان‌دهندهٔ منطقه‌ها هستند. بعضی منطقه‌ها زبان مشترک دارند.",
      "start": "منو در ابتدا به پرتغالی برزیل باز می‌شود. برای تغییر زبان، پرچم گوشهٔ بالا سمت چپ را انتخاب کن.",
      "controls": "کنترل‌ها",
      "device": "صفحه‌کلید، صفحهٔ لمسی و دستهٔ بازی",
      "shortcut": "برای باز یا کوچک کردن منو، L3 و R3 را هم‌زمان فشار بده.",
      "clear": "پاک کردن فیلترها",
      "empty": "پروژه‌ای پیدا نشد",
      "noFav": "روی قلب بزن تا پروژه‌های مورد علاقه‌ات در این مرورگر ذخیره شوند.",
      "close": "بستن",
      "more": "مشاهدهٔ پروژه‌ها",
      "by": "ساختهٔ Cafezl",
      "skip": "رفتن به فهرست",
      "results": "نتایج",
      "settings": "تنظیمات",
      "motionOn": "شروع بارش برف",
      "motionOff": "توقف بارش برف",
      "type": "سبک بازی",
      "copy": "کپی پیوند",
      "copied": "پیوند کپی شد",
      "previous": "قبلی",
      "next": "بعدی",
      "watch": "دارای ویدیو",
      "featured": "ویژه",
      "desc": "توضیحات",
      "controlsTitle": "راهنمای منو",
      "choose": "انتخاب زبان",
      "visit": "مشاهدهٔ کانال",
      "catalogTitle": "پروژه‌ها",
      "menu": "منو",
      "local": "علاقه‌مندی‌ها در همین مرورگر ذخیره می‌شوند.",
      "soon": "پروژه‌های بیشتر به‌زودی",
      "summary": "۳۸ کشور · ۴۰ گزینهٔ منطقه‌ای",
      "langLabel": "فارسی",
      "action": "اکشن",
      "postSoon": "به‌زودی",
      "working": "در حال کار"
    }
  },
  "regions": [
    [
      "pt-BR",
      "pt",
      "Português · Brasil"
    ],
    [
      "en-US",
      "en",
      "English · United States"
    ],
    [
      "es-CO",
      "es",
      "Español · Colombia"
    ],
    [
      "es-MX",
      "es",
      "Español · México"
    ],
    [
      "es-CL",
      "es",
      "Español · Chile"
    ],
    [
      "fa-IR",
      "fa",
      "فارسی · ایران"
    ],
    [
      "ja-JP",
      "ja",
      "日本語 · 日本"
    ],
    [
      "hi-IN",
      "hi",
      "हिन्दी · भारत"
    ],
    [
      "en-CA",
      "en",
      "English · Canada"
    ],
    [
      "fr-CA",
      "fr",
      "Français · Canada"
    ],
    [
      "es-AR",
      "es",
      "Español · Argentina"
    ],
    [
      "es-PE",
      "es",
      "Español · Perú"
    ],
    [
      "es-ES",
      "es",
      "Español · España"
    ],
    [
      "pt-PT",
      "pt",
      "Português · Portugal"
    ],
    [
      "en-GB",
      "en",
      "English · United Kingdom"
    ],
    [
      "en-ZA",
      "en",
      "English · South Africa"
    ],
    [
      "en-PH",
      "en",
      "English · Philippines"
    ],
    [
      "en-IN",
      "en",
      "English · India"
    ],
    [
      "en-DE",
      "en",
      "English · Germany"
    ],
    [
      "en-RU",
      "en",
      "English · Russia"
    ],
    [
      "en-ID",
      "en",
      "English · Indonesia"
    ],
    [
      "en-IT",
      "en",
      "English · Italy"
    ],
    [
      "fr-FR",
      "fr",
      "Français · France"
    ],
    [
      "fr-BE",
      "fr",
      "Français · Belgique"
    ],
    [
      "es-GT",
      "es",
      "Español · Guatemala"
    ],
    [
      "es-HN",
      "es",
      "Español · Honduras"
    ],
    [
      "es-PA",
      "es",
      "Español · Panamá"
    ],
    [
      "es-DO",
      "es",
      "Español · República Dominicana"
    ],
    [
      "es-UY",
      "es",
      "Español · Uruguay"
    ],
    [
      "en-JM",
      "en",
      "English · Jamaica"
    ],
    [
      "en-NO",
      "en",
      "English · Norway"
    ],
    [
      "en-CZ",
      "en",
      "English · Czechia"
    ],
    [
      "en-HU",
      "en",
      "English · Hungary"
    ],
    [
      "en-BA",
      "en",
      "English · Bosnia and Herzegovina"
    ],
    [
      "en-AZ",
      "en",
      "English · Azerbaijan"
    ],
    [
      "en-KZ",
      "en",
      "English · Kazakhstan"
    ],
    [
      "en-LK",
      "en",
      "English · Sri Lanka"
    ],
    [
      "en-KH",
      "en",
      "English · Cambodia"
    ],
    [
      "en-VN",
      "en",
      "English · Vietnam"
    ],
    [
      "en-RW",
      "en",
      "English · Rwanda"
    ]
  ],
  "texts": {
    "pt": [
      [
        "Café na mão e carrinho nos trilhos: na tela de Natal do Nothrilo Hub V5, escolha Cafezitos V12, Cart Ride V11 ou o menu completo V10, com Portal Gun em todas as versões.",
        "Cafezitos V12, Cart Ride V11 e Cafezitos V10 — Menu Completo (Cart Ride Around Nothing + Desastres Naturais), todos com Portal Gun integrada, modos de destino e dimensão de bolso.",
        "L3 + R3 para abrir ou minimizar o menu, interface responsiva para PC e mobile e sem coleta de dados.",
        "Grave sua rota, marque até três checkpoints, ajuste o estabilizador do carrinho e use boost, anti-flip e freio automático.",
        "Treino local com dois carrinhos simulados.",
        "Fly com direção pela câmera, velocidade ajustável e suporte mobile, ESP de jogadores, pulo infinito e ajustes de personagem.",
        "Anti-fling, proteção de queda, abrigo local, anti-void, noclip, invisibilidade local, God Mode local e Anti-AFK.",
        "Checkpoints, teleporte por clique, ir até jogador, posição salva e teleporte para lobby e mapa.",
        "Formações de peças com raio, altura e velocidade ajustáveis, coleta de itens sem duplicatas com opção de devolver, Killer e vitória automática.",
        "Câmera livre, FOV, freecam, câmera giratória, desempenho, coordenadas na tela, interface personalizável e catálogo de emotes com favoritos e controle de reprodução.",
        "O menu abre em português do Brasil, com 40 opções regionais para 38 países. Outros 16 idiomas têm tradução parcial da navegação, indicada pela marca + EN."
      ],
      [
        "A ilha entrou no clima de Natal, mas os desastres não tiram férias: ligue o radar, acompanhe a enchente e ache o melhor ângulo.",
        "Radar de desastres com alcance ajustável de 25 a 350 studs, destacando até 8 perigos simultaneamente, com filtros individuais de fogo, lava, meteoros e avalanche.",
        "Notificações de perigos próximos, identificação do desastre assim que o jogo informar a rodada, monitoramento do nível da água e alerta de enchente a 6 studs ou menos.",
        "Contador de perigos, distância do mais próximo e salvamento das configurações do radar.",
        "Proteções ativadas ao abrir: anti-fling, proteção local contra dano de queda, abrigo contra chuva e neve e anti-void com retorno à última posição segura, configuráveis individualmente.",
        "Câmera livre e giratória, FOV personalizável, observação de jogadores, controle local de dia, noite e iluminação e ocultação dos efeitos de neve e areia.",
        "Catálogo de emotes R15 com busca, favoritos, velocidade e repetição, Fly V2 com direção pela câmera e Portal Gun com modos de destino e dimensão de bolso.",
        "ESP de jogadores com cores personalizáveis, pulo infinito, velocidade, força do salto, noclip, invisibilidade local, Anti-AFK e personalização da aparência.",
        "Estabilizador ajustável, Car Freeze, lista de jogadores com distância e estado de movimentação e câmera no jogador selecionado.",
        "Teleportes para lobby, mapa e BASE SECRETA, teleporte por clique, destinos A/B, posições salvas e destino aleatório.",
        "31 formações de peças, incluindo Gravity, Super Ring e W7, com raio, altura, velocidade, inclinação e força de atração ajustáveis.",
        "Coleta de itens próximos, gerenciamento da mochila e prevenção de duplicatas.",
        "PC, celular e controle, K ou L3 + R3 para abrir e minimizar, busca de funções, seções recolhíveis, FPS, jogadores e coordenadas na tela.",
        "Cores RGB, fontes e tamanho personalizáveis, ajustes gráficos e de desempenho, salvamento de configurações e menu independente com abertura no Poema.",
        "7 idiomas e 38 países, com 40 opções regionais. Outros 16 idiomas têm navegação parcial, indicada por +EN. O radar depende das informações do jogo e as proteções são locais."
      ],
      [
        "Sinos de Natal ou passos no corredor? Escolha quais entidades de DOORS vão aparecer nos seus avisos.",
        "Avisos em cartões na lateral da tela, só das entidades que você escolher, com número e distância das portas nas salas já carregadas.",
        "ESP de jogadores e entidades.",
        "Iluminação, zoom, câmera livre, FOV personalizável, ajustes visuais, desempenho e coordenadas na tela.",
        "Fly com controle de direção pela câmera e noclip para atravessar paredes.",
        "Itens da mochila, busca de emotes pelo nome, coleta de itens existentes sem duplicatas e todos os emotes.",
        "Teleporte por clique e para o lobby, e Portal Gun com diferentes modos de destino.",
        "Anti-fling, proteção de queda local, L3 + R3 para abrir ou minimizar o menu e menu independente com interface personalizada.",
        "O menu abre em português do Brasil, com 40 opções regionais para 38 países. Outros 16 idiomas têm tradução parcial da navegação, indicada pela marca + EN."
      ],
      [
        "A ceia deste ano vai ser na sua mansão: veja qual melhoria cabe no orçamento antes do Natal.",
        "Construa sua mansão, organize suas automações e comemore com novos emotes, com reserva de dinheiro configurável para controlar seus gastos.",
        "Destaque as melhorias com preço conhecido que você já pode comprar.",
        "Confira a próxima compra e a última ação no painel, com controles separados para cada automação.",
        "O Auto Build prioriza a melhoria mais barata que cabe no orçamento e coleta automaticamente o dinheiro produzido pelo seu tycoon.",
        "Ações manuais para comprar e coletar quando quiser.",
        "Catálogo de emotes R15 com busca, favoritos e controles de reprodução, fly, Portal Gun, teleportes e ajustes do jogador.",
        "Coleta de itens existentes, um por nome, com opção de devolver.",
        "Anti-fling, proteção local de queda, abrigo local e proteção contra void ativados ao abrir, com ajustes de câmera, aparência e desempenho.",
        "L3 + R3 para abrir ou minimizar o menu, interface para computador e celular e abas Poema, Proteção, Tycoon, Emotes, Jogador e Teleporte, cada menu independente.",
        "O menu abre em português do Brasil, com 40 opções regionais para 38 países. Outros 16 idiomas têm tradução parcial da navegação, indicada pela marca + EN."
      ],
      [
        "Farm de Natal no +1 Money Per Click: automatize cliques, rebirths e compras com o menu Nothrilo, tudo começando desligado.",
        "AutoWin por teleporte que continua depois que seu personagem reaparece, com botão para voltar ao início.",
        "Vai ao maior MoneyPad carregado e toca nele, com estatísticas de rebirth, vitórias, dinheiro, XP e próximo mundo.",
        "Botão de parar tudo.",
        "Trilhas com consulta de preço e compra automática das que suas vitórias pagam, e ovos com preço, saldo e compra na hora ou em automático.",
        "Catálogo de emotes R15 com busca, favoritos e controles de reprodução.",
        "Fly com botões na tela para celular, Portal Gun, teleportes, ajustes do jogador, câmera, gravidade, aparência e desempenho.",
        "Proteções anti-fling, queda local, abrigo local e contra void — proteções locais dependem das regras do jogo."
      ],
      [
        "Fogo ou gelo para o seu kit de Natal? Explore os 111 poderes do catálogo de Elemental Powers Tycoon no Roblox Studio.",
        "Marque favoritos para encontrá-los de novo durante a sessão.",
        "Monte até três kits com até quatro poderes em cada um.",
        "Teste a passagem entre os portais A e B no seu projeto do Studio.",
        "Filtre o catálogo por uma das 16 categorias.",
        "Pressione L3 + R3 para abrir ou minimizar o menu.",
        "O catálogo não libera poderes. Você só pode equipar os que já estão na mochila.",
        "O menu abre em português do Brasil, com 40 opções regionais para 38 países na bandeira do canto superior esquerdo. Outros 16 idiomas têm tradução parcial da navegação, indicada pela marca “+ EN”."
      ],
      [
        "Sem chave, execute e use: voo de câmera entre vistas e menu Nothrilo GUI direto no executor, sem instalar nada no Studio.",
        "Voo de câmera entre duas vistas: guarde as vistas A, B e C, escolha a inicial e a final, ajuste a duração e inicie — o voo é só da câmera, seu personagem não sai do lugar.",
        "FOV personalizável, botão para voltar à câmera do jogo, iluminação local Original, Dia ou Noite, câmera livre com velocidade ajustável (WASD, Q/E e Shift para acelerar) e observar qualquer jogador.",
        "Velocidade de caminhada e força do pulo ajustáveis com botão para restaurar, pulo infinito, atravessar paredes, Anti-AFK e sair do assento.",
        "Anti-lançamento com limite de velocidade ajustável e proteção contra void.",
        "Posições guardadas em vários espaços, ir até o jogador selecionado e teleporte por clique (Ctrl + clique).",
        "Selecionar, equipar e guardar itens da mochila, e emotes equipados com reprodução e favoritos.",
        "FPS e número de jogadores em tempo real, coordenadas na tela e lista de participantes com paginação.",
        "K abre e minimiza; no controle, L3 + R3 abre, L1/R1 troca de aba, L2/R2 ajusta valores, ✕ confirma e ○ volta. Busca de controles e atalho para ir direto a qualquer aba.",
        "Cor personalizada (#RRGGBB ou R,G,B), 4 fontes, tamanho da janela de 70% a 150%, perfil da interface em código para reutilizar em outra sessão e abertura com o poema \"Para meu irmão\".",
        "O menu abre em português do Brasil, com 40 opções regionais para 38 países. Outros 16 idiomas têm navegação parcial, indicada pela marca +EN. As proteções são locais e as preferências ficam salvas apenas na sessão atual."
      ]
    ],
    "en": [
      [
        "Coffee in hand and cart on the rails: on the Nothrilo Hub V5 Christmas screen, pick Cafezitos V12, Cart Ride V11 or the full V10 menu, with the Portal Gun in every version.",
        "Cafezitos V12, Cart Ride V11 and Cafezitos V10 — Full Menu (Cart Ride Around Nothing + Natural Disasters), all with an integrated Portal Gun, destination modes and a pocket dimension.",
        "L3 + R3 to open or minimize the menu, responsive PC and mobile interface and no data collection.",
        "Record your route, set up to three checkpoints, tune the cart stabilizer and use boost, anti-flip and automatic braking.",
        "Local practice with two simulated carts.",
        "Camera-direction fly with adjustable speed and mobile support, player ESP, infinite jump and character settings.",
        "Anti-fling, fall protection, local shelter, anti-void, noclip, local invisibility, local God Mode and Anti-AFK.",
        "Checkpoints, click teleport, go to player, saved position and teleport to lobby and map.",
        "Part formations with adjustable radius, height and speed, duplicate-free item collection with a return option, Killer and automatic victory.",
        "Free camera, FOV, freecam, orbiting camera, performance, on-screen coordinates, customizable interface and an emote catalog with favorites and playback control.",
        "The menu opens in Brazilian Portuguese, with 40 regional options for 38 countries. Another 16 languages have partial navigation translation, marked + EN."
      ],
      [
        "The island is in the Christmas spirit, but disasters take no holidays: turn on the radar, track the flood and find the best angle.",
        "Disaster radar with adjustable 25 to 350 stud range, highlighting up to 8 hazards at once, with individual fire, lava, meteor and avalanche filters.",
        "Nearby-hazard notifications, disaster identification as soon as the game reports the round, water-level monitoring and a flood warning at 6 studs or less.",
        "Hazard counter, nearest distance and saved radar settings.",
        "Protection on open: anti-fling, local fall-damage protection, rain and snow shelter and anti-void returning to the last safe position, each configurable.",
        "Free and orbiting camera, customizable FOV, player watching, local day, night and lighting control and hiding snow and sand effects.",
        "R15 emote catalog with search, favorites, speed and repeat, camera-direction Fly V2 and Portal Gun with destination modes and a pocket dimension.",
        "Player ESP with customizable colors, infinite jump, speed, jump power, noclip, local invisibility, Anti-AFK and appearance customization.",
        "Adjustable stabilizer, Car Freeze, player list with distance and movement state and camera on the selected player.",
        "Teleports to lobby, map and SECRET BASE, click teleport, A/B destinations, saved positions and a random destination.",
        "31 part formations, including Gravity, Super Ring and W7, with adjustable radius, height, speed, tilt and attraction force.",
        "Nearby item collection, backpack management and duplicate prevention.",
        "PC, mobile and controller, K or L3 + R3 to open and minimize, feature search, collapsible sections, FPS, players and on-screen coordinates.",
        "Customizable RGB colors, fonts and size, graphics and performance settings, saved settings and a standalone menu opening on the Poem.",
        "7 languages and 38 countries, with 40 regional options. Another 16 languages have partial navigation, marked +EN. The radar depends on game information and protections are local."
      ],
      [
        "Christmas bells or footsteps in the hallway? Choose which DOORS entities appear in your alerts.",
        "Side-screen alert cards, only for the entities you pick, with door numbers and distances in loaded rooms.",
        "Player and entity ESP.",
        "Lighting, camera zoom, free camera, customizable FOV, visual settings, performance and on-screen coordinates.",
        "Fly with camera-direction control and noclip to pass through walls.",
        "Backpack items, emote search by name, duplicate-free collection of existing items and every emote.",
        "Click teleport and teleport to the lobby, plus Portal Gun with different destination modes.",
        "Anti-fling, local fall protection, L3 + R3 to open or minimize the menu and a standalone menu with a custom interface.",
        "The menu opens in Brazilian Portuguese, with 40 regional options for 38 countries. Another 16 languages have partial navigation translation, marked + EN."
      ],
      [
        "This year's Christmas dinner is at your mansion: see which upgrade fits the budget before Christmas.",
        "Build your mansion, organize your automations and celebrate with new emotes, with a configurable cash reserve to control spending.",
        "Highlight known-price upgrades you can already buy.",
        "Check your next purchase and last action on the panel, with separate controls for each automation.",
        "Auto Build prioritizes the cheapest upgrade within budget and automatically collects the money your tycoon produces.",
        "Manual actions to buy and collect whenever you want.",
        "R15 emote catalog with search, favorites and playback controls, fly, Portal Gun, teleports and player settings.",
        "Collection of existing items, one per name, with a return option.",
        "Anti-fling, local fall protection, local shelter and anti-void protection on open, with camera, appearance and performance settings.",
        "L3 + R3 to open or minimize the menu, computer and mobile interface and Poem, Protection, Tycoon, Emotes, Player and Teleport tabs, each menu independent.",
        "The menu opens in Brazilian Portuguese, with 40 regional options for 38 countries. Another 16 languages have partial navigation translation, marked + EN."
      ],
      [
        "Christmas farming in +1 Money Per Click: automate clicks, rebirths and purchases with the Nothrilo menu, all starting switched off.",
        "Teleport AutoWin that keeps working after your character respawns, with a button back to the start.",
        "Goes to the biggest loaded MoneyPad and touches it, with rebirth, wins, money, XP and next-world stats.",
        "Stop-everything button.",
        "Trails with price checks and auto-buy for the ones your wins can pay for, and eggs with price, balance and instant or automatic buying.",
        "R15 emote catalog with search, favorites and playback controls.",
        "Fly with on-screen mobile buttons, Portal Gun, teleports, player settings, camera, gravity, appearance and performance.",
        "Anti-fling, local fall, local shelter and anti-void protection — local protections depend on the game's rules."
      ],
      [
        "Fire or ice for your Christmas kit? Explore the 111 powers in the Elemental Powers Tycoon catalog in Roblox Studio.",
        "Star favorites to find them again during the session.",
        "Create up to three kits with up to four powers each.",
        "Test travelling between portals A and B in your Studio project.",
        "Filter the catalog by one of the 16 categories.",
        "Press L3 + R3 to open or minimize the menu.",
        "The catalog does not unlock powers. You can only equip powers already in your backpack.",
        "The menu opens in Brazilian Portuguese, with 40 regional options for 38 countries under the flag in the top left. Another 16 languages have partial navigation translation, marked “+ EN”."
      ],
      [
        "Keyless, just execute and use: camera flights between saved views and the Nothrilo GUI menu straight in the executor, with nothing to install in Studio.",
        "Camera flight between two views: save views A, B and C, pick the start and end, set the duration and start — only the camera flies, your character stays put.",
        "Customizable FOV, a button back to the game camera, local Original, Day or Night lighting, free camera with adjustable speed (WASD, Q/E and Shift to speed up) and watch any player.",
        "Adjustable walk speed and jump power with a restore button, infinite jump, walk through walls, Anti-AFK and leave seat.",
        "Anti-fling with an adjustable speed limit and anti-void protection.",
        "Saved positions in several slots, go to the selected player and click teleport (Ctrl + click).",
        "Select, equip and store backpack items, plus equipped emotes with playback and favorites.",
        "Real-time FPS and player count, on-screen coordinates and a paginated participant list.",
        "K opens and minimizes; on controller, L3 + R3 opens, L1/R1 switches tabs, L2/R2 adjusts values, ✕ confirms and ○ goes back. Control search and shortcuts straight to any tab.",
        "Custom color (#RRGGBB or R,G,B), 4 fonts, window size from 70% to 150%, interface profile as a code to reuse in another session and opening with the poem \"Para meu irmão\".",
        "The menu opens in Brazilian Portuguese, with 40 regional options for 38 countries. Another 16 languages have partial navigation, marked +EN. Protections are local and preferences are saved only for the current session."
      ]
    ],
    "es": [
      [
        "Elige entre Cafezitos V12 y Cart Ride V11 en la pantalla de inicio.",
        "Graba rutas y marca hasta tres puntos de control.",
        "Ajusta el estabilizador del carrito para las bajadas.",
        "Prueba tres modos de entrenamiento con dos carritos simulados."
      ],
      [
        "Sigue el nivel del agua y localiza los peligros cercanos con el radar.",
        "Ajusta el alcance de 25 a 350 studs y destaca hasta ocho peligros.",
        "Filtra por color los avisos de fuego, lava, meteoritos y avalanchas.",
        "Recibe un aviso cuando el agua esté a 6 studs de ti o menos.",
        "Mueve la cámara libremente o activa la vista giratoria.",
        "Oculta los efectos de nieve y arena sin cambiar el clima de la partida.",
        "Elige entre 31 formaciones y ajusta el radio y la altura."
      ],
      [
        "Consulta el número de cada puerta y elige qué avisos quieres recibir.",
        "Mira a qué distancia están las puertas de las salas ya cargadas.",
        "Elige qué entidades activan los avisos laterales.",
        "Ajusta la iluminación y el zoom de la cámara."
      ],
      [
        "Reserva parte de tu saldo y mira qué mejoras puedes comprar para la mansión.",
        "Decide cuánto dinero quieres guardar.",
        "Consulta tu próxima compra y la última acción en el panel.",
        "Ajusta por separado los intervalos de compra y de cobro."
      ],
      [
        "Consulta cuánto te falta para llegar al siguiente mundo y planea tus compras.",
        "El panel actualiza los puntos de experiencia, las victorias y los renacimientos cada dos segundos.",
        "Mira cuántos renacimientos necesitas para avanzar.",
        "Compara los precios de las estelas y consulta cuánto cuesta cada huevo."
      ],
      [
        "Explora 111 poderes en 16 categorías y arma kits con tus favoritos.",
        "Crea hasta tres kits de cuatro poderes cada uno.",
        "Marca tus favoritos para tenerlos a mano durante la sesión.",
        "Solo puedes equipar los poderes que ya tienes en la mochila."
      ],
      [
        "Busca trofeos y guarda hasta tres posiciones durante la partida.",
        "Consulta los intentos de recolección, los FPS y el número de jugadores.",
        "Ajusta el campo de visión de la cámara y la iluminación en tu pantalla.",
        "Marca tus gestos R15 favoritos para encontrarlos enseguida."
      ]
    ],
    "fr": [
      [
        "Choisis entre Cafezitos V12 et Cart Ride V11 sur l’écran d’accueil.",
        "Enregistre tes parcours et place jusqu’à trois points de contrôle.",
        "Règle le stabilisateur du wagonnet pour les descentes.",
        "Essaie trois modes d’entraînement avec deux wagonnets virtuels."
      ],
      [
        "Surveille la montée des eaux et repère les dangers proches sur le radar.",
        "Règle la portée entre 25 et 350 studs pour repérer jusqu’à huit dangers.",
        "Filtre les repères de couleur pour le feu, la lave, les météorites et les avalanches.",
        "Une alerte te prévient quand l’eau arrive à 6 studs de toi ou moins.",
        "Déplace librement la caméra ou active la vue orbitale.",
        "Masque les effets de neige et de sable sans changer la météo de la partie.",
        "Choisis parmi 31 formations et règle leur rayon et leur hauteur."
      ],
      [
        "Repère le numéro de chaque porte et choisis les alertes à afficher.",
        "Consulte la distance jusqu’aux portes des salles déjà chargées.",
        "Choisis les entités qui déclenchent une alerte sur le côté de l’écran.",
        "Règle l’éclairage et le zoom de la caméra."
      ],
      [
        "Mets de l’argent de côté et choisis les améliorations pour ton manoir.",
        "Choisis le montant à garder en réserve.",
        "Retrouve ton prochain achat et ta dernière action dans le tableau de bord.",
        "Règle séparément la fréquence des achats et celle des collectes."
      ],
      [
        "Suis ta progression vers le monde suivant et prépare tes achats.",
        "Le tableau de bord actualise l’XP, les victoires et les renaissances toutes les deux secondes.",
        "Vérifie combien de renaissances il te manque pour avancer.",
        "Compare les prix des traînées et consulte le prix de chaque œuf."
      ],
      [
        "Parcours 111 pouvoirs en 16 catégories et crée des kits avec tes favoris.",
        "Compose jusqu’à trois kits de quatre pouvoirs chacun.",
        "Retrouve tes favoris tout au long de la session.",
        "Seuls les pouvoirs déjà dans ton sac à dos peuvent être équipés."
      ],
      [
        "Cherche des trophées et mémorise jusqu’à trois positions par partie.",
        "Suis les tentatives de collecte, les FPS et le nombre de joueurs.",
        "Règle le champ de vision et l’éclairage sur ton écran.",
        "Ajoute tes emotes R15 préférées aux favoris pour les retrouver facilement."
      ]
    ],
    "ja": [
      [
        "スタート画面でCafezitos V12とCart Ride V11のどちらかを選んで、カートの走りを自分好みに調整しよう。",
        "走ったルートを記録し、チェックポイントを3か所まで設定できます。",
        "下り坂に合わせてカートの安定装置の強さを調整できます。",
        "2台のカートを使ったシミュレーションで、3つの練習モードを試せます。"
      ],
      [
        "水位の変化を追いながら、島のどこに危険が迫っているかレーダーで確認しよう。",
        "探知範囲を25～350スタッドに設定し、近くの危険を最大8件まで表示。",
        "火災、溶岩、隕石、雪崩の色分けされたマーカーを種類ごとに絞り込めます。",
        "水面までの距離が6スタッド以内になると警告が届きます。",
        "自由に動かせるカメラと回転するカメラを切り替えられます。",
        "雪や砂のエフェクトを隠しても、ゲーム内の天候は変わりません。",
        "31種類の配置パターンから選び、半径と高さを調整できます。"
      ],
      [
        "各部屋のドアの番号と距離をひと目で確認しながら先へ進もう。どのエンティティが現れたときに通知を受け取るかも選べます。",
        "読み込み済みの部屋ではドアまでの距離を表示します。",
        "選んだエンティティが現れると、画面の端に通知が出ます。",
        "明るさとカメラのズームを調整できます。"
      ],
      [
        "手元に残す金額を決めて、今の予算で買える邸宅のアップグレードを確認しよう。次の購入予定もパネルでチェックできます。",
        "残高のうち、使わずに取っておく金額を設定できます。",
        "次の購入予定と直前の操作をパネルに表示します。",
        "購入と集金の間隔を別々に調整できます。"
      ],
      [
        "次のワールドまでに必要な転生回数を確認しよう。トレイルや卵の値段も確認できるので、次に何を買うか計画を立てられます。",
        "パネルのXP、勝利数、転生回数を2秒ごとに更新します。",
        "次のワールドまでにあと何回転生が必要かを表示します。",
        "トレイルの価格を比べたり、卵の値段を確認したりできます。"
      ],
      [
        "16カテゴリーに分かれた111種類のパワーからお気に入りを探して、自分だけの組み合わせで最大3つのキットを作ろう。",
        "パワーを4つずつ組み合わせて、最大3つのキットを作れます。",
        "お気に入りに登録したパワーはセッション中いつでも見返せます。",
        "装備できるのは、すでにバックパックにあるパワーだけです。"
      ],
      [
        "トロフィーを探しながら、プレイ中に最大3か所の位置を保存しよう。",
        "回収を試みた回数、FPS、プレイヤー数を確認できます。",
        "自分の画面でカメラの視野角や明るさを調整できます。",
        "よく使うR15エモートをお気に入りに登録できます。"
      ]
    ],
    "hi": [
      [
        "शुरुआती स्क्रीन पर Cafezitos V12 या Cart Ride V11 में से एक चुनें।",
        "अपने रास्ते रिकॉर्ड करें और तीन चेकपॉइंट तक तय करें।",
        "ढलान पर कार्ट को स्थिर रखने के लिए स्टेबलाइज़र की सेटिंग बदलें।",
        "दो वर्चुअल कार्ट के साथ अभ्यास के तीन मोड आज़माएँ।"
      ],
      [
        "बाढ़ का जलस्तर देखें और रडार पर आस-पास के खतरों का पता लगाएँ।",
        "दायरा 25 से 350 स्टड तक सेट करें और आठ तक खतरे देखें।",
        "आग, लावा, उल्का और हिमस्खलन के रंगीन निशान छाँटें।",
        "पानी 6 स्टड या उससे कम दूरी पर आने पर चेतावनी पाएँ।",
        "कैमरा अपनी मर्ज़ी से घुमाएँ या ऑर्बिट मोड चुनें।",
        "गेम का मौसम बदले बिना बर्फ़ और रेत के दृश्य प्रभाव छिपाएँ।",
        "31 आकृतियों में से चुनें और उनकी त्रिज्या और ऊँचाई तय करें।"
      ],
      [
        "हर दरवाज़े का नंबर देखें और अपनी पसंद के हिसाब से अलर्ट चुनें।",
        "लोड हो चुके कमरों में दरवाज़ों की दूरी देखें।",
        "चुनें कि किन इकाइयों के दिखने पर स्क्रीन के किनारे अलर्ट आए।",
        "रोशनी और कैमरे का ज़ूम अपने हिसाब से बदलें।"
      ],
      [
        "कुछ पैसे बचाकर रखें और देखें कि हवेली के कौन से अपग्रेड बजट में हैं।",
        "तय करें कि खाते में कितने पैसे बचाकर रखने हैं।",
        "पैनल में अगली खरीदारी और पिछली कार्रवाई देखें।",
        "खरीदारी और पैसे इकट्ठा करने का अंतराल अलग-अलग तय करें।"
      ],
      [
        "देखें कि अगली दुनिया तक पहुँचने में कितना बाकी है और खरीदारी की योजना बनाएँ।",
        "पैनल में XP, जीत और पुनर्जन्म की संख्या हर दो सेकंड में अपडेट होती है।",
        "देखें कि आगे बढ़ने के लिए कितने और पुनर्जन्म चाहिए।",
        "ट्रेल की कीमतों की तुलना करें और हर अंडे की कीमत देखें।"
      ],
      [
        "16 श्रेणियों की 111 शक्तियाँ देखें और पसंदीदा शक्तियों से किट बनाएँ।",
        "चार-चार शक्तियों वाली तीन किट तक बनाएँ।",
        "इस सत्र में आसानी से ढूँढने के लिए शक्तियों को पसंदीदा में जोड़ें।",
        "आप वही शक्तियाँ चुन सकते हैं जो आपके बैकपैक में पहले से हैं।"
      ],
      [
        "ट्रॉफ़ियाँ खोजें और मैच के दौरान तीन जगहों तक की लोकेशन सेव करें।",
        "ट्रॉफ़ी लेने की कोशिशों, FPS और खिलाड़ियों की संख्या पर नज़र रखें।",
        "अपने स्क्रीन पर कैमरे का दृश्य क्षेत्र और रोशनी बदलें।",
        "अपने पसंदीदा R15 इमोट आसानी से ढूँढने के लिए सेव करें।"
      ]
    ],
    "fa": [
      [
        "در صفحهٔ شروع بین Cafezitos V12 و Cart Ride V11 یکی را انتخاب کن.",
        "مسیرهایت را ضبط کن و تا سه نقطهٔ ذخیره تعیین کن.",
        "پایدارکنندهٔ واگن را برای سرازیری تنظیم کن.",
        "با دو واگن شبیه‌سازی‌شده سه حالت تمرین را امتحان کن."
      ],
      [
        "بالا آمدن آب را دنبال کن و خطرهای نزدیک را روی رادار جزیره ببین.",
        "برد رادار را بین ۲۵ تا ۳۵۰ استاد تنظیم کن و تا هشت خطر را ببین.",
        "نشانه‌های رنگی آتش، گدازه، شهاب‌سنگ و بهمن را فیلتر کن.",
        "وقتی فاصله‌ات تا آب به ۶ استاد یا کمتر برسد، هشدار می‌گیری.",
        "دوربین را آزادانه حرکت بده یا حالت چرخشی را انتخاب کن.",
        "بدون تغییر آب‌وهوای بازی، جلوه‌های برف و شن را پنهان کن.",
        "از بین ۳۱ چیدمان انتخاب کن و شعاع و ارتفاع را تغییر بده."
      ],
      [
        "شمارهٔ هر در را ببین و انتخاب کن کدام هشدارها نمایش داده شوند.",
        "فاصله تا درهای اتاق‌هایی را ببین که بارگذاری شده‌اند.",
        "انتخاب کن با ظاهر شدن کدام موجودات در کنار صفحه هشدار بگیری.",
        "نور محیط و بزرگ‌نمایی دوربین را تنظیم کن."
      ],
      [
        "بخشی از پولت را کنار بگذار و ببین بودجه‌ات برای کدام ارتقاهای عمارت کافی است.",
        "تعیین کن چقدر از موجودی‌ات ذخیره بماند.",
        "خرید بعدی و آخرین اقدام را در پنل ببین.",
        "فاصلهٔ زمانی خرید و جمع‌آوری پول را جداگانه تنظیم کن."
      ],
      [
        "ببین چقدر تا دنیای بعدی مانده و برای خریدهایت برنامه‌ریزی کن.",
        "پنل هر دو ثانیه امتیاز تجربه، تعداد بردها و تولدهای دوباره را به‌روز می‌کند.",
        "ببین برای پیشرفت چند بار دیگر باید از نو متولد شوی.",
        "قیمت ردپاها را مقایسه کن و قیمت هر تخم را ببین."
      ],
      [
        "۱۱۱ قدرت در ۱۶ دسته را مرور کن و با قدرت‌های محبوبت مجموعه بساز.",
        "تا سه مجموعه بساز و در هر کدام حداکثر چهار قدرت قرار بده.",
        "قدرت‌های دلخواهت را برای همین جلسه به فهرست علاقه‌مندی‌ها اضافه کن.",
        "فقط قدرت‌هایی را می‌توانی به کار بگیری که در کوله‌پشتی‌ات هستند."
      ],
      [
        "دنبال جام‌ها بگرد و در هر بازی تا سه موقعیت ذخیره کن.",
        "تعداد تلاش‌ها برای جمع‌آوری جام‌ها، نرخ فریم و تعداد بازیکنان را ببین.",
        "میدان دید دوربین و نور صفحه‌ات را تنظیم کن.",
        "شکلک‌های R15 محبوبت را برای دسترسی سریع ذخیره کن."
      ]
    ]
  },
  "items": [
    {
      "id": "hub",
      "name": "Cafezitos - Definitive Edition",
      "v": "V5",
      "game": "Cart Ride Around Nothing",
      "category": "adventure",
      "oldId": "cafezitos-v10",
      "link": "https://www.roblox.com/games/10660791703",
      "video": "https://www.youtube.com/watch?v=znpPmNiJh9Q",
      "publication": "https://scriptblox.com/script/cart-ride-around-nothing-Cafezitos-V2-Menu-Completo-224909"
    },
    {
      "id": "desastres",
      "name": "NEW DESASTRES - Definitive Edition",
      "v": "V14",
      "game": "Natural Disaster Survival",
      "category": "survival",
      "oldId": "desastres-v12",
      "link": "https://www.roblox.com/games/189707",
      "video": "https://www.youtube.com/watch?v=2q8fFsBd1fM",
      "publication": "https://scriptblox.com/script/Natural-Disaster-Survival-DESASTRES-V2-or-Nothrilo-GUI-229234"
    },
    {
      "id": "doors",
      "name": "portas - Definitive Edition",
      "v": "v4",
      "game": "DOORS",
      "category": "survival",
      "oldId": "doors-v4",
      "link": "https://www.roblox.com/games/6516141723",
      "video": "https://www.youtube.com/watch?v=VUXIqiQhgmw",
      "publication": "https://scriptblox.com/script/DOORS-GUI-or-emotesFly-ESP-Noclip-e-Itens-or-Nothrilo-GUI-235035"
    },
    {
      "id": "mansao",
      "name": "GIGA MANSO - Definitive Edition",
      "v": "V13",
      "game": "Giga Mansion Tycoon",
      "category": "tycoon",
      "oldId": "giga-mansao-v13",
      "link": "https://www.roblox.com/games/14238596528",
      "video": "https://www.youtube.com/watch?v=Fur8YuCWNJo",
      "publication": "https://scriptblox.com/script/Giga-Mansion-Tycoon-Nothrilo-Tycoon-Menu-Completo-228235"
    },
    {
      "id": "money",
      "name": "Auto Farm - Definitive Edition",
      "v": "V8",
      "game": "+1 Money Per Click",
      "category": "tycoon",
      "oldId": "auto-farm-v6",
      "link": "https://www.roblox.com/games/79039639963203",
      "video": null,
      "publication": "https://scriptblox.com/script/1-Money-Per-Click-NOTHRILO-Auto-Farm-V6-or-Cliques-Rebirth-Trilhas-Emotes-or-239158"
    },
    {
      "id": "elemental",
      "name": "Magnata dos Poderes Elementais - Definitive Edition",
      "v": "V4",
      "game": "Elemental Powers Tycoon",
      "category": "tycoon",
      "oldId": "elemental-v2",
      "link": "https://www.roblox.com/games/10253248401",
      "video": null,
      "publication": "https://scriptblox.com/script/Elemental-Powers-Tycoon-Definitive-Edition-243777"
    },
    {
      "id": "blind-shot",
      "name": "Blind Shot - Definitive Edition",
      "v": "V1.03",
      "status": "working",
      "game": "Blind Shot",
      "category": "action",
      "oldId": "blind",
      "link": "https://www.roblox.com/games/118614517739521",
      "video": null,
      "publication": null
    }
  ]
};

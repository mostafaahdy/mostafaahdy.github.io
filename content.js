/* All the text and links on the site live in this file.
   Edit here, save, refresh. Anything left as "" stays hidden on the page. */
window.SITE = {

  contact: {
    whatsapp: "",   // digits only with country code, e.g. "20XXXXXXXXXX"
    email: "mostafaahdy10@gmail.com",
    linkedin: "",   // full link
    github: "https://github.com/mostafaahdy",
    facebook: "",
    cv: ""          // e.g. "assets/Mostafa-Ahdy-CV.pdf"
  },

  // Add one line per certificate: { name:{en:"",ar:""}, by:"", year:"" }
  certificates: [],

  en: {
    title: "Mostafa Ahdy",
    first: "Mostafa", last: "Ahdy",
    role: "Cybersecurity and IT infrastructure specialist",
    line: "I find the weak points in systems, and build the networks and servers that hold up.",
    see: "See my work", talk: "Get in touch", cv: "Download CV",
    skip: "Skip intro", menu: "Menu", close: "Close", theme: "Dark mode",
    nav: { about: "About", stack: "Expertise", projects: "Work", lab: "Lab", contact: "Contact" },

    about: "I'm Mostafa, an infrastructure specialist who also tests security. I learn how a system works, look for where it breaks, then make it stronger.",
    facts: [
      ["Background", "Business Information Systems graduate"],
      ["Security", "Web and network penetration testing"],
      ["Infrastructure", "Servers, racks, switching and Wi-Fi"],
      ["Works with", "Cisco, Huawei, HPE Aruba, Fortinet"]
    ],

    stackTitle: "From the application down to the rack",
    areas: { security: "Cybersecurity", infra: "IT infrastructure" },
    layers: [
      { area: "security", art: "web", name: "Web applications",
        text: "Testing based on the OWASP Top 10, from login and access control to injection and misconfiguration.",
        skills: ["OWASP Top 10", "SQL injection", "XSS", "Access control"], tools: "Burp Suite, OWASP ZAP, SQLmap" },
      { area: "security", art: "firewall", name: "Network security",
        text: "Reconnaissance, enumeration and vulnerability assessment, then firewall policy that closes the gaps.",
        skills: ["Enumeration", "Vulnerability assessment", "Privilege escalation", "Firewall policy"], tools: "Nmap, Metasploit, Wireshark, FortiGate" },
      { area: "infra", art: "network", name: "Network engineering",
        text: "Routing, switching, VLANs, PoE and wireless for company offices and branches.",
        skills: ["Routing and switching", "VLAN", "PoE", "Wi-Fi", "VPN"], tools: "Cisco, Huawei, HPE Aruba Instant On" },
      { area: "infra", art: "rack", name: "Servers and systems",
        text: "Racks and patch panels, Windows and Linux servers, Active Directory, backup and virtualization.",
        skills: ["Active Directory", "Group Policy", "DNS and DHCP", "Backup and recovery"], tools: "Windows Server, Ubuntu Server, VMware, PowerShell" }
    ],

    word: "WORK", projectsTitle: "Selected work",
    details: "Work details", watch: "Watch video",
    did: "What the work covers", tech: "Technologies", challenge: "Challenge", solution: "Solution",

    labTitle: "Try the work yourself",
    rack: { t: "Cable management", d: "Slide across the rack to see it before and after.", a: "Before", b: "After" },
    policy: { t: "Network policy", d: "Switch each rule on and off and watch who can reach the server.",
      fw: "Firewall blocks inbound traffic", vlan: "Guest Wi-Fi on its own VLAN",
      n: { net: "Internet", fw: "Firewall", sw: "Switch", srv: "Server", staff: "Staff", guest: "Guests" },
      s: ["Only staff can reach the server.", "One unwanted path to the server is open.", "Two unwanted paths to the server are open."] },
    term: { t: "Terminal", d: "Type a command, or press one below.", hello: "Type help to see the commands.",
      about: "Mostafa Ahdy. Cybersecurity and IT infrastructure specialist.", unknown: "command not found, try help", label: "Terminal command" },

    servicesTitle: "What I can do for you",
    services: {
      security: ["Web application security testing", "Network penetration testing", "Vulnerability assessment", "Security configuration review", "Security audits and clear reports"],
      infra: ["Server installation and administration", "Company network setup and management", "Firewall configuration", "Wireless network deployment", "Rack, patch panel and cable organization"]
    },
    permission: "All security testing is done with the system owner's permission and within an agreed scope.",

    toolsTitle: "Tools and technologies",
    toolGroups: { all: "All", sec: "Security testing", net: "Networking", sys: "Systems", mon: "Monitoring" },

    eduTitle: "Education and certifications",
    edu: [["Business Information Systems", "Graduate"]],

    contactTitle: "Tell me what you need",
    form: { hi: "Hi Mostafa, I'm", name: "your name", need: "I need help with",
      options: ["web application testing", "network security", "servers and systems", "company networks", "a job opportunity"],
      more: "Details (optional)", wa: "Send on WhatsApp", mail: "Send by email", copy: "Copy message", copied: "Message copied", failed: "Select the text and copy it",
      note: "Nothing is stored here. Your message opens as a draft and you choose when to send it.", noteCopy: "Nothing is stored here. The message stays on your device." },
    top: "Back to top"
  },

  ar: {
    title: "مصطفى عهدي",
    first: "مصطفى", last: "عهدي",
    role: "متخصص أمن سيبراني وبنية تحتية لتقنية المعلومات",
    line: "أكتشف نقاط الضعف في الأنظمة، وأبني شبكات وسيرفرات يُعتمد عليها.",
    see: "شاهد أعمالي", talk: "تواصل معي", cv: "تحميل السيرة الذاتية",
    skip: "تخطي المقدمة", menu: "القائمة", close: "إغلاق", theme: "الوضع الداكن",
    nav: { about: "نبذة", stack: "الخبرات", projects: "أعمالي", lab: "المعمل", contact: "التواصل" },

    about: "أنا مصطفى، متخصص بنية تحتية وأختبر أمانها أيضًا. أفهم كيف يعمل النظام، وأبحث عن مواضع ضعفه، ثم أجعله أقوى.",
    facts: [
      ["الدراسة", "خريج نظم معلومات الأعمال"],
      ["الأمن السيبراني", "اختبار اختراق الويب والشبكات"],
      ["البنية التحتية", "سيرفرات وراكات وسويتشات وواي فاي"],
      ["أعمل على", "Cisco وHuawei وHPE Aruba وFortinet"]
    ],

    stackTitle: "من التطبيق حتى الراك",
    areas: { security: "الأمن السيبراني", infra: "البنية التحتية" },
    layers: [
      { area: "security", art: "web", name: "تطبيقات الويب",
        text: "اختبارات مبنية على OWASP Top 10، من تسجيل الدخول وصلاحيات الوصول إلى الحقن وأخطاء الإعداد.",
        skills: ["OWASP Top 10", "SQL injection", "XSS", "صلاحيات الوصول"], tools: "Burp Suite, OWASP ZAP, SQLmap" },
      { area: "security", art: "firewall", name: "أمن الشبكات",
        text: "استطلاع وحصر للخدمات وتقييم للثغرات، ثم سياسات جدار حماية تغلق ما تم اكتشافه.",
        skills: ["حصر الخدمات", "تقييم الثغرات", "تصعيد الصلاحيات", "سياسات الجدار الناري"], tools: "Nmap, Metasploit, Wireshark, FortiGate" },
      { area: "infra", art: "network", name: "هندسة الشبكات",
        text: "توجيه وتحويل وVLAN وPoE وشبكات لاسلكية لمقرات الشركات وفروعها.",
        skills: ["التوجيه والتحويل", "VLAN", "PoE", "Wi-Fi", "VPN"], tools: "Cisco, Huawei, HPE Aruba Instant On" },
      { area: "infra", art: "rack", name: "السيرفرات والأنظمة",
        text: "راكات وباتش بانل، وسيرفرات ويندوز ولينكس، وActive Directory، والنسخ الاحتياطي والأنظمة الافتراضية.",
        skills: ["Active Directory", "Group Policy", "DNS وDHCP", "النسخ والاستعادة"], tools: "Windows Server, Ubuntu Server, VMware, PowerShell" }
    ],

    word: "أعمالي", projectsTitle: "أعمال مختارة",
    details: "تفاصيل العمل", watch: "شاهد الفيديو",
    did: "ما يشمله العمل", tech: "التقنيات", challenge: "التحدي", solution: "الحل",

    labTitle: "جرّب العمل بنفسك",
    rack: { t: "تنظيم الكابلات", d: "حرّك المؤشر على الراك لترى الفرق قبل وبعد.", a: "قبل", b: "بعد" },
    policy: { t: "سياسة الشبكة", d: "شغّل كل قاعدة أو أوقفها، وراقب من يستطيع الوصول إلى السيرفر.",
      fw: "الجدار الناري يمنع الاتصال القادم من الإنترنت", vlan: "واي فاي الضيوف على VLAN منفصلة",
      n: { net: "الإنترنت", fw: "الجدار الناري", sw: "السويتش", srv: "السيرفر", staff: "الموظفون", guest: "الضيوف" },
      s: ["الموظفون فقط يصلون إلى السيرفر.", "يوجد مسار واحد غير مرغوب مفتوح إلى السيرفر.", "يوجد مساران غير مرغوبين مفتوحان إلى السيرفر."] },
    term: { t: "الطرفية", d: "اكتب أمرًا، أو اضغط على أمر من الأسفل.", hello: "Type help to see the commands.",
      about: "Mostafa Ahdy. Cybersecurity and IT infrastructure specialist.", unknown: "command not found, try help", label: "أمر الطرفية" },

    servicesTitle: "ما الذي أقدمه لك",
    services: {
      security: ["اختبار أمان تطبيقات الويب", "اختبار اختراق الشبكات", "تقييم الثغرات", "مراجعة إعدادات الأمان", "تدقيق أمني وتقارير واضحة"],
      infra: ["تركيب السيرفرات وإدارتها", "تجهيز شبكات الشركات وإدارتها", "إعداد جدار الحماية", "نشر الشبكات اللاسلكية", "تنظيم الراك والباتش بانل والكابلات"]
    },
    permission: "جميع الاختبارات الأمنية تتم بتصريح من مالك النظام وضمن نطاق عمل متفق عليه.",

    toolsTitle: "الأدوات والتقنيات",
    toolGroups: { all: "الكل", sec: "اختبار الأمان", net: "الشبكات", sys: "الأنظمة", mon: "المراقبة" },

    eduTitle: "التعليم والشهادات",
    edu: [["نظم معلومات الأعمال", "خريج"]],

    contactTitle: "احكِ لي ما الذي تحتاجه",
    form: { hi: "أهلًا مصطفى، أنا", name: "اسمك", need: "وأحتاج مساعدة في",
      options: ["اختبار تطبيق ويب", "أمن الشبكات", "السيرفرات والأنظمة", "شبكات الشركات", "فرصة عمل"],
      more: "التفاصيل (اختياري)", wa: "أرسل على واتساب", mail: "أرسل بالبريد", copy: "انسخ الرسالة", copied: "تم نسخ الرسالة", failed: "حدّد النص وانسخه",
      note: "لا يتم حفظ أي شيء هنا. رسالتك تُفتح كمسودة وأنت تختار متى ترسلها.", noteCopy: "لا يتم حفظ أي شيء هنا. الرسالة تبقى على جهازك." },
    top: "العودة للأعلى"
  },

  tools: {
    sec: ["Kali Linux", "Burp Suite", "OWASP ZAP", "Nmap", "Metasploit", "SQLmap", "FFUF", "Gobuster", "Hydra", "Hashcat"],
    net: ["Cisco", "Huawei", "HPE Aruba", "FortiGate"],
    sys: ["Windows Server", "Active Directory", "Ubuntu Server", "VMware", "PowerShell", "Bash"],
    mon: ["Wireshark", "PRTG", "Zabbix", "PuTTY"]
  },

  /* cover: a 1600x900 image such as "assets/rack.jpg". Empty = the drawn cover.
     video: a full link. challenge / solution: fill in to show them in the details. */
  projects: [
    { art: "rack", cover: "", video: "", tech: ["Server hardware", "Rack systems", "Patch panels", "Structured cabling"],
      en: { name: "Server infrastructure", type: "Server administration", text: "Server racks set up and managed, with patch panels and cabling put in order and documented.",
        did: ["Prepare and manage server racks", "Organize servers and patch panels", "Arrange and document cabling"], challenge: "", solution: "" },
      ar: { name: "بنية السيرفرات", type: "إدارة السيرفرات", text: "تجهيز وإدارة راكات السيرفرات، مع ترتيب الباتش بانل والكابلات وتوثيقها.",
        did: ["تجهيز راكات السيرفرات وإدارتها", "تنظيم السيرفرات والباتش بانل", "ترتيب الكابلات وتوثيقها"], challenge: "", solution: "" } },
    { art: "network", cover: "", video: "", tech: ["Cisco", "Huawei", "VLAN", "PoE", "TCP/IP"],
      en: { name: "Company networks", type: "Network engineering", text: "Networks for companies and their branches, built on Cisco and Huawei switches.",
        did: ["Set up and manage office and branch networks", "Configure Cisco and Huawei switches", "Manage VLANs, PoE and internal connections"], challenge: "", solution: "" },
      ar: { name: "شبكات الشركات", type: "هندسة الشبكات", text: "شبكات للشركات وفروعها مبنية على سويتشات Cisco وHuawei.",
        did: ["تجهيز شبكات المقرات والفروع وإدارتها", "إعداد سويتشات Cisco وHuawei", "إدارة VLAN وPoE والاتصالات الداخلية"], challenge: "", solution: "" } },
    { art: "firewall", cover: "", video: "", tech: ["Fortinet FortiGate", "Firewall policies", "Network security"],
      en: { name: "Firewall and security", type: "Network security", text: "FortiGate policies that control what gets in, what gets out and who can reach what.",
        did: ["Configure and manage FortiGate policies", "Control network traffic", "Strengthen infrastructure security"], challenge: "", solution: "" },
      ar: { name: "الجدار الناري والحماية", type: "أمن الشبكات", text: "سياسات FortiGate تتحكم فيما يدخل وما يخرج ومن يصل إلى ماذا.",
        did: ["إعداد سياسات FortiGate وإدارتها", "التحكم في حركة مرور الشبكة", "رفع مستوى أمان البنية التحتية"], challenge: "", solution: "" } },
    { art: "wifi", cover: "", video: "", tech: ["HPE Aruba Instant On", "Access points", "Wi-Fi security"],
      en: { name: "Wireless coverage", type: "Wireless networking", text: "Aruba Instant On access points placed for better coverage and secured connections.",
        did: ["Deploy and configure access points", "Improve coverage in offices and branches", "Secure Wi-Fi connections"], challenge: "", solution: "" },
      ar: { name: "التغطية اللاسلكية", type: "الشبكات اللاسلكية", text: "نقاط وصول Aruba Instant On موزعة لتغطية أفضل واتصال مؤمّن.",
        did: ["نشر نقاط الوصول وإعدادها", "تحسين التغطية في المكاتب والفروع", "تأمين اتصالات الواي فاي"], challenge: "", solution: "" } },
    { art: "web", cover: "", video: "", tech: ["Burp Suite", "OWASP ZAP", "Nmap", "SQLmap", "Kali Linux"],
      en: { name: "Web app pentesting", type: "Penetration testing", text: "Security tests for web applications, following OWASP methods from login to access control.",
        did: ["Analyze weak points in web applications", "Check authentication and access control", "Find vulnerabilities using OWASP methods"], challenge: "", solution: "" },
      ar: { name: "اختبار تطبيقات الويب", type: "اختبار الاختراق", text: "اختبارات أمنية لتطبيقات الويب بمنهجيات OWASP، من تسجيل الدخول إلى صلاحيات الوصول.",
        did: ["تحليل نقاط الضعف في تطبيقات الويب", "فحص المصادقة والتحكم في الوصول", "اكتشاف الثغرات بمنهجيات OWASP"], challenge: "", solution: "" } },
    { art: "scan", cover: "", video: "", tech: ["Nmap", "Wireshark", "Kali Linux", "Metasploit"],
      en: { name: "Network assessment", type: "Security assessment", text: "A full look at a network: services, ports and settings, with findings and recommendations.",
        did: ["Reconnaissance and enumeration", "Check services, ports and security settings", "Report findings and recommendations"], challenge: "", solution: "" },
      ar: { name: "تقييم أمن الشبكة", type: "التقييم الأمني", text: "نظرة كاملة على الشبكة: الخدمات والمنافذ والإعدادات، مع النتائج والتوصيات.",
        did: ["الاستطلاع وحصر الخدمات", "فحص الخدمات والمنافذ وإعدادات الأمان", "تقرير بالنتائج والتوصيات"], challenge: "", solution: "" } }
  ]
};

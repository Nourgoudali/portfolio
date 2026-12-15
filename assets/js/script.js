'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.dataset.filterValue || this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.dataset.filterValue || this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const targetPage = this.dataset.navTarget || this.innerHTML.toLowerCase();

    for (let j = 0; j < pages.length; j++) {
      if (targetPage === pages[j].dataset.page) {
        pages[j].classList.add("active");
        navigationLinks[j].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[j].classList.remove("active");
        navigationLinks[j].classList.remove("active");
      }
    }

  });
}



// Skills Horizontal Scroll
const skillsValues = {
  list: document.querySelector("[data-skills-list]"),
  leftBtn: document.querySelector("[data-skills-scroll-btn='left']"),
  rightBtn: document.querySelector("[data-skills-scroll-btn='right']"),
  scrollAmount: 200 // Adjust scroll amount as needed
}

if (skillsValues.list && skillsValues.leftBtn && skillsValues.rightBtn) {

  const checkScroll = () => {
    // Only show buttons if content overflows horizontally and screen is wide enough
    const isOverflowing = skillsValues.list.scrollWidth > skillsValues.list.clientWidth;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    if (isOverflowing && isDesktop) {
      skillsValues.leftBtn.classList.add("active");
      skillsValues.rightBtn.classList.add("active");
    } else {
      skillsValues.leftBtn.classList.remove("active");
      skillsValues.rightBtn.classList.remove("active");
    }
  }

  // Initial check and on resize
  window.addEventListener("load", checkScroll);
  window.addEventListener("resize", checkScroll);

  // Scroll Logic
  skillsValues.leftBtn.addEventListener("click", () => {
    skillsValues.list.scrollBy({
      left: -skillsValues.scrollAmount,
      behavior: "smooth"
    });
  });

  skillsValues.rightBtn.addEventListener("click", () => {
    skillsValues.list.scrollBy({
      left: skillsValues.scrollAmount,
      behavior: "smooth"
    });
  });

}


// Project Modal Variables
const projectItems = document.querySelectorAll("[data-filter-item]");
const modalContainerProject = document.querySelector("[data-modal-container-project]");
const modalCloseBtnProject = document.querySelector("[data-modal-close-btn-project]");
const overlayProject = document.querySelector("[data-overlay-project]");

const modalProjectImg = document.querySelector("[data-modal-project-img]");
const modalProjectTitle = document.querySelector("[data-modal-project-title]");
const modalProjectCategory = document.querySelector("[data-modal-project-category]");

// Project Modal Toggle Function
const projectModalFunc = function () {
  modalContainerProject.classList.toggle("active");
  overlayProject.classList.toggle("active");
}

// Add click event to all project items
for (let i = 0; i < projectItems.length; i++) {

  projectItems[i].querySelector("a").addEventListener("click", function (e) {
    e.preventDefault(); // Prevent default link behavior if hash is present

    // Get data from the clicked project item
    const imgElement = this.querySelector("img");
    const titleElement = this.querySelector(".project-title");
    const categoryElement = this.querySelector(".project-category");

    // Populate modal with data
    modalProjectImg.src = imgElement.src;
    modalProjectImg.alt = imgElement.alt;
    modalProjectTitle.innerHTML = titleElement.innerHTML;
    modalProjectCategory.innerHTML = categoryElement.innerHTML;

    // Show modal
    projectModalFunc();

  });

}

// Add click event to modal close button and overlay
if (modalCloseBtnProject && overlayProject) {
  modalCloseBtnProject.addEventListener("click", projectModalFunc);
  overlayProject.addEventListener("click", projectModalFunc);
}


// -----------------------------------
// #2027 LIQUID GLASS UI/UX ENHANCEMENTS
// -----------------------------------

// 1. Subtle pointer-tracking specular sheen on glass surfaces
const glassSurfaces = document.querySelectorAll(
  ".sidebar, article, .service-item, .skills-item, .content-card"
);

const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (supportsHover) {
  glassSurfaces.forEach((surface) => {
    surface.addEventListener("pointermove", (e) => {
      const rect = surface.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      surface.style.setProperty("--mx", `${x.toFixed(2)}%`);
      surface.style.setProperty("--my", `${y.toFixed(2)}%`);
    });
  });
}

// 2. Animate skill progress bars when Resume tab becomes active
const skillBars = document.querySelectorAll(".skill-progress-fill");
skillBars.forEach((bar) => {
  bar.dataset.targetWidth = bar.style.width || "0%";
});

const animateSkillBars = () => {
  skillBars.forEach((bar) => {
    bar.style.width = "0%";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.width = bar.dataset.targetWidth;
      });
    });
  });
};

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const target = link.dataset.navTarget || link.textContent.trim().toLowerCase();
    if (target === "resume") {
      animateSkillBars();
    }
  });
});

// 3. Close open modals with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (modalContainer && modalContainer.classList.contains("active")) {
    testimonialsModalFunc();
  }
  if (modalContainerProject && modalContainerProject.classList.contains("active")) {
    projectModalFunc();
  }
});

// 4. Liquid Glass Toast notification for Contact Form
const showLiquidToast = (message) => {
  let toast = document.querySelector(".liquid-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "liquid-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML = `<ion-icon name="checkmark-circle"></ion-icon><span></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector("span").textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
};

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) return;
    const lang = document.documentElement.lang || "en";
    const msg = (translations[lang] && translations[lang]["contact.toast"]) ||
      "Message sent! Thank you for reaching out.";
    showLiquidToast(msg);
    form.reset();
    formBtn.setAttribute("disabled", "");
  });
}


// -----------------------------------
// #MULTILINGUAL SUPPORT (EN / FR / AR)
// -----------------------------------

const translations = {
  en: {
    "actions.downloadCv": "Download CV",
    "sidebar.name": "NOUR GOUDALI",
    "sidebar.title": "Full-Stack Developer / IT Technician",
    "sidebar.showContacts": "Show Contacts",
    "sidebar.email": "Email",
    "sidebar.phone": "Phone",
    "sidebar.location": "Location",
    "sidebar.locationValue": "Safi, Morocco",
    "nav.about": "About",
    "nav.resume": "Resume",
    "nav.portfolio": "Portfolio",
    "nav.contact": "Contact",
    "about.title": "About me",
    "about.p1": "I am Nour Goudali, a Full-Stack Developer and IT Technician currently pursuing a Bachelor's degree in Information Systems Engineering at SUPMTI Rabat. I specialize in building scalable web and mobile applications—from custom CMMS (GMAO) platforms to enterprise self-service portals—using modern stacks such as MERN, Next.js, NestJS, and Laravel.",
    "about.p2": "Alongside software engineering, I have hands-on experience in IT maintenance, network administration (VMS, VPN, DNS, DHCP, TCP/IP), and surveillance/GPS systems. I enjoy solving complex technical problems and delivering reliable, user-friendly solutions from system modeling to deployment.",
    "about.servicesTitle": "What I'm doing",
    "about.s1.title": "Full-Stack Web Development",
    "about.s1.text": "Building scalable web apps with React, Next.js, Node.js, Express, NestJS, Laravel, and SQL/NoSQL databases.",
    "about.s2.title": "Mobile Applications",
    "about.s2.text": "Cross-platform mobile development using React Native for responsive iOS and Android experiences.",
    "about.s3.title": "System Design & UI/UX",
    "about.s3.text": "Structured UML modeling (StarUML) and modern interface design using Figma and Adobe Photoshop.",
    "about.s4.title": "IT Maintenance & Networking",
    "about.s4.text": "Hardware support, surveillance/GPS systems, and network administration (VMS, VPN, DNS, DHCP, TCP/IP).",
    "about.techTitle": "Technical Skills",
    "resume.title": "Resume",
    "resume.eduTitle": "Education",
    "resume.edu1.title": "SUPMTI Rabat",
    "resume.edu1.date": "2026 — Present",
    "resume.edu1.text": "Bachelor's Degree in Information Systems Engineering (3rd Year)",
    "resume.edu2.title": "ISTA Ben Guerir",
    "resume.edu2.date": "2023 — 2025",
    "resume.edu2.text": "Specialized Technician Diploma in Digital Development, Full-Stack Web Option",
    "resume.edu3.title": "Centre Abda de l'Informatique",
    "resume.edu3.date": "2022 — 2023",
    "resume.edu3.text": "Office Automation / Networks / Development",
    "resume.edu4.title": "Cadi Ayyad University, Safi",
    "resume.edu4.date": "2022 — 2023",
    "resume.edu4.text": "Physics & Chemistry",
    "resume.edu5.title": "Moulay Ismaïl High School",
    "resume.edu5.date": "2021 — 2022",
    "resume.edu5.text": "High School Diploma in Physical Sciences, French Option",
    "resume.expTitle": "Experience",
    "resume.exp1.title": "IT Maintenance, Surveillance & GPS Manager",
    "resume.exp1.date": "Ste Œufs H&A, Ben Guerir | Jan. 2026 — Present",
    "resume.exp1.text": "Maintenance and support of IT equipment and surveillance/GPS systems. Network administration (VMS, VPN, DNS, DHCP, TCP/IP), incident tracking, preventive maintenance, and technical report writing.",
    "resume.exp2.title": "Telecommunications Operator",
    "resume.exp2.date": "AM DEVELOPPEMENT, Marrakech | Sept. 2025 — Oct. 2025",
    "resume.exp2.text": "Communication management and customer support; handling requests and resolving issues related to telecommunications services.",
    "resume.exp3.title": "Freelance Project Manager",
    "resume.exp3.date": "Confidential Project, Safi (Remote) | June 2025 — Aug. 2025",
    "resume.exp3.text": "Design and development of a custom CMMS (GMAO) web application for an aerospace company: corrective and preventive interventions, maintenance tracking, and equipment management (MERN Stack, REST API, Postman).",
    "resume.exp4.title": "Full-Stack Developer Intern",
    "resume.exp4.date": "OCP Group, Safi | April 2025 — May 2025",
    "resume.exp4.text": "Led the development of an internal self-service web application for OCP employees, centralizing HR, administrative, social, and medical services (MongoDB, React.js, Node.js, Express.js, Git).",
    "resume.exp5.title": "Software Engineering Student",
    "resume.exp5.date": "ALX Morocco (Remote) | May 2023 — April 2025",
    "resume.exp5.text": "Intensive software development training covering programming, web development, Git, and team collaboration.",
    "resume.skillsTitle": "My skills",
    "resume.sk1": "Front-End (React, Next.js, React Native, Tailwind CSS, JS)",
    "resume.sk2": "Back-End (Node.js, Express, NestJS, PHP, Laravel)",
    "resume.sk3": "Databases (MySQL, PostgreSQL, MongoDB)",
    "resume.sk4": "DevOps & Tools (Docker, GitHub Actions, Keycloak, MinIO, Git)",
    "resume.sk5": "Networking & Virtualization (VMS, VPN, DNS, DHCP, TCP/IP, VMware)",
    "resume.sk6": "Design & Modeling (UML / StarUML, Figma, Photoshop)",
    "resume.extraTitle": "Languages & Additional Skills",
    "resume.langTitle": "Languages",
    "resume.langText": "Arabic (Native) • French (Intermediate) • English (Elementary)",
    "resume.softTitle": "Soft Skills & Collaboration",
    "resume.softText": "Complex problem solving, autonomous learning, time and priority management, analytical mindset, organization, Jira, Trello, and office productivity tools.",
    "resume.intTitle": "Interests",
    "resume.intText": "Technology, Video Games, Sports",
    "portfolio.title": "Portfolio",
    "portfolio.filterAll": "All",
    "portfolio.filterDesign": "Web design",
    "portfolio.filterApps": "Applications",
    "portfolio.filterDev": "Web development",
    "portfolio.selectCat": "Select category",
    "portfolio.catDev": "Web development",
    "portfolio.catDesign": "Web design",
    "portfolio.catApps": "Applications",
    "portfolio.p1.title": "Aerospace GMAO (CMMS)",
    "portfolio.p2.title": "My OCP Self-Service Portal",
    "portfolio.p8.title": "Task Manager",
    "contact.title": "Contact",
    "contact.formTitle": "Contact Form",
    "contact.fullname": "Full name",
    "contact.email": "Email address",
    "contact.message": "Your Message",
    "contact.send": "Send Message",
    "contact.toast": "Message sent! Thank you for reaching out."
  },
  fr: {
    "actions.downloadCv": "Télécharger CV",
    "sidebar.name": "NOUR GOUDALI",
    "sidebar.title": "Développeur Full Stack / Technicien IT",
    "sidebar.showContacts": "Afficher les contacts",
    "sidebar.email": "E-mail",
    "sidebar.phone": "Téléphone",
    "sidebar.location": "Localisation",
    "sidebar.locationValue": "Safi, Maroc",
    "nav.about": "À propos",
    "nav.resume": "CV",
    "nav.portfolio": "Portfolio",
    "nav.contact": "Contact",
    "about.title": "À propos de moi",
    "about.p1": "Je suis Nour Goudali, Développeur Full Stack et Technicien IT, actuellement en Licence en Ingénierie des Systèmes d'Information à SUPMTI Rabat. Je suis spécialisé dans la conception d'applications web et mobiles évolutives — des plateformes GMAO sur mesure aux portails internes self-service — avec des technologies modernes telles que MERN, Next.js, NestJS et Laravel.",
    "about.p2": "En parallèle du développement logiciel, je possède une solide expérience en maintenance informatique, administration réseau (VMS, VPN, DNS, DHCP, TCP/IP) et systèmes de surveillance/GPS. J'aime résoudre des problèmes techniques complexes et livrer des solutions fiables et intuitives, de la modélisation jusqu'au déploiement.",
    "about.servicesTitle": "Ce que je fais",
    "about.s1.title": "Développement Web Full Stack",
    "about.s1.text": "Création d'applications web performantes avec React, Next.js, Node.js, Express, NestJS, Laravel et bases SQL/NoSQL.",
    "about.s2.title": "Applications Mobiles",
    "about.s2.text": "Développement mobile multiplateforme avec React Native pour des expériences iOS et Android fluides.",
    "about.s3.title": "Conception Système & UI/UX",
    "about.s3.text": "Modélisation UML structurée (StarUML) et design d'interfaces modernes avec Figma et Adobe Photoshop.",
    "about.s4.title": "Maintenance IT & Réseaux",
    "about.s4.text": "Support matériel, systèmes de surveillance/GPS et administration réseau (VMS, VPN, DNS, DHCP, TCP/IP).",
    "about.techTitle": "Compétences Techniques",
    "resume.title": "CV & Parcours",
    "resume.eduTitle": "Formation",
    "resume.edu1.title": "SUPMTI Rabat",
    "resume.edu1.date": "2026 — Présent",
    "resume.edu1.text": "Licence en Ingénierie des Systèmes d'Information (3e année)",
    "resume.edu2.title": "ISTA Ben Guerir",
    "resume.edu2.date": "2023 — 2025",
    "resume.edu2.text": "Diplôme de Technicien Spécialisé en Développement Digital, option Web Full Stack",
    "resume.edu3.title": "Centre Abda de l'Informatique",
    "resume.edu3.date": "2022 — 2023",
    "resume.edu3.text": "Bureautique / Réseaux / Développement",
    "resume.edu4.title": "Université Cadi Ayyad, Safi",
    "resume.edu4.date": "2022 — 2023",
    "resume.edu4.text": "Physique-Chimie",
    "resume.edu5.title": "Lycée Moulay Ismaïl",
    "resume.edu5.date": "2021 — 2022",
    "resume.edu5.text": "Baccalauréat en sciences physiques, option français",
    "resume.expTitle": "Expérience Professionnelle",
    "resume.exp1.title": "Responsable Maintenance Informatique, Surveillance et GPS",
    "resume.exp1.date": "Ste Œufs H&A, Ben Guerir | Janv. 2026 — Présent",
    "resume.exp1.text": "Maintenance et support des équipements informatiques et des systèmes de surveillance/GPS. Administration réseau (VMS, VPN, DNS, DHCP, TCP/IP), suivi des incidents, maintenance préventive et rédaction de rapports techniques.",
    "resume.exp2.title": "Opérateur Télécommunications",
    "resume.exp2.date": "AM DEVELOPPEMENT, Marrakech | Sept. 2025 — Oct. 2025",
    "resume.exp2.text": "Gestion des communications et accompagnement des clients ; traitement des demandes et résolution des problèmes liés aux services télécoms.",
    "resume.exp3.title": "Chef de Projet Freelance",
    "resume.exp3.date": "Projet confidentiel, Safi (à distance) | Juin 2025 — Août 2025",
    "resume.exp3.text": "Conception et développement d'une application web GMAO sur mesure pour une entreprise aéronautique : gestion des interventions curatives et préventives, suivi de maintenance et gestion des équipements (MERN Stack, API REST, Postman).",
    "resume.exp4.title": "Stagiaire Full-Stack Developer",
    "resume.exp4.date": "OCP Group, Safi | Avril 2025 — Mai 2025",
    "resume.exp4.text": "Pilotage du développement d'une application web interne self-service destinée aux employés OCP, centralisant les services RH, administratifs, sociaux et médicaux (MongoDB, React.js, Node.js, Express.js, Git).",
    "resume.exp5.title": "Étudiant en Génie Logiciel",
    "resume.exp5.date": "ALX Morocco (à distance) | Mai 2023 — Avril 2025",
    "resume.exp5.text": "Formation intensive en développement logiciel : programmation, développement web, Git et travail en équipe.",
    "resume.skillsTitle": "Mes compétences",
    "resume.sk1": "Front-End (React, Next.js, React Native, Tailwind CSS, JS)",
    "resume.sk2": "Back-End (Node.js, Express, NestJS, PHP, Laravel)",
    "resume.sk3": "Bases de données (MySQL, PostgreSQL, MongoDB)",
    "resume.sk4": "DevOps & outils (Docker, GitHub Actions, Keycloak, MinIO, Git)",
    "resume.sk5": "Réseaux & Virtualisation (VMS, VPN, DNS, DHCP, TCP/IP, VMware)",
    "resume.sk6": "Conception & UI/UX (UML / StarUML, Figma, Photoshop)",
    "resume.extraTitle": "Langues & Compétences Complémentaires",
    "resume.langTitle": "Langues",
    "resume.langText": "Arabe (langue maternelle) • Français (intermédiaire) • Anglais (élémentaire)",
    "resume.softTitle": "Compétences Complémentaires & Collaboration",
    "resume.softText": "Résolution de problèmes complexes, apprentissage autonome, gestion efficace du temps et des priorités, esprit d'analyse, sens de l'organisation, Jira, Trello et outils bureautiques.",
    "resume.intTitle": "Centres d'intérêt",
    "resume.intText": "Technologie, jeux vidéo, sport",
    "portfolio.title": "Portfolio",
    "portfolio.filterAll": "Tous",
    "portfolio.filterDesign": "Design web",
    "portfolio.filterApps": "Applications",
    "portfolio.filterDev": "Développement web",
    "portfolio.selectCat": "Choisir une catégorie",
    "portfolio.catDev": "Développement web",
    "portfolio.catDesign": "Design web",
    "portfolio.catApps": "Applications",
    "portfolio.p1.title": "GMAO Aéronautique (CMMS)",
    "portfolio.p2.title": "Portail Self-Service My OCP",
    "portfolio.p8.title": "Gestionnaire de Tâches",
    "contact.title": "Contact",
    "contact.formTitle": "Formulaire de contact",
    "contact.fullname": "Nom complet",
    "contact.email": "Adresse e-mail",
    "contact.message": "Votre message",
    "contact.send": "Envoyer le message",
    "contact.toast": "Message envoyé ! Merci de m'avoir contacté."
  },
  ar: {
    "actions.downloadCv": "تحميل السيرة الذاتية",
    "sidebar.name": "نور كدالي",
    "sidebar.title": "مطور ويب متكامل / تقني معلوماتية",
    "sidebar.showContacts": "عرض جهات الاتصال",
    "sidebar.email": "البريد الإلكتروني",
    "sidebar.phone": "الهاتف",
    "sidebar.location": "الموقع",
    "sidebar.locationValue": "آسفي، المغرب",
    "nav.about": "نبذة عني",
    "nav.resume": "السيرة الذاتية",
    "nav.portfolio": "المشاريع",
    "nav.contact": "تواصل",
    "about.title": "نبذة عني",
    "about.p1": "أنا نور كدالي، مطور ويب متكامل وتقني في تكنولوجيا المعلومات، أتابع حالياً دراستي في سلك الإجازة في هندسة نظم المعلومات بـ SUPMTI الرباط. أتخصص في تطوير تطبيقات الويب والهاتف القابلة للتوسع — من منصات إدارة الصيانة (GMAO) إلى البوابات الداخلية للخدمة الذاتية — باستخدام تقنيات حديثة مثل MERN وNext.js وNestJS وLaravel.",
    "about.p2": "إلى جانب هندسة البرمجيات، أمتلك خبرة عملية في الصيانة المعلوماتية، وإدارة الشبكات (VMS، VPN، DNS، DHCP، TCP/IP)، وأنظمة المراقبة والتتبع عبر GPS. أستمتع بحل المشكلات التقنية المعقدة وتقديم حلول موثوقة وسهلة الاستخدام من مرحلة التصميم حتى النشر.",
    "about.servicesTitle": "ماذا أفعل",
    "about.s1.title": "تطوير الويب المتكامل",
    "about.s1.text": "بناء تطبيقات ويب عالية الأداء باستخدام React وNext.js وNode.js وExpress وNestJS وLaravel وقواعد البيانات SQL/NoSQL.",
    "about.s2.title": "تطبيقات الهواتف الذكية",
    "about.s2.text": "تطوير تطبيقات متعددة المنصات باستخدام React Native لتجربة سلسة على نظامي iOS وAndroid.",
    "about.s3.title": "تصميم النظم وواجهات المستخدم",
    "about.s3.text": "النمذجة المهيكلة باستخدام UML (StarUML) وتصميم واجهات حديثة عبر Figma وAdobe Photoshop.",
    "about.s4.title": "الصيانة المعلوماتية والشبكات",
    "about.s4.text": "دعم الأجهزة، أنظمة المراقبة وGPS، وإدارة الشبكات (VMS، VPN، DNS، DHCP، TCP/IP).",
    "about.techTitle": "المهارات التقنية",
    "resume.title": "السيرة الذاتية",
    "resume.eduTitle": "التعليم والتكوين",
    "resume.edu1.title": "SUPMTI الرباط",
    "resume.edu1.date": "2026 — الآن",
    "resume.edu1.text": "إجازة في هندسة نظم المعلومات (السنة الثالثة)",
    "resume.edu2.title": "المعهد المتخصص للتكنولوجيا التطبيقية ابن جرير (ISTA)",
    "resume.edu2.date": "2023 — 2025",
    "resume.edu2.text": "دبلوم تقني متخصص في التطوير الرقمي، تخصص تطوير الويب المتكامل",
    "resume.edu3.title": "مركز عبدة للمعلوميات",
    "resume.edu3.date": "2022 — 2023",
    "resume.edu3.text": "المكتبيات / الشبكات / التطوير",
    "resume.edu4.title": "جامعة القاضي عياض، آسفي",
    "resume.edu4.date": "2022 — 2023",
    "resume.edu4.text": "الفيزياء والكيمياء",
    "resume.edu5.title": "ثانوية مولاي إسماعيل",
    "resume.edu5.date": "2021 — 2022",
    "resume.edu5.text": "بكالوريا في العلوم الفيزيائية، خيار فرنسية",
    "resume.expTitle": "الخبرة المهنية",
    "resume.exp1.title": "مسؤول الصيانة المعلوماتية والمراقبة وGPS",
    "resume.exp1.date": "شركة Œufs H&A، ابن جرير | يناير 2026 — الآن",
    "resume.exp1.text": "صيانة ودعم المعدات المعلوماتية وأنظمة المراقبة وGPS. إدارة الشبكات (VMS، VPN، DNS، DHCP، TCP/IP)، تتبع الأعطال، الصيانة الوقائية وإعداد التقارير التقنية.",
    "resume.exp2.title": "مشغّل اتصالات",
    "resume.exp2.date": "AM DEVELOPPEMENT، مراكش | شتنبر 2025 — أكتوبر 2025",
    "resume.exp2.text": "تدبير التواصل ومواكبة العملاء؛ معالجة الطلبات وحل المشكلات المرتبطة بخدمات الاتصالات.",
    "resume.exp3.title": "مدير مشروع مستقل (Freelance)",
    "resume.exp3.date": "مشروع سري، آسفي (عن بُعد) | يونيو 2025 — غشت 2025",
    "resume.exp3.text": "تصميم وتطوير تطبيق ويب مخصص لإدارة الصيانة (GMAO) لفائدة شركة في قطاع الطيران: تدبير التدخلات العلاجية والوقائية، تتبع الصيانة وإدارة المعدات (MERN Stack، REST API، Postman).",
    "resume.exp4.title": "متدرب مطور ويب متكامل",
    "resume.exp4.date": "مجموعة OCP، آسفي | أبريل 2025 — ماي 2025",
    "resume.exp4.text": "قيادة تطوير تطبيق ويب داخلي للخدمة الذاتية لموظفي OCP، يجمع خدمات الموارد البشرية والإدارية والاجتماعية والطبية (MongoDB، React.js، Node.js، Express.js، Git).",
    "resume.exp5.title": "طالب في هندسة البرمجيات",
    "resume.exp5.date": "ALX المغرب (عن بُعد) | ماي 2023 — أبريل 2025",
    "resume.exp5.text": "تكوين مكثف في تطوير البرمجيات: البرمجة، تطوير الويب، Git والعمل الجماعي.",
    "resume.skillsTitle": "مهاراتي",
    "resume.sk1": "الواجهة الأمامية (React، Next.js، React Native، Tailwind CSS، JS)",
    "resume.sk2": "الواجهة الخلفية (Node.js، Express، NestJS، PHP، Laravel)",
    "resume.sk3": "قواعد البيانات (MySQL، PostgreSQL، MongoDB)",
    "resume.sk4": "DevOps والأدوات (Docker، GitHub Actions، Keycloak، MinIO، Git)",
    "resume.sk5": "الشبكات والأنظمة الافتراضية (VMS، VPN، DNS، DHCP، TCP/IP، VMware)",
    "resume.sk6": "التصميم والنمذجة (UML / StarUML، Figma، Photoshop)",
    "resume.extraTitle": "اللغات والمهارات الإضافية",
    "resume.langTitle": "اللغات",
    "resume.langText": "العربية (اللغة الأم) • الفرنسية (متوسط) • الإنجليزية (مبتدئ)",
    "resume.softTitle": "المهارات الشخصية والعمل الجماعي",
    "resume.softText": "حل المشكلات المعقدة، التعلم الذاتي، إدارة الوقت والأولويات، الحس التحليلي، التنظيم، Jira وTrello والأدوات المكتبية.",
    "resume.intTitle": "الاهتمامات",
    "resume.intText": "التكنولوجيا، ألعاب الفيديو، الرياضة",
    "portfolio.title": "معرض الأعمال",
    "portfolio.filterAll": "الكل",
    "portfolio.filterDesign": "تصميم الويب",
    "portfolio.filterApps": "التطبيقات",
    "portfolio.filterDev": "تطوير الويب",
    "portfolio.selectCat": "اختر الفئة",
    "portfolio.catDev": "تطوير الويب",
    "portfolio.catDesign": "تصميم الويب",
    "portfolio.catApps": "التطبيقات",
    "portfolio.p1.title": "نظام GMAO للطيران",
    "portfolio.p2.title": "بوابة الخدمة الذاتية My OCP",
    "portfolio.p8.title": "مدير المهام",
    "contact.title": "تواصل معي",
    "contact.formTitle": "نموذج التواصل",
    "contact.fullname": "الاسم الكامل",
    "contact.email": "البريد الإلكتروني",
    "contact.message": "رسالتك",
    "contact.send": "إرسال الرسالة",
    "contact.toast": "تم إرسال الرسالة! شكراً لتواصلك معي."
  }
};

const langButtons = document.querySelectorAll("[data-lang-btn]");

const setLanguage = (lang) => {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  // Update active language button state
  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.langBtn === lang);
  });

  // Sync mobile select display text if a filter is active
  const activeFilterBtn = document.querySelector("[data-filter-btn].active");
  if (activeFilterBtn && selectValue) {
    selectValue.textContent = activeFilterBtn.textContent;
  }

  try {
    localStorage.setItem("portfolio-lang", lang);
  } catch (err) {
    // Ignore storage errors in restricted contexts
  }
};

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.langBtn);
  });
});

// Initialize saved language on load
try {
  const savedLang = localStorage.getItem("portfolio-lang");
  if (savedLang && translations[savedLang]) {
    setLanguage(savedLang);
  }
} catch (err) {
  // Ignore storage errors
}
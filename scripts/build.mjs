// Generates index.html, 404.html, sitemap.xml, robots.txt from the data below.
// Edit DATA, then run:  npm run build
import { writeFileSync } from 'node:fs';

const SITE = 'https://mrumeshpanchal.github.io/portfolio/';
const EMAIL = 'umesh.panchal501@gmail.com';
const TODAY = new Date().toISOString().slice(0, 10);
const social = {
  github: 'https://github.com/mrumeshpanchal/',
  linkedin: 'https://www.linkedin.com/in/mrumeshpanchal/',
  facebook: 'https://www.facebook.com/mrumeshpanchal/',
  instagram: 'https://www.instagram.com/mrumeshpanchal/',
  x: 'https://twitter.com/umesh_panchal50',
};

// ---- PROJECTS: folder = assets/img/<folder>/, files = <prefix><n>.png ----
const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const projects = [
  { name: 'Shorin Kempo Karate', folder: 'karate', files: ['karate.png'], tech: ['PHP', 'CodeIgniter'], db: 'MySQL', live: 'https://shorinkempokarate.in/', desc: 'Website for a karate organisation, with an admin panel to manage its content.' },
  { name: 'Chimo Motel', folder: 'motel', files: ['motel.png'], tech: ['PHP', 'CodeIgniter'], db: 'MySQL', live: 'https://chimomotel.com/', desc: 'Business website for a motel, built to be fast on mobile.' },
  { name: 'Gamit Dj-Remix', folder: 'djrimix', files: ['djrimix.png'], tech: ['PHP', 'CodeIgniter'], db: 'MySQL', live: 'https://www.gamitdjremix.in/', desc: 'Music website with a managed catalogue of tracks.' },
  { name: 'Expense Management System', folder: 'ems', files: range(9).map((n) => `ems_${n}.png`), tech: ['Angular', 'Node.js', '.NET Core Web API'], db: 'MSSQL', desc: 'Web app to record, track and report business expenses.' },
  { name: 'TerminalCMD', folder: 'tcmd', files: range(13).map((n) => `tcmd_${n}.png`), tech: ['Angular', 'Node.js', 'Express.js'], db: 'MongoDB', desc: 'Full stack web application built on the MEAN stack.' },
  { name: 'Aqua Clean & Care', folder: 'tms', files: range(19).map((n) => `tms_${n}.png`), tech: ['PHP', 'CodeIgniter'], db: 'MySQL', desc: 'Management system for a cleaning and care business.' },
  { name: 'Free TV Hub', folder: 'freetv', files: range(28).map((n) => `Free_TV_${n}.png`), tech: ['PHP', 'CodeIgniter'], db: 'MySQL', desc: 'Web platform and admin panel for streaming content.' },
  { name: 'Free TV Hub (Mobile)', folder: 'freetvmobile', files: range(3).map((n) => `freetvmobile_${n}.png`), tech: ['Android'], db: 'MySQL', desc: 'Android app that connects to the Free TV Hub backend.' },
  { name: 'Study Material Management System', folder: 'studymaterial', files: range(24).map((n) => `SMSystem_${n}.png`), tech: ['PHP'], db: 'MySQL', desc: 'System to upload, organise and share study material.' },
];

const experience = [
  ['2019', 'Dec 2019 - Jun 2020', 'Web Developer (Intern)', 'Xunison', 'Surat', ['Completed a 6-month internship as a web developer.', 'Contributed to four live products.'], ['Free TV Hub', 'TerminalCMD', 'Purple TV', 'XtreamSMS']],
  ['2020', 'Oct 2020 - Mar 2022', 'Angular Developer', 'ITS Data Solution', 'Surat', ['Developed PPIS (Plant Performance Information System) for Chambal Fertiliser and Dangote Fertiliser.', 'Developed EFS, an expense management system.', 'Worked on client requirements across the MEAN stack.'], ['Angular', 'PPIS', 'EFS']],
  ['2022', 'May 2022 - Nov 2022', 'MEAN Stack Developer', 'Flyontech Solution', 'Surat', ['Developed a Rental Management System and a real-time chat application.', 'Fixed bugs and supported enhancements on existing client projects.'], ['Rental Management', 'Real-time Chat', 'Socket.io']],
  ['2023', 'Jan 2023 - Dec 2023', 'MEAN Stack Developer', 'Dsmatics', 'Pune', ['Contributed to Sparomeet, a video-meeting web application similar to Google Meet.', 'Designed and built the Web Chatbot UI and a company website.'], ['Sparomeet', 'Chatbot UI', 'Company website']],
  ['2024', 'Jan 2024 - Present', 'MEAN Stack Developer', 'Acceledge', 'Pune', ['Built the Web Chatbot Admin Panel and a Customer Management System for Mieux Cloud.', 'Designed databases, created APIs and integrated them with the Angular front end.', 'Deploy projects to Ubuntu servers.'], ['Mieux Cloud', 'Chatbot Admin Panel', 'Customer Management']],
];
const services = [
  ['code', 'Website development', 'Business sites, landing pages and web portals in PHP (CodeIgniter) or Angular. Fast on mobile and set up to be found on Google.'],
  ['server', 'Software development', 'Admin panels and management systems with Node.js, ASP.NET Core Web API, MySQL, MSSQL or MongoDB.'],
  ['phone', 'Mobile development', 'Android apps connected to your own backend and database, like the Free TV Hub app.'],
];
const stack = [
  ['Front end', ['Angular', 'JavaScript', 'HTML & CSS', 'Tailwind CSS']],
  ['Back end', ['Node.js', 'Express.js', 'PHP (CodeIgniter)', 'ASP.NET Core Web API']],
  ['Databases', ['MySQL', 'MSSQL', 'MongoDB']],
  ['Mobile', ['Android']],
];
const steps = [
  ['Talk', 'We discuss your goals, users and budget. The first call is free.'],
  ['Plan', 'You get a clear scope, timeline and price before any work starts.'],
  ['Build', 'I share progress regularly so you can give feedback early.'],
  ['Launch and support', 'I deploy the project, fix issues and keep it running after launch.'],
];
const reviews = [
  ['Denis Godhani', 'During his tenure, he demonstrated excellent skills in Angular, Node.js, Express.js, MongoDB, and project management. Umesh was dedicated, proactive, and consistently delivered high-quality work, making valuable contributions to our projects. His commitment and positive attitude were a great asset to our team. We wish him all the best in his future endeavors.'],
  ['Deep Patel', "I was fully satisfied with Umesh's work as he had done excellent work and the way his communication was professional. In addition, when I ask him to work a bit extra for me he did it without any obligation. Secondly, I would say that he shared amazing and creative ideas for my website. I would recommend my friends to give him work instead of giving it to any another developer."],
  ['Arun', "I think I'm lucky to have someone like Umesh. I enjoyed working with you to find the best solution for our needs. I look forward to working with them in the future."],
  ['Darshan Vithani', 'He was working with Web Application and was actively & diligently involved in the projects and tasks assigned to him. During the span, we found him to be a punctual and hardworking person. His learning prowers are good and he picks up swiftly. His feedback and evalution proved that he learnd keenly. Moreover, his interpersonal and communication skill are brilliant.'],
];
const faqs = [
  ['How much does a website or app cost?', 'It depends on the number of pages, features and integrations. Send me your requirements and I will reply with a clear quote before any work starts.'],
  ['Do you work with clients outside Surat?', 'Yes. I work remotely with clients through email and video calls, so location is not a problem.'],
  ['Will you support my project after launch?', 'Yes. I provide ongoing support and maintenance so your website or app keeps running well.'],
  ['Which technologies do you use?', 'Angular, Node.js, Express.js, PHP (CodeIgniter), ASP.NET Core Web API, MySQL, MSSQL, MongoDB and Android. I pick what fits your project, not what is trendy.'],
];

// ---- helpers ----
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const ic = (n, c = '') => `<svg class="ico ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const paths = {
  mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  out: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
  menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
  left: '<polyline points="15 18 9 12 15 6"/>',
  right: '<polyline points="9 18 15 12 9 6"/>',
  up: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
};
const sprite = `<svg width="0" height="0" class="absolute" aria-hidden="true">${Object.entries(paths).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</svg>`;
const img = (p) => `assets/img/${p}`;
const socials = (cls = '') => Object.entries(social).filter(([k]) => k !== 'x').map(([k, u]) =>
  `<a href="${u}" target="_blank" rel="noopener me" aria-label="${k[0].toUpperCase() + k.slice(1)}" class="rounded-lg border border-ink/15 bg-soft p-2.5 text-ink/70 hover:border-brand hover:text-brand ${cls}">${ic(k)}</a>`).join('');

const card = (p) => {
  const urls = p.files.map((f) => img(`${p.folder}/${f}`));
  const alt = `${p.name} project screenshot by Umesh Panchal`;
  return `<article class="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-soft">
  <a href="${urls[0]}" class="portfolio-lightbox group relative block aspect-[16/10] overflow-hidden bg-mist" data-gallery="${p.folder}" data-title="${esc(p.name)}" aria-label="View ${esc(p.name)} screenshots">
    <img src="${urls[0]}" width="1280" height="800" loading="lazy" decoding="async" alt="${esc(alt)}" class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]">
    ${urls.length > 1 ? `<span class="absolute bottom-3 right-3 rounded-md bg-ink/85 px-2.5 py-1 text-xs font-medium text-white">${urls.length} screenshots</span>` : ''}
  </a>
  <div class="hidden">${urls.slice(1).map((u) => `<a href="${u}" class="portfolio-lightbox" data-gallery="${p.folder}" data-title="${esc(p.name)}"></a>`).join('')}</div>
  <div class="flex flex-1 flex-col gap-3 p-5">
    <h3 class="text-lg font-semibold">${esc(p.name)}</h3>
    <p class="text-sm text-ink/70">${esc(p.desc)}</p>
    <div class="flex flex-wrap gap-1.5">${[...p.tech, p.db].map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
    ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-brand hover:underline">Visit live site ${ic('out', '!h-4 !w-4')}</a>` : ''}
  </div></article>`;
};

const referMsg = `Hi! I know a developer who can build websites, web apps and Android apps for businesses: Umesh Panchal, a full stack developer from Surat, Gujarat. See his work here: ${SITE}`;

// ---- JSON-LD ----
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': SITE + '#person', name: 'Umesh Panchal', url: SITE, image: SITE + 'assets/img/Umesh.jpg', jobTitle: 'Full Stack Developer', email: 'mailto:' + EMAIL,
      address: { '@type': 'PostalAddress', addressLocality: 'Surat', addressRegion: 'Gujarat', addressCountry: 'IN' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Uka Tarsadia University' },
      knowsAbout: ['Angular', 'Node.js', 'Express.js', 'PHP', 'CodeIgniter', 'ASP.NET Core Web API', 'MySQL', 'MSSQL', 'MongoDB', 'Android development'],
      sameAs: Object.values(social) },
    { '@type': 'WebSite', '@id': SITE + '#website', url: SITE, name: 'Umesh Panchal - Full Stack Developer', inLanguage: 'en', publisher: { '@id': SITE + '#person' } },
    { '@type': 'ProfessionalService', name: 'Umesh Panchal - Web and App Development', url: SITE, image: SITE + 'assets/img/og-image.jpg', founder: { '@id': SITE + '#person' },
      address: { '@type': 'PostalAddress', addressLocality: 'Surat', addressRegion: 'Gujarat', addressCountry: 'IN' }, areaServed: ['Surat', 'Gujarat', 'India', 'Remote'],
      makesOffer: services.map(([, n, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, description: d } })) },
    { '@type': 'ItemList', name: 'Projects by Umesh Panchal', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'CreativeWork', name: p.name, description: p.desc, image: `${SITE}assets/img/${p.folder}/${p.files[0]}`, ...(p.live ? { url: p.live } : {}) } })) },
    { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};

const TITLE = 'Umesh Panchal | Full Stack Developer in Surat, Gujarat';
const DESC = 'Hire Umesh Panchal, a full stack developer in Surat, Gujarat with 5+ years of experience building websites, web apps and Android apps with Angular, Node.js, PHP and .NET Core.';
const OG = SITE + 'assets/img/og-image.jpg';

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITLE}</title>
<meta name="description" content="${esc(DESC)}">
<meta name="author" content="Umesh Panchal">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#E7E4DE">
<link rel="canonical" href="${SITE}">
<link rel="icon" href="assets/img/favicon.ico" sizes="any">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Umesh Panchal">
<meta property="og:title" content="${TITLE}">
<meta property="og:description" content="${esc(DESC)}">
<meta property="og:url" content="${SITE}">
<meta property="og:image" content="${OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Umesh Panchal, full stack developer from Surat, Gujarat">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${TITLE}">
<meta name="twitter:description" content="${esc(DESC)}">
<meta name="twitter:image" content="${OG}">
<meta name="geo.region" content="IN-GJ">
<meta name="geo.placename" content="Surat">
<link rel="preload" href="assets/fonts/bricolage-grotesque-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/style.css">
<link rel="stylesheet" href="assets/vendor/glightbox/css/glightbox.min.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
${sprite}
<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-soft focus:px-3 focus:py-2">Skip to content</a>

<header id="header" class="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
  <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
    <a href="#home" class="font-display text-lg font-bold tracking-tight">Umesh <span class="text-brand">Panchal</span></a>
    <nav aria-label="Main" class="hidden items-center gap-1 md:flex">
      <a class="nav-link" href="#about">About</a><a class="nav-link" href="#journey">Journey</a><a class="nav-link" href="#services">Services</a><a class="nav-link" href="#work">Work</a><a class="nav-link" href="#reviews">Reviews</a><a class="nav-link" href="#refer">Refer me</a><a class="nav-link" href="#faq">FAQ</a>
      <a class="btn btn-primary ml-2 !py-2" href="#contact">Hire me</a>
    </nav>
    <button id="menu-btn" class="rounded-md p-2 md:hidden" aria-label="Toggle menu" aria-expanded="false" aria-controls="menu">${ic('menu', '!h-6 !w-6')}</button>
  </div>
  <nav id="menu" aria-label="Mobile" class="hidden border-t border-ink/10 px-5 pb-4 md:hidden">
    <ul class="flex flex-col py-2 text-base font-medium">
      ${['about:About', 'journey:Journey', 'services:Services', 'work:Work', 'reviews:Reviews', 'refer:Refer me', 'faq:FAQ'].map((s) => { const [h, t] = s.split(':'); return `<li><a class="block py-2.5" href="#${h}">${t}</a></li>`; }).join('')}
    </ul>
    <a class="btn btn-primary w-full" href="#contact">Hire me</a>
  </nav>
</header>

<main id="main">
<section id="home" class="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
  <div>
    <p class="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-soft px-3 py-1.5 text-sm font-medium"><span class="h-2 w-2 rounded-full bg-saffron" aria-hidden="true"></span>Available for freelance projects</p>
    <h1 class="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-6xl">Websites and apps that help your business get customers.</h1>
    <p class="mt-6 max-w-xl text-lg text-ink/75">I'm Umesh Panchal, a full stack developer in Surat, Gujarat. I build fast websites, business software and Android apps, then keep them running after launch.</p>
    <div class="mt-8 flex flex-wrap gap-3">
      <a href="#contact" class="btn btn-primary">Start a project</a>
      <a href="#work" class="btn btn-ghost">See my work</a>
      <a href="assets/img/resume/Umesh_Panchal_CV.pdf" target="_blank" rel="noopener" class="btn btn-ghost">${ic('download', '!h-4 !w-4')} Resume</a>
    </div>
    <dl class="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-ink/10 pt-6 text-sm">
      <div><dt class="text-ink/60">Experience</dt><dd class="text-lg font-semibold">5+ years</dd></div>
      <div><dt class="text-ink/60">Projects shown below</dt><dd class="text-lg font-semibold">${projects.length}</dd></div>
      <div><dt class="text-ink/60">Education</dt><dd class="text-lg font-semibold">BCA and MCA</dd></div>
    </dl>
  </div>
  <figure class="relative" aria-label="Live client websites">
    <div class="overflow-hidden rounded-2xl border border-ink/15 bg-soft shadow-xl shadow-brand/10">
      <div class="flex items-center gap-1.5 border-b border-ink/10 bg-mist px-4 py-3" aria-hidden="true"><span class="h-2.5 w-2.5 rounded-full bg-ink/25"></span><span class="h-2.5 w-2.5 rounded-full bg-ink/25"></span><span class="h-2.5 w-2.5 rounded-full bg-ink/25"></span></div>
      <div class="relative aspect-[16/10] bg-mist">
        ${[projects[0], projects[1], projects[2]].map((p) => `<img class="slide" src="${img(`${p.folder}/${p.files[0]}`)}" width="1280" height="800" alt="${esc(p.name)} website built by Umesh Panchal" ${p === projects[0] ? 'fetchpriority="high"' : 'loading="lazy"'}>`).join('')}
      </div>
    </div>
    <figcaption class="mt-3 text-sm text-ink/60">Live client sites: Shorin Kempo Karate, Chimo Motel, Gamit Dj-Remix.</figcaption>
  </figure>
</section>

<section id="about" class="section">
  <div class="grid gap-12 lg:grid-cols-[320px_1fr]">
    <div>
      <img src="assets/img/Umesh.jpg" width="640" height="640" loading="lazy" alt="Umesh Panchal, full stack developer" class="aspect-square w-full rounded-2xl object-cover">
      <div class="mt-5 flex gap-2">${socials()}</div>
      <p class="mt-5 flex items-center gap-2 text-sm text-ink/75">${ic('pin')} Surat, Gujarat, India</p>
      <a class="mt-2 flex items-center gap-2 text-sm text-ink/75 hover:text-brand" href="mailto:${EMAIL}">${ic('mail')} ${EMAIL}</a>
    </div>
    <div class="max-w-2xl">
      <h2 class="text-3xl font-bold sm:text-4xl">A developer who treats your project like his own</h2>
      <div class="mt-6 space-y-4 text-lg text-ink/80">
        <p>I'm Umesh Panchal. I hold a Bachelor's (BCA) and a Master's (MCA) degree from Uka Tarsadia University and have 5+ years of hands-on experience building scalable, efficient web applications.</p>
        <p>I enjoy solving hard problems and I focus on the value a project creates for your business, not only on the code.</p>
      </div>
      <h3 class="mt-8 text-xl font-semibold">How I can help</h3>
      <ul class="mt-3 space-y-2 text-ink/80">
        ${['Build high-performance, user-friendly applications', 'Streamline processes with robust back-end solutions', 'Optimize databases for better performance and scalability', 'Provide ongoing support and maintenance for long-term success'].map((t) => `<li class="flex gap-3"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"></span>${t}</li>`).join('')}
      </ul>
      <div class="mt-8 grid gap-6 sm:grid-cols-2">${stack.map(([g, items]) => `<div><h3 class="text-sm font-semibold text-ink/60">${g}</h3><div class="mt-2 flex flex-wrap gap-1.5">${items.map((i) => `<span class="chip">${i}</span>`).join('')}</div></div>`).join('')}</div>
    </div>
  </div>
</section>

<section id="journey" class="section">
  <h2 class="text-3xl font-bold sm:text-4xl">My journey, company by company</h2>
  <p class="mt-3 max-w-2xl text-ink/75">From an intern in 2019 to a MEAN stack developer today. Each step added something I now use on your project.</p>
  <ol id="timeline" class="relative ml-2 mt-12 space-y-12 border-l border-ink/15 pl-8">
    <span id="tl-progress" class="absolute -left-px top-0 w-0.5 bg-brand" style="height:0" aria-hidden="true"></span>
    ${experience.map(([y, per, role, co, city, pts, tags], i) => `<li class="tl-item relative">
      <span class="tl-dot" aria-hidden="true"></span>
      <div class="rounded-2xl border border-ink/10 bg-soft p-6">
        <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p class="font-display text-4xl font-extrabold text-brand">${y}</p>
          <p class="text-sm font-medium ${i === experience.length - 1 ? 'text-saffron' : 'text-ink/60'}">${per}</p>
        </div>
        <h3 class="mt-2 text-xl font-semibold">${role} at ${co}</h3>
        <p class="text-sm text-ink/60">${city}, India</p>
        <ul class="mt-4 space-y-2 text-ink/80">${pts.map((t) => `<li class="flex gap-3"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"></span>${t}</li>`).join('')}</ul>
        <div class="mt-4 flex flex-wrap gap-1.5">${tags.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
      </div></li>`).join('')}
  </ol>
  <div class="mt-14 grid gap-6 md:grid-cols-2">
    <div class="rounded-2xl border border-ink/10 bg-soft p-6"><h3 class="text-xl font-semibold">Education</h3><ul class="mt-3 space-y-2 text-ink/80"><li>MCA, Uka Tarsadia University, Bardoli (2020)</li><li>BCA, Uka Tarsadia University, Bardoli (2018)</li></ul></div>
    <div class="rounded-2xl border border-ink/10 bg-soft p-6"><h3 class="text-xl font-semibold">Certifications</h3><ul class="mt-3 space-y-2 text-ink/80"><li>Google: Fundamentals of Digital Marketing</li><li>Spoken Tutorial (IIT Bombay): C and Java</li><li>SoloLearn: SQL, PHP, JavaScript, Python 3 and more</li></ul></div>
  </div>
</section>

<section id="services" class="bg-soft">
  <div class="section">
    <h2 class="text-3xl font-bold sm:text-4xl">What I can build for you</h2>
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      ${services.map(([i, t, d]) => `<div class="rounded-2xl border border-ink/10 bg-paper p-6"><span class="inline-flex rounded-xl bg-brand p-3 text-white">${ic(i)}</span><h3 class="mt-5 text-xl font-semibold">${t}</h3><p class="mt-2 text-ink/75">${d}</p></div>`).join('')}
    </div>
    <h3 class="mt-16 text-2xl font-bold">How we work together</h3>
    <ol class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      ${steps.map(([t, d], i) => `<li class="border-t-2 border-brand pt-4"><p class="text-sm font-semibold text-brand">Step ${i + 1}</p><h4 class="mt-1 text-lg font-semibold">${t}</h4><p class="mt-1 text-sm text-ink/75">${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section id="work" class="section">
  <h2 class="text-3xl font-bold sm:text-4xl">Selected work</h2>
  <p class="mt-3 max-w-2xl text-ink/75">Click a project to browse its screenshots. Live sites open in a new tab.</p>
  <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">${projects.map(card).join('\n')}</div>
</section>

<section id="reviews" class="bg-soft">
  <div class="section">
    <h2 class="text-3xl font-bold sm:text-4xl">What clients and colleagues say</h2>
    <div class="mt-10" aria-roledescription="carousel" aria-label="Client and colleague reviews">
      <div id="rv-track" class="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" tabindex="0">
        ${reviews.map(([n, t]) => `<figure class="flex w-full shrink-0 snap-start flex-col rounded-2xl border border-ink/10 bg-paper p-6 md:w-[calc(50%-10px)]"><blockquote class="text-ink/85">${esc(t)}</blockquote><figcaption class="mt-4 font-semibold">${n}</figcaption></figure>`).join('')}
      </div>
      <div class="mt-6 flex items-center justify-between">
        <div id="rv-dots" class="flex items-center gap-2"></div>
        <div class="flex gap-2">
          <button id="rv-prev" type="button" class="circle-btn" aria-label="Previous review">${ic('left')}</button>
          <button id="rv-next" type="button" class="circle-btn" aria-label="Next review">${ic('right')}</button>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="refer" class="section">
  <div class="rounded-3xl bg-ink p-8 text-white sm:p-12">
    <div class="grid gap-10 lg:grid-cols-2">
      <div>
        <h2 class="text-3xl font-bold sm:text-4xl">Know someone who needs a website or app?</h2>
        <p class="mt-4 text-white/75">The best projects come from people who trust me. If you liked my work, send this page to a friend, a business owner or your team. Use the ready message or write your own.</p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a id="wa-share" href="#" target="_blank" rel="noopener" class="btn bg-soft text-ink hover:bg-mist">${ic('chat', '!h-4 !w-4')} WhatsApp</a>
          <a id="li-share" href="#" target="_blank" rel="noopener" class="btn bg-soft text-ink hover:bg-mist">${ic('linkedin', '!h-4 !w-4')} LinkedIn</a>
          <button id="native-share" type="button" class="btn bg-soft text-ink hover:bg-mist">${ic('share', '!h-4 !w-4')} Share</button>
          <button id="copy-link" type="button" class="btn border border-white/30 text-white hover:bg-white/10">${ic('link', '!h-4 !w-4')} Copy link</button>
        </div>
      </div>
      <div>
        <label for="refer-text" class="text-sm font-medium text-white/75">Message to send</label>
        <textarea id="refer-text" rows="6" class="mt-2 w-full rounded-xl border border-white/20 bg-white/10 p-4 text-sm text-white focus:border-white focus:outline-none">${esc(referMsg)}</textarea>
        <button id="copy-msg" type="button" class="btn mt-3 border border-white/30 text-white hover:bg-white/10">Copy message</button>
        <span id="copy-status" role="status" class="ml-3 text-sm text-paper"></span>
      </div>
    </div>
  </div>
</section>

<section id="faq" class="bg-soft">
  <div class="section max-w-3xl">
    <h2 class="text-3xl font-bold sm:text-4xl">Common questions</h2>
    <div class="mt-8 divide-y divide-ink/10 border-y border-ink/10">
      ${faqs.map(([q, a]) => `<details class="group py-4"><summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">${q}<span class="text-xl text-brand transition-transform group-open:rotate-45" aria-hidden="true">+</span></summary><p class="mt-3 text-ink/75">${a}</p></details>`).join('')}
    </div>
  </div>
</section>

<section id="contact" class="section">
  <div class="grid gap-10 lg:grid-cols-2">
    <div>
      <h2 class="text-3xl font-bold sm:text-4xl">Tell me about your project</h2>
      <p class="mt-4 max-w-md text-ink/75">Share what you want to build and your timeline. I reply by email with next steps and a quote.</p>
      <a href="mailto:${EMAIL}" class="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline">${ic('mail')} ${EMAIL}</a>
      <p class="mt-2 flex items-center gap-2 text-ink/75">${ic('pin')} Surat, Gujarat, India</p>
      <div class="mt-6 flex gap-2">${socials()}</div>
    </div>
    <form id="contact-form" data-to="${EMAIL}" class="space-y-4 rounded-2xl border border-ink/10 bg-soft p-6">
      <div><label for="name" class="mb-1.5 block text-sm font-medium">Your name</label><input id="name" name="name" required autocomplete="name" class="field"></div>
      <div><label for="email" class="mb-1.5 block text-sm font-medium">Your email</label><input id="email" name="email" type="email" required autocomplete="email" class="field"></div>
      <div><label for="message" class="mb-1.5 block text-sm font-medium">Project details</label><textarea id="message" name="message" rows="5" required class="field"></textarea></div>
      <button class="btn btn-primary w-full" type="submit">Send by email</button>
    </form>
  </div>
</section>
</main>

<footer class="bg-ink text-paper">
  <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-paper/70 sm:flex-row">
    <p>&copy; ${new Date().getFullYear()} Umesh Panchal. Full stack developer, Surat, Gujarat.</p>
    <a href="#home" class="font-semibold text-paper underline underline-offset-4 hover:text-white">Back to top</a>
  </div>
</footer>

<a href="#home" id="to-top" aria-label="Back to top" class="pointer-events-none fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-brand text-white opacity-0 shadow-lg transition-all duration-300 hover:bg-brand-dark">${ic('up', '!h-5 !w-5')}</a>
<script src="assets/vendor/glightbox/js/glightbox.min.js" defer></script>
<script src="assets/js/main.js" defer></script>
</body>
</html>
`;

writeFileSync('index.html', html);
writeFileSync('404.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found | Umesh Panchal</title>
<meta name="description" content="This page does not exist. Go back to the portfolio of Umesh Panchal, MEAN stack developer from Surat.">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#E7E4DE">
<link rel="icon" href="${SITE}assets/img/favicon.ico" sizes="any">
<link rel="stylesheet" href="${SITE}assets/css/style.css">
</head>
<body class="flex min-h-screen flex-col">
<header class="border-b border-ink/10">
  <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
    <a href="${SITE}" class="text-lg font-bold tracking-tight">Umesh <span class="text-brand">Panchal</span></a>
    <a class="btn btn-primary !py-2" href="${SITE}#contact">Hire me</a>
  </div>
</header>
<main class="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-5 py-16 lg:grid-cols-2">
  <div>
    <p class="chip inline-block">Error 404</p>
    <h1 class="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-6xl">This page took a wrong turn.</h1>
    <p class="mt-5 max-w-lg text-lg text-ink/75">The page you are looking for does not exist, has moved, or the link has a typo. Let's get you back on track.</p>
    <div class="mt-8 flex flex-wrap gap-3">
      <a class="btn btn-primary" href="${SITE}">Go to homepage</a>
      <a class="btn btn-ghost" href="${SITE}#work">See my work</a>
      <a class="btn btn-ghost" href="${SITE}#contact">Contact me</a>
    </div>
    <p class="mt-10 text-sm font-semibold text-ink/60">Or jump to</p>
    <p class="mt-2 flex flex-wrap gap-2">${['about:About', 'journey:Journey', 'services:Services', 'work:Work', 'reviews:Reviews', 'faq:FAQ'].map((x) => { const [h, t] = x.split(':'); return `<a class="chip hover:bg-brand hover:text-white" href="${SITE}#${h}">${t}</a>`; }).join('')}</p>
  </div>
  <div class="overflow-hidden rounded-2xl border border-ink/15 bg-soft shadow-xl shadow-brand/10" aria-hidden="true">
    <div class="flex items-center gap-3 border-b border-ink/10 bg-mist px-4 py-3">
      <span class="flex gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-ink/25"></span><span class="h-2.5 w-2.5 rounded-full bg-ink/25"></span><span class="h-2.5 w-2.5 rounded-full bg-ink/25"></span></span>
      <span class="flex-1 truncate rounded-md bg-soft px-3 py-1 text-xs text-ink/60">umesh-panchal/???</span>
    </div>
    <div class="grid place-items-center px-6 py-16 text-center sm:py-24">
      <p class="text-[7rem] font-extrabold leading-none text-brand sm:text-[10rem]">404</p>
      <p class="mt-3 text-ink/60">Nothing here. Not even a blank page.</p>
    </div>
  </div>
</main>
<footer class="border-t border-ink/10 py-6 text-center text-sm text-ink/60">&copy; ${new Date().getFullYear()} Umesh Panchal. MEAN stack developer, Surat, Gujarat.</footer>
</body>
</html>
`);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${SITE}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log('Built index.html, 404.html, sitemap.xml, robots.txt');

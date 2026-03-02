import { useEffect, useState } from "react";

const navItems = [
  { key: "about", href: "#sobre" },
  { key: "projects", href: "#projetos" },
  { key: "contact", href: "#contato" },
];

const content = {
  pt: {
    nav: {
      about: "sobre",
      projects: "projetos",
      contact: "contato",
    },
    languageToggle: "english",
    heroLabel: "Desenvolvedor Full Stack",
    heroTitlePrefix: "Crio produtos digitais com foco em",
    heroTyping: "velocidade, clareza e impacto.",
    heroSubtitle:
      "Sou Yuri Gabriel, estudante da UNIFACISA em Campina Grande - PB. Transformo ideias em interfaces e sistemas web com boa arquitetura, visual forte e experiencia consistente.",
    heroPrimaryCta: "vamos conversar",
    heroSecondaryCta: "ver projetos",
    summary: {
      status: "status",
      online: "online",
      stack: "stack",
      base: "base",
      baseValue: "Campina Grande - PB",
      education: "formacao",
      educationValue: "estudante da UNIFACISA",
      focus: "foco",
      focusValue: "aplicacoes escalaveis, boa arquitetura e experiencia consistente",
      github: "github",
      resume: "baixar curriculo",
      stackBadges: [
        "API REST",
        "Spring Boot",
        "MySQL",
        "POO",
        "React",
        "JavaScript",
        "TypeScript",
        "TailwindCSS",
        "Python",
        "Llama IA",
      ],
    },
    aboutSectionLabel: "Sobre Mim",
    aboutTitle: "Quem sou eu",
    aboutParagraphs: [
      "Desevolvedor Full-Stack, buscando a primeira oportunidade na area.",
      "Tenho grande interesse em aprender na pratica, desenvolver minhas habilidades tecnicas e crescer profissionalmente. Sou dedicado, proativo e gosto de trabalhar em equipe, sempre disposto a enfrentar novos desafios e contribuir positivamente para o ambiente de trabalho.",
      "Experiencias em desenvolvimento de API's, SpringBoot, MySQL, e Programacao Orientada a Objeto, tenho nocoes de desenvolvimento web com React, JavaScript, TypeScript, TailwindCSS e nocoes de implementacao e utilizacao de IA's utilizando Lhama e Python.",
    ],
    projectsLabel: "Projetos",
    projectsTitle: "Projetos",
    projectDescription:
      "Painel e landing page com foco em identidade visual, agilidade de navegacao e experiencia elegante para clientes.",
    contactLabel: "Contato",
    contactTitle: "Vamos construir algo juntos",
    form: {
      name: "Nome",
      namePlaceholder: "Seu nome",
      email: "Email",
      emailPlaceholder: "seuemail@dominio.com",
      message: "Mensagem",
      messagePlaceholder: "Me conte sobre seu projeto",
      submit: "enviar mensagem",
      note: "Abrindo seu cliente de e-mail para concluir o envio.",
      subjectPrefix: "Contato via portfolio",
    },
    footerRights: "Todos os direitos reservados.",
    backToTop: "voltar ao topo",
  },
  en: {
    nav: {
      about: "about",
      projects: "projects",
      contact: "contact",
    },
    languageToggle: "portugues",
    heroLabel: "Full Stack Developer",
    heroTitlePrefix: "I build digital products focused on",
    heroTyping: "speed, clarity and impact.",
    heroSubtitle:
      "I am Yuri Gabriel, a UNIFACISA student based in Campina Grande - PB. I turn ideas into web interfaces and systems with strong architecture, solid visual direction and consistent experience.",
    heroPrimaryCta: "let's talk",
    heroSecondaryCta: "see projects",
    summary: {
      status: "status",
      online: "online",
      stack: "stack",
      base: "location",
      baseValue: "Campina Grande - PB",
      education: "education",
      educationValue: "UNIFACISA student",
      focus: "focus",
      focusValue: "scalable applications, strong architecture and consistent experience",
      github: "github",
      resume: "download resume",
      stackBadges: [
        "REST API",
        "Spring Boot",
        "MySQL",
        "OOP",
        "React",
        "JavaScript",
        "TypeScript",
        "TailwindCSS",
        "Python",
        "Llama AI",
      ],
    },
    aboutSectionLabel: "About Me",
    aboutTitle: "Who I am",
    aboutParagraphs: [
      "Full-Stack Developer seeking the first opportunity in tech.",
      "I am highly motivated to learn in real projects, improve my technical skills and grow professionally. I am dedicated, proactive and I enjoy teamwork, always ready to face new challenges and contribute positively to the work environment.",
      "I have experience with API development, SpringBoot, MySQL and Object-Oriented Programming. I also have knowledge of web development with React, JavaScript, TypeScript, TailwindCSS and AI implementation using Llama and Python.",
    ],
    projectsLabel: "Projects",
    projectsTitle: "Projects",
    projectDescription:
      "Dashboard and landing page focused on visual identity, fast navigation and elegant customer experience.",
    contactLabel: "Contact",
    contactTitle: "Let's build something together",
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "youremail@domain.com",
      message: "Message",
      messagePlaceholder: "Tell me about your project",
      submit: "send message",
      note: "Opening your email client to finish the message.",
      subjectPrefix: "Portfolio contact",
    },
    footerRights: "All rights reserved.",
    backToTop: "back to top",
  },
};

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formNote, setFormNote] = useState("");
  const [typedHeadline, setTypedHeadline] = useState("");
  const [lang, setLang] = useState("pt");

  const t = content[lang];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" },
    );

    const revealNodes = document.querySelectorAll("[data-reveal]");
    revealNodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let timeoutId;
    let charIndex = 0;
    let deleting = false;

    setTypedHeadline("");

    const loopTyping = () => {
      if (!deleting) {
        charIndex += 1;
        setTypedHeadline(t.heroTyping.slice(0, charIndex));
        if (charIndex === t.heroTyping.length) {
          deleting = true;
          timeoutId = setTimeout(loopTyping, 1350);
          return;
        }
        timeoutId = setTimeout(loopTyping, 65);
        return;
      }

      charIndex -= 1;
      setTypedHeadline(t.heroTyping.slice(0, charIndex));
      if (charIndex === 0) {
        deleting = false;
        timeoutId = setTimeout(loopTyping, 280);
        return;
      }
      timeoutId = setTimeout(loopTyping, 38);
    };

    timeoutId = setTimeout(loopTyping, 420);
    return () => clearTimeout(timeoutId);
  }, [t.heroTyping]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nome = String(formData.get("nome") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const mensagem = String(formData.get("mensagem") || "").trim();

    const subject = encodeURIComponent(`${t.form.subjectPrefix} - ${nome}`);
    const body = encodeURIComponent(
      `Nome/Name: ${nome}\nEmail: ${email}\n\nMensagem/Message:\n${mensagem}`,
    );

    window.location.href = `mailto:yurigabrielrad@gmail.com?subject=${subject}&body=${body}`;
    setFormNote(t.form.note);
  };

  const toggleLanguage = () => {
    setLang((current) => (current === "pt" ? "en" : "pt"));
    setFormNote("");
    setMobileOpen(false);
  };

  const projectItem = {
    id: "01",
    title: "ManailsWeb",
    description: t.projectDescription,
    image: "https://image.thum.io/get/width/1200/noanimate/https://manailsweb.vercel.app/",
    link: "https://manailsweb.vercel.app/",
  };

  return (
    <div className="relative overflow-x-hidden bg-canvas text-copy">
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_20%_10%,rgba(52,211,153,0.14),transparent_30%),radial-gradient(circle_at_90%_80%,rgba(52,211,153,0.08),transparent_36%),#050505]" />
      <div className="grain pointer-events-none fixed inset-0 -z-10 opacity-[0.06]" aria-hidden />

      <header className="sticky top-0 z-50 border-b border-line bg-black/80 backdrop-blur-sm">
        <div className="mx-auto flex min-h-16 w-[min(1120px,calc(100%-2rem))] items-center justify-between gap-4">
          <a
            href="https://www.linkedin.com/in/yuurixrl/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm lowercase tracking-[0.08em] transition-colors hover:text-accent"
          >
            yuri.dev
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mainNav"
            aria-label="Abrir menu"
            className="inline-flex h-10 w-10 flex-col justify-center gap-1.5 border border-line p-2 text-copy md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="h-0.5 w-full bg-copy" />
            <span className="h-0.5 w-full bg-copy" />
          </button>

          <nav
            id="mainNav"
            className={`${mobileOpen ? "flex" : "hidden"} absolute left-4 right-4 top-16 flex-col items-start gap-4 border border-line bg-canvas-soft p-4 font-mono text-sm lowercase text-copy-soft md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors duration-200 hover:text-accent"
                onClick={() => setMobileOpen(false)}
              >
                {t.nav[item.key]}
              </a>
            ))}
            <button
              type="button"
              className="btn-theme px-3 py-2 text-xs md:ml-1"
              onClick={toggleLanguage}
            >
              {t.languageToggle}
            </button>
          </nav>
        </div>
      </header>

      <main id="topo">
        <section className="flex min-h-[calc(100svh-4rem)] items-center py-20">
          <div className="mx-auto grid w-[min(1120px,calc(100%-2rem))] gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div data-reveal className="reveal space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">{t.heroLabel}</p>
              <h1 className="text-[clamp(1.8rem,4.15vw,3.9rem)] font-bold leading-[1.1]">
                {t.heroTitlePrefix}
                &nbsp;
                <span className="text-[#9ae6c8]">
                  {typedHeadline}
                  <span className="typing-caret" aria-hidden>
                    |
                  </span>
                </span>
              </h1>
              <p className="max-w-[60ch] text-copy-soft">{t.heroSubtitle}</p>
              <div className="flex flex-wrap gap-3">
                <a className="btn-theme" href="#contato">
                  {t.heroPrimaryCta}
                </a>
                <a className="btn-theme btn-ghost" href="#projetos">
                  {t.heroSecondaryCta}
                </a>
              </div>
            </div>

            <aside
              data-reveal
              aria-label="Resumo profissional"
              className="reveal animate-float-slow space-y-4 border border-line bg-gradient-to-b from-[#101010] to-[#070707] p-6 font-mono shadow-soft"
            >
              <div className="space-y-2">
                <p className="text-sm">
                  <span className="text-accent">{t.summary.status}</span>
                </p>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  {t.summary.online}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm">
                  <span className="text-accent">{t.summary.stack}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.summary.stackBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-line bg-canvas-soft px-3 py-1 text-xs text-copy-soft"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-sm">
                <span className="text-accent">{t.summary.base}</span> {t.summary.baseValue}
              </p>
              <p className="text-sm">
                <span className="text-accent">{t.summary.education}</span> {t.summary.educationValue}
              </p>
              <p className="text-sm">
                <span className="text-accent">{t.summary.focus}</span> {t.summary.focusValue}
              </p>

              <div className="flex flex-wrap gap-2 border-t border-line pt-4">
                <a
                  href="https://github.com/yuurixrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-theme px-3 py-2 text-xs"
                >
                  {t.summary.github}
                </a>
                <a
                  href="/Curriculo___Yuri_Gabriel.pdf"
                  download
                  className="btn-theme btn-ghost px-3 py-2 text-xs"
                >
                  {t.summary.resume}
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section id="sobre" className="py-20">
          <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
            <div data-reveal className="reveal mb-6">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">{t.aboutSectionLabel}</p>
              <h2 className="text-3xl font-bold md:text-5xl">{t.aboutTitle}</h2>
            </div>
            <div data-reveal className="reveal grid gap-4 border border-line bg-panel p-6 text-copy-soft">
              {t.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="projetos" className="py-20">
          <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
            <div data-reveal className="reveal mb-6">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">{t.projectsLabel}</p>
              <h2 className="text-3xl font-bold md:text-5xl">{t.projectsTitle}</h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <a
                key={projectItem.id}
                data-reveal
                className="reveal group overflow-hidden border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-accent/80"
                href={projectItem.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                  <img
                    src={projectItem.image}
                    alt={`Preview do projeto ${projectItem.title}`}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="space-y-2 p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
                    Projeto #{projectItem.id}
                  </p>
                  <h3 className="text-xl font-semibold">{projectItem.title}</h3>
                  <p className="text-sm text-copy-soft">{projectItem.description}</p>
                </div>
              </a>
            </div>
          </div>
        </section>

        <section id="contato" className="py-20">
          <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
            <div data-reveal className="reveal mb-6">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">{t.contactLabel}</p>
              <h2 className="text-3xl font-bold md:text-5xl">{t.contactTitle}</h2>
            </div>

            <form
              data-reveal
              className="reveal grid gap-4 border border-line bg-panel p-5 font-mono text-sm"
              onSubmit={handleSubmit}
            >
              <label className="grid gap-2 text-[#c5c5c5]">
                {t.form.name}
                <input
                  type="text"
                  name="nome"
                  required
                  placeholder={t.form.namePlaceholder}
                  className="w-full border border-[#2f2f2f] bg-[#0a0a0a] p-3 text-copy outline-none transition focus:border-accent focus:shadow-[0_0_0_2px_rgba(52,211,153,0.2)]"
                />
              </label>

              <label className="grid gap-2 text-[#c5c5c5]">
                {t.form.email}
                <input
                  type="email"
                  name="email"
                  required
                  placeholder={t.form.emailPlaceholder}
                  className="w-full border border-[#2f2f2f] bg-[#0a0a0a] p-3 text-copy outline-none transition focus:border-accent focus:shadow-[0_0_0_2px_rgba(52,211,153,0.2)]"
                />
              </label>

              <label className="grid gap-2 text-[#c5c5c5]">
                {t.form.message}
                <textarea
                  name="mensagem"
                  required
                  rows="5"
                  placeholder={t.form.messagePlaceholder}
                  className="w-full resize-y border border-[#2f2f2f] bg-[#0a0a0a] p-3 text-copy outline-none transition focus:border-accent focus:shadow-[0_0_0_2px_rgba(52,211,153,0.2)]"
                />
              </label>

              <button type="submit" className="btn-theme w-max">
                {t.form.submit}
              </button>
              <p className="min-h-5 text-xs text-[#86efac]">{formNote}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-canvas-soft py-5">
        <div className="mx-auto flex w-[min(1120px,calc(100%-2rem))] flex-wrap items-center justify-between gap-4 font-mono text-xs text-copy-soft">
          <p>
            &copy; {new Date().getFullYear()} Yuri Gabriel. {t.footerRights}
          </p>
          <a href="#topo" className="transition-colors hover:text-accent">
            {t.backToTop}
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;


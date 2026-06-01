"use client";

import { useState } from "react";
import Link from "next/link";
import { aiSteps, faq, plannedProjects, services, siteData, workSteps } from "@/data/siteData";

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 max-w-2xl text-slate-300">{subtitle}</p> : null}
    </div>
  );
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { label: "Обо мне", id: "about" },
    { label: "Услуги", id: "services" },
    { label: "Подход", id: "approach" },
    { label: "Проект", id: "project" },
    { label: "Работа", id: "process" },
    { label: "Контакты", id: "contacts" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <span className="font-semibold text-white">{siteData.name}</span>

        <nav className="hidden gap-5 text-sm text-slate-300 lg:flex">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="transition hover:text-cyan-300">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href={siteData.telegram}
            target="_blank"
            className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
          >
            Написать в Telegram
          </Link>
        </div>

        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-slate-200 md:hidden"
        >
          {isOpen ? "Закрыть" : "Меню"}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-slate-950 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Link
            href={siteData.telegram}
            target="_blank"
            className="mt-4 block rounded-lg bg-cyan-500 px-4 py-2 text-center text-sm font-semibold text-slate-950"
          >
            Написать в Telegram
          </Link>
        </div>
      )}
    </header>
  );
}

export function Hero() {
  const chips = ["AI-assisted development", "Сайты и интерфейсы", "Удаленно", "Россия / СНГ"];

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-14 md:px-6 md:pb-24 md:pt-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-5 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
            {siteData.role}
          </p>
          <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
            Сайты, интерфейсы и простые приложения с помощью AI-инструментов
          </h1>
          <p className="mt-6 max-w-xl text-slate-300">
            Я начинающий веб-разработчик, который помогает малому бизнесу и частным специалистам запускать аккуратные сайты и веб-интерфейсы без завышения стоимости.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <span key={chip} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200">
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={siteData.telegram}
              target="_blank"
              className="rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Написать в Telegram
            </Link>
            <Link
              href={siteData.github}
              target="_blank"
              className="rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
            >
              Посмотреть GitHub
            </Link>
          </div>
        </div>

        <div className="glass-card relative overflow-hidden rounded-3xl p-5 md:p-6">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/25 blur-3xl" />
          <div className="relative rounded-2xl border border-white/10 bg-slate-950/80 p-4 font-mono text-sm text-slate-200">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-xs text-slate-400">workflow.ts</span>
            </div>
            <p className="text-cyan-300">analyze(task)</p>
            <p className="text-slate-300">buildStructure()</p>
            <p className="text-slate-300">generateDesign()</p>
            <p className="text-slate-300">implementNextJs()</p>
            <p className="text-emerald-300">deploy(&quot;vercel&quot;) // success</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MainSections() {
  return (
    <>
      <section id="about" className="section">
        <SectionTitle title="Обо мне" />
        <div className="glass-card rounded-3xl p-6 md:p-8">
          <p className="text-slate-300">
            Меня зовут Владислав Форстайн. Я начинающий веб-разработчик и активно использую AI-инструменты для создания сайтов, интерфейсов и простых приложений. Работаю внимательно, честно обсуждаю объем задач и полностью включаюсь в проект.
          </p>
        </div>
      </section>

      <section id="services" className="section">
        <SectionTitle title="Что я могу сделать" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="glass-card rounded-2xl p-5">
              <h3 className="mb-2 text-lg font-semibold text-white">{s.title}</h3>
              <p className="text-sm text-slate-300">{s.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="approach" className="section">
        <SectionTitle title="Как я использую AI в разработке" subtitle="AI не заменяет ответственность за результат." />
        <div className="grid gap-3 md:grid-cols-2">
          {aiSteps.map((step, i) => (
            <div key={step} className="glass-card rounded-xl px-4 py-3 text-slate-200">
              <span className="mr-2 text-cyan-300">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </div>
          ))}
        </div>
      </section>

      <section id="project" className="section">
        <SectionTitle title="Первый проект" />
        <article className="glass-card rounded-3xl p-6">
          <h3 className="text-2xl font-bold text-white">Личный сайт-портфолио</h3>
          <p className="mt-3 text-slate-300">
            Первый собственный проект: адаптивный сайт-портфолио для демонстрации услуг, подхода к работе и будущих кейсов.
          </p>
          <p className="mt-4 text-sm text-slate-400">Next.js, React, TypeScript, Tailwind CSS, Vercel, GitHub</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={siteData.telegram}
              target="_blank"
              className="rounded-xl border border-white/20 px-4 py-2 text-sm text-white transition hover:border-cyan-300"
            >
              Обсудить проект
            </Link>
            <Link href={siteData.github} target="_blank" className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">
              GitHub
            </Link>
          </div>
        </article>

        <div className="mt-8">
          <h4 className="mb-4 text-lg font-semibold text-white">Следующие проекты для портфолио</h4>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {plannedProjects.map((p) => (
              <div key={p} className="rounded-xl border border-dashed border-white/15 bg-slate-900/40 p-4 text-sm text-slate-300">
                {p}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">Планируемые учебные и коммерческие проекты.</p>
        </div>
      </section>

      <section id="process" className="section">
        <SectionTitle title="Как проходит работа" />
        <div className="grid gap-3 md:grid-cols-3">
          {workSteps.map((s, i) => (
            <div key={s} className="relative rounded-xl border border-white/10 bg-slate-900/50 p-4 text-slate-200">
              <p className="text-xs text-cyan-300">Этап {i + 1}</p>
              <p className="mt-1 font-medium">{s}</p>
              <span className="pointer-events-none absolute right-3 top-2 text-3xl font-black text-white/5">0{i + 1}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle title="Стоимость" />
        <div className="glass-card rounded-3xl p-6 md:p-8">
          <p className="max-w-3xl text-slate-300">
            Стоимость обсуждается индивидуально. Открыт к небольшим проектам и не завышаю цену на старте. Для первых клиентов возможна сниженная стоимость в обмен на честный отзыв.
          </p>
          <Link
            href={siteData.telegram}
            target="_blank"
            className="mt-6 inline-block rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Обсудить проект
          </Link>
        </div>
      </section>

      <section className="section">
        <SectionTitle title="FAQ" />
        <div className="space-y-3">
          {faq.map((item) => (
            <details key={item.q} className="rounded-xl border border-white/10 bg-slate-900/40 p-4">
              <summary className="cursor-pointer font-medium text-white">{item.q}</summary>
              <p className="mt-2 text-slate-300">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contacts" className="section">
        <SectionTitle title="Обсудим проект" subtitle="Напишите, если нужен сайт, редизайн, форма заявки или небольшой интерфейс." />
        <div className="glass-card grid gap-6 rounded-3xl p-6 md:grid-cols-2 md:p-8">
          <div className="grid gap-3 text-slate-200">
            <Link href={siteData.telegram} target="_blank">Telegram</Link>
            <a href={siteData.email}>Email</a>
            <Link href={siteData.github} target="_blank">GitHub</Link>
            <p>Discord: {siteData.discord}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link href={siteData.telegram} target="_blank" className="rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950">
              Написать в Telegram
            </Link>
            <Link href={siteData.github} target="_blank" className="rounded-xl border border-white/20 px-5 py-3 font-semibold text-white">
              Открыть GitHub
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400">
      Владислав Форстайн - AI-assisted веб-разработчик. Сайты, интерфейсы и простые приложения.
    </footer>
  );
}

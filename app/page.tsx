import { ArrowUpRight, BookOpen, Bell, Cpu, Download, FlaskConical, Flame, Ghost, GraduationCap, Globe, Mail, Network, Server } from "lucide-react";
import { learning, projects, site, skills } from "../lib/content";
import { Blurb, Card, Points, Potion, Section, Stack } from "../components/ui";
import { Pumpkin } from "../components/Pumpkin";

const icons = { server: Server, network: Network, globe: Globe, cpu: Cpu, download: Download };
const potions = ["#ff7a18", "#8dff3a", "#b46bff", "#ff3b5c", "#3fd0ff", "#ffd45a"];
const sec = { size: 30, "aria-hidden": true } as const;

export default function Home() {
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-5 pb-48 pt-20 sm:px-8 sm:pt-24 min-[1500px]:max-w-[880px]">
      <header className="text-center sm:text-left">
        <Pumpkin size={128} className="hero-pk mx-auto sm:mx-0" />
        <h1 className="title">{site.name}</h1>
        <p className="font-type text-[15px] tracking-wide text-green sm:text-base">{site.tagline}</p>
        <p className="mt-4 max-w-2xl text-xl leading-snug sm:text-[22px]">
          B.Tech student in Bangalore, drawn to Linux, networking, and the infrastructure that keeps services alive after dark.
        </p>
        <p className="mt-4 font-type text-[13px] text-muted">
          {site.location} · <a href={`mailto:${site.email}`} className="underline decoration-accent/50 hover:decoration-accent">{site.email}</a>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
          <a className="pill" href="#projects">Open the grimoire</a>
          <a className="pill" href="#contact">Summon me</a>
        </div>
      </header>

      <Section title="Who lurks here" icon={<Ghost {...sec} />}>
        <div className="space-y-4 text-[19px] text-ink/90">
          <p>I study at <strong className="text-accent">Dayananda Sagar College of Engineering</strong> in Bangalore. I learn by building: configuring servers, running my own infrastructure, and fixing whatever breaks along the way.</p>
          <p>I care more about how things work than about simply using them. I like Linux, self-hosted and open-source tools, and the path a request takes from the internet to a server.</p>
          <p className="text-ink/75">Right now I’m working through networking fundamentals, C++ and problem solving, and deeper Linux and DevOps practice.</p>
        </div>
      </Section>

      <Section id="projects" title="The Grimoire" icon={<BookOpen {...sec} />}>
        {projects.map((p) => {
          const Icon = icons[p.icon];
          return (
            <Card key={p.title} title={p.title} tag={p.tag} icon={<Icon size={22} aria-hidden="true" />}>
              <Blurb>{p.blurb}</Blurb>
              {p.points && <Points items={p.points} />}
              <Stack>{p.stack}</Stack>
            </Card>
          );
        })}
      </Section>

      <Section title="Potions & ingredients" icon={<FlaskConical {...sec} />}>
        <dl className="grid gap-4 sm:grid-cols-2">
          {skills.map((s, i) => (
            <div key={s.label} className="card !mb-0 flex gap-4 !rounded-[22px]">
              <Potion color={potions[i % potions.length]} />
              <div>
                <dt className="font-gothic text-2xl leading-none text-accent">{s.label}</dt>
                <dd className="mt-1.5 text-[17px] leading-snug text-ink/85">{s.items}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Currently brewing" icon={<Flame {...sec} />}>
        {learning.map((l) => (
          <Card key={l.title} title={l.title} tag="In the cauldron"><Blurb>{l.text}</Blurb></Card>
        ))}
      </Section>

      <Section title="The Academy" icon={<GraduationCap {...sec} />}>
        <Card title="Dayananda Sagar College of Engineering" tag="Bangalore">
          <Blurb>Bachelor of Technology, second year</Blurb>
        </Card>
      </Section>

      <Section id="contact" title="Summon me" icon={<Bell {...sec} />}>
        <p className="mb-5 text-[19px]">Open to talking about infrastructure, networking, or a project you’re building. Light a candle and send a message.</p>
        <div className="flex flex-wrap gap-3">
          <a className="pill" href={`mailto:${site.email}`}><Mail size={18} aria-hidden="true" />Email</a>
          <a className="pill" href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a className="pill" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </Section>

      <footer className="mt-20 border-t border-ink/10 pt-8 font-type text-[13px] text-muted">
        © {new Date().getFullYear()} {site.name} · Built after dark
      </footer>
    </main>
  );
}

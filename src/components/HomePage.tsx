import Link from "next/link";
import {
  IconArrowDown,
  IconArrowRight,
  IconBinary,
  IconCalculator,
  IconCode,
  IconNetwork,
  IconTerminal2,
} from "@tabler/icons-react";

export const studyTopics = [
  {
    name: "Hálózat",
    href: "/halozat",
    practiceHref: "/gyakorlas/halozat",
    description: "IP-címzés, alhálózatok és Cisco Packet Tracer.",
    practice: "Számolj alhálózatot, és vizsgáld meg, mikor kell átjáró.",
    icon: IconNetwork,
  },
  {
    name: "Python",
    href: "/py",
    practiceHref: "/gyakorlas/python",
    description: "Változók, ciklusok, függvények és fájlkezelés.",
    practice: "Kövesd a program futását, majd írj egy rövid függvényt.",
    icon: IconBinary,
  },
  {
    name: "Webfejlesztés",
    href: "/web",
    practiceHref: "/gyakorlas/web",
    description: "HTML, CSS, űrlapok és ellenőrzés validátorral.",
    practice: "Javíts ki egy űrlapot, és készíts tördelődő kártyarácsot.",
    icon: IconCode,
  },
];

export function HomePage() {
  return (
    <div className="study-home">
      <section className="study-intro" aria-labelledby="home-title">
        <h1 id="home-title">Ágazati felkészülés</h1>
        <p>Jegyzetek és megoldással ellátott feladatok az informatikai ágazati vizsgához. Gyakorolj hálózatot, Pythont és webfejlesztést.</p>
        <div className="study-actions">
          <Link href="/gyakorlas" className="study-button">
            Gyakorlás indítása <IconArrowRight size={20} aria-hidden="true" />
          </Link>
          <a href="#temakorok" className="study-secondary">Témakörök <IconArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="study-topic-section" id="temakorok" aria-labelledby="topics-title">
        <h2 id="topics-title">Témakörök</h2>
        <ul className="study-topics">
          {studyTopics.map(({ name, href, description, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className="study-topic">
                <span className="study-topic-icon"><Icon size={24} stroke={1.7} aria-hidden="true" /></span>
                <span className="study-topic-title">{name} <IconArrowRight size={19} aria-hidden="true" /></span>
                <span className="study-topic-description">{description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="study-tools" aria-labelledby="tools-title">
        <div>
          <h2 id="tools-title">Hálózati eszközök</h2>
          <p>Számolj, ellenőrizz, vagy keress vissza egy parancsot.</p>
        </div>
        <ul className="study-link-list">
          <li><Link href="/halozat/calculate"><IconCalculator size={22} aria-hidden="true" /> Alhálózat-kalkulátor <IconArrowRight size={19} aria-hidden="true" /></Link></li>
          <li><Link href="/halozat/commands"><IconTerminal2 size={22} aria-hidden="true" /> Packet Tracer-parancsok <IconArrowRight size={19} aria-hidden="true" /></Link></li>
        </ul>
      </section>
    </div>
  );
}

export function PracticeTopics() {
  return (
    <ul className="study-practice-list">
      {studyTopics.map(({ name, practiceHref, practice, icon: Icon }) => (
        <li key={practiceHref}>
          <Link href={practiceHref}>
            <span className="study-topic-icon"><Icon size={24} stroke={1.7} aria-hidden="true" /></span>
            <span><strong>{name}</strong><span className="study-practice-description">{practice}</span></span>
            <IconArrowRight size={20} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

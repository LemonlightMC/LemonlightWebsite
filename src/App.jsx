import React, { useEffect, useState } from "react";
import { fetchServerStatus } from "./lib/serverStatus";

const images = import.meta.glob("./assets/*", { eager: true, as: "url" });

const CONFIG = {
  siteName: "LemonLight",
  tagline:
    "Citybuild, Freebuild, Casino (Coins), PvP & Parkour — fair, modern, community-first.",
  serverIP: "play.lemonlight.club",
  discordInvite: "https://discord.gg/pmkhcuHsU",
  socials: { tiktok: "https://www.tiktok.com/@lemonlightcitybuild" },
  shopUrl: "#",
  voteUrl: "#",
  mapUrl: "#",
  logoText: "🍋 LemonLight",
  nav: [
    { id: "home", label: "Start" },
    { id: "features", label: "Features" },
    { id: "citybuild", label: "Citybuild" },
    { id: "freebuild", label: "Freebuild" },
    { id: "gallery", label: "Galerie" },
    { id: "regeln", label: "Regeln" },
    { id: "team", label: "Team" },
    { id: "faq", label: "FAQ" },
    { id: "support", label: "Support" },
  ],
};

const cx = (...c) => c.filter(Boolean).join(" ");

function Container({ children, id, className = "" }) {
  return (
    <section id={id} className={cx("w-full", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

function Navbar({ active, onNavigate }) {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          className="flex items-center gap-2 font-semibold text-neutral-900 dark:text-white"
        >
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-yellow-300 via-lime-300 to-emerald-300 shadow" />
          <span className="hidden sm:block">{CONFIG.logoText}</span>
        </a>
        <nav className="hidden md:flex items-center gap-2">
          {CONFIG.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className={cx(
                "px-3 py-2 rounded-xl text-sm font-medium transition",
                active === item.id
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                  : "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={CONFIG.socials.tiktok}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline text-sm underline"
          >
            TikTok
          </a>
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-2 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
            aria-label="Theme umschalten"
          >
            {dark ? "🌙" : "☀️"}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden px-3 py-2 rounded-xl text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
            aria-label="Menü"
          >
            ☰
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-neutral-200 dark:border-neutral-800 py-2 px-4 space-y-1 bg-white/70 dark:bg-neutral-900/60">
          {CONFIG.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
                setOpen(false);
              }}
              className={cx(
                "block px-3 py-2 rounded-lg text-sm font-medium",
                active === item.id
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                  : "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
              )}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function InfoCard({ title, value }) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-3 bg-white dark:bg-neutral-900">
      <div className="text-xs text-neutral-500">{title}</div>
      <div className="text-base font-semibold text-neutral-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}

function Hero({ onCopyIP, onlineCount = 0, serverVersion = "1.20+" }) {
  const urls = Object.values(images);
  const heroImg = urls.find((u) => String(u).includes("spawn_burg")) || urls[0];
  return (
    <Container id="home" className="pt-10 sm:pt-16 lg:pt-24 pb-12">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium border-yellow-300/60 bg-yellow-50 dark:bg-yellow-900/20 dark:text-yellow-200 text-yellow-800">
            🍋 Willkommen auf {CONFIG.siteName}
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            {CONFIG.tagline}
          </h1>
          <p className="mt-4 text-neutral-600 dark:text-neutral-300 max-w-prose">
            Modernes <strong>Casino</strong> mit <strong>Coins-System</strong>,
            ausgebaute <strong>PvP-Arenen</strong>, riesige{" "}
            <strong>Parkour-Welt</strong> – und <em>Minigames kommen bald</em>.
            Alle Regeln & News im Discord.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={onCopyIP}
              className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow hover:scale-[1.02] active:scale-[0.98] transition"
            >
              📋 IP kopieren — {CONFIG.serverIP}
            </button>
            <a
              href={CONFIG.discordInvite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800"
            >
              💬 Discord beitreten
            </a>
          </div>
          <div className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
            Aktuell online:{" "}
            <span className="font-semibold text-neutral-900 dark:text-white">
              {onlineCount}
            </span>{" "}
            Spieler:innen
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-yellow-200/40 via-lime-200/40 to-emerald-200/40 blur-2xl rounded-3xl" />
          <div className="relative rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xl overflow-hidden">
            <img
              src={heroImg}
              alt="Spawn Burg"
              className="aspect-video w-full object-cover"
            />
            <div className="p-4 grid sm:grid-cols-3 gap-3 text-sm">
              <InfoCard title="Version" value={serverVersion || "1.20+"} />
              <InfoCard title="Java & Bedrock" value="Beitritt möglich" />
              <InfoCard title="Whitelist" value="Nein" />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

function Features() {
  const features = [
    {
      title: "Citybuild",
      desc: "Plots, Wirtschaft, Shops & Auktionshaus.",
      emoji: "🏙️",
    },
    {
      title: "Freebuild",
      desc: "Große Welt mit Claims — frei bauen.",
      emoji: "🌲",
    },
    {
      title: "Casino (Coins)",
      desc: "Modernes Casino mit Coin-System (kein Pay2Win).",
      emoji: "🎰",
    },
    {
      title: "PvP-Arenen",
      desc: "Ausgebaute Arenen für faire Kämpfe.",
      emoji: "⚔️",
    },
    {
      title: "Parkour-Welt",
      desc: "Riesige Parkour-Map mit Checkpoints.",
      emoji: "🧗",
    },
    {
      title: "Minigames (bald)",
      desc: "Mehr Abwechslung in Planung.",
      emoji: "🎮",
    },
  ];
  return (
    <Container id="features" className="py-16">
      <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
        Features
      </h2>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5 bg-white dark:bg-neutral-900 hover:shadow-md transition"
          >
            <div className="text-3xl" aria-hidden>
              {f.emoji}
            </div>
            <div className="mt-2 font-semibold text-neutral-900 dark:text-white">
              {f.title}
            </div>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
}

function Citybuild() {
  const url =
    Object.values(images).find((u) =>
      String(u).includes("citybuild_strasse")
    ) || Object.values(images)[0];
  return (
    <Container id="citybuild" className="py-16">
      <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
        Citybuild
      </h2>
      <p className="mt-2 text-neutral-600 dark:text-neutral-300 max-w-prose">
        Geordnete Grundstücke, Straßen & Laternen – baue Seite an Seite in
        unserer Stadt. Handle mit anderen, richte Shops ein und wachse mit der
        Community.
      </p>
      <div className="mt-6 rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
        <img
          src={url}
          alt="Citybuild Straße"
          className="w-full aspect-video object-cover"
        />
      </div>
    </Container>
  );
}

function Freebuild() {
  const url =
    Object.values(images).find((u) => String(u).includes("spawn_burg")) ||
    Object.values(images)[0];
  return (
    <Container id="freebuild" className="py-16">
      <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
        Freebuild
      </h2>
      <p className="mt-2 text-neutral-600 dark:text-neutral-300 max-w-prose">
        Freiheit pur in der Wildnis – claime dein Gebiet und baue ohne
        Plot-Grenzen. Perfekt für kreative Großprojekte.
      </p>
      <div className="mt-6 rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
        <img
          src={url}
          alt="Spawn / Freebuild"
          className="w-full aspect-video object-cover"
        />
      </div>
    </Container>
  );
}

function Gallery() {
  const urls = Object.values(images);
  return (
    <Container id="gallery" className="py-16">
      <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
        Galerie
      </h2>
      <p className="mt-2 text-neutral-600 dark:text-neutral-300">
        Einblicke in Spawn, Citybuild & mehr. Weitere Bilder im Discord.
      </p>
      <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {urls.map((src, i) => (
          <a
            key={i}
            href={src}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900"
          >
            <img
              src={src}
              alt={`Screenshot ${i + 1}`}
              className="w-full h-56 object-cover"
            />
          </a>
        ))}
      </div>
    </Container>
  );
}

function Rules() {
  return (
    <Container id="regeln" className="py-16">
      <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
        Regeln (Kurzfassung)
      </h2>
      <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-neutral-700 dark:text-neutral-300">
        {[
          "Respekt & Fairness",
          "Keine Cheats/Hacks",
          "Kein Griefing/Scamming",
          "Kein Bugusing",
          "Keine Fremdwerbung",
        ].map((r) => (
          <li
            key={r}
            className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5 bg-white dark:bg-neutral-900"
          >
            ✅ {r}
          </li>
        ))}
      </ul>
      <a
        href={CONFIG.discordInvite}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold border border-neutral-300 dark:border-neutral-700"
      >
        📜 Vollständige Regeln im Discord
      </a>
    </Container>
  );
}

function Team() {
  const team = [
    { name: "Lemon", role: "Owner", about: "Vision & Leitung" },
    { name: "Julian", role: "Owner", about: "Organisation & Community" },
  ];
  return (
    <Container id="team" className="py-16">
      <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
        Team — Menschen hinter dem Server
      </h2>
      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        {team.map((m) => (
          <div
            key={m.name}
            className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5 text-center bg-white dark:bg-neutral-900"
          >
            <div className="text-5xl" aria-hidden>
              👤
            </div>
            <div className="mt-2 font-semibold text-neutral-900 dark:text-white">
              {m.name}
            </div>
            <div className="text-sm text-neutral-500">{m.role}</div>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              {m.about}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
}

function FAQ() {
  const items = [
    {
      q: "Wie trete ich bei (Java)?",
      a: (
        <span>
          Minecraft Java 1.20+, Mehrspieler → Server hinzufügen → IP:{" "}
          <strong>{CONFIG.serverIP}</strong> → Beitreten.
        </span>
      ),
    },
    {
      q: "Unterstützt ihr Bedrock?",
      a: "Ja! Bedrock-Spieler:innen können ebenfalls beitreten (ggf. Port 19132). Details im Discord.",
    },
    {
      q: "Ist der Server Pay2Win?",
      a: "Nein. Casino nutzt ein Coins-System ohne spielerische Vorteile.",
    },
    {
      q: "Wann kommen Minigames?",
      a: "Bald™ – wir arbeiten dran. News im Discord.",
    },
  ];
  const [open, setOpen] = useState(items[0].q);
  return (
    <Container id="faq" className="py-16">
      <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
        FAQ
      </h2>
      <div className="mt-6 space-y-3">
        {items.map((it) => (
          <div
            key={it.q}
            className="rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden"
          >
            <button
              onClick={() => setOpen((o) => (o === it.q ? "" : it.q))}
              className="w-full text-left px-5 py-4 bg-white dark:bg-neutral-900 font-semibold flex items-center justify-between"
            >
              <span className="pr-6 text-neutral-900 dark:text-white">
                {it.q}
              </span>
              <span className="text-neutral-500">
                {open === it.q ? "–" : "+"}
              </span>
            </button>
            {open === it.q && (
              <div className="px-5 pb-5 text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-900">
                {it.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </Container>
  );
}

function Support() {
  return (
    <Container id="support" className="py-16">
      <div className="rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white dark:bg-neutral-900">
        <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
          Support & Kontakt
        </h2>
        <p className="mt-2 text-neutral-600 dark:text-neutral-300 max-w-prose">
          Ticket im Discord erstellen oder Formular nutzen.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Danke! (Demo)");
            e.currentTarget.reset();
          }}
          className="mt-6 grid lg:grid-cols-2 gap-4"
        >
          <input
            required
            placeholder="Dein Name"
            className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-4 py-3"
          />
          <input
            type="email"
            required
            placeholder="E-Mail"
            className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-4 py-3"
          />
          <input
            placeholder="Minecraft-Name (optional)"
            className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-4 py-3 lg:col-span-2"
          />
          <textarea
            required
            placeholder="Deine Nachricht"
            rows={5}
            className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-4 py-3 lg:col-span-2"
          />
          <div className="flex items-center gap-3 lg:col-span-2">
            <button className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
              Senden
            </button>
            <a
              href={CONFIG.discordInvite}
              target="_blank"
              rel="noreferrer"
              className="text-sm underline"
            >
              …oder Discord öffnen
            </a>
          </div>
        </form>
      </div>
      <div className="mt-6 text-sm text-neutral-500">
        Folge uns auf TikTok:{" "}
        <a
          href={CONFIG.socials.tiktok}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          @lemonlightcitybuild
        </a>
      </div>
    </Container>
  );
}

function GradientDivider() {
  return (
    <div className="h-1 w-full bg-gradient-to-r from-yellow-300 via-lime-300 to-emerald-300" />
  );
}

export default function App() {
  const [section, setSection] = useState("home");
  const [playersOnline, setPlayersOnline] = useState(0);
  const [serverVersion, setServerVersion] = useState("—");
  const handleCopyIP = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.serverIP);
      alert("IP kopiert!");
    } catch (_) {}
  };
  useEffect(() => {
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [section]);
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      const s = await fetchServerStatus(CONFIG.serverIP);
      if (!mounted) return;
      setPlayersOnline(s.players || 0);
      setServerVersion(s.version || "—");
    };
    load();
    const id = setInterval(load, 20000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);
  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-white">
      <Navbar active={section} onNavigate={setSection} />
      <Hero
        onCopyIP={handleCopyIP}
        onlineCount={playersOnline}
        serverVersion={serverVersion}
      />
      <GradientDivider />
      <Features />
      <Citybuild />
      <Freebuild />
      <Gallery />
      <Rules />
      <Team />
      <FAQ />
      <Support />
      <footer className="mt-16 border-t border-neutral-200 dark:border-neutral-800">
        <Container className="py-10">
          <div className="text-sm">
            © {new Date().getFullYear()} {CONFIG.siteName}. Nicht affiliiert mit
            Mojang/Microsoft.
          </div>
        </Container>
      </footer>
    </div>
  );
}

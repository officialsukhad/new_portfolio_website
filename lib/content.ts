export const site = {
  name: "Sukhad Sahay",
  url: "https://sukhad.online",
  title: "Sukhad Sahay · Infrastructure, Networking, Linux",
  description:
    "Sukhad Sahay is a B.Tech student in Bangalore interested in Linux, networking, DevOps and backend development. Homelab, Minecraft network infrastructure and more.",
  tagline: "Building, breaking, and understanding systems.",
  location: "Bangalore, India",
  // TODO: replace the three placeholders below with your real details
  email: "your-email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
};

export type Project = { icon: "server" | "network" | "globe" | "cpu" | "download"; title: string; tag: string; blurb: string; points?: string[]; stack: string };

export const projects: Project[] = [
  {
    icon: "server",
    title: "Homelab",
    tag: "Infrastructure",
    blurb:
      "A self-hosted Linux server that runs my game server infrastructure, and where I practise administration, reverse proxies and remote access.",
    points: [
      "Pterodactyl Panel and a Pelican Panel fork managing several Minecraft instances.",
      "Cloudflare in front, a static public IPv4 address, and reverse proxy configuration.",
      "Worked through CGNAT, port forwarding, Cloudflare Tunnels and secure remote access.",
      "Memory and resource management, plus troubleshooting network and server problems.",
    ],
    stack: "Ubuntu · Nginx · Cloudflare · Pterodactyl · Pelican · WireGuard · SSH",
  },
  {
    icon: "network",
    title: "Minecraft network",
    tag: "Networking",
    blurb: "A multi-server Minecraft network with Survival and Bedwars modes, built around a Velocity proxy.",
    points: [
      "Connected backend servers through Velocity and handled player login with LibreLogin and MySQL.",
      "Hid backend server IPs behind TCPShield and Cloudflare, and tried Cloudflare Spectrum.",
      "Debugged connectivity and latency problems across the network.",
    ],
    stack: "Paper · Velocity · Limbo · LibreLogin · MySQL · Pterodactyl · TCPShield · Cloudflare",
  },
  {
    icon: "globe",
    title: "PointBlank club website",
    tag: "Web development",
    blurb: "Worked on my college club’s website, including a CRUD interface for managing event information.",
    stack: "Next.js · React · JavaScript",
  },
  {
    icon: "cpu",
    title: "Bluetooth RC grass cutter",
    tag: "Hardware",
    blurb:
      "An Arduino-controlled vehicle driven from a phone over Bluetooth, with speed control and a relay switching the cutter motor on and off.",
    points: [
      "Wired a motor driver, four geared motors and a relay, and gave the cutter its own 12V battery.",
      "Wrote the control program and handled the power wiring.",
    ],
    stack: "Arduino UNO · HC-05 · L298N · Relay module",
  },
  {
    icon: "download",
    title: "Flask video downloader",
    tag: "Backend",
    blurb:
      "A small web app that takes a link and downloads the video, served with Gunicorn. Most of the work went into request handling and fixing cookie problems.",
    stack: "Python · Flask · yt-dlp · Gunicorn",
  },
];

export const skills = [
  { label: "Languages", items: "C++ · Python · C · JavaScript" },
  { label: "Web", items: "React · Next.js · Node.js · Express · Flask · MongoDB · Tailwind CSS" },
  { label: "Linux & systems", items: "Ubuntu · Debian · Bash · SSH · Nginx · systemd · APT" },
  { label: "Networking", items: "TCP/IP · DNS · DHCP · IPv4 & IPv6 · Subnetting · NAT · VPNs · WireGuard · OpenVPN" },
  { label: "Infrastructure", items: "AWS EC2 · AWS Lightsail · Cloudflare · Let’s Encrypt · Git · GitHub" },
  { label: "Also used", items: "FRP · Cloudflare Tunnels · Pterodactyl · Pelican · Gunicorn" },
];

export const learning = [
  {
    title: "Networking and CCNA",
    text: "Working through a structured course alongside the Cisco CCNA 200-301 syllabus: routing, switching, VLANs and troubleshooting. Not certified yet.",
  },
  {
    title: "C++ and problem solving",
    text: "Arrays, strings, recursion, STL, basic number theory and complexity, working towards Codeforces-style problems.",
  },
  { title: "Linux and DevOps", text: "Going deeper on server administration, Docker and automation." },
];

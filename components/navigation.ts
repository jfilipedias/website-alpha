export const sections = [
  { name: "Ômega", href: "#omega" },
  { name: "Recursos", href: "#recursos" },
];

export const login = { name: "Entrar", href: "/login" };
export const cta = { name: "Seja cliente", href: "#" };
export const supportChat = "https://api.whatsapp.com/send/?phone=558533119290";

export const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/alphasistemas",
    description: "Acompanhe as novidades da Alpha Sistemas.",
    icon: "/icons/instagram.svg",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UC7Uy4N1eS6OEKyRi3NEchMg",
    description: "Veja como usar o Ômega em vídeos e tutoriais.",
    icon: "/icons/youtube.svg",
  },
  {
    name: "WhatsApp",
    href: supportChat,
    description: "Tire suas dúvidas com nossa equipe.",
    icon: "/icons/whatsapp.svg",
  },
] as const;

export interface Server {
  id: string;
  name: string;
  flag: string;
  speed: "fast" | "medium" | "slow";
  premium: boolean;
}

export const servers: Server[] = [
  { id: "ao", name: "Angola", flag: "🇦🇴", speed: "medium", premium: false },
  { id: "pt", name: "Portugal", flag: "🇵🇹", speed: "fast", premium: false },
  { id: "br", name: "Brasil", flag: "🇧🇷", speed: "fast", premium: false },
  { id: "us", name: "Estados Unidos", flag: "🇺🇸", speed: "fast", premium: true },
  { id: "gb", name: "Reino Unido", flag: "🇬🇧", speed: "fast", premium: true },
  { id: "de", name: "Alemanha", flag: "🇩🇪", speed: "medium", premium: true },
  { id: "jp", name: "Japão", flag: "🇯🇵", speed: "medium", premium: true },
  { id: "za", name: "África do Sul", flag: "🇿🇦", speed: "medium", premium: true },
];

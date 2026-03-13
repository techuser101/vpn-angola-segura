export interface Server {
  id: string;
  name: string;
  flag: string;
  speed: "fast" | "medium" | "slow";
  premium: boolean;
  latency: number; // ms (simulated)
}

export const servers: Server[] = [
  { id: "ao", name: "Angola", flag: "🇦🇴", speed: "medium", premium: false, latency: 12 },
  { id: "pt", name: "Portugal", flag: "🇵🇹", speed: "fast", premium: false, latency: 45 },
  { id: "br", name: "Brasil", flag: "🇧🇷", speed: "fast", premium: false, latency: 68 },
  { id: "us", name: "Estados Unidos", flag: "🇺🇸", speed: "fast", premium: true, latency: 120 },
  { id: "gb", name: "Reino Unido", flag: "🇬🇧", speed: "fast", premium: true, latency: 55 },
  { id: "de", name: "Alemanha", flag: "🇩🇪", speed: "medium", premium: true, latency: 62 },
  { id: "jp", name: "Japão", flag: "🇯🇵", speed: "medium", premium: true, latency: 180 },
  { id: "za", name: "África do Sul", flag: "🇿🇦", speed: "medium", premium: true, latency: 35 },
];

export function getBestServer(serversToCheck: Server[] = servers): Server {
  const available = serversToCheck.filter(s => !s.premium);
  return available.reduce((best, s) => s.latency < best.latency ? s : best, available[0]);
}

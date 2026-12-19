import { Atom, Clapperboard, Cpu, Landmark, Leaf, type LucideIcon } from "lucide-react";
import type { DropCategory } from "@/types/drop";

export type MascotPose = "idle" | "idea" | "action" | "celebrate";

export interface Mascot {
  name: string;
  // Caminhos em /public. Ausente = slot renderiza placeholder até o asset existir.
  poses?: Record<MascotPose, string>;
  // Poses espelhadas horizontalmente para ficarem voltadas na direção do card.
  flippedPoses?: readonly MascotPose[];
}

// Todos os personagens seguem o padrão <pasta>/<nome>-0N-<pose>.png (suporta subpastas como "eventos/rena").
export function mascot(
  name: string,
  folder: string,
  actionSlug: string,
  flippedPoses?: readonly MascotPose[],
): Mascot {
  const slug = folder.split("/").pop() ?? folder;
  const base = `/mascots/${folder}/${slug}`;
  return {
    name,
    poses: {
      idle: `${base}-01-neutro.png`,
      idea: `${base}-02-ideia.png`,
      action: `${base}-03-${actionSlug}.png`,
      celebrate: `${base}-04-comemorando.png`,
    },
    flippedPoses,
  };
}

export type SeasonalEffectType = "snow" | "fireworks";

export interface CalendarTileTheme {
  // Padrão de fundo festivo do dia no calendário.
  backgroundImage: string;
  // Cor do brilho externo ("glow") ao redor do card no calendário.
  glowColor: string;
}

export interface DropTheme {
  name: string;
  color: string;
  icon: LucideIcon;
  // Fala do mascote no balão ao lado do card.
  catchphrase: string;
  mascots: [Mascot, Mascot];
  // Personalizações opcionais usadas por eventos sazonais no card/palco/calendário/OG.
  kicker?: string;
  decorSymbol?: string;
  tapeColor?: string;
  calendarTile?: CalendarTileTheme;
  effect?: SeasonalEffectType;
}

export const CATEGORY_THEMES: Record<DropCategory, DropTheme> = {
  science: {
    name: "Ciência & Espaço",
    color: "#00e5ff",
    icon: Atom,
    catchphrase: "Sabia dessa?!",
    mascots: [
      mascot("Astro", "astronauta-menino", "investigando", ["idea"]),
      mascot("Stella", "astronauta-menina", "analisando", ["action"]),
    ],
  },
  history: {
    name: "História Bizarra",
    color: "#ffde59",
    icon: Landmark,
    catchphrase: "Isso aconteceu mesmo!",
    mascots: [
      mascot("Explorador", "explorador", "investigando", ["idea"]),
      mascot("Múmia", "mumia", "lendo-mapa"),
    ],
  },
  nature: {
    name: "Natureza & Biologia",
    color: "#00e676",
    icon: Leaf,
    catchphrase: "A natureza é doida!",
    mascots: [
      mascot("Naturalista", "naturalista", "anotando", ["idea"]),
      mascot("Capivara", "capivara", "plantando", ["idle", "action"]),
    ],
  },
  pop: {
    name: "Cultura Pop",
    color: "#ff66c4",
    icon: Clapperboard,
    catchphrase: "Plot twist!",
    mascots: [
      mascot("Cinéfilo", "cinefilo", "assistindo"),
      mascot("Cineasta", "cineasta", "fotografando", ["idle", "action", "celebrate"]),
    ],
  },
  tech: {
    name: "Tech & Invenções",
    color: "#ff9100",
    icon: Cpu,
    catchphrase: "Bug ou feature?",
    mascots: [
      mascot("Programador", "programador", "programando", ["idea"]),
      mascot("Robô", "robo", "programando", ["idle", "action"]),
    ],
  },
};

import { Atom, Clapperboard, Cpu, Landmark, Leaf, type LucideIcon } from "lucide-react";
import type { DropCategory } from "@/types/drop";

export type MascotPose = "idle" | "idea" | "celebrate";

export interface Mascot {
  name: string;
  // Caminhos em /public. Ausente = slot renderiza placeholder até o asset existir.
  poses?: Record<MascotPose, string>;
}

// Todos os personagens seguem o padrão <pasta>/<pasta>-0N-<pose>.png.
function mascot(name: string, folder: string): Mascot {
  const base = `/mascots/${folder}/${folder}`;
  return {
    name,
    poses: {
      idle: `${base}-01-neutro.png`,
      idea: `${base}-02-ideia.png`,
      celebrate: `${base}-04-comemorando.png`,
    },
  };
}

interface CategoryTheme {
  name: string;
  color: string;
  icon: LucideIcon;
  // Fala do mascote no balão ao lado do card.
  catchphrase: string;
  mascots: [Mascot, Mascot];
}

export const CATEGORY_THEMES: Record<DropCategory, CategoryTheme> = {
  science: {
    name: "Ciência & Espaço",
    color: "#00e5ff",
    icon: Atom,
    catchphrase: "Sabia dessa?!",
    mascots: [
      mascot("Astro", "astronauta-menino"),
      mascot("Stella", "astronauta-menina"),
    ],
  },
  history: {
    name: "História Bizarra",
    color: "#ffde59",
    icon: Landmark,
    catchphrase: "Isso aconteceu mesmo!",
    mascots: [
      mascot("Explorador", "explorador"),
      mascot("Múmia", "mumia"),
    ],
  },
  nature: {
    name: "Natureza & Biologia",
    color: "#00e676",
    icon: Leaf,
    catchphrase: "A natureza é doida!",
    // Personagens ainda não desenhados: slots mostram placeholder.
    mascots: [{ name: "Em breve" }, { name: "Em breve" }],
  },
  pop: {
    name: "Cultura Pop",
    color: "#ff66c4",
    icon: Clapperboard,
    catchphrase: "Plot twist!",
    mascots: [
      mascot("Cinéfilo", "cinefilo"),
      mascot("Cineasta", "cineasta"),
    ],
  },
  tech: {
    name: "Tech & Invenções",
    color: "#ff9100",
    icon: Cpu,
    catchphrase: "Bug ou feature?",
    mascots: [
      mascot("Programador", "programador"),
      mascot("Robô", "robo"),
    ],
  },
};

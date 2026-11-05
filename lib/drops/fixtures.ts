// Dados falsos para validar o layout. Substituir pela leitura do Upstash Redis.
import { CATEGORY_THEMES } from "@/lib/categories";
import type { DailyDrop, DropCategory } from "@/types/drop";

const MISSED_DAYS = new Set([7, 12]);

// Banco de fatos para os dias passados do calendário parecerem reais no modal.
const FACTS: Record<DropCategory, { title: string; content: string }[]> = {
  science: [
    {
      title: "O espaço tem cheiro de churrasco",
      content:
        "Astronautas que voltam de caminhadas espaciais relatam que trajes e equipamentos ficam com cheiro de carne grelhada e metal quente, provavelmente por moléculas criadas na morte de estrelas.",
    },
    {
      title: "Uma colher de estrela de nêutrons",
      content:
        "Estrelas de nêutrons são tão densas que uma colher de chá do material delas pesaria bilhões de toneladas aqui na Terra.",
    },
  ],
  history: [
    {
      title: "A Austrália perdeu uma guerra para emus",
      content:
        "Em 1932, o exército australiano foi enviado com metralhadoras para conter emus que destruíam plantações. As aves venceram: eram rápidas demais e a operação foi encerrada.",
    },
    {
      title: "Napoleão não era baixinho",
      content:
        "Napoleão media cerca de 1,69 m, altura normal para a época. O mito veio da confusão entre polegadas francesas e inglesas e da propaganda britânica.",
    },
  ],
  nature: [
    {
      title: "Polvos têm três corações",
      content:
        "Dois corações bombeiam sangue para as brânquias e um para o resto do corpo. E o sangue deles é azul, por causa de uma proteína com cobre.",
    },
    {
      title: "Vombates fazem cocô em cubinhos",
      content:
        "O intestino do vombate tem elasticidade irregular que molda as fezes em cubos. Eles usam os cubinhos para marcar território, já que não rolam para longe.",
    },
  ],
  pop: [
    {
      title: "Mario já se chamou Jumpman",
      content:
        "No Donkey Kong original, de 1981, o herói se chamava Jumpman. Ganhou o nome Mario por causa de Mario Segale, dono de um galpão alugado pela Nintendo nos EUA.",
    },
    {
      title: "Shrek quase teve outra voz",
      content:
        "Chris Farley gravou quase todas as falas de Shrek antes de morrer, em 1997. Mike Myers assumiu o papel e regravou tudo com o sotaque escocês.",
    },
  ],
  tech: [
    {
      title: "O primeiro bug era um inseto de verdade",
      content:
        "Em 1947, operadores do computador Harvard Mark II acharam uma mariposa presa num relé. Colaram o inseto no diário de bordo com a nota: primeiro caso real de bug encontrado.",
    },
    {
      title: "O primeiro .com do mundo",
      content:
        "O primeiro domínio .com registrado foi symbolics.com, em 15 de março de 1985, por uma fabricante de computadores de Massachusetts.",
    },
  ],
};

const CATEGORY_CYCLE: DropCategory[] = ["science", "history", "nature", "pop", "tech"];

export function toDropId(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  return `${dd}-${mm}-${date.getFullYear()}`;
}

export function getMockTodayDrop(today: Date): DailyDrop {
  const theme = CATEGORY_THEMES.science;
  return {
    id: toDropId(today),
    categoryId: "science",
    categoryName: theme.name,
    themeColor: theme.color,
    title: "Um dia em Vênus dura mais que um ano",
    content:
      "Vênus gira tão devagar que leva cerca de 243 dias terrestres para completar uma volta em torno de si mesmo, mas só 225 dias para dar a volta no Sol. Ou seja: lá, o seu aniversário chegaria antes do fim do dia.",
  };
}

// Drops dos dias anteriores do mês corrente, indexados por dia do mês.
export function getMockMonthHistory(today: Date): Map<number, DailyDrop> {
  const history = new Map<number, DailyDrop>();

  for (let day = 1; day < today.getDate(); day++) {
    // Alguns dias "perdidos" para exercitar esse estado no calendário.
    if (MISSED_DAYS.has(day)) continue;
    const categoryId = CATEGORY_CYCLE[(day * 3) % CATEGORY_CYCLE.length];
    const theme = CATEGORY_THEMES[categoryId];
    history.set(day, {
      id: toDropId(new Date(today.getFullYear(), today.getMonth(), day)),
      categoryId,
      categoryName: theme.name,
      themeColor: theme.color,
      ...FACTS[categoryId][day % 2],
    });
  }

  history.set(today.getDate(), getMockTodayDrop(today));
  return history;
}

// Nº do drop = dia do ano, só para ter um número plausível no card.
export function getMockDropNumber(today: Date): number {
  const startOfYear = new Date(today.getFullYear(), 0, 1);
  return Math.floor((today.getTime() - startOfYear.getTime()) / 86_400_000) + 1;
}

// Dias seguidos com drop até hoje; no app real virá do localStorage.
export function getMockStreak(today: Date, history: Map<number, DailyDrop>): number {
  let streak = 0;
  for (let day = today.getDate(); history.has(day); day--) streak++;
  return streak;
}

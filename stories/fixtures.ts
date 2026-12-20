import { CATEGORY_THEMES } from "@/lib/categories";
import { SEASONAL_EVENTS } from "@/lib/events";
import type { DailyDrop } from "@/types/drop";

export const SAMPLE_DROPS: Record<
  "science" | "history" | "nature" | "pop" | "tech" | "christmas" | "newYear",
  DailyDrop
> = {
  science: {
    id: "19-12-2026",
    categoryId: "science",
    categoryName: CATEGORY_THEMES.science.name,
    themeColor: CATEGORY_THEMES.science.color,
    title: "Um dia em Vênus dura mais do que um ano inteiro no planeta",
    content:
      "Vênus gira tão devagar sobre o próprio eixo que leva 243 dias terrestres para completar uma rotação, mas apenas 225 dias para dar uma volta completa ao redor do Sol. Além disso, ele gira no sentido oposto ao da Terra.",
  },
  history: {
    id: "18-12-2026",
    categoryId: "history",
    categoryName: CATEGORY_THEMES.history.name,
    themeColor: CATEGORY_THEMES.history.color,
    title: "A Universidade de Oxford é mais antiga que o Império Asteca",
    content:
      "Há registros de ensino em Oxford desde 1096, mais de 300 anos antes da fundação da Tríplice Aliança Asteca em 1428. Quando Tenochtitlán atingiu seu auge, Oxford já tinha séculos de tradição acadêmica.",
  },
  nature: {
    id: "17-12-2026",
    categoryId: "nature",
    categoryName: CATEGORY_THEMES.nature.name,
    themeColor: CATEGORY_THEMES.nature.color,
    title: "Polvos têm três corações e sangue azul-claro",
    content:
      "Dois corações bombeiam sangue apenas para as brânquias, enquanto o terceiro abastece o resto do corpo e para de bater quando o polvo nada. A cor azul vem da hemocianina, uma proteína rica em cobre.",
  },
  pop: {
    id: "16-12-2026",
    categoryId: "pop",
    categoryName: CATEGORY_THEMES.pop.name,
    themeColor: CATEGORY_THEMES.pop.color,
    title: "O som do sabre de luz nasceu de um projetor de filme antigo",
    content:
      "Em 1977, o designer de som Ben Burtt combinou o zumbido do motor de um projetor de 35 mm com a interferência captada por um microfone perto de uma TV de tubo desligada para criar o icônico efeito de Star Wars.",
  },
  tech: {
    id: "15-12-2026",
    categoryId: "tech",
    categoryName: CATEGORY_THEMES.tech.name,
    themeColor: CATEGORY_THEMES.tech.color,
    title: "A primeira webcam da história vigiava uma cafeteira",
    content:
      "Em 1991, pesquisadores de Cambridge apontaram uma câmera para a cafeteira do laboratório e transmitiram fotos em escala de cinza na rede interna só para não perderem a viagem até o corredor quando o café acabava.",
  },
  christmas: {
    id: "25-12-2026",
    categoryId: "history",
    categoryName: SEASONAL_EVENTS.christmas.name,
    themeColor: SEASONAL_EVENTS.christmas.color,
    eventId: "christmas",
    title: "Na Noruega, vassouras são escondidas na véspera de Natal",
    content:
      "Uma tradição centenária norueguesa diz que espíritos e bruxas saem à procura de vassouras para voar na noite de 24 de dezembro. Até hoje, muitas famílias guardam as vassouras em armários trancados antes de dormir.",
  },
  newYear: {
    id: "31-12-2026",
    categoryId: "science",
    categoryName: SEASONAL_EVENTS["new-year"].name,
    themeColor: SEASONAL_EVENTS["new-year"].color,
    eventId: "new-year",
    title: "O Ano Novo leva 26 horas para percorrer todo o planeta",
    content:
      "Por causa de fusos horários que vão de UTC+14 (Kiribati) até UTC-12 (Ilhas Baker e Howland), existem 26 horas de diferença entre o primeiro e o último lugar da Terra a comemorar a virada do ano.",
  },
};

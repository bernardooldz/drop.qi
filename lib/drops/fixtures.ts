// Fatos de exemplo para desenvolvimento sem chaves do Upstash/Gemini. Nunca usados em produção.
import type { GeneratedDrop } from "@/lib/drops/schema";
import { ALL_CATEGORIES } from "@/lib/drops/pick-category";
import type { SeasonalEventId } from "@/lib/events";
import type { DropCategory } from "@/types/drop";

export const FIXTURE_FACTS: Record<DropCategory, GeneratedDrop[]> = {
  science: [
    {
      title: "Um dia em Vênus dura mais que um ano",
      content:
        "Vênus gira tão devagar que leva cerca de 243 dias terrestres para completar uma volta em torno de si mesmo, mas só 225 dias para dar a volta no Sol. Ou seja: lá, o seu aniversário chegaria antes do fim do dia.",
    },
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

// Categoria determinística por dia, para o calendário local não mudar a cada reload.
export function fixtureCategoryFor(day: number): DropCategory {
  return ALL_CATEGORIES[(day * 3) % ALL_CATEGORIES.length];
}

export const EVENT_FIXTURE_FACTS: Record<SeasonalEventId, GeneratedDrop[]> = {
  christmas: [
    {
      title: "Jingle Bells foi escrita para o Dia de Ação de Graças",
      content:
        "Composta em 1857 por James Lord Pierpont com o título One Horse Open Sleigh, a música nem menciona o Natal. Ela era sobre corridas de trenó no outono, mas fez tanto sucesso no inverno que acabou adotada como hino natalino.",
    },
    {
      title: "Na Noruega, as vassouras somem na véspera de Natal",
      content:
        "Uma tradição centenária norueguesa manda esconder todas as vassouras da casa na noite de 24 de dezembro. Segundo o folclore local, bruxas e espíritos saem à procura de vassouras para voar durante a madrugada.",
    },
    {
      title: "A música de Natal que tocou no espaço em 1965",
      content:
        "Astronautas da missão Gemini 6A contrabandeavam uma gaita e sininhos a bordo e surpreenderam o controle da NASA tocando Jingle Bells em órbita — os primeiros instrumentos musicais tocados no espaço.",
    },
  ],
  "new-year": [
    {
      title: "Kiribati entra no Ano Novo 26 horas antes da Ilha Baker",
      content:
        "Por causa dos fusos horários extremos no Pacífico, o planeta leva mais de um dia inteiro para virar o ano. Enquanto Kiritimati já comemora 1º de janeiro, territórios vizinhos ainda estão no dia 30 de dezembro.",
    },
    {
      title: "A bola da Times Square caiu pela primeira vez em 1907",
      content:
        "Antes de 1907, a virada em Nova York tinha fogos de artifício no topo do prédio do New York Times. Quando a prefeitura proibiu os fogos por segurança, o jornal criou uma esfera de ferro e madeira com 100 lâmpadas.",
    },
    {
      title: "O Ano Novo já foi comemorado em março",
      content:
        "No calendário romano antigo, o ano começava em março, junto com a primavera. Só em 153 a.C. janeiro passou a abrir o ano, batizado em homenagem a Jano, o deus de duas faces que olha para o passado e para o futuro.",
    },
  ],
};

// Fixtures liberadas em dev; em build de produção só com opt-in explícito (build local/CI sem chaves).
// Nunca configurar DROPQI_USE_FIXTURES na Vercel.
export function fixturesAllowed(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.DROPQI_USE_FIXTURES === "1";
}

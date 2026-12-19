export type DropCategory = "science" | "history" | "nature" | "pop" | "tech";

export interface DailyDrop {
  id: string; // Formato DD-MM-YYYY
  categoryId: DropCategory;
  categoryName: string; // Nome legível para o Badge
  themeColor: string; // Cor em HEX correspondente à categoria ou ao evento sazonal
  title: string;
  content: string; // A curiosidade em si (max 300 caracteres)
  // Presente apenas quando o drop pertence a um evento sazonal (retrocompatível com drops antigos).
  eventId?: string;
}

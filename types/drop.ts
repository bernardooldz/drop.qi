export type DropCategory = "science" | "history" | "nature" | "pop" | "tech";

export interface DailyDrop {
  id: string; // Formato DD-MM-YYYY
  categoryId: DropCategory;
  categoryName: string; // Nome legível para o Badge
  themeColor: string; // Cor em HEX correspondente à categoria
  title: string;
  content: string; // A curiosidade em si (max 300 caracteres)
}

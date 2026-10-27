# Drop.QI - AI Prompt & Data Structure

## Estrutura do Banco de Dados (Upstash Redis)
O objeto JSON que a IA vai gerar e que será salvo no Redis (e servido ao front-end) deve seguir estritamente esta tipagem TypeScript:

```typescript
type DropCategory = 'science' | 'history' | 'nature' | 'pop' | 'tech';

interface DailyDrop {
  id: string; // Formato DD-MM-YYYY
  categoryId: DropCategory;
  categoryName: string; // Nome legível para o Badge
  themeColor: string; // Cor em HEX correspondente à categoria
  title: string;
  content: string; // A curiosidade em si (max 300 caracteres)
}
// app/page.js (Exemplo para Next.js App Router)

import SearchTalent from "./components/SearchTalent";

export default function Page() {
  return (
    // Opcional: Container para centralizar a tela no corpo da página
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <SearchTalent />
    </main>
  );
}

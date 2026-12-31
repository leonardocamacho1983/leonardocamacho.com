const pt = {
  description: "Artigos, notas e pesquisas de Leonardo Camacho sobre inteligência artificial, estratégia e como pessoas e organizações tomam decisões.",
  filters: "Filtrar por formato", search: "Buscar", clear: "Limpar busca", reset: "Limpar filtros",
  saved: "Salvos", save: "Salvar", remove: "Remover dos salvos", one: "texto", many: "textos",
  read: "Ler artigo", empty: "Nenhum texto encontrado.",
  noSaved: "Use o marcador ao lado de um texto para guardá-lo neste navegador.",
  back: "Voltar ao topo",
};
const en = {
  description: "Essays, notes and research by Leonardo Camacho on AI, strategy and how people and organizations make decisions.",
  filters: "Filter by format", search: "Search", clear: "Clear search", reset: "Clear filters",
  saved: "Saved", save: "Save", remove: "Remove from saved", one: "piece", many: "pieces",
  read: "Read essay", empty: "No matches found.",
  noSaved: "Use the bookmark next to a piece to save it in this browser.",
  back: "Back to top",
};
const fr = {
  description: "Articles, notes et recherches de Leonardo Camacho sur l’IA, la stratégie et la prise de décision individuelle et collective.",
  filters: "Filtrer par format", search: "Rechercher", clear: "Effacer", reset: "Réinitialiser les filtres",
  saved: "Favoris", save: "Ajouter aux favoris", remove: "Retirer des favoris", one: "texte", many: "textes",
  read: "Lire l’article", empty: "Aucun résultat.",
  noSaved: "Utilisez le marque-page à côté d’un texte pour le retrouver dans ce navigateur.",
  back: "Haut de page",
};
export const archiveCopy = {
  "pt-br": pt,
  "pt-pt": { ...pt, description: "Artigos, notas e investigação de Leonardo Camacho sobre inteligência artificial, estratégia e a forma como as pessoas e as organizações tomam decisões.", search: "Pesquisar", clear: "Limpar pesquisa", saved: "Guardados", save: "Guardar",
    remove: "Remover dos guardados", noSaved: "Use o marcador ao lado de um texto para o guardar neste navegador." },
  "en-us": en, "en-gb": { ...en, description: en.description.replace("organizations", "organisations") },
  "fr-fr": fr,
};

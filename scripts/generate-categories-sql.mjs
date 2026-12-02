// Erzeugt die INSERT-Anweisungen für die Tabelle "categories" aus src/data/categories.js.
// Ausführen:  npm run db:categories   -> Ausgabe in den Supabase SQL Editor kopieren.
import { CATEGORIES } from "../src/data/categories.js";

const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const rows = [];
CATEGORIES.forEach((top, i) => {
  rows.push(
    `(${q(top.slug)}, ${q(top.name)}, null, ${q(top.icon)}, ${(i + 1) * 100})`,
  );
  (top.children || []).forEach((c, j) =>
    rows.push(
      `(${q(c.slug)}, ${q(c.name)}, ${q(top.slug)}, null, ${(i + 1) * 100 + j + 1})`,
    ),
  );
});
console.log(
  `insert into public.categories (slug, name, parent_slug, icon, sort_order) values\n${rows.join(",\n")}\non conflict (slug) do update set name = excluded.name, parent_slug = excluded.parent_slug, icon = excluded.icon, sort_order = excluded.sort_order;`,
);

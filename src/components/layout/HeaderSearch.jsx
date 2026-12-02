import { useEffect, useState } from "react";
import { useRouter } from "../../router";
import { CATEGORIES } from "../../data/categories";
import CityDatalist from "../common/CityDatalist";
import Icon from "../common/Icon";

export default function HeaderSearch() {
  const { query, path, navigate } = useRouter();
  const onSearchPage = path === "/s";
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");

  // Felder mit der Adresszeile synchron halten (nur auf der Suchseite)
  useEffect(() => {
    setQ(onSearchPage ? query.get("q") || "" : "");
    setCategory(onSearchPage ? query.get("kategorie") || "" : "");
    setCity(onSearchPage ? query.get("ort") || "" : "");
  }, [onSearchPage, query]);

  const submit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (category) p.set("kategorie", category);
    if (city.trim()) p.set("ort", city.trim());
    navigate(`/s${p.toString() ? `?${p}` : ""}`);
  };

  return (
    <form className="hsearch" onSubmit={submit} role="search">
      <label className="hsearch__cell hsearch__q">
        <Icon name="search" size={18} />
        <span className="sr-only">Was suchst du?</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Was suchst du?"
        />
      </label>
      <label className="hsearch__cell hsearch__cat">
        <Icon name="grid" size={18} />
        <span className="sr-only">Kategorie</span>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Alle Kategorien</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <Icon name="down" size={16} className="hsearch__chev" />
      </label>
      <label className="hsearch__cell hsearch__city">
        <Icon name="pin" size={18} />
        <span className="sr-only">Ort oder PLZ</span>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          list="header-orte"
          placeholder="Ort / PLZ"
          autoComplete="off"
        />
      </label>
      <CityDatalist id="header-orte" />
      <button type="submit" className="hsearch__go">
        Finden
      </button>
    </form>
  );
}

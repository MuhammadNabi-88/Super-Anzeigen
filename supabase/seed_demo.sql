-- OPTIONAL: Demo-Anzeigen zum Ausprobieren. Erst NACH deiner ersten Registrierung ausführen.
-- Die Anzeigen gehören dem ersten registrierten Nutzer. Löschen: delete from public.listings where title like '[Demo]%';
insert into public.listings (user_id, category_slug, title, description, price, price_type, city, postal_code, attributes, shipping, is_top)
select p.id, v.cat, v.title, v.descr, v.price, v.ptype, v.city, v.plz, v.attrs::jsonb, v.ship, v.top
from (select id from public.profiles order by created_at limit 1) p,
(values
  ('autos',       '[Demo] VW Golf 7, 1.5 TSI, gepflegt', 'Erste Hand, Scheckheft, neue Reifen. Besichtigung jederzeit möglich.', 12500, 'negotiable', 'München', '80331', '{"marke":"VW","modell":"Golf 7","baujahr":2018,"kilometerstand":78000,"kraftstoff":"Benzin","getriebe":"Manuell","leistung_ps":130}', false, true),
  ('mietwohnungen','[Demo] Helle 2-Zimmer-Wohnung mit Balkon', 'Ruhige Lage, nahe S-Bahn. Einbauküche vorhanden.', 950, 'fixed', 'Stuttgart', '70173', '{"zimmer":2,"wohnflaeche":58,"nebenkosten":180,"kaution":1900}', false, false),
  ('moebel',      '[Demo] Vintage Sessel mit Holzgestell', 'Bequem, normale Gebrauchsspuren. Abholung in Bempflingen.', null, 'free', 'Bempflingen', '72658', '{"zustand":"Gut"}', true, false),
  ('minijobs',    '[Demo] Servicekraft (m/w/d) auf Minijob-Basis', 'Wir suchen Verstärkung für Wochenenden. Freundliches Team, faire Bezahlung.', null, 'none', 'Berlin', '10115', '{"job_typ":"Minijob","gehalt":"13,50 € pro Stunde","stunden":10,"schicht":"Wochenende"}', false, false),
  ('handy-telefon','[Demo] iPhone 13, 128 GB, wie neu', 'Mit Hülle und Originalverpackung. Akku 92 %.', 449, 'negotiable', 'Hamburg', '20095', '{"zustand":"Wie neu","marke":"Apple","farbe":"Blau"}', true, true)
) as v(cat, title, descr, price, ptype, city, plz, attrs, ship, top);

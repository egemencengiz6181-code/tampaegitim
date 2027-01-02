import { ukAdviser } from '../data/uk'

/** İngiltere program sayfalarında formun hemen üstündeki danışman satırı. Bilerek link ve profil sayfası yok. */
export function AdviserLine() {
  return <p className="adviser">Danışman: <strong>{ukAdviser.name}</strong> · {ukAdviser.years} yıllık deneyim</p>
}

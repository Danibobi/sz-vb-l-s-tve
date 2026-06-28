import { PolicyLayout } from "../components/policy-layout";

export const metadata = {
  title: "Süti tájékoztató | Szívből sütve",
  description: "A Szívből sütve weboldal helyi tárolási és süti beállításai.",
};

export default function CookiePolicyPage() {
  return (
    <PolicyLayout eyebrow="Jogi tájékoztató" title="Süti és helyi tárolási tájékoztató">
      <p>
        Ez a tájékoztató bemutatja, hogy a Szívből sütve weboldal milyen adatokat tárol a böngésződben, miért van rájuk szükség, és hogyan módosíthatod a döntésedet.
      </p>

      <h2>Jelenleg használt technológiák</h2>
      <p>
        Jelenleg nem használunk Google Analytics, Meta Pixel vagy más analitikai, illetve marketing követőkódot. Az alábbi két helyi tárolási bejegyzés kizárólag a hozzájárulási döntés működtetését és igazolását szolgálja.
      </p>
      <div className="policy-table-wrap">
        <table className="policy-table">
          <thead>
            <tr><th>Név</th><th>Cél</th><th>Típus</th><th>Időtartam</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><code>szivbol_consent_v1</code></td>
              <td>Megőrzi, hogy mely célokat engedélyezted, így nem kérdezzük meg minden látogatáskor újra.</td>
              <td>Szükséges helyi tárolás</td>
              <td>6 hónap, vagy a szabályzat verzióváltásáig</td>
            </tr>
            <tr>
              <td><code>szivbol_consent_subject_v1</code></td>
              <td>Véletlenszerű, személyes adatot nem tartalmazó böngészőazonosító. A szerver csak ennek titkos kulccsal képzett lenyomatát tárolja.</td>
              <td>Szükséges helyi tárolás</td>
              <td>Legfeljebb 3 év, vagy a böngészőadatok törléséig</td>
            </tr>
            <tr>
              <td><code>szivbol_consent_pending_v1</code></td>
              <td>Átmenetileg megőrzi a még el nem küldött hozzájárulási bizonylatot hálózati hiba esetén.</td>
              <td>Szükséges helyi tárolás</td>
              <td>Sikeres továbbításig</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Hozzájárulási kategóriák</h2>
      <h3>Szükséges</h3>
      <p>Az oldal és a hozzájárulási rendszer alapműködéséhez szükséges technológiák. Ezek nem kapcsolhatók ki.</p>
      <h3>Analitika</h3>
      <p>Az oldal használatának összesített mérésére szolgálna. Jelenleg nincs aktív analitikai szolgáltató.</p>
      <h3>Marketing</h3>
      <p>Hirdetések és kampányok eredményének mérésére szolgálna. Jelenleg nincs aktív marketing szolgáltató.</p>
      <h3>Funkcionális</h3>
      <p>Nem alapvető kényelmi funkciók megjegyzésére szolgálna. Jelenleg nincs ilyen aktív technológia.</p>

      <h2>A döntés módosítása</h2>
      <p>
        A láblécben található „Süti beállítások” gombbal bármikor ugyanolyan egyszerűen módosíthatod vagy visszavonhatod a hozzájárulásodat. A görgetés, az oldal használata vagy a tétlenség nem számít hozzájárulásnak.
      </p>
    </PolicyLayout>
  );
}


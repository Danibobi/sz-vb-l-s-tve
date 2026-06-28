import { PolicyLayout } from "../components/policy-layout";

export const metadata = {
  title: "Adatkezelési tájékoztató | Szívből sütve",
  description: "A Szívből sütve weboldal adatkezelési tájékoztatója.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout eyebrow="Jogi tájékoztató" title="Adatkezelési tájékoztató">
      <div className="legal-blocker" role="note">
        <strong>Indulás előtti kötelező teendő:</strong> az adatkezelő hivatalos nevét és címét ki kell tölteni, majd a tájékoztatót magyar adatvédelmi szakértővel ellenőriztetni kell.
      </div>

      <h2>Adatkezelő</h2>
      <p><strong>Hivatalos név:</strong> [INDULÁS ELŐTT KITÖLTENDŐ]</p>
      <p><strong>Székhely vagy levelezési cím:</strong> [INDULÁS ELŐTT KITÖLTENDŐ]</p>
      <p><strong>Adatvédelmi kapcsolattartó:</strong> <a className="font-semibold underline underline-offset-4" href="mailto:kecskes.aron@gmail.com">kecskes.aron@gmail.com</a></p>

      <h2>Milyen adatokat kezelünk?</h2>
      <ul>
        <li>A partneri űrlapon megadott pékségnév, kapcsolattartói név, email cím, város, becsült maradékmennyiség és opcionális üzenet.</li>
        <li>A hozzájárulási döntés időpontja, verziója, kategóriái és egy véletlenszerű böngészőtoken titkos kulccsal képzett lenyomata.</li>
        <li>A tárhelyszolgáltató által biztonsági célból kezelt technikai naplóadatok, például IP-cím, kérés időpontja és böngészőtechnikai adatok.</li>
      </ul>

      <h2>Cél, jogalap és megőrzés</h2>
      <div className="policy-table-wrap">
        <table className="policy-table">
          <thead><tr><th>Adatkezelés</th><th>Cél</th><th>GDPR jogalap</th><th>Megőrzés</th></tr></thead>
          <tbody>
            <tr><td>Partneri megkeresés</td><td>Kapcsolatfelvétel és a lehetséges együttműködés egyeztetése.</td><td>6. cikk (1) f), jogos érdek a megkeresés megválaszolására.</td><td>Sikertelen megkeresésnél az utolsó kapcsolatfelvételtől 12 hónap.</td></tr>
            <tr><td>Hozzájárulási bizonylat</td><td>A hozzájárulás megtörténtének és módosításának igazolása.</td><td>6. cikk (1) c), a 7. cikk (1) szerinti elszámoltathatóság teljesítése.</td><td>A hozzájárulás lejártától vagy visszavonásától 3 év.</td></tr>
            <tr><td>Nem szükséges technológiák</td><td>Csak a külön engedélyezett analitikai, marketing vagy funkcionális cél.</td><td>6. cikk (1) a), hozzájárulás.</td><td>Az adott szolgáltatás tájékoztatójában meghatározott ideig; jelenleg nincs aktív szolgáltató.</td></tr>
            <tr><td>Biztonsági naplók</td><td>Hibakeresés, támadások és visszaélések megelőzése.</td><td>6. cikk (1) f), a szolgáltatás biztonságához fűződő jogos érdek.</td><td>Legfeljebb 30 nap.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Címzettek és adattovábbítás</h2>
      <p>
        A weboldal tárhelyét a Vercel, a hozzájárulási adatbázist a Neon szolgáltatja adatfeldolgozóként. Indulás előtt adatfeldolgozói szerződést kell kötni velük, és ellenőrizni kell az alkalmazandó uniós adattovábbítási garanciákat, ideértve szükség esetén az általános szerződési feltételeket.
      </p>

      <h2>Az érintettek jogai</h2>
      <p>Kérheted a rád vonatkozó adatokhoz való hozzáférést, azok helyesbítését, törlését, kezelésük korlátozását és hordozhatóságát. Tiltakozhatsz a jogos érdeken alapuló adatkezelés ellen, a hozzájárulást pedig bármikor visszavonhatod.</p>
      <p>Kérelmedet a <a className="font-semibold underline underline-offset-4" href="mailto:kecskes.aron@gmail.com">kecskes.aron@gmail.com</a> címre küldheted. Jogosult vagy panaszt tenni a Nemzeti Adatvédelmi és Információszabadság Hatóságnál, valamint bírósághoz fordulni.</p>

      <h2>Automatizált döntéshozatal</h2>
      <p>Nem végzünk automatizált döntéshozatalt vagy profilalkotást.</p>
    </PolicyLayout>
  );
}


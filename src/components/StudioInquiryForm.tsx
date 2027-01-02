import styles from '@/app/studio/studio.module.css';
export default function StudioInquiryForm({ lead, status, preview, selectedService = '' }: { lead?: string; status: 'preview' | 'received' | null; preview: boolean; selectedService?: string }) {
  return (
          <form id="contact-form" action="/api/studio/leads" method="post" className={styles.form}>
            <input type="hidden" name="productCode" value="STUDIO_CORE" />
            {status === 'received' && lead === 'received' && <p role="status" className={styles.status}>Kiitos! Yhteydenottopyyntösi vastaanotto on vahvistettu. Tämä ei ole kalenterivaraus.</p>}
            {status === 'preview' && lead === 'preview' && <p role="status" className={styles.status}>Testitila: tietoja ei lähetetty eikä tallennettu OS:ään. Ei oikeaa yhteydenottopyyntöä.</p>}
            {lead === 'received' && status !== 'received' && <p role="status" className={styles.status}>Vastaanottoa ei voida vahvistaa tällä sivulla. Linkki ei ole todiste lähetyksestä.</p>}
            {preview && <p className={styles.status}>Eristetty Preview. Käytä vain keksittyjä testitietoja. Lomaketta ei toimiteta tuotantoon. Vastaanoton testitila säilyy enintään 10 minuuttia väliaikaisessa HttpOnly-evästeessä, ei lomakkeen sisältöä.</p>}
            {lead && !['received', 'preview'].includes(lead) && <p role="alert" className={styles.status}>Lähetys ei onnistunut. Tarkista tiedot tai yritä myöhemmin.</p>}
            <label htmlFor="studio-service">Mistä olet kiinnostunut? *</label>
            <select id="studio-service" name="service" required defaultValue={selectedService}><option value="" disabled>Valitse palvelu</option><option value="websites">Verkkosivustot</option><option value="social">Visuaalinen suunnittelu ja sisällöt</option><option value="seo">Verkkosivujen näkyvyys / SEO</option></select>
            <label htmlFor="studio-company">Yritys *</label>
            <input id="studio-company" name="company" required maxLength={120} autoComplete="organization"/>
            <label htmlFor="studio-name">Nimi *</label>
            <input id="studio-name" name="name" required maxLength={120} autoComplete="name"/>
            <label htmlFor="studio-email">Sähköposti *</label>
            <input id="studio-email" name="email" type="email" required maxLength={254} autoComplete="email"/>
            <label htmlFor="studio-profile">Verkkosivu (valinnainen; SEO-arviossa pakollinen)</label>
            <input id="studio-profile" name="profile" maxLength={300} autoComplete="url"/>
            <label htmlFor="studio-message">Kerro projektistasi (valinnainen)</label>
            <textarea id="studio-message" name="message" rows={5} maxLength={1000}/>
            <div className={styles.trap} aria-hidden="true"><label htmlFor="studio-fax">Jätä tyhjäksi</label><input id="studio-fax" name="fax" tabIndex={-1} autoComplete="off"/></div>
            <p>Tähdellä merkityt kentät ovat pakollisia. Käsittelemme tiedot yhteydenottopyyntösi hoitamiseksi. <a href="/tietosuoja">Tietosuoja</a>.</p>
            <button type="submit" className={styles.cta}>Lähetä yhteydenottopyyntö</button>
          </form>
  );
}

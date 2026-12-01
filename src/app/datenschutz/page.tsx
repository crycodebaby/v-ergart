// src/app/datenschutz/page.tsx
import { ContentPage } from "@/components/ContentPage";
import { CookieSettingsButton } from "@/components/CookieBanner";
import Link from "next/link";
import { generateSEOMetadata } from "@/lib/seo-utils";
import { PARTNER_LINK_REL, SITE_LINKS } from "@/lib/site-links";

export const metadata = generateSEOMetadata({
  title: "Datenschutzerklärung | Alexander Ergart",
  description: "Datenschutzerklärung von Alexander Ergart Hausmeister- & Fensterservice. Informationen zur Datenverarbeitung gemäß DSGVO und Verarbeitung auf Vercel.",
  path: "/datenschutz",
});

export default function DatenschutzPage() {
  return (
    <ContentPage title="Datenschutzerklärung">
      <section>
        <h2>1. Datenschutz auf einen Blick</h2>

        <h3>Einleitung</h3>
        <p>
          Der Schutz Ihrer persönlichen Daten ist uns ein zentrales Anliegen. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
        </p>
        <p>
          Wir informieren Sie hiermit transparent darüber, welche Daten wir erheben, wie wir sie nutzen und welche Rechte Sie haben. Die Verarbeitung erfolgt auf Basis der Datenschutz-Grundverordnung (DSGVO), des Bundesdatenschutzgesetzes (BDSG) und des Telekommunikation-Digitale-Dienste-Datenschutz-Gesetzes (TDDDG).
        </p>

        <h3>Verantwortlicher</h3>
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der DSGVO ist:
        </p>
        <p>
          <strong>Alexander Ergart</strong><br />
          Further Straße 89B<br />
          41462 Neuss<br />
          Deutschland
        </p>
        <p>
          Telefon: <a href="tel:+4917666825889">0176 668 25 889</a><br />
          E-Mail: <a href="mailto:info@ergart.de">info@ergart.de</a>
        </p>
      </section>

      <section>
        <h2>2. Hosting und technische Bereitstellung</h2>

        <h3>Hosting durch Vercel</h3>
        <p>
          Wir hosten unsere Website bei dem externen Dienstleister Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA (&bdquo;Vercel&ldquo;).
        </p>
        <p>
          Damit unsere Website sicher und schnell aufgerufen werden kann, werden personenbezogene Daten (z. B. IP-Adressen) auf den Servern von Vercel verarbeitet. Vercel verwendet Content Delivery Networks (CDNs), die Daten weltweit auf Servern zwischenspeichern, um Ladezeiten zu optimieren.
        </p>
        <p>
          <strong>Rechtsgrundlage:</strong> Die Nutzung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren, effizienten und schnellen Bereitstellung des Online-Angebots).
        </p>
        <p>
          <strong>US-Datentransfer:</strong> Soweit Daten in die USA übertragen werden, stützen wir uns auf die Standardvertragsklauseln (Standard Contractual Clauses, kurz SCCs) der EU-Kommission, die ein angemessenes Datenschutzniveau gewährleisten. Weitere Details finden Sie in der{" "}
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            Datenschutzerklärung von Vercel
          </a>.
        </p>
        <p>
          <strong>Auftragsverarbeitung:</strong> Wir haben einen Vertrag über die Auftragsverarbeitung (AVV) mit Vercel geschlossen, um sicherzustellen, dass Ihre Daten nur nach unseren Weisungen und unter Einhaltung der DSGVO verarbeitet werden.
        </p>

        <h3>Server-Logfiles</h3>
        <p>
          Bei jedem Besuch unserer Website hält unser Server automatisch einige technische Angaben zu Ihrem Zugriff fest. Diese Protokolle enthalten:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Ihre IP-Adresse, also die Nummer, unter der Ihr Gerät im Internet erreichbar ist (soweit möglich gekürzt)</li>
          <li>Datum und Uhrzeit Ihres Besuchs</li>
          <li>Welchen Browser Sie verwenden und in welcher Version</li>
          <li>Welches Betriebssystem auf Ihrem Gerät läuft</li>
          <li>Die Website, von der aus Sie zu uns gekommen sind</li>
          <li>Den Namen, unter dem Ihr Internetzugang im Netz erscheint</li>
        </ul>
        <p>
          Wir führen diese Angaben nicht mit anderen Daten zusammen und nutzen sie nicht, um herauszufinden, wer Sie sind. Sie dienen allein dazu, die Website sicher zu betreiben und Fehler zu finden. Rechtsgrundlage ist unser berechtigtes Interesse daran (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
      </section>

      <section>
        <h2>3. Datenerfassung durch Eingaben</h2>

        <h3 id="kontaktformular" className="scroll-mt-24">Kontaktformular und E-Mail-Kontakt</h3>
        <p>
          Wenn Sie uns per Kontaktformular Anfragen zukommen lassen oder uns per E-Mail schreiben, werden Ihre Angaben aus dem Anfrageformular (z. B. Name, E-Mail-Adresse, Telefonnummer, Nachrichtentext) inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
        </p>
        <p>
          <strong>Rechtsgrundlage:</strong> Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p>
          <strong>Speicherdauer:</strong> Wir bewahren Anfragen so lange auf, wie es für die Bearbeitung, mögliche Rückfragen oder gesetzliche Aufbewahrungspflichten erforderlich ist.
        </p>

        <h3>Formularversand mit Formspark</h3>
        <p>
          Für Annahme, Spamfilterung, Speicherung und E-Mail-Benachrichtigungen zu unseren Websiteformularen setzen wir Formspark als Auftragsverarbeiter ein. Anbieter ist Trampoline Software SRL, Rue de Marsannay-la-Côte 16, 5032 Mazy, Belgien. Unser Server übermittelt Ihre Formularangaben, das Absendedatum, eine Referenz und die Herkunft des Formulars an Formspark. Bei Fensteranfragen gehören je nach Ihrer Eingabe auch Angaben zum Vorhaben, zur Objektart, zur Fensteranzahl, zur Postleitzahl und zum gewünschten Zeitraum dazu.
        </p>
        <p>
          Wenn Sie in die optionale Erfolgsmessung einwilligen, können wir Fensteranfragen zusätzlich mit Kampagneninformationen wie UTM-Parametern und Anzeigen-Klickkennungen verknüpfen und diese zusammen mit der Anfrage übermitteln. Das dient der Auswertung unserer Werbung und beruht auf Art. 6 Abs. 1 lit. a DSGVO. Die Zustimmung zu reCAPTCHA gilt für die Sicherheitsprüfung des Formulars.
          {" "}<CookieSettingsButton />
        </p>
        <p>
          <strong>Speicherung und Übermittlung:</strong> Formspark speichert Formulareinträge laut Anbieter in Irland und Deutschland bis zu unserer Löschung. Gelöschte Einträge können dort noch 30 Tage wiederhergestellt werden. Für einzelne Dienste setzt Formspark auch Unterauftragnehmer außerhalb des Europäischen Wirtschaftsraums ein. Einzelheiten zu Speicherfristen, Empfängern und Übermittlungsgarantien stehen im{" "}
          <a href="https://formspark.io/legal/dpa/" target="_blank" rel="noopener noreferrer">Auftragsverarbeitungsvertrag</a>
          {" "}und in der{" "}
          <a href="https://formspark.io/legal/subprocessors/" target="_blank" rel="noopener noreferrer">Liste der Unterauftragnehmer von Formspark</a>.
        </p>
        <p>
          Für interne E-Mail-Benachrichtigungen über neue Anfragen können wir Brevo als Versanddienst einsetzen. Dazu übermitteln wir Brevo unsere Empfängeradresse, die Art und Referenz Ihrer Anfrage sowie Ihre angegebenen Kontaktdaten, Angaben zum Anliegen oder Vorhaben und Ihre Nachricht. Ihre E-Mail-Adresse wird, sofern angegeben, als Antwortadresse verwendet, damit wir Ihre Anfrage direkt aus unserem Postfach beantworten können. Weitere Informationen zur Auftragsverarbeitung finden Sie bei{" "}
          <a href="https://help.brevo.com/hc/en-us/articles/15403782599570-Where-can-I-find-the-Data-Processing-Agreement-DPA" target="_blank" rel="noopener noreferrer">Brevo</a>.
        </p>

        <h3 id="recaptcha" className="scroll-mt-24">Spam-Schutz durch Google reCAPTCHA</h3>
        <p>
          Wir verwenden Google reCAPTCHA v3 zur Erkennung automatisierter Formularanfragen. Das Skript wird erst geladen, wenn Sie die Spam-Prüfung im Formular erlauben und auf den Absende-Button klicken. Google Cloud verarbeitet dabei technische Informationen wie die IP-Adresse, Browser- und Geräteinformationen sowie Signale zur Nutzung der Seite. Der Dienst kann dafür das Cookie <code>_GRECAPTCHA</code> verwenden. Unser Server prüft das erzeugte Sicherheitstoken bei Google und verwendet die Antwort, um zu entscheiden, ob die Anfrage zugestellt werden kann. Die Inhalte Ihrer Formularfelder werden bei dieser Prüfung von uns nicht an Google gesendet.
        </p>
        <p>
          <strong>Rechtsgrundlage:</strong> Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und, soweit auf Ihrem Gerät Informationen gespeichert oder ausgelesen werden, § 25 Abs. 1 TDDDG. Die Einwilligung im Formular gilt für die jeweilige Anfrage. Sie können sie vor dem Absenden durch Abwählen der Checkbox oder später mit Wirkung für die Zukunft per E-Mail widerrufen. Ohne reCAPTCHA erreichen Sie uns unter <a href="mailto:info@ergart.de">info@ergart.de</a> oder unter <a href="tel:+4917666825889">0176 668 25 889</a>.
        </p>
        <p>
          Google Cloud verarbeitet diese Daten als Auftragsverarbeiter. Eine Verarbeitung außerhalb des Europäischen Wirtschaftsraums kann stattfinden. Informationen zur Verarbeitung durch Google und zu den Garantien für internationale Übermittlungen finden Sie im{" "}
          <a href="https://cloud.google.com/terms/data-processing-addendum" target="_blank" rel="noopener noreferrer">Cloud Data Processing Addendum</a>.
        </p>
      </section>

      <section>
        <h2>4. Webanalyse und Statistik (Plausible)</h2>
        <p>
          Wir verwenden auf dieser Website <strong>Plausible Analytics</strong>, einen datenschutzfreundlichen Webanalysedienst der Plausible Insights OÜ, Västriku tn 2, 50403, Tartu, Estland.
        </p>

        <h3>Warum Plausible?</h3>
        <p>
          Plausible ermöglicht uns, die Nutzung unserer Website zu verstehen und zu optimieren, ohne Ihre Privatsphäre zu verletzen.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Keine Cookies:</strong> Plausible setzt keine Cookies auf Ihrem Endgerät.</li>
          <li><strong>Keine personenbezogenen Daten:</strong> Es werden keine persönlichen Daten (wie IP-Adressen) dauerhaft gespeichert.</li>
          <li><strong>EU-Hosting:</strong> Alle Daten werden auf Servern in Deutschland/der EU verarbeitet.</li>
        </ul>

        <h3>Was wird erfasst?</h3>
        <p>
          Plausible erfasst nur zusammengefasste Zahlen, nie einzelne Personen. Dazu gehören:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Seitenaufrufe und Verweildauer</li>
          <li>Ungefährer Standort (Land/Region) basierend auf der anonymisierten IP</li>
          <li>Gerätetyp (Desktop/Mobil), Browser und Betriebssystem</li>
          <li>Über welche Website oder Werbemaßnahme Sie zu uns gefunden haben</li>
        </ul>

        <h3>Klicks und Werbeaktionen</h3>
        <p>
          Zusätzlich zählen wir, welche Bereiche der Website genutzt werden, um zu sehen, ob unsere Werbung wirkt. Auch das geschieht anonym. Gezählt wird:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Klicks auf Kontakt-Buttons (Telefon, E-Mail, Formular)</li>
          <li>Nutzung von Formularen (Start und Absenden)</li>
          <li>Besuche, die über einen QR-Code oder einen Flyer zu uns führen &ndash; dafür trägt die aufgerufene Adresse eine Kennzeichnung wie &bdquo;Flyer&ldquo;</li>
        </ul>
        <p>
          Diese Daten helfen uns zu erkennen, ob unsere Offline-Werbung (z. B. Flyer) funktioniert, ohne dass wir Sie persönlich identifizieren können.
        </p>

        <p>
          <strong>Rechtsgrundlage:</strong> Die Nutzung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der statistischen Analyse des Nutzerverhaltens zur Optimierung des Webangebots und der Werbung). Da das Tracking vollständig anonym und ohne Cookies erfolgt, ist keine Einwilligung (Consent-Banner) erforderlich.
        </p>
        <p>
          Weitere Informationen finden Sie in der{" "}
          <a href="https://plausible.io/privacy" target="_blank" rel="noopener noreferrer">
            Datenschutzerklärung von Plausible
          </a>.
        </p>
      </section>

      <section>
        <h2>5. Externe Tools und Inhalte</h2>

        <h3>Terminbuchung über Google Kalender</h3>
        <p>
          Auf unserer Website bieten wir die Möglichkeit, Online-Termine über Google Kalender (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) zu vereinbaren.
        </p>
        <p>
          Der eingebettete Kalender auf der Kontaktseite wird erst geladen, wenn Sie „Freie Termine ansehen“ wählen.
          Dann stellt Ihr Browser eine Verbindung zu Google her und übermittelt dabei unter anderem Ihre IP-Adresse.
        </p>
        <p>
          Wenn Sie einen Termin buchen, werden die eingegebenen Daten (Name, E-Mail, Terminwunsch) an Google übertragen.
        </p>
        <p>
          <strong>Rechtsgrundlage:</strong> Die Verarbeitung erfolgt zur Durchführung vorvertraglicher Maßnahmen oder zur Vertragserfüllung gemäß Art. 6 Abs. 1 lit. b DSGVO.
        </p>
        <p>
          <strong>Datentransfer:</strong> Weitere Details finden Sie unter{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            https://policies.google.com/privacy
          </a>.
        </p>

        <h3>Trustpilot</h3>
        <p>
          Auf unserer Website binden wir ein Widget des Bewertungsdienstes Trustpilot ein, um Besuchern die Möglichkeit zu geben, unser Unternehmen auf Trustpilot zu bewerten. Anbieter ist Trustpilot A/S, Pilestræde 58, 5. Stock, DK-1112 Kopenhagen, Dänemark.
        </p>
        <p>
          Beim Laden des Widgets kann eine Verbindung zu Servern von Trustpilot hergestellt werden, wobei insbesondere technische Daten wie die IP-Adresse und Browserinformationen verarbeitet werden können. Das Widget wird erst nach Ihrer Einwilligung geladen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO sowie, soweit eine Speicherung oder ein Zugriff auf Informationen auf Ihrem Endgerät erfolgt, § 25 Abs. 1 TDDDG. Die Einwilligung kann jederzeit über die Cookie-Einstellungen widerrufen werden.
        </p>
        <p>
          Weitere Informationen zur Datenverarbeitung finden Sie in der{" "}
          <a href="https://legal.trustpilot.com/for-reviewers/end-user-privacy-terms" target="_blank" rel="noopener noreferrer">
            Datenschutzerklärung von Trustpilot
          </a>.
        </p>

        <h3>Externe Links (Partner &amp; Social Media)</h3>
        <p>
          Unsere Website enthält Verlinkungen zu externen Webseiten Dritter. Hierzu gehören:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Partner, Lieferanten und Kooperationen:</strong> HÖNING ({" "}
            <a href="https://www.hoening.de" target="_blank" rel={PARTNER_LINK_REL}>
              www.hoening.de
            </a>, {" "}
            <a href="https://haustuerkonfigurator.hoening.de" target="_blank" rel={PARTNER_LINK_REL}>
              haustuerkonfigurator.hoening.de
            </a>), GERMAN WINDOWS ({" "}
            <a href="https://www.germanwindows.de" target="_blank" rel={PARTNER_LINK_REL}>
              www.germanwindows.de
            </a>), WÜRTH ({" "}
            <a href="https://www.wuerth.de" target="_blank" rel={PARTNER_LINK_REL}>
              www.wuerth.de
            </a>), Kilbinger Fachhandel &amp; Service ({" "}
            <a href="https://www.kilbinger.de" target="_blank" rel={PARTNER_LINK_REL}>
              www.kilbinger.de
            </a>), Smairys Netz-Manufaktur ({" "}
            <a href="https://smairys.de" target="_blank" rel={PARTNER_LINK_REL}>
              smairys.de
            </a>), Ergart Immobilienverwaltung ({" "}
            <a href={SITE_LINKS.external.immobilienverwaltung} target="_blank" rel={PARTNER_LINK_REL}>
              ergart-immobilienverwaltung.de
            </a>), Verkehrswacht Rhein-Kreis Neuss e. V. ({" "}
            <a href="https://vrkn.de" target="_blank" rel={PARTNER_LINK_REL}>
              vrkn.de
            </a>) sowie unser Eintrag im CYLEX Branchenbuch
          </li>
          <li>
            <strong>Social Media:</strong> unsere Profile auf Facebook und TikTok
          </li>
        </ul>
        <p>
          Dies sind einfache Links, keine eingebetteten Plugins. Erst wenn Sie auf den Link klicken, werden Sie zum jeweiligen Anbieter weitergeleitet. Ab diesem Zeitpunkt unterliegt die Datenverarbeitung den Datenschutzerklärungen des Ziel-Anbieters. Wir haben keinen Einfluss auf die dortige Verarbeitung.
        </p>

        <h4>Wenn Sie auf einen Partner-Link klicken</h4>
        <p>
          Klicken Sie auf einen Link zu einer der oben genannten Partner-, Lieferanten- oder Kooperationsseiten, erfährt der Partner, dass Sie von unserer Website gekommen sind. Weitergegeben wird dabei nur die Adresse unserer Website, also <strong>alexander-ergart.de</strong>. Welche einzelne Seite Sie sich bei uns vorher angesehen haben, erfährt der Partner nicht.
        </p>
        <p>
          Zusätzlich enthalten diese Links eine kurze Angabe dazu, an welcher Stelle unserer Website Sie den Link angeklickt haben &ndash; zum Beispiel in der Fußzeile oder auf der Seite &bdquo;Über uns&ldquo;. Diese Angabe ist für alle Besucherinnen und Besucher gleich. Sie enthält nichts, woran Sie persönlich erkannt oder auf anderen Websites wiedererkannt werden könnten.
        </p>
        <p>
          Der Grund dafür ist einfach: Unsere Partner sollen sehen können, dass wir ihnen Besucherinnen und Besucher vermitteln. Rechtsgrundlage ist unser berechtigtes Interesse an einer nachvollziehbaren Zusammenarbeit mit unseren Partnern (Art. 6 Abs. 1 lit. f DSGVO). Was der Partner mit dieser Angabe macht, liegt allein bei ihm und steht in seiner eigenen Datenschutzerklärung.
        </p>
        <p>
          Bei allen anderen Links &ndash; etwa zu unseren Profilen bei Facebook und TikTok, zu Kartendiensten, zur Terminbuchung, zu Bewertungsportalen oder zu WhatsApp &ndash; geben wir nicht weiter, dass Sie von unserer Website kommen.
        </p>
        <p>
          Möchten Sie das nicht, geben Sie die Adresse des Partners einfach direkt in Ihrem Browser ein, statt den Link anzuklicken. Dann wird nichts übermittelt.
        </p>

        <h3 id="whatsapp" className="scroll-mt-24">WhatsApp-Kontaktlink</h3>
        <p>
          Auf unserer Website können Sie uns über einen externen WhatsApp-Kontaktlink (wa.me) erreichen.
          Bei Nutzung des WhatsApp-Kontaktlinks werden Sie zu WhatsApp weitergeleitet. Dabei gelten die
          Datenschutzbestimmungen von WhatsApp/Meta.
        </p>
        <p>
          Weitere Informationen finden Sie unter{" "}
          <a href="https://www.whatsapp.com/legal/privacy-policy-eea" target="_blank" rel="noopener noreferrer">
            https://www.whatsapp.com/legal/privacy-policy-eea
          </a>.
        </p>
      </section>

      <section>
        <h2>6. Sicherheit</h2>

        <h3>SSL-/TLS-Verschlüsselung</h3>
        <p>
          Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von &bdquo;http://&ldquo; auf &bdquo;https://&ldquo; wechselt und an dem Schloss-Symbol in Ihrer Browserzeile. Wenn die SSL- bzw. TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen werden.
        </p>
      </section>

      <section>
        <h2>7. Ihre Rechte als Betroffener</h2>
        <p>
          Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Auskunft</strong> über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung (Art. 15 DSGVO).
          </li>
          <li>
            <strong>Berichtigung</strong> unrichtiger oder Vervollständigung Ihrer bei uns gespeicherten Daten (Art. 16 DSGVO).
          </li>
          <li>
            <strong>Löschung</strong> Ihrer gespeicherten Daten, sofern nicht gesetzliche Aufbewahrungspflichten entgegenstehen (Art. 17 DSGVO).
          </li>
          <li>
            <strong>Einschränkung der Datenverarbeitung</strong> unter bestimmten Voraussetzungen (Art. 18 DSGVO).
          </li>
          <li>
            <strong>Datenübertragbarkeit</strong> (Herausgabe Ihrer Daten in einem gängigen, maschinenlesbaren Format) (Art. 20 DSGVO).
          </li>
          <li>
            <strong>Widerspruch</strong> gegen die Verarbeitung Ihrer Daten, sofern diese auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse) erfolgt (Art. 21 DSGVO).
          </li>
          <li>
            <strong>Beschwerde</strong> bei der zuständigen Aufsichtsbehörde (Art. 77 DSGVO).
          </li>
        </ul>
        <p className="mt-3">
          Zuständige Aufsichtsbehörde für unseren Sitz in Nordrhein-Westfalen ist die{" "}
          <a href="https://www.ldi.nrw.de/" target="_blank" rel="noopener noreferrer">
            Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen
          </a>{" "}
          (Postfach 20 04 44, 40102 Düsseldorf).
        </p>
      </section>

      <section>
        <h2>8. Aktualität und Änderung</h2>
        <p>
          Diese Datenschutzerklärung ist aktuell gültig und hat den Stand November 2026.
        </p>
        <p>
          Durch die Weiterentwicklung unserer Website und Angebote darüber oder aufgrund geänderter gesetzlicher beziehungsweise behördlicher Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu ändern.
        </p>
      </section>

      <p className="mt-8 text-sm text-muted-foreground">
        Weitere Informationen zu Haftung und Urheberrechten finden Sie im{" "}
        <Link href="/impressum">Impressum</Link>.
      </p>
    </ContentPage>
  );
}

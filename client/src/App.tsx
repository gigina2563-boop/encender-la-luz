import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, ChevronDown, FileText, Film, Menu, X } from "lucide-react";

type Source = { label: string; url: string };
type Chapter = { id: string; year: string; title: string; subtitle: string; tone: string };

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

type ArchiveImageProps = {
  webp: string;
  fallback: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  eager?: boolean;
};

function ArchiveImage({ webp, fallback, alt, width, height, sizes = "(max-width: 800px) 90vw, 50vw", eager = false }: ArchiveImageProps) {
  return (
    <picture>
      <source srcSet={webp} type="image/webp" />
      <img
        src={fallback}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

const sources: Source[] = [
  { label: "U.S. House of Representatives · Watergate", url: "https://history.house.gov/Oral-History/Events/Watergate/" },
  { label: "ICIJ · The Panama Papers", url: "https://www.icij.org/investigations/panama-papers/" },
  { label: "American Rhetoric · Barbara Jordan", url: "https://www.americanrhetoric.com/speeches/barbarajordanjudiciarystatement.htm" },
  { label: "The Buenos Aires Times · $LIBRA", url: "https://www.batimes.com.ar/news/argentina/milei-accused-of-scamming-supporters-as-he-pushes-crypto-token.phtml" },
  { label: "UNLaR · guía de producción Frost/Nixon", url: "https://docs.google.com/document/d/1czRziaAjIkI2pS1woBA000TaHaCXeAKlnaYbCA1Q3_Y/edit" },
  { label: "ICIJ · metodología de Panama Papers", url: "https://www.icij.org/investigations/panama-papers/" },
  { label: "U.S. National Archives · Watergate", url: "https://www.archives.gov/research/investigations/watergate" },
  { label: "The Museum of Portable Sound · 18 and ½ Minutes", url: "https://museumofportablesound.com/watergate/" },
];

const chapters: Chapter[] = [
  { id: "watergate", year: "1972—1977", title: "La luz entra por una cerradura", subtitle: "Watergate, Congreso y el silencio de una cinta", tone: "archive" },
  { id: "frost-nixon", year: "1977—2008", title: "Archivo contra mito", subtitle: "Lo que Hollywood contó y lo que el registro documenta", tone: "frost" },
  { id: "expedientes", year: "2015—2026", title: "Expedientes argentinos", subtitle: "Cuando el poder es investigado", tone: "dossiers" },
  { id: "nisman", year: "2015", title: "Una muerte que no clausura la pregunta", subtitle: "El expediente público y el sello que falta", tone: "breaking" },
  { id: "panama", year: "2016", title: "Millones de documentos, una red global", subtitle: "Cuando el archivo se vuelve base de datos", tone: "data" },
  { id: "cuadernos", year: "2018", title: "La letra como evidencia", subtitle: "Cuadernos, recorridos y el tiempo judicial", tone: "court" },
  { id: "libra", year: "2025", title: "La cuenta personal", subtitle: "Inmunidad, redes y una interrupción sin editar", tone: "dark" },
  { id: "coyuntura", year: "2025—2026", title: "Del papel al streaming", subtitle: "Filtraciones internas y disputa de encuadres", tone: "breaking" },
  { id: "ia", year: "2025—2026", title: "Inteligencia Artificial", subtitle: "Verificación y responsabilidad", tone: "dark" },
  { id: "teorias", year: "MARCO", title: "Marco teórico y lectura académica", subtitle: "Categorías para leer el archivo", tone: "theory" },
  { id: "sources-section", year: "APA", title: "Fuentes y referencias", subtitle: "Ocho enlaces navegables y nota de método", tone: "sources" },
];

const scopedEditorialStyles = `
  .wg-editorial {
    display: flex;
    flex-direction: column;
    gap: 2.75rem;
    margin: 2rem 0 2.5rem;
  }
  .wg-row {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: 2.25rem;
    align-items: center;
    padding-top: 1.75rem;
    border-top: 1px solid rgba(17, 17, 17, 0.16);
  }
  .wg-row:first-child {
    padding-top: 0;
    border-top: none;
  }
  .wg-row--reverse {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  }
  .wg-copy {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }
  .wg-copy p {
    margin: 0;
    line-height: 1.65;
  }
  .wg-media {
    min-width: 0;
    margin: 0;
  }
  .wg-media .archive-figure {
    margin: 0;
  }
  .wg-media img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: cover;
  }
  .wg-signature {
    margin: 0;
    padding-top: 1rem;
    border-top: 1px solid rgba(17, 17, 17, 0.16);
    font-size: 0.9rem;
    line-height: 1.5;
    opacity: 0.85;
  }
  .tc-stack {
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
    margin-top: 1.75rem;
  }
  .tc-block {
    padding-top: 1.75rem;
    border-top: 1px solid rgba(17, 17, 17, 0.2);
  }
  .tc-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem 1.5rem;
    margin-bottom: 1.25rem;
  }
  .tc-head h4 {
    margin: 0.35rem 0 0;
    font-size: clamp(1.35rem, 2.2vw, 1.75rem);
    line-height: 1.15;
    font-weight: 700;
  }
  .tc-gap-badge {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.15rem;
    padding: 0.65rem 0.95rem;
    border: 1.5px solid #8f1325;
    background: rgba(143, 19, 37, 0.05);
    line-height: 1.15;
    flex-shrink: 0;
  }
  .tc-gap-badge__code {
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-weight: 600;
    color: #8f1325;
  }
  .tc-gap-badge strong {
    font-size: 1.35rem;
    letter-spacing: 0.02em;
    font-weight: 800;
    white-space: nowrap;
  }
  .tc-gap-badge__sub {
    font-size: 0.68rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    opacity: 0.78;
  }
  .tc-body {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
    gap: 2rem;
    align-items: start;
  }
  .tc-copy {
    display: flex;
    flex-direction: column;
    gap: 0.95rem;
    min-width: 0;
  }
  .tc-copy p {
    margin: 0;
    line-height: 1.65;
  }
  .tc-media {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }
  .tc-media .archive-figure {
    margin: 0;
  }
  .tc-media img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
  }
  .tc-media__cartoon img {
    max-height: 440px;
    object-fit: contain;
    margin: 0 auto;
  }
  @media (max-width: 820px) {
    .wg-row,
    .wg-row--reverse,
    .tc-body {
      grid-template-columns: 1fr;
      gap: 1.25rem;
    }
    .wg-row--reverse .wg-copy {
      order: 1;
    }
    .wg-row--reverse .wg-media {
      order: 2;
    }
    .tc-head {
      align-items: flex-start;
    }
  }
`;

function TheoryCard({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <button className={`theory-card ${open ? "is-open" : ""}`} onClick={() => setOpen(!open)} aria-expanded={open}>
      <span className="theory-card__top"><span>MARCO TEÓRICO</span><ChevronDown size={17} /></span>
      <strong>{title}</strong>
      {open && <span className="theory-card__body">{children}</span>}
    </button>
  );
}

function ArchiveCaption({ children, source }: { children: React.ReactNode; source?: Source }) {
  return <figcaption><span className="caption-label">ARCHIVO REAL</span><span>{children}</span>{source && <a href={source.url} target="_blank" rel="noreferrer">Fuente <ArrowUpRight size={12} /></a>}</figcaption>;
}

function PowerEvidence({ power }: { power: string }) {
  if (power === "condenados") {
    return <div className="condemned-quartet"><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/haldeman-drive.webp")} fallback={assetUrl("archive/haldeman-drive.jpeg")} alt="H. R. Bob Haldeman, jefe de gabinete de Richard Nixon" width={280} height={360} sizes="(max-width: 800px) 42vw, 20vw" /><ArchiveCaption>H. R. “Bob” Haldeman · jefe de gabinete.</ArchiveCaption></figure><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/ehrlichman-drive.webp")} fallback={assetUrl("archive/ehrlichman-drive.jpg")} alt="John D. Ehrlichman, consejero de asuntos internos de Richard Nixon" width={2023} height={2964} sizes="(max-width: 800px) 42vw, 20vw" /><ArchiveCaption>John D. Ehrlichman · consejero de asuntos internos.</ArchiveCaption></figure><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/dean-drive.webp")} fallback={assetUrl("archive/dean-drive.jpeg")} alt="John W. Dean III, consejero legal de la Casa Blanca" width={393} height={508} sizes="(max-width: 800px) 42vw, 20vw" /><ArchiveCaption>John W. Dean III · consejero legal de la Casa Blanca.</ArchiveCaption></figure><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/colson-drive.webp")} fallback={assetUrl("archive/colson-drive.jpeg")} alt="Charles Colson, asesor especial del presidente" width={640} height={480} sizes="(max-width: 800px) 42vw, 20vw" /><ArchiveCaption>Charles Colson · asesor especial del presidente.</ArchiveCaption></figure></div>;
  }
  if (power === "ilesos") {
    return <div className="power-evidence__pair"><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/npg-npg_78_tc646nixon-000001.webp")} fallback={assetUrl("archive/npg-npg_78_tc646nixon-000001.jpg")} alt="Escudo con Nixon y otros implicados protegidos" width={606} height={800} sizes="(max-width: 800px) 42vw, 20vw" /><ArchiveCaption>Escudo de los protegidos: Henry Kissinger.</ArchiveCaption></figure><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/woods-drive.webp")} fallback={assetUrl("archive/woods-drive.jpeg")} alt="Rose Mary Woods junto a Richard Nixon en el Salón Oval" width={3000} height={2250} sizes="(max-width: 800px) 42vw, 20vw" /><ArchiveCaption>Rose Mary Woods junto a Nixon en el Salón Oval.</ArchiveCaption></figure></div>;
  }
  return <figure className="power-evidence__figure power-evidence__figure--ruptura"><ArchiveImage webp={assetUrl("archive/watergate-ruptura.webp")} fallback={assetUrl("archive/watergate-ruptura.jpg")} alt="Goldwater, Scott y Rhodes durante la ruptura republicana de Watergate" width={1200} height={800} sizes="(max-width: 800px) 90vw, 42vw" /><ArchiveCaption>Ruptura republicana: Goldwater · Scott · Rhodes.</ArchiveCaption></figure>;
}

function App() {
  const [active, setActive] = useState("watergate");
  const [menu, setMenu] = useState(false);
  const [fiction, setFiction] = useState(false);
  const [power, setPower] = useState("condenados");
  const [compare, setCompare] = useState("nixon");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: "-25% 0px -65% 0px" });
    chapters.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const activeChapter = useMemo(() => chapters.find((chapter) => chapter.id === active) ?? chapters[0], [active]);

  return (
    <div className="documentary-shell">
      <style>{scopedEditorialStyles}</style>
      <header className="doc-header">
        <a href="#top" className="wordmark" onClick={() => setMenu(false)}><span className="wordmark__mark">◉</span> ENCENDER LA LUZ</a>
        <div className="header-status"><span className="status-dot" /> DOCUMENTAL INTERACTIVO <span className="header-divider" /> {activeChapter.year}</div>
        <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Abrir navegación">{menu ? <X /> : <Menu />}</button>
        <nav className={menu ? "chapter-nav is-open" : "chapter-nav"}>
          {chapters.map((chapter, index) => <a key={chapter.id} className={active === chapter.id ? "active" : ""} href={`#${chapter.id}`} onClick={() => setMenu(false)}><span>0{index + 1}</span>{chapter.year}</a>)}
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__meta"><span>ENSAYO AUDIOVISUAL · ARGENTINA / EE. UU.</span><span>07:25 · LECTURA VERTICAL</span></div>
          <div className="hero__content">
            <div className="hero__kicker">DOSSIER / 01—05</div>
            <h1 id="hero-title">Encender<br /><em>la luz</em></h1>
            <p className="hero__dek">De Watergate a la Argentina. Un recorrido por el periodismo de investigación, las disputas de encuadre y los límites constitucionales del poder.</p>
            <nav className="hero__chapters" aria-label="Navegación documental"><a href="#watergate">WATERGATE</a><a href="#expedientes">ARGENTINA</a><a href="#cuadernos">JUSTICIA</a><a href="#frost-nixon">MEDIOS</a><a href="#ia">INTELIGENCIA ARTIFICIAL</a></nav>
            <a href="#watergate" className="scroll-cue"><ArrowDown size={16} /> COMENZAR EL RECORRIDO</a>
          </div>
          <figure className="hero__archive"><ArchiveImage webp={assetUrl("archive/watergate-break-in.webp")} fallback={assetUrl("archive/watergate-break-in.jpg")} alt="Complejo Watergate, fotografía documental de archivo" width={650} height={505} sizes="(max-width: 800px) 44vw, 32vw" /><figcaption><span>ARCHIVO 01</span><span>WATERGATE · 1972</span></figcaption></figure>
          <div className="hero__stamp">ARCHIVO<br /><strong>ABIERTO</strong></div>
          <div className="hero__edition"><span>DOSSIER 01—05</span><span>COLOQUIO UNLaR</span><span>FECHA DE PUBLICACIÓN · DICIEMBRE 2026</span></div>
          <div className="hero__foot"><span>Una historia sobre lo que se edita</span><span>y lo que permanece.</span></div>
        </section>

        <div className="reading-rail"><div className="rail-line" /><span>DESLIZÁ PARA INVESTIGAR</span><span className="rail-count">{String(chapters.findIndex((c) => c.id === active) + 1).padStart(2, "0")} / 11</span></div>

        <section id="watergate" className="chapter chapter--archive">
          <div className="chapter__intro"><div className="chapter-index">01 <span>/ WATERGATE</span></div><p className="chapter-year">17 JUN 1972 — 09 AGO 1974 — 1977</p><h2>¿Qué fue Watergate?</h2></div>

          <div className="wg-editorial">
            <div className="wg-row">
              <div className="wg-copy">
                <span className="eyebrow">CONTEXTO DEL EXPEDIENTE</span>
                <p>Watergate fue mucho más que el allanamiento del 17 de junio de 1972 en la sede del Partido Demócrata en Washington. Fue una operación de espionaje político y sabotaje financiada por el Comité para la Reelección del Presidente (CREEP) y, sobre todo, un encubrimiento sistemático desde la Casa Blanca para obstruir la justicia. Pero el allanamiento fue la consecuencia, no el origen: Watergate es el resultado de una forma de gobernar que se venía construyendo desde 1969.</p>
                <p><strong>Lo que pasó antes del allanamiento.</strong> Desde que asumió, Richard Nixon trató a la prensa y a los opositores como enemigos. Entre 1969 y 1971, el gobierno pinchó ilegalmente los teléfonos de 13 funcionarios y 4 periodistas para detectar filtraciones. En junio de 1971, The New York Times y luego The Washington Post publicaron los Papeles del Pentágono, filtrados por Daniel Ellsberg, y la Corte Suprema falló a favor de los diarios. La respuesta de la Casa Blanca fue crear un equipo secreto, "los Plomeros", con E. Howard Hunt y G. Gordon Liddy, que en septiembre de 1971 entró ilegalmente al consultorio del psiquiatra de Ellsberg para buscar material con el que desacreditarlo. En agosto de 1971 circuló además una "lista de enemigos". Para 1972, el CREEP, dirigido por el ex fiscal general John Mitchell, sumó espionaje, "trucos sucios" contra los demócratas y una recaudación millonaria. Cuando los cinco hombres fueron detenidos en el edificio Watergate (entre ellos James McCord, jefe de seguridad del CREEP), ya existía dentro del poder una estructura dispuesta a violar la ley, y nadie había pagado por ello.</p>
              </div>
              <div className="wg-media">
                <figure className="archive-figure">
                  <ArchiveImage webp={assetUrl("archive/watergate-plomeros.webp")} fallback={assetUrl("archive/watergate-plomeros.jpg")} alt="Los plomeros de Watergate reunidos frente a un edificio" width={976} height={549} sizes="(max-width: 800px) 90vw, 44vw" />
                  <ArchiveCaption>Los “plomeros”: la operación clandestina que rodeó la trama.</ArchiveCaption>
                </figure>
              </div>
            </div>

            <div className="wg-row wg-row--reverse">
              <div className="wg-media">
                <figure className="archive-figure">
                  <ArchiveImage webp={assetUrl("archive/allanamiento-water-drive.webp")} fallback={assetUrl("archive/allanamiento-water-drive.jpg")} alt="Puerta y cerradura documentadas durante el allanamiento de Watergate" width={890} height={696} sizes="(max-width: 800px) 90vw, 44vw" />
                  <ArchiveCaption>Interior de la sede del Comité Nacional Demócrata tras el allanamiento del 17 de junio de 1972.</ArchiveCaption>
                </figure>
              </div>
              <div className="wg-copy">
                <p><strong>El dinero.</strong> Detrás del operativo salió a la luz una vasta red de financiamiento electoral ilegal sostenida por grandes corporaciones que buscaban favores regulatorios o temían represalias del Ejecutivo: veinte empresas se declararon culpables de realizar aportes ilícitos, abarcando sectores clave como petroleras (Gulf Oil, Ashland Oil, Phillips Petroleum, CONOCO), aerolíneas y transporte (American Airlines, Braniff Airways, American Shipbuilding), gigantes industriales y de telecomunicaciones (3M, Goodyear, Lockheed, ITT) y cooperativas del sector lácteo y alimentario (Associated Milk Producers y Carnation), muchas veces triangulando dinero en efectivo mediante cuentas en el exterior. En el caso de los productores lácteos, se investigó si sus aportes estaban vinculados a decisiones del gobierno sobre el precio de sostén de la leche.</p>
                <p><strong>El encubrimiento y la reelección.</strong> Tras las detenciones, la Casa Blanca minimizó el hecho como un "robo de tercera categoría", pagó dinero para comprar el silencio de los detenidos y usó a la CIA y al FBI para frenar la investigación. Con el caso ya publicado por el Post, Nixon fue reelegido en noviembre de 1972 con alrededor del 60,7 % de los votos y ganó en 49 estados. Esto explica por qué el escándalo estalló con tanta fuerza después: un presidente en el máximo de su poder, convencido de ser invulnerable, sostuvo una mentira durante dos años.</p>
              </div>
            </div>

            <div className="wg-row">
              <div className="wg-copy">
                <p><strong>Cómo se destapó.</strong> La persistencia del periodismo de investigación (los reporteros Bob Woodward y Carl Bernstein, con el editor Ben Bradlee y el respaldo de la dueña del diario, Katharine Graham, pese a las presiones) instaló las preguntas en la agenda pública. Pero el periodismo no actuó solo: el juez John Sirica presionó a los acusados hasta que McCord escribió una carta admitiendo que hubo presiones para callar, y las audiencias televisadas del Senado en 1973 volvieron el caso un hecho compartido por todo el país. En julio de 1973 se supo que Nixon grababa sus conversaciones. Tras la "Masacre del sábado por la noche" de octubre de 1973, la sociedad y el Congreso reaccionaron con fuerza, y el FBI, el Congreso y la Corte Suprema exigieron las grabaciones presidenciales en un fallo unánime (8 a 0, el 24 de julio de 1974).</p>
                <p><strong>La prueba definitiva.</strong> El resultado fue la llamada "pistola humeante" (smoking gun): la grabación del 23 de junio de 1972, apenas seis días después del allanamiento, donde se escucha a Richard Nixon y a su jefe de gabinete, H. R. Haldeman, acordando pedirle a la CIA que frenara la investigación del FBI. Esa cinta probó de manera irrefutable el delito de obstrucción a la justicia, destruyó la coartada presidencial y precipitó la renuncia de Nixon el 9 de agosto de 1974, demostrando que ningún presidente está por encima de la ley.</p>
                <p><strong>Las consecuencias.</strong> Se acusó a unas 69 personas y unas 48 fueron condenadas, entre ellas el propio John Mitchell, Haldeman, Ehrlichman y Colson. La cifra varía según el criterio de conteo. El 8 de septiembre de 1974, el presidente Gerald Ford indultó a Nixon, que nunca fue juzgado. El escándalo produjo reformas sobre financiamiento de campañas, registros presidenciales y fiscales independientes, y dejó una caída profunda de la confianza en el gobierno.</p>
              </div>
              <div className="wg-media">
                <figure className="archive-figure">
                  <ArchiveImage webp={assetUrl("archive/watergate-condenados.webp")} fallback={assetUrl("archive/watergate-condenados.jpg")} alt="Portada de periódico con los condenados de Watergate: Mitchell, Haldeman y Ehrlichman" width={590} height={465} sizes="(max-width: 800px) 90vw, 44vw" />
                  <ArchiveCaption>Los condenados: Mitchell, Haldeman y Ehrlichman, en la portada del archivo.</ArchiveCaption>
                </figure>
              </div>
            </div>

            <p className="wg-signature">Trabajo realizado por Iris del Carmen Rodríguez Ventura · Alumna de la Licenciatura en Ciencia Política · Taller de Prácticas de Periodismo Político · Universidad Nacional de La Rioja.</p>
          </div>

          <aside className="willis-feature" aria-labelledby="willis-title"><div className="willis-feature__copy"><span className="eyebrow">MENCIÓN ESPECIAL · ARCHIVO DE SEGURIDAD</span><h3 id="willis-title">El registro de Frank Wills</h3><p>Antes de que el escándalo tuviera un nombre público, Frank Wills detectó cinta en una cerradura, avisó a la policía y dejó constancia de la ronda que llevó al hallazgo de cinco hombres dentro de la sede del Comité Nacional Demócrata. Su trabajo no fue una nota al pie: fue el primer gesto de verificación de aquella noche.</p><p className="willis-feature__note">Frank Wills, guardia de seguridad de Watergate. El expediente reúne su retrato, el reporte policial, el registro manuscrito y las imágenes del allanamiento.</p></div><div className="willis-feature__images"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/frank-wills-drive.webp")} fallback={assetUrl("archive/frank-wills-drive.jpeg")} alt="Frank Wills, guardia de seguridad del complejo Watergate" width={599} height={512} sizes="(max-width: 800px) 90vw, 28vw" /><figcaption><span className="caption-label">FRANK WILLS</span><span>El guardia que detectó la cinta en la puerta y llamó a la policía.</span></figcaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/reporte-policial-drive.webp")} fallback={assetUrl("archive/reporte-policial-drive.jpeg")} alt="Reporte policial del allanamiento en la sede del Comité Nacional Demócrata" width={663} height={831} sizes="(max-width: 800px) 90vw, 28vw" /><figcaption><span className="caption-label">REPORTE POLICIAL</span><span>El informe consigna el aviso de Wills y el hallazgo de los arrestados.</span></figcaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/allanamiento-drive.webp")} fallback={assetUrl("archive/allanamiento-drive.jpeg")} alt="Equipos de vigilancia y herramientas incautados durante el allanamiento de Watergate" width={590} height={583} sizes="(max-width: 800px) 90vw, 28vw" /><figcaption><span className="caption-label">ALLANAMIENTO</span><span>Cámaras, micrófonos, herramientas y otros elementos recuperados durante la operación.</span></figcaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/willis-registro-watergate.webp")} fallback={assetUrl("archive/willis-registro-watergate.webp")} alt="Página manuscrita del registro de seguridad de Watergate con una anotación atribuida a Willis" width={685} height={866} sizes="(max-width: 800px) 90vw, 28vw" /><figcaption><span className="caption-label">REGISTRO DE SEGURIDAD</span><span>Bitácora manuscrita · página 49 · anotación “OFF WILLIS”.</span></figcaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/willis-registro-seguridad.webp")} fallback={assetUrl("archive/willis-registro-seguridad.webp")} alt="Página manuscrita del registro de seguridad de Watergate con rondas y controles del edificio" width={685} height={859} sizes="(max-width: 800px) 90vw, 28vw" /><figcaption><span className="caption-label">REGISTRO DE SEGURIDAD</span><span>Bitácora manuscrita · página 50 · rondas y controles del edificio.</span></figcaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/decomiso-drive.webp")} fallback={assetUrl("archive/decomiso-drive.jpg")} alt="Mesa con dinero, guantes, herramientas y materiales decomisados en Watergate" width={1600} height={1573} sizes="(max-width: 800px) 90vw, 28vw" /><figcaption><span className="caption-label">ELEMENTOS INCAUTADOS</span><span>Dinero, guantes, herramientas y materiales asociados al allanamiento.</span></figcaption></figure></div></aside>
          <div className="martha-feature"><div className="martha-feature__intro"><span className="eyebrow">DESPUÉS DEL ALLANAMIENTO · JUNIO DE 1972</span><h3>¿Quién fue Martha Mitchell?</h3><p>Martha Mitchell fue la esposa de John Mitchell, fiscal general de Richard Nixon y luego director del Comité para la Reelección del Presidente (CREEP). Conocida como “la Boca del Sur”, hablaba con periodistas y no ocultaba sus opiniones sobre la política de la Casa Blanca.</p><p>Después del allanamiento del 17 de junio de 1972, reconoció que James McCord —uno de los detenidos— estaba ligado al entorno de su marido y comenzó a advertir que el operativo no era un robo aislado. Sus llamados y denuncias fueron desacreditados por el poder y por parte de la prensa, precisamente cuando intentaba hacer visible la conexión entre la campaña y los intrusos.</p><p><strong>El efecto Martha Mitchell.</strong> Su experiencia dio origen al término psicológico conocido como el <strong>efecto Martha Mitchell</strong>, utilizado para describir los casos en los que un profesional de la salud o el entorno diagnostica erróneamente como delirios o paranoia las afirmaciones de una persona que, en realidad, resultan ser ciertas.</p><p>En su caso, las advertencias sobre el encubrimiento de Watergate fueron desestimadas durante años. El concepto funciona como una advertencia periodística y clínica: antes de desacreditar a quien denuncia una trama improbable, hay que verificar los hechos, las fuentes y el contexto.</p><p><strong>Representaciones.</strong> Su historia fue retratada en la serie <em>Gaslit</em> (interpretada por Julia Roberts) y en el documental de Netflix <em>El efecto Martha Mitchell</em>.</p><div className="martha-feature__sources"><a href="https://en.wikipedia.org/wiki/Martha_Mitchell" target="_blank" rel="noreferrer">Wikipedia · Martha Mitchell <ArrowUpRight size={12} /></a><a href="https://wemoral.com/whistleblower/martha-mitchell-watergate-whistleblower" target="_blank" rel="noreferrer">WeMoral · Martha Mitchell como whistleblower <ArrowUpRight size={12} /></a></div></div><div className="martha-feature__gallery"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/martha-mitchell.webp")} fallback={assetUrl("archive/martha-mitchell.jpg")} alt="Martha Mitchell en una fotografía de archivo" width={393} height={508} sizes="(max-width: 800px) 30vw, 90vw" /><ArchiveCaption>Martha Mitchell, una de las primeras voces en denunciar el espionaje contra los demócratas.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/martha-mitchell-new.webp")} fallback={assetUrl("archive/martha-mitchell-new.jpeg")} alt="Martha Mitchell sentada durante una entrevista" width={739} height={415} sizes="(max-width: 800px) 30vw, 90vw" /><ArchiveCaption>Una imagen aportada desde Google Drive: Martha Mitchell frente a la prensa y al archivo público.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/martha-mitchell-family.webp")} fallback={assetUrl("archive/martha-mitchell-family.jpg")} alt="Martha Mitchell junto a John Mitchell y su familia" width={2560} height={1440} sizes="(max-width: 800px) 30vw, 90vw" /><ArchiveCaption>Martha Mitchell junto a John Mitchell y su familia: la dimensión privada de una figura pública.</ArchiveCaption></figure></div></div>
          <div className="watergate-narratives"><article className="narrative-page"><div className="narrative-page__copy"><span className="eyebrow">01 · LOS CINCO INTRUSOS</span><h3>Una operación dentro del Comité Nacional Demócrata</h3><p>Bernard Barker, Virgilio González, Eugenio Martínez, Frank Sturgis y James McCord fueron detenidos el 17 de junio de 1972 cuando intentaban reparar equipos de vigilancia. La escena documentada por la policía y el material incautado permiten leer el episodio como una operación organizada, no como un robo aislado.</p><p>McCord era además responsable de seguridad del Comité para la Reelección del Presidente. El expediente conecta a los cinco hombres con una cadena política que la primera versión oficial intentó reducir a un delito menor.</p></div><div className="narrative-page__media"><figure className="archive-figure narrative-page__lead"><ArchiveImage webp={assetUrl("archive/detenidos-drive.webp")} fallback={assetUrl("archive/detenidos-drive.jpg")} alt="Cinco hombres detenidos y escoltados por un pasillo tras el allanamiento de Watergate" width={526} height={526} sizes="(max-width: 800px) 90vw, 55vw" /><ArchiveCaption>Los cinco detenidos son conducidos por un pasillo después del allanamiento.</ArchiveCaption></figure><div className="narrative-page__secondary"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/reporte-policial-drive.webp")} fallback={assetUrl("archive/reporte-policial-drive.jpeg")} alt="Formulario del reporte policial del allanamiento de Watergate" width={663} height={831} sizes="(max-width: 800px) 42vw, 22vw" /><ArchiveCaption>El reporte policial registra el delito, el lugar y los nombres asociados al caso.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/allanamiento-water-drive.webp")} fallback={assetUrl("archive/allanamiento-water-drive.jpg")} alt="Puerta y cerradura documentadas durante el allanamiento de Watergate" width={890} height={696} sizes="(max-width: 800px) 42vw, 22vw" /><ArchiveCaption>Interior de la sede del Comité Nacional Demócrata tras el allanamiento del 17 de junio de 1972.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/decomiso-detail-drive.webp")} fallback={assetUrl("archive/decomiso-drive.jpeg")} alt="Equipos de vigilancia y herramientas reunidos como evidencia del allanamiento" width={543} height={565} sizes="(max-width: 800px) 42vw, 22vw" /><ArchiveCaption>Equipos, cámaras, micrófonos y herramientas reunidos como evidencia.</ArchiveCaption></figure></div></div></article><article className="narrative-page narrative-page--red"><div className="narrative-page__copy"><span className="eyebrow">02 · LOS COORDINADORES</span><h3>Hunt y Liddy: del espionaje a la operación clandestina</h3><p>E. Howard Hunt y G. Gordon Liddy planificaron y coordinaron el allanamiento desde el entorno del Comité para la Reelección del Presidente. Sus trayectorias muestran cómo una estructura de campaña incorporó técnicas de inteligencia, vigilancia y encubrimiento.</p><p>El juicio de 1973 desplazó el relato desde la escena policial hacia la cadena de mando: fondos clandestinos, órdenes operativas y lealtades que buscaban evitar que el rastro llegara a la Casa Blanca.</p></div><div className="narrative-page__media"><div className="narrative-page__portrait-pair"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/howard-hunt-drive.webp")} fallback={assetUrl("archive/howard-hunt-drive.jpg")} alt="E. Howard Hunt declarando ante un micrófono" width={379} height={248} sizes="(max-width: 800px) 42vw, 28vw" /><ArchiveCaption>Howard Hunt, coordinador y enlace de la operación clandestina.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/gordon-liddy-drive.webp")} fallback={assetUrl("archive/gordon-liddy-drive.jpeg")} alt="G. Gordon Liddy rodeado de periodistas" width={386} height={518} sizes="(max-width: 800px) 42vw, 28vw" /><ArchiveCaption>Gordon Liddy, figura central de la planificación operativa.</ArchiveCaption></figure></div><figure className="archive-figure narrative-page__wide"><ArchiveImage webp={assetUrl("archive/decomiso-drive.webp")} fallback={assetUrl("archive/decomiso-drive.jpg")} alt="Elementos incautados en la operación de Watergate" width={1600} height={1573} sizes="(max-width: 800px) 90vw, 55vw" /><ArchiveCaption>El decomiso vuelve visible la dimensión técnica de la operación: cámaras, dinero, guantes y herramientas.</ArchiveCaption></figure></div></article><article className="narrative-page"><div className="narrative-page__copy"><span className="eyebrow">03 · THE WASHINGTON POST</span><h3>La democracia muere en la oscuridad</h3><p>Bob Woodward y Carl Bernstein sostuvieron la investigación con fuentes, documentos y corroboraciones. W. Mark Felt —“Garganta Profunda”— confirmó información y aportó contexto desde el FBI, pero no reemplazó el trabajo de verificación de los periodistas.</p><p>Katharine Graham y Ben Bradlee asumieron la responsabilidad editorial de publicar frente a la presión de la Casa Blanca. Howard Simons, director de redacción, completó junto a ellos la estructura que sostuvo la investigación.</p><p className="narrative-page__team">Katharine Graham · editora y propietaria<br />Carl Bernstein · periodista<br />Bob Woodward · periodista<br />Howard Simons · director de redacción<br />Ben Bradlee · editor ejecutivo</p></div><div className="narrative-page__media"><figure className="archive-figure narrative-page__lead"><ArchiveImage webp={assetUrl("archive/graham-woodward-bernstein-drive.webp")} fallback={assetUrl("archive/graham-woodward-bernstein-drive.jpeg")} alt="Katharine Graham, Bob Woodward, Carl Bernstein y editores reunidos en la redacción" width={638} height={480} sizes="(max-width: 800px) 90vw, 55vw" /><ArchiveCaption>Graham, Woodward, Bernstein y editores: la investigación como trabajo colectivo.</ArchiveCaption></figure><div className="narrative-page__secondary"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/ben-bradlee-drive.webp")} fallback={assetUrl("archive/ben-bradlee-drive.webp")} alt="Katharine Graham y Ben Bradlee caminando durante la etapa posterior a Watergate" width={640} height={360} sizes="(max-width: 800px) 42vw, 22vw" /><ArchiveCaption>Ben Bradlee y Katharine Graham: dirección editorial y respaldo institucional.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/mark-felt-drive.webp")} fallback={assetUrl("archive/mark-felt-drive.jpeg")} alt="W. Mark Felt, fuente conocida como Garganta Profunda" width={1160} height={629} sizes="(max-width: 800px) 42vw, 22vw" /><ArchiveCaption>Mark Felt, la fuente que confirmó información desde el FBI.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/washington-post-nixon-resigns.webp")} fallback={assetUrl("archive/washington-post-nixon-resigns.jpg")} alt="Tapa de The Washington Post del 9 de agosto de 1974 con el titular Nixon Resigns" width={1264} height={684} sizes="(max-width: 800px) 42vw, 22vw" /><ArchiveCaption source={{ label: "Historical Society of the D.C. Circuit", url: "https://dcchs.org/the-resignation-of-a-president/" }}>Tapa de The Washington Post del 9 de agosto de 1974: «Nixon Resigns».</ArchiveCaption></figure></div></div></article></div>

          <section className="tapes-feature" aria-labelledby="tapes-title">
            <div className="tapes-feature__heading"><div><span className="eyebrow">04 · LAS CINTAS DE WATERGATE</span><h3 id="tapes-title">El archivo que derribó a un presidente</h3></div><p className="tapes-feature__dek">La evidencia material de Watergate: una máquina activada por voz, un vacío imposible de reconstruir y una conversación que dejó al encubrimiento sin salida.</p></div>
            <div className="tc-stack">
              <article className="tc-block">
                <header className="tc-head">
                  <div>
                    <span className="eyebrow">BLOQUE 1 · EL SISTEMA DE GRABACIÓN SECRETO</span>
                    <h4>El sistema de grabación secreto</h4>
                  </div>
                </header>
                <div className="tc-body">
                  <div className="tc-copy">
                    <p>En febrero de 1971, Richard Nixon ordenó instalar en secreto un sistema de grabación activado por voz en el Despacho Oval, la Oficina Ejecutiva y Camp David, además de intervenir sus teléfonos. Su objetivo era registrar las conversaciones para sus futuras memorias, y solo un círculo mínimo sabía que existía. El secreto se rompió en julio de 1973, cuando el exasistente presidencial Alexander Butterfield reveló la existencia de las cintas ante el Comité del Senado que investigaba el caso Watergate. Desde ese momento, el archivo pensado para proteger el legado de Nixon se convirtió en la prueba clave contra él.</p>
                    <p className="tape-card__note">El sistema se activaba cuando el presidente estaba presente: micrófonos ocultos y grabadores de carrete registraban automáticamente las conversaciones, sin que Nixon tuviera que pulsar un botón.</p>
                  </div>
                  <div className="tc-media">
                    <figure className="archive-figure">
                      <ArchiveImage webp={assetUrl("archive/nixon-cintas-exact.webp")} fallback={assetUrl("archive/nixon-cintas-drive.jpeg")} alt="Richard Nixon junto a carpetas y cintas de las grabaciones de la Casa Blanca" width={681} height={450} sizes="(max-width: 800px) 90vw, 38vw" />
                      <ArchiveCaption>Richard Nixon y el archivo material de las cintas de la Casa Blanca.</ArchiveCaption>
                    </figure>
                  </div>
                </div>
              </article>

              <article className="tc-block">
                <header className="tc-head">
                  <div>
                    <span className="eyebrow">BLOQUE 2 · EL MISTERIO DE LOS 18 MINUTOS Y MEDIO</span>
                    <h4>El misterio de los 18 minutos y medio</h4>
                  </div>
                  <div className="tc-gap-badge">
                    <span className="tc-gap-badge__code">TAPE 342</span>
                    <strong>18½ MINUTOS</strong>
                    <span className="tc-gap-badge__sub">UN VACÍO EN EL ARCHIVO</span>
                  </div>
                </header>
                <div className="tc-body">
                  <div className="tc-copy">
                    <p>Cuando la Casa Blanca comenzó a entregar grabaciones, los investigadores detectaron un vacío sospechoso en la cinta del 20 de junio de 1972, apenas tres días después del allanamiento al Comité Nacional Demócrata. En medio de una reunión entre Nixon y su jefe de gabinete, H. R. Haldeman, 18 minutos y medio de diálogo habían sido reemplazados por un zumbido continuo. La secretaria personal del presidente, Rose Mary Woods, alegó haber apretado el botón de borrado por accidente mientras atendía el teléfono. Sin embargo, un peritaje técnico independiente demostró que esa explicación era imposible: el tramo había sido borrado de forma manual en al menos cinco maniobras distintas. Qué se dijo en esos minutos nunca llegó a saberse.</p>
                  </div>
                  <div className="tc-media">
                    <figure className="archive-figure tc-media__cartoon">
                      <ArchiveImage webp={assetUrl("archive/nixon-cinta-drive.webp")} fallback={assetUrl("archive/nixon-cinta-drive.jpg")} alt="Viñeta de Herblock sobre Richard Nixon atrapado por las cintas de la Casa Blanca" width={640} height={913} sizes="(max-width: 800px) 90vw, 38vw" />
                      <ArchiveCaption source={{ label: "The Museum of Portable Sound", url: "https://museumofportablesound.com/watergate/" }}>Viñeta satírica de Herblock (1974) sobre Richard Nixon atrapado por las cintas de la Casa Blanca.</ArchiveCaption>
                    </figure>
                    <figure className="archive-figure">
                      <ArchiveImage webp={assetUrl("archive/the-rosemary-stretch-ap.webp")} fallback={assetUrl("archive/the-rosemary-stretch_ap.jpg")} alt="Rose Mary Woods junto a la máquina de transcripción de la cinta 342" width={600} height={412} sizes="(max-width: 800px) 90vw, 38vw" />
                      <ArchiveCaption>Rose Mary Woods y la explicación del borrado de la cinta 342.</ArchiveCaption>
                    </figure>
                  </div>
                </div>
              </article>

              <article className="tc-block">
                <header className="tc-head">
                  <div>
                    <span className="eyebrow">BLOQUE 3 · ¿POR QUÉ SE LLAMÓ “LA PISTOLA HUMEANTE”?</span>
                    <h4>¿Por qué se llamó “la pistola humeante”?</h4>
                  </div>
                </header>
                <div className="tc-body">
                  <div className="tc-copy">
                    <p>En inglés, <em>smoking gun</em> es una expresión tomada de la literatura policial —popularizada por Arthur Conan Doyle en un relato de Sherlock Holmes— que designa una prueba irrefutable, tan concluyente como encontrar a alguien sosteniendo un arma que todavía humea. En Watergate, ese nombre se aplicó a la grabación del 23 de junio de 1972, entregada después de que la Corte Suprema ordenara por unanimidad difundir las cintas en <em>Estados Unidos v. Nixon</em>. En ese audio se escucha a Nixon y a Haldeman acordando pedirle a la CIA que frene la investigación del FBI con el pretexto de la seguridad nacional. La grabación probaba la obstrucción de la justicia y demostraba que el presidente había participado del encubrimiento desde el comienzo: al perder el respaldo de su propio partido, Nixon quedó sin salida y renunció el 9 de agosto de 1974.</p>
                    <p className="tape-card__note">La “pistola humeante” no fue una metáfora abstracta: fue una conversación fechada, preservada en una cinta y contrastada con el resto del expediente.</p>
                  </div>
                  <div className="tc-media">
                    <figure className="archive-figure">
                      <ArchiveImage webp={assetUrl("archive/pistola-humeante-drive.webp")} fallback={assetUrl("archive/pistola-humeante-drive.jpg")} alt="Imagen simbólica de una pistola humeante asociada al concepto smoking gun en Watergate" width={600} height={400} sizes="(max-width: 800px) 90vw, 38vw" />
                      <figcaption>
                        <span className="caption-label">ILUSTRACIÓN · IMAGEN SIMBÓLICA</span>
                        <span>Imagen simbólica de la expresión «pistola humeante» (smoking gun), aplicada a la cinta del 23 de junio de 1972.</span>
                        <a href="https://museumofportablesound.com/watergate/" target="_blank" rel="noreferrer">Fuente <ArrowUpRight size={12} /></a>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <div className="documentary-embed" aria-label="Noticiero histórico de Watergate"><iframe title="Noticiero histórico de Watergate" src="https://player.vimeo.com/video/220656649?h=98aa72197e" width="640" height="360" frameBorder="0" referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" allowFullScreen /></div>
          <div className="video-feature"><div className="video-feature__header"><div><span className="eyebrow">MATERIAL ORIGINAL · CLIP APORTADO</span><h3>Discurso de Barbara Jordan, representante de Texas, durante las audiencias del proceso de impeachment contra Richard Nixon</h3></div><span className="reserved-tag">19,7 S · 640 × 360</span></div><video className="documentary-video" controls preload="metadata" playsInline poster={assetUrl("archive/barbara-jordan.webp")}><source src={assetUrl("archive/barbara-jordan-clip.mp4")} type="video/mp4" />Tu navegador no puede reproducir este video.</video><p className="media-note">Registro audiovisual de las audiencias del proceso de impeachment contra Richard Nixon.</p></div>
          <div className="barbara-history"><span className="eyebrow">BARBARA JORDAN · PAPEL INSTITUCIONAL</span><p>Barbara Jordan integró el Comité Judicial de la Cámara de Representantes durante el proceso de impeachment contra Richard Nixon. En el debate de los artículos de impeachment defendió que la Constitución debía aplicarse también al presidente y que el Congreso debía actuar sobre hechos, pruebas y límites institucionales. Su intervención convirtió el procedimiento en una defensa pública del Estado de derecho: no fue solo una voz del debate político, sino una representante que explicó por qué la obstrucción a la justicia y el abuso del poder presidencial exigían responsabilidad constitucional.</p></div>
          <div className="power-gallery"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/todoslosinvolugrados.webp")} fallback={assetUrl("archive/todoslosinvolugrados.jpeg")} alt="Cómic de época con los involucrados de Watergate" width={424} height={471} sizes="(max-width: 800px) 90vw, 40vw" /><ArchiveCaption>Cómic de la época · involucrados: Nixon · Haldeman · Ehrlichman · Mitchell · Hunt · Liddy · Kissinger · Rose Mary Woods.</ArchiveCaption></figure><figure className="archive-figure archive-figure--quartet"><div className="quartet-grid"><figure><ArchiveImage webp={assetUrl("archive/nixon-sudado-drive.webp")} fallback={assetUrl("archive/nixon-sudado-drive.jpg")} alt="Richard Nixon sudando durante la entrevista" width={262} height={174} sizes="(max-width: 800px) 44vw, 22vw" /><figcaption><span className="caption-label">ARCHIVO REAL</span><span>Nixon sudando: el cuerpo como evidencia televisiva.</span></figcaption></figure><figure><ArchiveImage webp={assetUrl("archive/nixon-cintas-exact.webp")} fallback={assetUrl("archive/nixon-cintas-drive.jpeg")} alt="Richard Nixon junto a las cintas de las grabaciones de la Casa Blanca" width={681} height={450} sizes="(max-width: 800px) 44vw, 22vw" /><figcaption><span className="caption-label">ARCHIVO REAL</span><span>Nixon y las cintas: el archivo material de la presidencia.</span></figcaption></figure><figure><ArchiveImage webp={assetUrl("archive/helicopter-drive.webp")} fallback={assetUrl("archive/helicopter-drive.png")} alt="Richard Nixon junto al helicóptero tras su renuncia" width={1200} height={1003} sizes="(max-width: 800px) 44vw, 22vw" /><figcaption><span className="caption-label">ARCHIVO REAL</span><span>La salida en helicóptero: el poder abandona la Casa Blanca.</span></figcaption></figure><figure className="quartet-grid__resignation"><ArchiveImage webp={assetUrl("archive/renuncia-drive.webp")} fallback={assetUrl("archive/renuncia-drive.jpg")} alt="Richard Nixon durante el anuncio de su renuncia presidencial" width={1200} height={991} sizes="(max-width: 800px) 44vw, 22vw" /><figcaption><span className="caption-label">DESENLACE INSTITUCIONAL</span><strong>9 DE AGOSTO DE 1974. LA RENUNCIA DE RICHARD NIXON.</strong></figcaption></figure></div></figure></div>
          <div className="power-section"><div><h3>Quién quedó adentro<br />cuando la luz se encendió.</h3><div className="power-tabs">{["condenados", "ilesos", "ruptura"].map((item) => <button className={power === item ? "active" : ""} onClick={() => setPower(item)} key={item}>{item}</button>)}</div></div><div className="power-detail"><p className="power-description">{power === "condenados" ? "Condenados a prisión por la trama y el encubrimiento." : power === "ilesos" ? "Los protegidos: el archivo también registra quién quedó fuera de las condenas." : "La ruptura republicana hizo posible el final de la presidencia."}</p><PowerEvidence power={power} /></div></div>
          <div className="condemned-context"><span className="eyebrow">BALANCE JUDICIAL Y CORPORATIVO</span><h3>Más allá del allanamiento: 48 condenados y 20 corporaciones</h3><p>Aparte de los cinco hombres arrestados dentro del edificio Watergate, otras 43 personas fueron condenadas por la Justicia federal (48 en total), junto con 20 corporaciones culpables de aportes ilegales de campaña. Las condenas abarcaron cuatro ámbitos: la cúpula de la Casa Blanca por encubrimiento, obstrucción a la justicia y perjurio; los operativos clandestinos de «Los Plomeros» por espionaje y allanamientos ilegales; los directivos del Comité de Reelección (CREEP) por financiamiento ilícito; y operadores de sabotaje político («trucos sucios»). Aunque las sentencias iniciales eran altas, el tiempo efectivo de prisión para los principales funcionarios promedió entre 1 año y 1 año y medio (19 meses para John Mitchell, 18 para Haldeman y Ehrlichman, 7 para Colson y 4 para Dean), mientras que los coordinadores del robo cumplieron las penas más largas: 4 años y medio G. Gordon Liddy y 33 meses E. Howard Hunt.</p></div><div className="corporate-strip" aria-label="Empresas mencionadas en el expediente de financiamiento ilegal"><figure><ArchiveImage webp={assetUrl("archive/corporacion-gulf.webp")} fallback={assetUrl("archive/corporacion-gulf.png")} alt="Logotipo histórico de Gulf Oil" width={331} height={302} sizes="(max-width: 800px) 42vw, 18vw" /><figcaption>Gulf Oil · petrolera</figcaption></figure><figure><ArchiveImage webp={assetUrl("archive/corporacion-3m.webp")} fallback={assetUrl("archive/corporacion-3m.png")} alt="Logotipo histórico de 3M" width={436} height={229} sizes="(max-width: 800px) 42vw, 18vw" /><figcaption>3M · industria</figcaption></figure><figure><ArchiveImage webp={assetUrl("archive/corporacion-goodyear.webp")} fallback={assetUrl("archive/corporacion-goodyear.png")} alt="Logotipo histórico de Goodyear" width={421} height={237} sizes="(max-width: 800px) 42vw, 18vw" /><figcaption>Goodyear · industria</figcaption></figure><figure><ArchiveImage webp={assetUrl("archive/corporacion-66-philips.webp")} fallback={assetUrl("archive/corporacion-66-philips.jpeg")} alt="Publicidad histórica de Philips 66" width={498} height={616} sizes="(max-width: 800px) 42vw, 18vw" /><figcaption>Phillips 66 · petróleo y transporte</figcaption></figure></div>
          <div className="fiction-compare"><div className="compare-heading"><div><span className="eyebrow">ARCHIVO REAL VS. FICCIÓN</span><h3>Frost / Nixon: dos maneras de contar la misma noche</h3></div><div className="segmented"><button className={!fiction ? "active" : ""} onClick={() => setFiction(false)}>ARCHIVO</button><button className={fiction ? "active" : ""} onClick={() => setFiction(true)}>PELÍCULA</button></div></div><div className="compare-panels"><div className={!fiction ? "compare-panel selected" : "compare-panel"}><FileText size={21} /><span className="compare-panel__tag">ARCHIVO REAL</span><p className="compare-quote">“Cuando lo hace el presidente, significa que no es ilegal”.</p><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/frost-nixon-real-interview.webp")} fallback={assetUrl("archive/frost-nixon-real-interview.jpg")} alt="Entrevista real entre David Frost y Richard Nixon" width={571} height={226} sizes="(max-width: 800px) 90vw, 42vw" /><ArchiveCaption>La entrevista real: Frost frente a Nixon.</ArchiveCaption></figure><strong>La verificación</strong><p>El archivo real reconstruye la entrevista, la evidencia y la pregunta que fijó el límite presidencial.</p></div><div className={fiction ? "compare-panel selected" : "compare-panel"}><Film size={21} /><span className="compare-panel__tag">PELÍCULA</span><strong>{fiction ? "La llamada dramática" : "La escena editada"}</strong><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/frost-nixon-film-still.webp")} fallback={assetUrl("archive/frost-nixon-film-still.jpg")} alt="Fotograma de la película Frost/Nixon con la entrevista dramatizada" width={2048} height={1364} sizes="(max-width: 800px) 90vw, 42vw" /><figcaption><span className="caption-label">FICCIÓN · PELÍCULA 2008</span><span>Fotograma de la película Frost/Nixon.</span></figcaption></figure><p>{fiction ? "La película condensa el golpe narrativo en una llamada dramática y convierte el duelo televisivo en arco cinematográfico." : "FICCIÓN: la puesta en escena interpreta el registro histórico; no lo reemplaza."}</p></div></div></div>
          <div className="theory-grid"><TheoryCard title="Agenda Setting">Los medios no deciden qué pensar, pero sí qué asunto entra en la conversación pública. The Washington Post sostuvo Watergate hasta convertirlo en agenda institucional.</TheoryCard><TheoryCard title="Framing / Counter-framing">“Robo menor” fue el encuadre oficial. La investigación y el Congreso lo enfrentaron con la evidencia de una trama de poder.</TheoryCard><TheoryCard title="Gatekeeping">El acceso, el secreto y la selección de fuentes definen qué llega a la audiencia. El hueco de la cinta vuelve visible ese filtro.</TheoryCard></div>
        </section>

        <section id="frost-nixon" className="chapter chapter--frost">
          <div className="chapter__intro"><div className="chapter-index">02 <span>/ ARCHIVO CONTRA MITO</span></div><p className="chapter-year">MAYO 1977 · RON HOWARD, 2008</p><h2>Frost/Nixon:<br /><em>lo que Hollywood contó</em></h2><p className="lead">La película condensa el conflicto para volverlo visible. El archivo histórico obliga a separar la dramatización, la preparación documental y aquello que sí quedó registrado en las entrevistas.</p></div>
          <div className="frost-facts"><div><span className="eyebrow">A · LA LLAMADA NOCTURNA</span><h3>Un recurso dramático no equivale a un hecho probado.</h3><p>La llamada de Nixon en estado de ebriedad funciona como motor cinematográfico. En esta edición se presenta como dramatización: no se la afirma como registro histórico sin una fuente primaria que la respalde.</p></div><div><span className="eyebrow">B · EL TRABAJO PREVIO</span><h3>Frost no llegó al estudio sin archivo.</h3><p>Su trayectoria televisiva anterior y el trabajo de James Reston Jr. y Bob Zelnick ayudan a leer las entrevistas como una preparación periodística, no solo como un duelo de personalidades.</p></div><div><span className="eyebrow">C · EL INTERROGATORIO</span><h3>El primer plano también encuadra.</h3><p>La televisión trasladó la disputa institucional al cuerpo, el silencio y la repregunta. La imagen no reemplaza el documento: vuelve visible la tensión entre una respuesta y su responsabilidad política.</p></div></div>
          <div className="compare-panels frost-compare"><div className="compare-panel selected"><span className="compare-panel__tag">REPRESENTACIÓN CINEMATOGRÁFICA</span><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/frost-nixon-film-still.webp")} fallback={assetUrl("archive/frost-nixon-film-still.jpg")} alt="Fotograma de la película Frost/Nixon" width={2048} height={1364} sizes="(max-width: 800px) 90vw, 42vw" /><figcaption><span className="caption-label">FICCIÓN · PELÍCULA 2008</span><span>Fotograma de ficción: una puesta en escena inspirada en el caso.</span></figcaption></figure><p>La película organiza el tiempo, dramatiza la llamada y concentra el conflicto en una escena de confesión.</p></div><div className="compare-panel selected"><span className="compare-panel__tag">REGISTRO HISTÓRICO DOCUMENTADO</span><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/frost-nixon-real-interview.webp")} fallback={assetUrl("archive/frost-nixon-real-interview.jpg")} alt="Fotografía real de la entrevista entre David Frost y Richard Nixon" width={571} height={226} sizes="(max-width: 800px) 90vw, 42vw" /><ArchiveCaption>Archivo real: Frost frente a Nixon durante las entrevistas.</ArchiveCaption></figure><p>El registro permite analizar la preparación, las preguntas, la negociación y la frase que quedó como síntesis pública del límite presidencial.</p></div></div>
        </section>

        <section id="expedientes" className="chapter chapter--dossiers">
          <div className="chapter__intro"><div className="chapter-index">03 <span>/ EXPEDIENTES ARGENTINOS</span></div><p className="chapter-year">2015—2026 · ESTADOS PROCESALES A LEER CON FUENTES</p><h2>Cuando el poder<br /><em>es investigado</em></h2><p className="lead">Una matriz de lectura distingue denuncia, documentación periodística, investigación judicial, juicio y resolución. Los sellos indican el estado que debe acompañarse con fecha y fuente.</p></div>
          <div className="dossier-grid"><article className="dossier-card"><span>EXPEDIENTE 01 · 2015</span><h3>Nisman</h3><strong>SIN SENTENCIA</strong><p>Causa investigada como homicidio; en 2026 fue procesada la exfiscal Fein por encubrimiento, sin autor material identificado.</p><small>Fuente: MPF / AP, 2026.</small></article><article className="dossier-card"><span>EXPEDIENTE 02 · 2016</span><h3>Panama Papers</h3><strong>SOBRESEÍDO</strong><p>11,5 millones de documentos filtrados por el ICIJ; causa local por Fleg Trading cerrada en 2017.</p><small>Fuente: ICIJ.</small></article><article className="dossier-card"><span>EXPEDIENTE 03 · 2018</span><h3>Cuadernos</h3><strong>EN JUICIO ORAL</strong><p>Anotaciones de Oscar Centeno verificadas y entregadas a la Justicia por Diego Cabot (La Nación); juicio oral en curso con 87 imputados.</p><small>Fuente: Chequeado, 2026.</small></article><article className="dossier-card"><span>EXPEDIENTE 04 · 2025</span><h3>$LIBRA</h3><strong>SOBRESEIMIENTO APELADO</strong><p>Promoción presidencial desde cuenta personal e interrupción televisiva; sobreseimiento de octubre de 2026 apelado por la PIA (causa CFP 772/2025).</p><small>Fuente: Clarín / Chequeado, dic. 2026.</small></article><article className="dossier-card"><span>EXPEDIENTE 05 · 2025—2026</span><h3>ANDIS y PAMI Santa Cruz</h3><strong>EN INVESTIGACIÓN · SIN SENTENCIA</strong><p>Filtración en streaming de audios atribuidos al extitular de la ANDIS (peritados por Chequeado) y muerte del jefe de Administración del PAMI Santa Cruz tras un allanamiento federal por presuntas coimas.</p><small>Fuente: Clarín / Infobae / Chequeado, 2025—2026.</small></article></div>
        </section>

        <section id="nisman" className="chapter chapter--breaking"><div className="chapter__intro"><div className="chapter-index">04 <span>/ ARGENTINA</span></div><p className="chapter-year">ENERO 2015</p><div className="process-stamp">SIN SENTENCIA</div><h2>Una muerte que<br /><em>no clausura la pregunta</em></h2><p className="lead">Alberto Nisman murió antes de presentar ante el Congreso la denuncia que había anunciado. La investigación cambió de encuadre muchas veces; el proceso, no terminó en una sentencia.</p></div><div className="breaking-grid"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/nisman.webp")} fallback={assetUrl("archive/nisman.jpg")} alt="Alberto Nisman en una conferencia de prensa" width={441} height={612} /><ArchiveCaption>Alberto Nisman, fotografía de archivo periodístico (AFP/Getty).</ArchiveCaption></figure><div className="case-note"><span className="eyebrow">EL DOCUMENTO COMO UMBRAL</span><p>La pregunta periodística no reemplaza la investigación judicial: la vuelve legible. Por eso el sello no dice “misterio resuelto”; dice <strong>SIN SENTENCIA</strong>.</p><div className="case-line"><span>2015</span><span>muerte</span></div><div className="case-line"><span>2025</span><span>debate abierto</span></div></div></div><div className="theory-grid"><TheoryCard title="Gatekeeping">El caso muestra cómo una denuncia puede entrar o quedar afuera de la agenda según quién controla el momento, el formato y la fuente.</TheoryCard><TheoryCard title="Framing">“Muerte”, “crimen” o “suicidio”: cada palabra organiza la lectura antes de que el expediente concluya.</TheoryCard></div></section>

        <section id="panama" className="chapter chapter--data"><div className="chapter__intro"><div className="chapter-index">05 <span>/ ARCHIVOS</span></div><p className="chapter-year">03 ABR 2016</p><div className="process-stamp">SOBRESEÍDO</div><h2>Millones de documentos,<br /><em>una red global</em></h2><p className="lead">El ICIJ describió una filtración de más de 11,5 millones de registros financieros y legales. El método: datos, colaboración transfronteriza y nombres que no son una sentencia.</p></div><figure className="archive-figure archive-figure--wide"><ArchiveImage webp={assetUrl("archive/panama-papers.webp")} fallback={assetUrl("archive/panama-papers.jpg")} alt="Portadas de la investigación Panama Papers" width={1200} height={630} sizes="(max-width: 800px) 90vw, 86vw" /><ArchiveCaption>Portadas de la cobertura internacional de Panama Papers.</ArchiveCaption></figure><div className="data-band"><div><strong>11.5M</strong><span>registros filtrados</span></div><div><strong>214K+</strong><span>entidades offshore</span></div><div><strong>200+</strong><span>países y territorios</span></div></div><p className="text-column">El sello procesal de este bloque opera como recordatorio de la distancia entre publicar una conexión, investigar un delito y llegar a una resolución. El archivo abre una puerta; no decide por sí solo qué hay detrás.</p><div className="theory-grid"><TheoryCard title="Agenda Setting">Una filtración global se vuelve asunto público porque una red de medios decide que el sistema offshore merece ser visto.</TheoryCard><TheoryCard title="Indivisibilidad de la investidura">La pregunta no es solo qué hizo una persona, sino cómo el cargo, la reputación y la responsabilidad pública se sostienen —o se separan— en la cobertura.</TheoryCard></div></section>

        <section id="cuadernos" className="chapter chapter--court"><div className="chapter__intro"><div className="chapter-index">06 <span>/ JUSTICIA</span></div><p className="chapter-year">AGOSTO 2018 — PRESENTE</p><div className="process-stamp">EN JUICIO ORAL</div><h2>La letra como<br /><em>evidencia</em></h2><p className="lead">Un chofer, ocho cuadernos y una década de anotaciones sobre recorridos y bolsos. El valor de la prueba no está solo en la imagen del cuaderno, sino en la pericia, la cadena de custodia y el debate oral.</p></div><div className="court-layout"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/cuadernos.webp")} fallback={assetUrl("archive/cuadernos.jpg")} alt="Cuadernos originales del caso de corrupción argentino" width={976} height={549} /><ArchiveCaption>Cuadernos y materiales de archivo, cobertura periodística.</ArchiveCaption></figure><div className="court-timeline"><div><span>01</span><strong>ANOTAR</strong><p>El registro cotidiano se vuelve indicio.</p></div><div><span>02</span><strong>VERIFICAR</strong><p>La pericia contrasta letra, recorridos y relatos.</p></div><div><span>03</span><strong>DEBATIR</strong><p>La prueba entra al juicio, no a una conclusión anticipada.</p></div></div></div><div className="theory-grid"><TheoryCard title="Framing / Counter-framing">El cuaderno puede aparecer como prueba definitiva o como pieza a verificar. El encuadre responsable muestra las dos capas.</TheoryCard><TheoryCard title="Gatekeeping">La edición de un documento judicial exige no recortar la incertidumbre que todavía forma parte del expediente.</TheoryCard></div></section>

        <section id="libra" className="chapter chapter--dark"><div className="chapter__intro"><div className="chapter-index">07 <span>/ CIERRE</span></div><p className="chapter-year">14 FEB 2025</p><h2>La cuenta personal<br /><em>del poder público</em></h2><p className="lead">Un mensaje presidencial, un token privado y una caída veloz. El caso $LIBRA obliga a volver a una pregunta de 1977: ¿la investidura se apaga cuando el mensaje sale de la cuenta personal?</p></div><div className="dark-visual"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/libra-post.webp")} fallback={assetUrl("archive/libra-post.jpg")} alt="Captura del mensaje público de Javier Milei sobre LIBRA" width={696} height={696} /><ArchiveCaption>Captura del post público y su promesa de financiación privada.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/santiago-caputo.webp")} fallback={assetUrl("archive/santiago-caputo.jpg")} alt="Santiago Caputo en una entrevista televisiva" width={1140} height={641} /><ArchiveCaption>Interrupción televisiva: referencia periodística, no sustituto del clip original.</ArchiveCaption></figure></div><div className="immunity-compare"><div className="compare-heading"><div><span className="eyebrow">COMPARATIVA</span><h3>Inmunidad de Nixon (1977) vs. cuenta personal ($LIBRA 2025)</h3></div><div className="segmented"><button className={compare === "nixon" ? "active" : ""} onClick={() => setCompare("nixon")}>1977</button><button className={compare === "libra" ? "active" : ""} onClick={() => setCompare("libra")}>2025</button></div></div><div className="immunity-card"><span className="immunity-year">{compare === "nixon" ? "NIXON · 1977" : "$LIBRA · 2025"}</span><strong>{compare === "nixon" ? "El indulto como frontera" : "La cuenta como frontera"}</strong><p>{compare === "nixon" ? "Gerald Ford indultó a Nixon. La responsabilidad presidencial quedó desplazada por una decisión institucional." : "El mensaje se presentó como publicación personal, pero la investidura viaja con quien ocupa el cargo."}</p></div></div><div className="video-feature video-feature--dark"><div className="video-feature__header"><div><span className="eyebrow">MATERIAL ORIGINAL · CLIP APORTADO</span><h3>Recorte Milei · Jonatan Viale</h3></div><span className="reserved-tag">43 S · 640 × 360</span></div><video className="documentary-video" controls preload="metadata" playsInline poster={assetUrl("archive/libra-post.webp")}><source src={assetUrl("archive/recorte-milei.mp4")} type="video/mp4" />Tu navegador no puede reproducir este video.</video><p className="media-note">Archivo aportado por la autora. Fragmento del crudo televisivo difundido en febrero de 2025 (entrevista de Jonatan Viale a Javier Milei, TN).</p></div></section>

        <section id="coyuntura" className="chapter chapter--coyuntura">
          <div className="chapter__intro"><div className="chapter-index">08 <span>/ COYUNTURA</span></div><p className="chapter-year">ARGENTINA · 2025—2026 · COYUNTURA EN TIEMPO REAL</p><h2>Del papel al streaming:<br /><em>filtraciones internas y disputa de encuadres</em></h2><p className="lead">Más de medio siglo después de Watergate, la dinámica entre poder, filtraciones internas y verificación periodística sigue operando en tiempo real. Dos episodios recientes —aún en etapa investigativa y sin condenas firmes— muestran cómo los conflictos dentro del propio Estado atraviesan hoy el ecosistema del streaming, las redes sociales y la prensa.</p></div>
          <div className="coyuntura-cards">
            <article className="coyuntura-card"><span className="process-stamp">EN INVESTIGACIÓN · SIN SENTENCIA</span><span className="eyebrow">TARJETA 1 · AGOSTO DE 2025 · CASO ANDIS</span><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/los-implicados.webp")} fallback={assetUrl("archive/los-implicados.jpeg")} alt="Diego Spagnuolo junto a Eduardo Lule Menem, Karina Milei y Martín Menem" width={668} height={459} sizes="(max-width: 800px) 90vw, 42vw" /><ArchiveCaption>Diego Spagnuolo junto a Eduardo «Lule» Menem, Karina Milei y Martín Menem.</ArchiveCaption></figure><div className="coyuntura-card__copy"><p>En agosto de 2025, el canal de streaming Carnaval difundió audios atribuidos a Diego Spagnuolo, entonces titular de la Agencia Nacional de Discapacidad (ANDIS) y exabogado personal del presidente Javier Milei. En las grabaciones se describía un presunto esquema de retornos en la compra de medicamentos (que derivó en allanamientos a la droguería Suizo Argentina), señalaba a la cúpula de la Secretaría General y lanzaba una advertencia directa ante la posibilidad de quedar expuesto: «Tengo todos los WhatsApp, olvidate».</p><p>Frente a la desmentida oficial, el medio de verificación Chequeado encargó un peritaje forense de voz a la consultora independiente BlackVOX, que concluyó que existía «fuerte evidencia» de correspondencia con la voz de Spagnuolo. El Poder Ejecutivo intervino el organismo y la causa tramita en el Juzgado Federal N.º 11 (juez Sebastián Casanello), sin sentencia firme.</p></div></article>
            <article className="coyuntura-card"><span className="process-stamp">EN INVESTIGACIÓN · SIN SENTENCIA</span><span className="eyebrow">TARJETA 2 · DICIEMBRE DE 2026 · PAMI SANTA CRUZ</span><div className="coyuntura-card__gallery"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/kruger.webp")} fallback={assetUrl("archive/kruger.jpeg")} alt="Maximiliano Velázquez Kruger frente a un micrófono" width={738} height={414} sizes="(max-width: 800px) 90vw, 42vw" /><ArchiveCaption>Maximiliano Velázquez Kruger, jefe de Administración de la UGL PAMI Santa Cruz.</ArchiveCaption></figure></div><div className="coyuntura-card__copy"><p>En diciembre de 2026, Adriana Fátima Pernochi, exjefa de Compras del PAMI en Santa Cruz, denunció ante la Justicia federal presuntas irregularidades en contrataciones, direccionamiento de licitaciones y supuesto cobro de retornos a proveedores. El 9 de diciembre, la Fiscalía Federal allanó la sede del PAMI en Río Gallegos y secuestró documentación y el teléfono de Maximiliano Velázquez Kruger (30 años), militante libertario y jefe de Administración de la Unidad de Gestión Local. Al día siguiente, el 10 de diciembre, Velázquez Kruger murió tras caer desde el sexto piso de su edificio; tras el hecho, el organismo fue intervenido por 180 días.</p><p>Mientras la causa por presuntas coimas sigue bajo secreto de sumario y la Justicia provincial investiga las circunstancias de la caída —sin establecer hasta hoy relación causal entre el allanamiento y la muerte—, el caso detonó la interna de La Libertad Avanza: el diputado nacional Jairo Guzmán (referente alineado con Karina Milei y los Menem) responsabilizó a las «denuncias falsas» y a «medios ensobrados», acusando públicamente al asesor presidencial Santiago Caputo, mientras la denunciante pidió custodia judicial por temor a represalias.</p></div></article>
          </div>
          <div className="coyuntura-analysis"><span className="eyebrow">BLOQUE ANALÍTICO · TRES CLAVES TEÓRICAS EN TIEMPO REAL</span><div className="coyuntura-analysis__grid"><article><h3>Filtración interna</h3><p><strong>Whistleblowing y fracturas estatales.</strong> Al igual que Mark Felt (Garganta Profunda) en el FBI de 1972 —cuya filtración estuvo atravesada por tensiones burocráticas—, tanto la denuncia administrativa en el PAMI Santa Cruz como los audios atribuidos a Spagnuolo evidencian que las crisis de rendición de cuentas suelen estallar desde el interior del propio aparato estatal o partidario.</p></article><article><h3>Disputa de framing</h3><p><strong>Robert Entman.</strong> En Santa Cruz chocan dos encuadres irreconciliables. Frente al encuadre periodístico-judicial («muerte tras allanamiento en causa por presuntas coimas»), el contra-encuadre oficialista desplaza el foco hacia el ataque a la prensa («medios ensobrados») y la interna entre los armados de Karina Milei/Menem y Santiago Caputo, intentando redefinir quién es víctima y quién es responsable.</p></article><article><h3>Mediatización y verificación</h3><p><strong>Streaming, Carlos Scolari y Andreas Hepp.</strong> A diferencia de los años 70, cuando la evidencia circulaba en diarios impresos y cintas magnetofónicas, la mediatización profunda traslada el estallido inicial a canales de streaming y redes sociales. En un ecosistema atravesado por la desconfianza y la inteligencia artificial, la tarea periodística exige verificación forense independiente —como el peritaje de Chequeado— y rigor procesal para distinguir una investigación abierta de una condena.</p></article></div><p className="coyuntura-sources">Fuentes de la sección: Clarín (diciembre de 2026); Infobae (diciembre de 2026); Chequeado (peritaje BlackVOX / seguimiento ANDIS); Juzgado Federal N.º 11. Fotografías: material aportado desde Google Drive.</p></div>
        </section>

        <section id="ia" className="chapter chapter--dark"><div className="chapter__intro"><div className="chapter-index">09 <span>/ INTELIGENCIA ARTIFICIAL</span></div><p className="chapter-year">2025—2026 · VERIFICACIÓN Y RESPONSABILIDAD</p><h2>De la cinta magnética<br /><em>a la Inteligencia Artificial</em></h2><p className="lead">La tecnología cambia el soporte de la evidencia, pero no reemplaza la responsabilidad de verificarla.</p></div><div className="ai-module"><h3>La máquina procesa.<br /><em>El periodista comprende.</em></h3><p>La IA puede clasificar archivos, transcribir entrevistas, encontrar patrones, ayudar a verificar imágenes y organizar cronologías. No debe ser la fuente única de una noticia: cada afirmación necesita volver a documentos y fuentes originales.</p><figure className="ai-archive-image"><ArchiveImage webp={assetUrl("archive/microfilm-drive.webp")} fallback={assetUrl("archive/microfilm-drive.jpeg")} alt="Rollo de microfilm con documentos digitalizados" width={1296} height={1123} sizes="(max-width: 800px) 90vw, 70vw" /><ArchiveCaption>Microfilm: una tecnología de preservación que conecta el archivo analógico con la memoria digital.</ArchiveCaption></figure><div className="ai-cards"><div><strong>01 · INVESTIGACIÓN DOCUMENTAL</strong><span>Clasificar, transcribir y encontrar coincidencias.</span></div><div><strong>02 · ANÁLISIS DE DATOS</strong><span>Detectar patrones e inconsistencias.</span></div><div><strong>03 · VERIFICACIÓN</strong><span>Asistir en imágenes, videos y audios.</span></div><div><strong>04 · ACCESIBILIDAD</strong><span>Subtitular, traducir y transcribir.</span></div><div><strong>05 · ORGANIZACIÓN</strong><span>Ordenar cronologías, fuentes y documentos.</span></div><div><strong>06 · PRODUCCIÓN</strong><span>Construir gráficos y narrativas multimedia.</span></div></div><div className="ai-warning">LA INTELIGENCIA ARTIFICIAL PUEDE ASISTIR EN LA INVESTIGACIÓN, PERO NO DEBE SER LA FUENTE ÚNICA DE UNA NOTICIA.</div><div className="ai-context"><div><span className="eyebrow">GEOPOLÍTICA</span><p>La competencia entre Estados, grandes corporaciones y reguladores define quién controla infraestructura, modelos y datos. Evitamos comparaciones económicas sin fecha ni fuente.</p></div><div><span className="eyebrow">COSTO AMBIENTAL</span><p>Centros de datos, consumo energético, agua e infraestructura tecnológica también forman parte del archivo político. No se incorporan cifras sin respaldo documental.</p></div><div><span className="eyebrow">ARCHIVO ANALÓGICO</span><p>El microfilm y la cinta recuerdan que preservar no significa ser absolutamente inhackeable: cada soporte tiene ventajas, límites y una política de cuidado.</p></div></div></div><div className="analog-digital-bridge"><div className="analog-digital-bridge__heading"><span className="eyebrow">TRAZA DEL ARCHIVO</span><h3>De la cinta magnética<br /><em>a la Inteligencia Artificial</em></h3><p>La evidencia cambia de soporte, no de responsabilidad: escuchar, conservar, verificar y volver visible.</p></div><div className="analog-digital-grid"><div><span>01</span><strong>CINTA</strong><small>La voz grabada y el silencio de 18:30.</small></div><div><span>02</span><strong>DOCUMENTO</strong><small>Papel, expediente y cadena de custodia.</small></div><div><span>03</span><strong>CENTRO DE DATOS</strong><small>Copias, redes y memoria a escala.</small></div><div><span>04</span><strong>IA</strong><small>Un nuevo filtro para leer el archivo.</small></div></div></div><div className="closing-line">La tecnología puede multiplicar las voces.<br /><em>La verdad todavía necesita a alguien que responda por ella.</em><small>Encender la luz nunca fue solamente encontrar la información: fue tener el valor de mostrarla.</small></div></section>

        <section id="teorias" className="chapter chapter--theory">
          <div className="chapter__intro"><div className="chapter-index">10 <span>/ MARCO TEÓRICO Y LECTURA ACADÉMICA</span></div><p className="chapter-year">UNLaR · COLOQUIO FINAL · DICIEMBRE 2026</p><h2>Las teorías de la comunicación<br /><em>como herramientas de investigación</em></h2><p className="lead">Las categorías no decoran el archivo: permiten describir cómo una denuncia entra en agenda, cómo se encuadra una evidencia y cómo la imagen modifica la relación entre poder y audiencia.</p></div>
          <div className="theory-grid theory-grid--four">
            <TheoryCard title="Gatekeeping y rutinas productivas">David Manning White, Mauro Wolf y María Pilar Diezhandino. Los medios seleccionan, jerarquizan y verifican la información. En Watergate, Katharine Graham y Ben Bradlee sostuvieron la investigación frente a la presión de la Casa Blanca.</TheoryCard>
            <TheoryCard title="Agenda-setting y tematización">Maxwell McCombs, Donald Shaw y Natalia Aruguete. La cobertura no dicta qué pensar, pero ayuda a establecer qué asuntos ocupan la atención pública. Un allanamiento presentado como menor se volvió crisis institucional.</TheoryCard>
            <TheoryCard title="Framing: encuadre verbal y visual">Erving Goffman, Robert Entman y Mario Benito Cabello. Titulares, palabras, fotografías y decisiones editoriales construyen interpretaciones: “robo de tercera categoría” o abuso de poder presidencial.</TheoryCard>
            <TheoryCard title="Videopolítica y mediatización profunda">Giovanni Sartori, Carlos Scolari, Andreas Hepp y Nick Couldry. La televisión, las plataformas y la circulación digital transforman la comunicación política. Frost/Nixon expone el poder del primer plano y la repregunta.</TheoryCard>
          </div>

          <div className="chapter__intro"><span className="eyebrow">LECTURA ACADÉMICA · SÍNTESIS</span><p className="chapter-year">WATERGATE · FROST/NIXON · ARGENTINA</p><h2>Watergate a través de<br /><em>las teorías de la comunicación</em></h2><p className="lead">La síntesis no repite las tarjetas: las pone a trabajar sobre un mismo caso y sobre sus distintas representaciones.</p></div>
          <div className="academic-reading"><div><span className="eyebrow">01 · GATEKEEPING</span><p>La decisión de publicar, proteger fuentes y corroborar documentos transforma una filtración en investigación. El archivo periodístico disputa el cerco oficial sin convertirse en expediente judicial.</p></div><div><span className="eyebrow">02 · AGENDA-SETTING</span><p>La persistencia de la cobertura convirtió un allanamiento inicialmente minimizado en un asunto central para el Congreso, la justicia y la opinión pública.</p></div><div><span className="eyebrow">03 · FRAMING</span><p>“Robo menor”, “escándalo” y “abuso de poder” son encuadres que seleccionan causas, responsabilidades y soluciones distintas. La película agrega otro marco: el duelo televisivo.</p></div><div><span className="eyebrow">04 · VIDEOPOLÍTICA</span><p>Frost/Nixon muestra cómo la cámara, el primer plano y el tiempo de respuesta modifican la autoridad percibida. La imagen vuelve pública una disputa que el papel no agota.</p></div></div>
          <blockquote className="academic-quote">El periodismo de investigación y la entrevista política pueden funcionar como control societal cuando sostienen la prueba, disputan la agenda y asumen responsabilidad editorial.</blockquote>

        </section>

        <section id="sources-section" className="sources-section"><div><div className="chapter-index">11 <span>/ FUENTES Y REFERENCIAS APA</span></div><span className="eyebrow">NOTA DE MÉTODO</span><h2>Fuentes y referencias APA</h2><p>Las imágenes de esta experiencia se presentan como archivo real o referencia periodística. La interfaz no convierte una fotografía en prueba judicial ni un sello en veredicto: cada bloque conserva su estado y su fuente.</p></div><div className="source-list">{sources.map((source, index) => <a key={`${source.url}-${index}`} href={source.url} target="_blank" rel="noreferrer"><span>0{index + 1}</span>{source.label}<ArrowUpRight size={14} /></a>)}</div></section>
      </main>
      <footer className="doc-footer"><span>ENCENDER LA LUZ · DOCUMENTAL WEB</span><span>ARCHIVO / CONTEXTO / RESPONSABILIDAD</span><a href="#top"><ArrowUp size={14} /> VOLVER ARRIBA</a></footer>
    </div>
  );
}

export default App;
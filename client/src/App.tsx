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
];

const chapters: Chapter[] = [
  { id: "watergate", year: "1972—1977", title: "La luz entra por una cerradura", subtitle: "Watergate, Congreso y el silencio de una cinta", tone: "archive" },
  { id: "nisman", year: "2015", title: "Una muerte que no clausura la pregunta", subtitle: "El expediente público y el sello que falta", tone: "breaking" },
  { id: "panama", year: "2016", title: "Millones de documentos, una red global", subtitle: "Cuando el archivo se vuelve base de datos", tone: "data" },
  { id: "cuadernos", year: "2018", title: "La letra como evidencia", subtitle: "Cuadernos, recorridos y el tiempo judicial", tone: "court" },
  { id: "libra", year: "2025", title: "La cuenta personal", subtitle: "Inmunidad, redes y una interrupción sin editar", tone: "dark" },
];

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
    return <div className="power-evidence__pair"><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/watergate-condenados.webp")} fallback={assetUrl("archive/watergate-condenados.jpg")} alt="Portada de periódico con Mitchell, Haldeman y Ehrlichman condenados por Watergate" width={590} height={465} sizes="(max-width: 800px) 42vw, 90vw" /><ArchiveCaption>Condenados: Mitchell · Haldeman · Ehrlichman.</ArchiveCaption></figure><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/watergate-condemned-faces.webp")} fallback={assetUrl("archive/watergate-condemned-faces.jpg")} alt="Collage de rostros de los condenados de Watergate" width={554} height={554} sizes="(max-width: 800px) 42vw, 20vw" /><ArchiveCaption>Rostros de los condenados por la trama y el encubrimiento.</ArchiveCaption></figure></div>;
  }
  if (power === "ilesos") {
    return <div className="power-evidence__pair"><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/nixon-shield.webp")} fallback={assetUrl("archive/nixon-shield.jpg")} alt="Escudo con Nixon y otros implicados protegidos" width={606} height={800} sizes="(max-width: 800px) 42vw, 20vw" /><ArchiveCaption>Escudo de los protegidos: Henry Kissinger.</ArchiveCaption></figure><figure className="power-evidence__figure"><ArchiveImage webp={assetUrl("archive/rosemary-woods.webp")} fallback={assetUrl("archive/rosemary-woods.jpg")} alt="Rose Mary Woods en su escritorio de la Casa Blanca" width={600} height={412} sizes="(max-width: 800px) 42vw, 20vw" /><ArchiveCaption>Rose Mary Woods, secretaria de Nixon.</ArchiveCaption></figure></div>;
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
            <a href="#watergate" className="scroll-cue"><ArrowDown size={16} /> COMENZAR EL RECORRIDO</a>
          </div>
          <div className="hero__stamp">ARCHIVO<br /><strong>ABIERTO</strong></div>
          <div className="hero__foot"><span>Una historia sobre lo que se edita</span><span>y lo que permanece.</span></div>
        </section>

        <div className="reading-rail"><div className="rail-line" /><span>DESLIZÁ PARA INVESTIGAR</span><span className="rail-count">{String(chapters.findIndex((c) => c.id === active) + 1).padStart(2, "0")} / 05</span></div>

        <section id="watergate" className="chapter chapter--archive">
          <div className="chapter__intro"><div className="chapter-index">01 <span>/ WATERGATE</span></div><p className="chapter-year">17 JUN 1972 — 09 AGO 1974 — 1977</p><h2>La noche del allanamiento<br /><em>y los 18m30s borrados</em></h2><p className="lead">La Casa Blanca lo llamó un robo menor. El archivo mostró una operación política: cinco hombres dentro del Partido Demócrata, dos coordinadores y una cinta que dejó de hablar.</p></div>
          <figure className="archive-figure archive-figure--hero"><ArchiveImage webp={assetUrl("archive/watergate-break-in.webp")} fallback={assetUrl("archive/watergate-break-in.jpg")} alt="Edificio Watergate, fotografía histórica" width={650} height={505} sizes="(max-width: 800px) 90vw, 86vw" eager /><ArchiveCaption source={sources[0]}>El complejo Watergate en el centro del escándalo. Fotografía de referencia histórica.</ArchiveCaption></figure>
          <div className="chapter__grid">
            <div className="evidence-card"><span className="evidence-card__label">LOS CINCO INTRUSOS</span><strong>Bernard Barker · Virgilio González · Eugenio Martínez · Frank Sturgis · James McCord</strong><p>McCord era jefe de seguridad del Comité para la Reelección del Presidente.</p></div>
            <div className="evidence-card evidence-card--red"><span className="evidence-card__label">COORDINADORES</span><strong>E. Howard Hunt · G. Gordon Liddy</strong><p>La coordinación conectaba la operación con el entorno de Nixon.</p></div>
            <div className="evidence-card"><span className="evidence-card__label">LA REDACCIÓN</span><strong>Woodward · Bernstein · Graham · Felt</strong><p>Una investigación sostenida por fuentes, dirección editorial y una garganta profunda.</p></div>
          </div>
          <div className="evidence-gallery"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/watergate-condenados.webp")} fallback={assetUrl("archive/watergate-condenados.jpg")} alt="Portada de periódico con los condenados de Watergate: Mitchell, Haldeman y Ehrlichman" width={590} height={465} sizes="(max-width: 800px) 90vw, 24vw" /><ArchiveCaption>Los condenados: Mitchell, Haldeman y Ehrlichman, en la portada del archivo.</ArchiveCaption></figure><figure className="archive-figure evidence-photo--wide"><ArchiveImage webp={assetUrl("archive/watergate-plomeros.webp")} fallback={assetUrl("archive/watergate-plomeros.jpg")} alt="Los plomeros de Watergate reunidos frente a un edificio" width={976} height={549} sizes="(max-width: 800px) 90vw, 48vw" /><ArchiveCaption>Los “plomeros”: la operación clandestina que rodeó la trama.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/watergate-redaccion.webp")} fallback={assetUrl("archive/watergate-redaccion.jpg")} alt="Katharine Graham, Bob Woodward y Carl Bernstein en la redacción" width={638} height={480} sizes="(max-width: 800px) 90vw, 24vw" /><ArchiveCaption>La redacción: Graham, Woodward y Bernstein.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/mark-felt.webp")} fallback={assetUrl("archive/mark-felt.jpg")} alt="Retrato de Mark Felt, fuente conocida como Garganta Profunda" width={571} height={733} sizes="(max-width: 800px) 90vw, 24vw" /><ArchiveCaption>Mark Felt, la fuente conocida como “Garganta Profunda”.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/howard-hunt.webp")} fallback={assetUrl("archive/howard-hunt.jpg")} alt="Howard Hunt declarando ante un micrófono" width={379} height={248} sizes="(max-width: 800px) 90vw, 24vw" /><ArchiveCaption>Howard Hunt, coordinador de la operación.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/gordon-liddy.webp")} fallback={assetUrl("archive/gordon-liddy.jpg")} alt="Gordon Liddy ante la prensa" width={386} height={518} sizes="(max-width: 800px) 90vw, 24vw" /><ArchiveCaption>Gordon Liddy, coordinador de la operación.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/martha-mitchell.webp")} fallback={assetUrl("archive/martha-mitchell.jpg")} alt="Martha Mitchell en una fotografía de archivo" width={393} height={508} sizes="(max-width: 800px) 90vw, 24vw" /><ArchiveCaption>Martha Mitchell, una de las primeras voces en denunciar que el Partido Republicano espiaba y utilizaba recursos del Estado contra los demócratas.</ArchiveCaption></figure></div>
          <div className="split-evidence"><div><span className="eyebrow">LA CINTA</span><h3>18:30 de silencio</h3><p>Una grabación de la Casa Blanca tenía un vacío de dieciocho minutos y medio. No es una metáfora: es una ausencia material dentro de la evidencia.</p><div className="tape"><span>00:00</span><span className="tape__gap">— SIN SEÑAL —</span><span>18:30</span></div></div><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/barbara-jordan.webp")} fallback={assetUrl("archive/barbara-jordan.jpg")} alt="Barbara Jordan durante las audiencias de Watergate" width={1600} height={800} /><ArchiveCaption source={sources[2]}>Barbara Jordan, Comité Judicial, 1974.</ArchiveCaption></figure></div>
          <div className="video-feature"><div className="video-feature__header"><div><span className="eyebrow">MATERIAL ORIGINAL · CLIP APORTADO</span><h3>Barbara Jordan · Constitución · 1974</h3></div><span className="reserved-tag">19,7 S · 640 × 360</span></div><video className="documentary-video" controls preload="metadata" playsInline poster={assetUrl("archive/barbara-jordan.webp")}><source src={assetUrl("archive/barbara-jordan-clip.mp4")} type="video/mp4" />Tu navegador no puede reproducir este video.</video><p className="media-note">Archivo aportado por la autora. Crédito, subtítulos y autorización de publicación: completar según la fuente original antes de difundir.</p></div>
          <div className="power-section"><div><span className="eyebrow">EL CÍRCULO DEL PODER</span><h3>Quién quedó adentro<br />cuando la luz se encendió.</h3><div className="power-tabs">{["condenados", "ilesos", "ruptura"].map((item) => <button className={power === item ? "active" : ""} onClick={() => setPower(item)} key={item}>{item}</button>)}</div></div><div className="power-detail"><p className="power-description">{power === "condenados" ? "Condenados a prisión por la trama y el encubrimiento." : power === "ilesos" ? "Los protegidos: el archivo también registra quién quedó fuera de las condenas." : "La ruptura republicana hizo posible el final de la presidencia."}</p><PowerEvidence power={power} /></div></div>
          <div className="power-gallery"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/todos-los-involucrados.webp")} fallback={assetUrl("archive/todos-los-involucrados.jpg")} alt="Cómic de época con los involucrados de Watergate" width={424} height={471} sizes="(max-width: 800px) 90vw, 40vw" /><ArchiveCaption>Cómic de la época · involucrados: Nixon · Haldeman · Ehrlichman · Mitchell · Hunt · Liddy · Kissinger · Rose Mary Woods.</ArchiveCaption></figure><figure className="archive-figure archive-figure--triptych"><ArchiveImage webp={assetUrl("archive/watergate-helicopter-triptych.webp")} fallback={assetUrl("archive/watergate-helicopter-triptych.jpg")} alt="Tríptico de archivo: la renuncia de Nixon, su salida en helicóptero y Nixon sudado" width={1200} height={420} sizes="(max-width: 800px) 90vw, 40vw" /><ArchiveCaption>Tríptico de archivo: renuncia con la cinta · salida en helicóptero · Nixon sudado.</ArchiveCaption></figure></div>
          <div className="fiction-compare"><div className="compare-heading"><div><span className="eyebrow">ARCHIVO REAL VS. FICCIÓN</span><h3>Frost / Nixon: dos maneras de contar la misma noche</h3></div><div className="segmented"><button className={!fiction ? "active" : ""} onClick={() => setFiction(false)}>ARCHIVO</button><button className={fiction ? "active" : ""} onClick={() => setFiction(true)}>PELÍCULA</button></div></div><div className="compare-panels"><div className={!fiction ? "compare-panel selected" : "compare-panel"}><FileText size={21} /><span className="compare-panel__tag">ARCHIVO REAL</span><p className="compare-quote">“Cuando lo hace el presidente, no es legal”.</p><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/frost-nixon-real-interview.webp")} fallback={assetUrl("archive/frost-nixon-real-interview.jpg")} alt="Entrevista real entre David Frost y Richard Nixon" width={571} height={226} sizes="(max-width: 800px) 90vw, 42vw" /><ArchiveCaption>La entrevista real: Frost frente a Nixon.</ArchiveCaption></figure><strong>La verificación</strong><p>El archivo real reconstruye la entrevista, la evidencia y la pregunta que fijó el límite presidencial.</p></div><div className={fiction ? "compare-panel selected" : "compare-panel"}><Film size={21} /><span className="compare-panel__tag">PELÍCULA</span><strong>{fiction ? "La llamada dramática" : "La escena editada"}</strong><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/frost-nixon-film-still.webp")} fallback={assetUrl("archive/frost-nixon-film-still.jpg")} alt="Fotograma de la película Frost/Nixon con la entrevista dramatizada" width={2048} height={1364} sizes="(max-width: 800px) 90vw, 42vw" /><ArchiveCaption>Fotograma de la película Frost/Nixon.</ArchiveCaption></figure><p>{fiction ? "La película condensa el golpe narrativo en una llamada dramática y convierte el duelo televisivo en arco cinematográfico." : "FICCIÓN: la puesta en escena interpreta el registro histórico; no lo reemplaza."}</p></div></div></div>
          <div className="theory-grid"><TheoryCard title="Agenda Setting">Los medios no deciden qué pensar, pero sí qué asunto entra en la conversación pública. The Washington Post sostuvo Watergate hasta convertirlo en agenda institucional.</TheoryCard><TheoryCard title="Framing / Counter-framing">“Robo menor” fue el encuadre oficial. La investigación y el Congreso lo enfrentaron con la evidencia de una trama de poder.</TheoryCard><TheoryCard title="Gatekeeping">El acceso, el secreto y la selección de fuentes definen qué llega a la audiencia. El hueco de la cinta vuelve visible ese filtro.</TheoryCard></div>
        </section>

        <section id="nisman" className="chapter chapter--breaking"><div className="chapter__intro"><div className="chapter-index">02 <span>/ ARGENTINA</span></div><p className="chapter-year">ENERO 2015</p><div className="process-stamp">SIN SENTENCIA</div><h2>Una muerte que<br /><em>no clausura la pregunta</em></h2><p className="lead">Alberto Nisman murió antes de presentar ante el Congreso la denuncia que había anunciado. La investigación cambió de encuadre muchas veces; el proceso, no terminó en una sentencia.</p></div><div className="breaking-grid"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/nisman.webp")} fallback={assetUrl("archive/nisman.jpg")} alt="Alberto Nisman en una conferencia de prensa" width={441} height={612} /><ArchiveCaption>Alberto Nisman, fotografía de archivo periodístico (AFP/Getty).</ArchiveCaption></figure><div className="case-note"><span className="eyebrow">EL DOCUMENTO COMO UMBRAL</span><p>La pregunta periodística no reemplaza la investigación judicial: la vuelve legible. Por eso el sello no dice “misterio resuelto”; dice <strong>SIN SENTENCIA</strong>.</p><div className="case-line"><span>2015</span><span>muerte</span></div><div className="case-line"><span>2025</span><span>debate abierto</span></div></div></div><div className="theory-grid"><TheoryCard title="Gatekeeping">El caso muestra cómo una denuncia puede entrar o quedar afuera de la agenda según quién controla el momento, el formato y la fuente.</TheoryCard><TheoryCard title="Framing">“Muerte”, “crimen” o “suicidio”: cada palabra organiza la lectura antes de que el expediente concluya.</TheoryCard></div></section>

        <section id="panama" className="chapter chapter--data"><div className="chapter__intro"><div className="chapter-index">03 <span>/ ARCHIVOS</span></div><p className="chapter-year">03 ABR 2016</p><div className="process-stamp">SOBRESEÍDO</div><h2>Millones de documentos,<br /><em>una red global</em></h2><p className="lead">El ICIJ describió una filtración de más de 11,5 millones de registros financieros y legales. El método: datos, colaboración transfronteriza y nombres que no son una sentencia.</p></div><figure className="archive-figure archive-figure--wide"><ArchiveImage webp={assetUrl("archive/panama-papers.webp")} fallback={assetUrl("archive/panama-papers.jpg")} alt="Portadas de la investigación Panama Papers" width={1200} height={630} sizes="(max-width: 800px) 90vw, 86vw" /><ArchiveCaption source={sources[1]}>Portadas de la cobertura internacional de Panama Papers.</ArchiveCaption></figure><div className="data-band"><div><strong>11.5M</strong><span>registros filtrados</span></div><div><strong>214K+</strong><span>entidades offshore</span></div><div><strong>200+</strong><span>países y territorios</span></div></div><p className="text-column">El sello procesal de este bloque opera como recordatorio de la distancia entre publicar una conexión, investigar un delito y llegar a una resolución. El archivo abre una puerta; no decide por sí solo qué hay detrás.</p><div className="theory-grid"><TheoryCard title="Agenda Setting">Una filtración global se vuelve asunto público porque una red de medios decide que el sistema offshore merece ser visto.</TheoryCard><TheoryCard title="Indivisibilidad de la investidura">La pregunta no es solo qué hizo una persona, sino cómo el cargo, la reputación y la responsabilidad pública se sostienen —o se separan— en la cobertura.</TheoryCard></div></section>

        <section id="cuadernos" className="chapter chapter--court"><div className="chapter__intro"><div className="chapter-index">04 <span>/ JUSTICIA</span></div><p className="chapter-year">AGOSTO 2018 — PRESENTE</p><div className="process-stamp">EN JUICIO ORAL</div><h2>La letra como<br /><em>evidencia</em></h2><p className="lead">Un chofer, ocho cuadernos y una década de anotaciones sobre recorridos y bolsos. El valor de la prueba no está solo en la imagen del cuaderno, sino en la pericia, la cadena de custodia y el debate oral.</p></div><div className="court-layout"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/cuadernos.webp")} fallback={assetUrl("archive/cuadernos.jpg")} alt="Cuadernos originales del caso de corrupción argentino" width={976} height={549} /><ArchiveCaption>Cuadernos y materiales de archivo, cobertura periodística.</ArchiveCaption></figure><div className="court-timeline"><div><span>01</span><strong>ANOTAR</strong><p>El registro cotidiano se vuelve indicio.</p></div><div><span>02</span><strong>VERIFICAR</strong><p>La pericia contrasta letra, recorridos y relatos.</p></div><div><span>03</span><strong>DEBATIR</strong><p>La prueba entra al juicio, no a una conclusión anticipada.</p></div></div></div><div className="theory-grid"><TheoryCard title="Framing / Counter-framing">El cuaderno puede aparecer como prueba definitiva o como pieza a verificar. El encuadre responsable muestra las dos capas.</TheoryCard><TheoryCard title="Gatekeeping">La edición de un documento judicial exige no recortar la incertidumbre que todavía forma parte del expediente.</TheoryCard></div></section>

        <section id="libra" className="chapter chapter--dark"><div className="chapter__intro"><div className="chapter-index">05 <span>/ CIERRE</span></div><p className="chapter-year">14 FEB 2025</p><h2>La cuenta personal<br /><em>del poder público</em></h2><p className="lead">Un mensaje presidencial, un token privado y una caída veloz. El caso $LIBRA obliga a volver a una pregunta de 1977: ¿la investidura se apaga cuando el mensaje sale de la cuenta personal?</p></div><div className="dark-visual"><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/libra-post.webp")} fallback={assetUrl("archive/libra-post.jpg")} alt="Captura del mensaje público de Javier Milei sobre LIBRA" width={696} height={696} /><ArchiveCaption source={sources[3]}>Captura del post público y su promesa de financiación privada.</ArchiveCaption></figure><figure className="archive-figure"><ArchiveImage webp={assetUrl("archive/santiago-caputo.webp")} fallback={assetUrl("archive/santiago-caputo.jpg")} alt="Santiago Caputo en una entrevista televisiva" width={1140} height={641} /><ArchiveCaption>Interrupción televisiva: referencia periodística, no sustituto del clip original.</ArchiveCaption></figure></div><div className="immunity-compare"><div className="compare-heading"><div><span className="eyebrow">COMPARATIVA</span><h3>Inmunidad de Nixon (1977) vs. cuenta personal ($LIBRA 2025)</h3></div><div className="segmented"><button className={compare === "nixon" ? "active" : ""} onClick={() => setCompare("nixon")}>1977</button><button className={compare === "libra" ? "active" : ""} onClick={() => setCompare("libra")}>2025</button></div></div><div className="immunity-card"><span className="immunity-year">{compare === "nixon" ? "NIXON · 1977" : "$LIBRA · 2025"}</span><strong>{compare === "nixon" ? "El indulto como frontera" : "La cuenta como frontera"}</strong><p>{compare === "nixon" ? "Gerald Ford indultó a Nixon. La responsabilidad presidencial quedó desplazada por una decisión institucional." : "El mensaje se presentó como publicación personal, pero la investidura viaja con quien ocupa el cargo."}</p></div></div><div className="video-feature video-feature--dark"><div className="video-feature__header"><div><span className="eyebrow">MATERIAL ORIGINAL · CLIP APORTADO</span><h3>Recorte Milei · Jonathan Viale</h3></div><span className="reserved-tag">43 S · 640 × 360</span></div><video className="documentary-video" controls preload="metadata" playsInline poster={assetUrl("archive/libra-post.webp")}><source src={assetUrl("archive/recorte-milei.mp4")} type="video/mp4" />Tu navegador no puede reproducir este video.</video><p className="media-note">Archivo aportado por la autora. Crédito, fecha, programa y autorización de publicación: completar según la fuente original antes de difundir.</p></div><div className="closing-line">Porque la democracia<br /><em>muere en la oscuridad.</em></div></section>

        <section className="sources-section"><div><span className="eyebrow">NOTA DE MÉTODO</span><h2>La evidencia también tiene contexto.</h2><p>Las imágenes de esta experiencia se presentan como archivo real o referencia periodística. La interfaz no convierte una fotografía en prueba judicial ni un sello en veredicto: cada bloque conserva su estado y su fuente.</p></div><div className="source-list">{sources.map((source, index) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer"><span>0{index + 1}</span>{source.label}<ArrowUpRight size={14} /></a>)}</div></section>
      </main>
      <footer className="doc-footer"><span>ENCENDER LA LUZ · DOCUMENTAL WEB</span><span>ARCHIVO / CONTEXTO / RESPONSABILIDAD</span><a href="#top"><ArrowUp size={14} /> VOLVER ARRIBA</a></footer>
    </div>
  );
}

export default App;

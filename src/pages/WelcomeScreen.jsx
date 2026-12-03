import hamburgeImg from "../img/hamburge.png";
export default function WelcomeScreen({ onStart, onLogin }) {
  return (
    <section className="welcome-screen">
      {/* Manchas orgánicas superiores (colores exactos de Figma: #18761D y #65A668) */}
      <svg
        className="welcome-top-blobs"
        viewBox="0 0 430 340"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-30,-20 L250,-20 C240,15 215,35 265,45 C325,57 325,115 260,130 C210,142 150,145 160,185 C170,225 110,255 40,245 L-30,235 Z"
          fill="#18761D"
        />
        <path
          d="M450,55 C390,45 360,85 375,125 C385,152 325,160 270,175 C210,192 225,235 295,245 C365,255 420,255 450,255 Z"
          fill="#65A668"
        />
      </svg>

      {/* Aros inferiores derechos e inferiores (colores exactos de Figma: #2FD037, #25982B, #65A668) */}
      <svg
        className="welcome-bottom-rings"
        viewBox="0 0 430 360"
        preserveAspectRatio="xMaxYMax slice"
        aria-hidden="true"
      >
        <circle cx="430" cy="195" r="105" fill="none" stroke="#2FD037" strokeWidth="44" />
        <path
          d="M325,295 A95,95 0 0,1 450,245 L450,360 L325,360 Z"
          fill="#65A668"
          opacity="0.85"
        />
        <circle cx="235" cy="365" r="115" fill="none" stroke="#25982B" strokeWidth="48" />
        <circle cx="345" cy="355" r="85" fill="none" stroke="#65A668" strokeWidth="26" />
      </svg>

      {/* Contenido principal */}
      <div className="welcome-content">
        <header className="welcome-brand">
          <h1 className="welcome-logo notranslate" translate="no">
              <span className="logo-green">HUEC</span>
              <span className="logo-dark">APP</span>
         </h1>
          <p className="welcome-tagline">Descubre-Clasifica-Disfruta</p>
        </header>

        <h2 className="welcome-heading">
          Las mejores huecas de
          <br />
          la UG
        </h2>

      
        <div className="welcome-image-slot">
          <img
                src={hamburgeImg}
                        alt="Hamburguesa de HuecApp"
                           className="welcome-hero-img"
                          />
      
        </div>

        <div className="welcome-actions">
          <button type="button" className="btn-figma-primary" onClick={onLogin}>
            Iniciar sesión
          </button>

          {onStart && (
            <button type="button" className="btn-figma-secondary" onClick={onStart}>
              Explorar huecas sin cuenta
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
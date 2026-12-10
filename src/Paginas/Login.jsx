import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../Context/MyContext";
import styles from "../Styles/Login.module.css";

// GIF de los personajes caminando
import walkingGif from "../assets/characters-walking.gif";


const USUARIOS_VALIDOS = [
  {
    usuario: import.meta.env.VITE_JUEGO_USUARIO || "demo",
    password: import.meta.env.VITE_JUEGO_PASSWORD || "rewind",
    nombre: import.meta.env.VITE_JUEGO_NOMBRE || "Alisson",
    rol: import.meta.env.VITE_JUEGO_ROL || "usuario"
  }
];


function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Controla si aparece el formulario
  const [showLogin, setShowLogin] = useState(false);

  const navigate = useNavigate();

  const { login } = useAuthContext();


  // =====================================================
  // LOGIN
  // =====================================================

  const handleLogin = async (e) => {

    e.preventDefault();

    if (!username || !password) {

      setError("⚠️ COMPLETA TODOS LOS CAMPOS");

      return;
    }

    setLoading(true);
    setError("");


    // Simulación de carga
    await new Promise(resolve =>
      setTimeout(resolve, 1200)
    );


    const usuarioEncontrado =
      USUARIOS_VALIDOS.find(
        (u) =>
          u.usuario === username &&
          u.password === password
      );


    if (usuarioEncontrado) {

      const userData = {

        usuario: usuarioEncontrado.usuario,

        nombre: usuarioEncontrado.nombre,

        rol: usuarioEncontrado.rol

      };


      login(userData);

      navigate("/dashboard");

    } else {

      setError("❌ CREDENCIALES INCORRECTAS");

    }


    setLoading(false);

  };


  // =====================================================
  // PANTALLA
  // =====================================================

  return (

    <div className={styles.container}>

      {/* ================================================
          FONDO
          ================================================ */}

      <div className={styles.bgLayer}>

        {/* Cuadrícula */}
        <div className={styles.bgLines}></div>

        {/* Brillo */}
        <div className={styles.bgGlow}></div>

        {/* Partículas */}
        <div className={styles.bgParticles}></div>


        {/* ============================================
            ESCENARIO
            ============================================ */}

        <div className={styles.scene}>

          {/* Edificios lejanos */}
          <div className={styles.sceneBuildings}></div>

          {/* Escenario cercano */}
          <div className={styles.sceneLayer}></div>

        </div>


        {/* ============================================
            PERSONAJES
            ============================================ */}

        <img
          src={walkingGif}
          alt=""
          className={styles.walkingCharacters}
        />

      </div>



      {/* ================================================
          CONTENIDO PRINCIPAL
          ================================================ */}

      <div className={styles.loginBox}>


        {/* ============================================
            TITULO
            ============================================ */}

        <div className={styles.titleSection}>

          <div className={styles.gameTitle}>

            <span className={styles.titleRed}>
              BUENODIAAAAAAAAAAAAAA
            </span>

          </div>


          <div className={styles.gameTagline}>
            CAUSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
            
          </div>


          <div className={styles.gameCompany}>
            peaksitos
          </div>

        </div>



        {/* ============================================
            FORMULARIO LOGIN
            ============================================ */}

        <div
          className={`
            ${styles.loginForm}
            ${showLogin ? styles.loginVisible : ""}
          `}
        >

          <div className={styles.formContainer}>


            {/* Titulo */}
            <div className={styles.formTitle}>
              INICIAR SESIÓN
            </div>


            <form onSubmit={handleLogin}>


              {/* ======================================
                  USUARIO
                  ====================================== */}

              <div className={styles.formGroup}>

                <label className={styles.formLabel}>
                  USUARIO
                </label>


                <input
                  type="text"
                  value={username}

                  onChange={(e) =>
                    setUsername(e.target.value)
                  }

                  placeholder="INGRESA TU NOMBRE..."

                  disabled={loading}

                  className={styles.drInput}
                />

              </div>



              {/* ======================================
                  CONTRASEÑA
                  ====================================== */}

              <div className={styles.formGroup}>

                <label className={styles.formLabel}>
                  CONTRASEÑA
                </label>


                <input
                  type="password"
                  value={password}

                  onChange={(e) =>
                    setPassword(e.target.value)
                  }

                  placeholder="**************"

                  disabled={loading}

                  className={styles.drInput}
                />

              </div>



              {/* ======================================
                  ERROR
                  ====================================== */}

              {error && (

                <div className={styles.error}>

                  <span className={styles.errorIcon}>
                    !
                  </span>

                  {error}

                </div>

              )}



              {/* ======================================
                  BOTÓN
                  ====================================== */}

              <button
                type="submit"
                disabled={loading}
                className={styles.drButton}
              >

                {loading ? (

                  <>
                    <span className={styles.spinner}></span>

                    <span>
                      CARGANDO...
                    </span>
                  </>

                ) : (

                  <>
                    <span>
                      ▶
                    </span>

                    <span>
                      COMENZAR
                    </span>
                  </>

                )}

              </button>


            </form>

          </div>

        </div>



        {/* ============================================
            PRESS START
            ============================================ */}

        <div
          className={styles.pressStart}

          onClick={() =>
            setShowLogin(!showLogin)
          }
        >

          <span className={styles.pressText}>

            ▶ PRESS START

          </span>

        </div>



        {/* ============================================
            FOOTER
            ============================================ */}

        <div className={styles.gameFooter}>

          <p>
            © Amogus y asociados con la gerencia de asuntos para nada importantes.
          </p>

        </div>


      </div>

    </div>

  );

}


export default Login;
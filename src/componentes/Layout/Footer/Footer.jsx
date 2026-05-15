import { FaInstagram } from "react-icons/fa";
import styles from "./Footer.module.css";

function Footer() {
    return (
        <footer className={styles.footer}>

            <div className={styles["footer-container"]}>

                <div className={styles["footer-section"]}>
                    <h3>Tienda Bici</h3>
                    <p>
                       Bicicletería especializada en bicicletas y accesorios de alta calidad.
Combinamos tecnología, diseño y pasión por el ciclismo para ofrecer
productos únicos que transforman cada paseo en una experiencia inolvidable. ¡Pedaleá con estilo y confianza con Tienda Bici!
                    </p>
                </div>

                <div className={styles["footer-section"]}>
                    <h4>Contacto</h4>
                    <p>📍 Ciudad Autónoma de Buenos Aires</p>
                    <p>
                        📞{" "}
                        <a
                            href="https://wa.me/541126718294"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                        >
                            +54 112671-8294
                        </a>
                    </p>
                    <p>
                        <a
                            href="https://www.instagram.com/tiendabici/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.instagram}
                        >
                            <FaInstagram />
                            @tiendabici
                        </a>
                    </p>
                </div>

            </div>

            {}

            <div className={styles["footer-bottom"]}>
                <p>&copy; 2026 Tienda Bici , Todos los derechos reservados.</p>
            </div>

        </footer>
    );
}

export default Footer;
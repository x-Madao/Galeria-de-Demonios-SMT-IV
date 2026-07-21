import { Link } from "react-router-dom";
import '../styles/NotFound.css'
import {useTranslation} from 'react-i18next'

function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="not-found">
      <img className="imagen-error" src="./Otros/404error.png" />
      <p className="titulo-error">{t("notfound.pagina-no-encontrada")}</p>
      <p className="descripcion-error">{t("notfound.url-invalida")}</p>

      <Link to="/">
        <button className="boton-error">{t("notfound.volver-inicio")}</button>
      </Link>
    </div>
  );
}

export default NotFound;
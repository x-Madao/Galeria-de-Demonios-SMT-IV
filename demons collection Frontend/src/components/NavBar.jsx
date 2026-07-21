import { Link,NavLink } from "react-router-dom"
import '../styles/Formulario.css'
import {useTranslation} from 'react-i18next'
import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import es from "../assets/espana.png";
import en from "../assets/estados-unidos.png";
import pt from "../assets/brasil.png";
import jap from "../assets/japon.png";
import de from "../assets/alemania.png"

function NavBar(){
 
    const {cantObt, userLogueado, demons, limpiarMensaje, logout} = useAuth();

    const [menuAbierto,setMenuAbierto]=useState(false)

    const navigate = useNavigate()

    const { t, i18n } = useTranslation();
    
    const banderas = {
    es,
    en,
    pt,
    jap,
    de
}


    function cambiarIdioma(e){
        const idioma = e.target.value;

        i18n.changeLanguage(idioma);
        localStorage.setItem("idioma",idioma)
    }

    return (
        <nav className="navegacion">
           
            <div className="nav-left">
                <h1 className='titulo-h1'>
                    <Link to="/" className='titulo-link'>Demonic Compendium</Link>
                </h1>

                <p className='obtenidos'><b>{t("navbar.obtenidos")} {cantObt.length} {t("navbar.de")} {demons.length}</b></p>
            </div>


            <button className="hamburger" id="hamburger" onClick={()=>setMenuAbierto(!menuAbierto)}> ☰ </button>

            

            <div className={`menu ${menuAbierto ? "active" : ""}`}>
                <img className="banderas" src={banderas[i18n.language]} alt={i18n.language}/>

                <select value={i18n.language} onChange={cambiarIdioma}>
                    <option value="es">Español</option>
                    <option value="en">English</option>
                    <option value="jap">日本語</option>
                    <option value="pt">Portugues</option>
                    <option value="de">Deutsch</option>
                </select>

                <NavLink to="/" className="login" onClick={()=>setMenuAbierto(false)}>{t("navbar.inicio")}</NavLink>
                
                {!userLogueado ?(
                    <>
                        <NavLink to="/register" className="login" onClick={()=>setMenuAbierto(false)}>{t("navbar.registrarse")}</NavLink>
                        <NavLink to="/login" className="login" onClick={()=>setMenuAbierto(false)}>{t("navbar.ingresar")}</NavLink>
                    </>
                ) : (
                    <>
                        {!menuAbierto ?(
                            <NavLink to="/user" className="login">{userLogueado.nombre}</NavLink>
                        ) : (
                            <NavLink to="/user" className="login" onClick={()=>setMenuAbierto(false)}>{t("navbar.mi-perfil")}</NavLink>
                        )}
                    
                        <button className="logout" onClick={()=> {
                            logout();
                            setMenuAbierto(false);
                            limpiarMensaje();
                            navigate('/')}} >
                                <b>{t("navbar.desloguear")}</b>
                        </button>
                    </>
                    )
                }
            </div>
       </nav>
    )
}

export default NavBar
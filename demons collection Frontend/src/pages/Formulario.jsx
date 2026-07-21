import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth"; 
import { login, register } from "../services/UserService";
import {useTranslation} from 'react-i18next'

function Formulario({tipo}){

    const { setUserLogueado, toast, setToast, mostrarMensaje, limpiarMensaje, toastVisible} = useAuth();
    
    const [nombre,setNombre]= useState(""); 
    const [email,setEmail]=useState("");
    const [password,setPassword]= useState("");
    const [enviado,setEnviado]=useState(false);
    const [mostrarPassword, setMostrarPassword] = useState(false);

    const { t } = useTranslation();
        
    const esRegistro = tipo === "register";

    const navigate = useNavigate()
    
    function validarCampos(){
        if(!email || !password || (esRegistro && !nombre)){
            mostrarMensaje(t("formulario.campos-obligatorios"))
            setEnviado(true)
            return false
        }
            setToast("")
            setEnviado(false)
            return true
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validarCampos()) return;

        if(tipo === "register"){
            const { ok, datos } = await register({
                nombre, email, password
            })
            if(!ok) {
                console.log(datos);
                mostrarMensaje(t(`errores.${datos.code}`))
                return
            }
            setUserLogueado(datos);
            limpiarMensaje();
            navigate("/")
            mostrarMensaje(t("formulario.bienvenida", {nombre:datos.nombre}) )
        }

        if(tipo === "login"){
            const { ok, datos } = await login({
                email, password
            });
            if(!ok) {
                console.log(datos);
                mostrarMensaje(t(`errores.${datos.code}`));    
                return
            }
            setUserLogueado(datos);
            limpiarMensaje();
            navigate("/")
            mostrarMensaje(t("formulario.regreso", {nombre:datos.nombre}))
        }
    }

    return (
        <div className="gran-container">
            <div className="saludo">
                {esRegistro ?(
                    <p className="mensaje-jack">Hee-Ho! {t("formulario.jackfrost-registro")}</p>
                ):(
                    <p className="mensaje-jack">Hee-Ho! {t("formulario.jackfrost-regreso")} </p>)
                }

                <img src="./Otros/JackFrost.png" />
            </div>
            {toast && <p className={`toast ${toastVisible ? "visible":""}`}>{toast}</p>}

            <div className="contenedor-form">

                {esRegistro ?
                    (<h2 className="titulo-form">{t("formulario.registrarse")}</h2>
                ) : (
                    <h2 className="titulo-form">{t("formulario.iniciar-sesion")}</h2>)
                }

                <form className='login-form' onSubmit={handleSubmit}>

                    {esRegistro &&( 
                        <>
                            <label htmlFor="" className="label-form">{t("formulario.nombre")}</label>
                            <input type="text" id="nombre" name="nombre" 
                            className={!nombre && enviado ? "input-error":""} value={nombre} 
                            onChange={(e)=>setNombre(e.target.value)} />
                        </>
                    )}

                    <label htmlFor="" className="label-form">{t("formulario.email")}</label>
                    <input type="text" name="email" id="email" value={email} 
                    className={!email && enviado ? "input-error":""}
                    onChange={(e)=>setEmail(e.target.value)} />
                
                    <label htmlFor="" className="label-form">{t("formulario.contrasenia")}</label>
                    <input type={mostrarPassword ? "text" : "password"} name="password" id="password" value={password} 
                    className={!password && enviado ? "input-error":""}
                    onChange={(e)=>setPassword(e.target.value)}/>

                    <button  className='boton-password' type='button' onClick={()=> setMostrarPassword(!mostrarPassword)}>

                        {mostrarPassword ?
                            (<img src="./Iconos/no-visible2.png" alt="no visible" />
                        ):(
                            <img src="./Iconos/visible.png" alt="visible" />)}
                    </button>

                    <button type="submit" className="boton-form">{t("formulario.enviar")}</button>
                
                </form>
            </div>
        </div>
    )
}


export default Formulario
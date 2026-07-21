import '../styles/User.css'
import { useAuth } from '../context/useAuth';
import { useState } from 'react';
import { actualizarDatos, borrarCuenta } from '../services/UserService';
import { useNavigate } from 'react-router-dom';
import {useTranslation} from 'react-i18next'

function InfoUser(){

    const {cantObt, userLogueado, demons, toast, toastVisible, mostrarMensaje, setUserLogueado, limpiarMensaje, logout} = useAuth();

    const [editandoDatos, setEditandoDatos] = useState("")
    const [nombre,setNombre]= useState(""); 
    const [email,setEmail]=useState("");
    const [passwordActual,setPasswordActual]= useState("");
    const [passwordNueva, setPasswordNueva] = useState("")
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [confirmarBorrar, setConfirmarBorrar] = useState(false);

    const { t } = useTranslation();

    const navigate = useNavigate()

    function CalcularPorcentaje(){
        const obtenidos = cantObt.length

        const resultado = Math.round((obtenidos / 416) * 100);

        return resultado
    }

    function CalcularPorRaza(raza){

        const cantidad = cantObt.filter((id)=> demons[id -1]?.raza === raza)
        
        return cantidad.length
    }

    function UltimosSeisObtenidos(){

        if (!demons.length) {
            return null;
        }

        const ultimos = cantObt.slice(-6).map((id) => demons.find((d) => d.id === id));

        return   (
            <div className='ultimos-obtenidos'>
                {ultimos.map((d) => (
                <div key={d.id}>
                    <p > {d.nombre}</p>
                    <img src={d.imagen} /> 
                </div>))}
            </div>)
    }

    function LimpiarCamposPassword(){
        setPasswordActual("")
        setPasswordNueva("")
    }

    function LimpiarCamposUser(){
        setNombre("")
        setEmail("")
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
   
        if(editandoDatos === "datos"){

            const usuario = {}
            const nombreLimpio = nombre.trim()
            const emailLimpio = email.trim()

            if(nombreLimpio && nombreLimpio !== userLogueado.nombre){
                usuario.nombre = nombreLimpio;
            }

            if(emailLimpio && emailLimpio !== userLogueado.email){
                usuario.email = emailLimpio
            }
            
            if(Object.keys(usuario).length === 0){
                return mostrarMensaje(t("info-user.no-hay-cambios"))
            }

            const { ok, datos } = await actualizarDatos(userLogueado.id, usuario)

            if(!ok) {
                mostrarMensaje(t(`errores.${datos.code}`))
                return
            }
   
            setUserLogueado(datos);
            limpiarMensaje();
            mostrarMensaje(t("info-user.datos-actualizados"))
            setEditandoDatos("")
            LimpiarCamposUser()
        }
   
        if(editandoDatos === "password"){
            const { ok, datos } = await actualizarDatos(userLogueado.id,{
               passwordActual,passwordNueva
            });
   
            if(!ok) {
                mostrarMensaje(t(`errores.${datos.code}`));    
                return
            }
            
            setUserLogueado(datos);
            limpiarMensaje();
            mostrarMensaje(t("info-user.password-actualizada"))
            setEditandoDatos("")
            LimpiarCamposPassword()
        }
    }

    const handleEliminarCuenta = async () =>{
        const{ ok, datos} = await borrarCuenta(userLogueado.id)

        if(!ok){
            mostrarMensaje(t(`errores.${datos.code}`));
            return
        }
        mostrarMensaje(t("mensajes.usuario-eliminado"))
        logout()
        navigate('/')

    }

    return (
        <div className="contenedor-user">
            <div className='info-user'>
                <div className="user-nombre">
                    <h2>{t("info-user.usuario")}:</h2>
                    <p>{userLogueado.nombre}</p>
                </div>

                <div className="user-nombre">
                    <h2>{t("info-user.email")}:</h2>
                    <p>{userLogueado.email}</p>
                </div>
            </div>
           
            <div className='tarjeta-user'>
                <div>
                    {/*SECCION COMPLETADO %*/}
                    <div className='user-completadoContainer'>
                        <h3 className="user-porcentaje">{t("info-user.total-completado")}:</h3>
                        <div className='user-barraContainer'>
                            <div className='user-barra' style={{width: `${CalcularPorcentaje()}%`}}>    
                            </div>
                        </div>
                        <h3 className='user-porcentaje'>{CalcularPorcentaje()} % </h3>
                    </div>
                    
                    {/*SECCION ULTIMOS OBTENIDOS*/}
                    <div className='user-ultimos'>
                        <h3>{t("info-user.ultimos-obtenidos")}: </h3>
                        {UltimosSeisObtenidos()}
                    </div>

                    {/*SECCION PROXIMAMENTE*/}
                    <h3 className='user-title'></h3>
                </div>
                
                {/*SECCION OBTENCION POR RAZAS %*/}
                <div className='raza-container'>
                    <h3 className="user-raza">{t("info-user.obtenidos-raza")}: </h3>
                    <ul className='user-lista'>
                        <li>Amatsu: {CalcularPorRaza("Amatsu")}</li>
                        <li>Avatar: {CalcularPorRaza("Avatar")}</li>
                        <li>Avian: {CalcularPorRaza("Avian")}</li>
                        <li>Beast: {CalcularPorRaza("Beast")}</li>
                        <li>Brute: {CalcularPorRaza("Brute")}</li>
                        <li>Deity: {CalcularPorRaza("Deity")}</li>
                        <li>Divine: {CalcularPorRaza("Divine")}</li>
                        <li>Dragon: {CalcularPorRaza("Dragon")}</li>
                        <li>Drake: {CalcularPorRaza("Drake")}</li>
                        <li>Element: {CalcularPorRaza("Element")}</li>
                        <li>Enigma: {CalcularPorRaza("Enigma")}</li>
                        <li>Entity: {CalcularPorRaza("Entity")}</li>
                        <li>Fairy: {CalcularPorRaza("Fairy")}</li>
                        <li>Fallen: {CalcularPorRaza("Fallen")}</li>
                        <li>Famed: {CalcularPorRaza("Famed")}</li>
                        <li>Femme: {CalcularPorRaza("Famme")}</li>
                        <li>Fiend: {CalcularPorRaza("Fiend")}</li>
                        <li>Flight: {CalcularPorRaza("Flight")}</li>
                        <li>Food: {CalcularPorRaza("Food")}</li>
                        <li>Foul: {CalcularPorRaza("Foul")}</li>
                        <li>Fury: {CalcularPorRaza("Fury")}</li>
                        <li>Genma: {CalcularPorRaza("Genma")}</li>
                        <li>Ghost: {CalcularPorRaza("Ghost")}</li>
                        <li>Herald: {CalcularPorRaza("Herald")}</li>
                        <li>Holy: {CalcularPorRaza("Holy")}</li>
                        <li>Jaki: {CalcularPorRaza("Jaki")}</li>
                        <li>Jirae: {CalcularPorRaza("Jirae")}</li>
                        <li>Kishin: {CalcularPorRaza("Kishin")}</li>
                        <li>Kunitsu: {CalcularPorRaza("Kunitsu")}</li>
                        <li>Lady: {CalcularPorRaza("Lady")}</li>
                        <li>Megami: {CalcularPorRaza("Megami")}</li>
                        <li>Night: {CalcularPorRaza("Night")}</li>
                        <li>Nymph: {CalcularPorRaza("Nymph")}</li>
                        <li>Raptor: {CalcularPorRaza("Raptor")}</li>
                        <li>Reaper: {CalcularPorRaza("Reaper")}</li>
                        <li>Snake: {CalcularPorRaza("Snake")}</li>
                        <li>Spirit: {CalcularPorRaza("Spirit")}</li>
                        <li>Tree: {CalcularPorRaza("Tree")}</li>
                        <li>Tyrant: {CalcularPorRaza("Tyrant")}</li>
                        <li>Undead: {CalcularPorRaza("Undead")}</li>
                        <li>Vermin: {CalcularPorRaza("Vermin")}</li>
                        <li>Vile: {CalcularPorRaza("Vile")}</li>
                        <li>Wilder: {CalcularPorRaza("Wilder")}</li>
                        <li>Wood: {CalcularPorRaza("Wood")}</li>
                        <li>Yoma: {CalcularPorRaza("Yoma")}</li>
                        <li>Zealot: {CalcularPorRaza("Zealot")}</li>
                    </ul>
                </div>
            </div>

            {/*SECCION MODIFICAR DATOS*/}
            <div className='datos-container'>
                {toast && <p className={`toast ${toastVisible ? "visible":""}`}>{toast}</p>}
                <div className='subcontainer-data'>
                    
                    <button className='edit-datos' onClick={() => 
                        {setEditandoDatos("datos"); LimpiarCamposPassword()}}>{t("info-user.editar-perfil")}</button>
                    
                    <button className='edit-pass' onClick={() => 
                        {setEditandoDatos("password"); LimpiarCamposUser()}}>{t("info-user.cambiar-contrasenia")}</button>
                </div>
                    
                {editandoDatos === "datos" &&(
                    <>
                        <form className='edit-form' onSubmit={handleSubmit}>
                            <div className='fila'>
                                <div className='campo'>
                                    <label>{t("info-user.nombre")}</label>
                                    <input type="text" name='nombre' value={nombre} placeholder={userLogueado.nombre}
                                    onChange={(e) => setNombre(e.target.value)}/>
                                </div>

                                <div className='campo'>
                                    <label>{t("info-user.email")}</label>
                                    <input type="text" name='email' value={email} placeholder={userLogueado.email}
                                    onChange={(e) => setEmail(e.target.value)}/>
                                </div>
                            </div>

                            <div className='botones'>
                                <button type='submit'>{t("info-user.guardar")}</button>
                                <button type='button' onClick={() => {setEditandoDatos(""); LimpiarCamposUser()}}>{t("info-user.cancelar")}</button>
                            </div>
                        </form>
                    </>
                )}

                {editandoDatos === "password" &&(
                    <>
                        <form className='edit-form' onSubmit={handleSubmit}>
                            <div className='fila'>
                                <div className='campo'>
                                    <label>{t("info-user.contrasenia-actual")}</label>
                                    <input type={mostrarPassword ? "text" : "password"} name='password' value={passwordActual}
                                    onChange={(e)=> setPasswordActual(e.target.value)} />
                                </div>

                                <div className='campo'>
                                    <label>{t("info-user.contrasenia-nueva")}</label>
                                    <input type={mostrarPassword ? "text" : "password"} name='password' value={passwordNueva}
                                    onChange={(e)=> setPasswordNueva(e.target.value)} />
                                </div>

                                <button  className='btn-password' type='button' onClick={()=> setMostrarPassword(!mostrarPassword)}>
                                    {mostrarPassword ?(
                                        <img src="./Iconos/no-visible2.png" alt="no visible" />
                                        ):(
                                        <img src="./Iconos/visible.png" alt="visible" />
                                    )}
                                </button>
                            </div>

                            <div className='botones'>
                                <button type='submit'>{t("info-user.guardar")}</button>
                                <button type='button' onClick={() =>{setEditandoDatos(""); LimpiarCamposPassword()}}>{t("info-user.cancelar")}</button>
                            </div>

                        </form>
                    </>
                )}
                    
                <div className='subcontainer-borrar'>
                    <button className='borrar-cuenta' 
                    onClick={()=> setConfirmarBorrar(true)}><b>{t("info-user.boton-borrar-cuenta")}</b></button>

                    {confirmarBorrar &&(
                        <div className='fondo-oscuro'>
                            <div className='tarjeta-borrar'>
                                <h2 className='mensaje-borrar'>{t("info-user.boton-borrar-cuenta")}?</h2>
                                <button className='aceptar-borrar' onClick={handleEliminarCuenta}>{t("info-user.boton-confirmar")}</button>
                                <button className='cancelar-borrar' onClick={() => setConfirmarBorrar(false)}>{t("info-user.cancelar")}</button>
                             </div>
                        </div>
                    )}
                </div>
            </div>

        </div>
    )
}

export default InfoUser
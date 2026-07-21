import {useTranslation} from 'react-i18next'

function CrearTarjeta({demonio, cantObt, userLogueado, marcarObtenido, desmarcarObtenido}){

    const { t } = useTranslation();

    return (
            <div className="tarjeta">
                        
                <p className='nombre'>{demonio.nombre}</p>
                <img src={demonio.imagen} alt={demonio.nombre}/>
                <p className='nombre'> {t("tarjeta.raza")}: {demonio.raza}</p>

                {!cantObt.includes(demonio.id) && (
                    <button className={cantObt.includes(demonio.id) && userLogueado ? "btn-cancelar":"btn-aceptar"}
                    onClick={()=> {
                        if(!cantObt.includes(demonio.id)) { marcarObtenido(demonio) } }}>
                    <img src="./Iconos/check.png" alt="check" /></button>)}

                {cantObt.includes(demonio.id) && (
                    <button className={!cantObt.includes(demonio.id) ? "btn-aceptar":"btn-cancelar"} 
                    onClick={()=> {
                        if(cantObt.includes(demonio.id)) { desmarcarObtenido(demonio) }}}>
                    <img  src="./Iconos/close.png" alt='close' /></button>)}

                <button className='btn-fusiones'>
                    <a href={demonio.fusion} className="link_fusiones" target='_blank' rel="noopener noreferrer">
                        <b>{t("tarjeta.detalles")}</b>
                    </a>
                </button>
            </div>
    )
}
export default CrearTarjeta
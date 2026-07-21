import { useState, useEffect, useRef } from "react";
import { getDemons } from "../services/DemonsService";
import { getObtenidos } from "../services/ObtenidoService";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {

    const [demons,setDemons]=useState([])

    const [toast,setToast]=useState("");
    const [toastVisible,setToastVisible] = useState(false);
    const toastRef = useRef()

    function mostrarMensaje(mensaje){

        clearTimeout(toastRef.current)

        setToast(mensaje);
        setToastVisible(false);

        requestAnimationFrame(() =>{
            setToastVisible(true);
        })

        toastRef.current = setTimeout(() => {
            setToastVisible(false)
        
        setTimeout(() => {
            setToast("");
        },300);
    }, 2000)
    }

    useEffect(() => {
        if (!toastVisible && toast) {
            const timer = setTimeout(() => {
                setToast("");
            }, 300);
            
            return () => clearTimeout(timer);
        }
    }, [toastVisible, toast]);
    
    function limpiarMensaje(){setToast("")}
    
    const [cantObt, setCantObt] = useState([])

    const [userLogueado,setUserLogueado]=useState(() => {
        const guardado = localStorage.getItem("usuario");
        return guardado ? JSON.parse(guardado) : null;
   });

    const logout = () => {
        setUserLogueado(null);
        setCantObt([]);
        localStorage.removeItem("usuario");
    }


    useEffect(() => {
        async function cargar(){
            const data = await getDemons();
            setDemons(data);
        }
        cargar()
    }, []);

    useEffect(() =>{
        if(userLogueado){
            localStorage.setItem("usuario",JSON.stringify(userLogueado))
        }else{
            localStorage.removeItem("usuario")
        }
    }, [userLogueado])
     
    useEffect(() => {
   
        if (!userLogueado) return;

        async function cargarObtenidos() {
            try{
                const data = await getObtenidos(userLogueado.id);
                setCantObt(data.map(d => d.demonioId));
            }catch (error) {
                console.error(error)
            }
        }
        cargarObtenidos()
    }, [userLogueado]);

    return (
    <AuthContext.Provider value={{ 
        demons, setDemons, toast, setToast, mostrarMensaje, limpiarMensaje,
        cantObt, setCantObt, userLogueado, setUserLogueado, toastVisible, logout}}>
        {children}
    </AuthContext.Provider>
    );
}
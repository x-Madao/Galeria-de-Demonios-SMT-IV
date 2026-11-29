const URL = import.meta.env.VITE_API_URL.replace(/\/+$/, "");

export async function getObtenidos(userId) {

    const res = await fetch(`${URL}/users/${userId}/obtenidos`);

    if (!res.ok) {
        throw new Error("Error al obtener demonios");
    }

    return await res.json();
}

export async function guardarObtenido(userId, nombre) {

    const res = await fetch(`${URL}/users/obtenidos`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({userId, nombre})
    })

    if(!res.ok){
        throw new Error("No se pudo agregar al demonio");
        
    }

    return await res.json();

}

export async function eliminarObtenido(userId, nombre) {

    const res = await fetch(`${URL}/users/obtenidos`, {
        method: "DELETE",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({userId, nombre})
    })

    if(!res.ok){
        throw new Error("No se pudo eliminar al demonio");
        
    }

    return await res.json();

}
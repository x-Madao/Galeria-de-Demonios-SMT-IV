const URL = import.meta.env.VITE_API_URL.replace(/\/+$/, "");

export async function getDemons() {
    
    const res = await fetch(`${URL}/demons`);

    if (!res.ok) {
        throw new Error("Error al obtener demonios");
    }

    return res.json();
}
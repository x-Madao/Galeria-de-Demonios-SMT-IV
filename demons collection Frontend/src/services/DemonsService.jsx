const URL = "http://localhost:3000";

export async function getDemons() {
    
    const res = await fetch(`${URL}/demons`);

    if (!res.ok) {
        throw new Error("Error al obtener demonios");
    }

    return res.json();
}
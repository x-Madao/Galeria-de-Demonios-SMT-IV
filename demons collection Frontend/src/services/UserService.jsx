const URL = import.meta.env.VITE_API_URL.replace(/\/+$/, "");

export async function login(usuario) {

    const res = await fetch(`${URL}/users/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(usuario)
    });
    
    const datos = await res.json();

    return {
        ok: res.ok, datos
    }
};

export async function register(usuario) {
    const res = await fetch(`${URL}/users`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(usuario)
    });

    const datos = await res.json();

    return {
        ok: res.ok, datos
    }
    
}

export async function actualizarDatos(id,usuario) {
    const res = await fetch(`${URL}/users/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(usuario)
    });

    const datos = await res.json();

    return {
        ok: res.ok, datos
    }
    
}

export async function borrarCuenta(id) {
    const res = await fetch(`${URL}/users/${id}`, {
        method: "DELETE",
        headers: {"Content-Type": "application/json"},
    });

    const datos = await res.json();

    return {
        ok: res.ok, datos
    }
    
}

    

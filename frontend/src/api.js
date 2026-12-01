async function hibauzenet(valasz){
    try{
        const problem = await valasz.json()
        if( problem.errors && problema.errors.length >0){
            return problem.errors.map((e) => e.message).join(', ')
        }
        if( problem.detail){
            return problem.detail
        }
    } catch {
        //A válasz nem JSON volt.
    }
    return 'Hiba'
}

async function vedettKeres(url, opciok = {}){
    const token = localStorage.getItem('token');
    const valasz = await fetch(url, {
        ...opciok,
        headers:{
            ...opciok.headers,
            Authorization: 'Bearer ' + token,
        },
    })

    if( valasz.status === 401 || valasz.status === 403){
        localStorage.removeItem('token')
        widow.location.reload();
        throw new Error('Lejárt a bejelentkezés')
    }
    if (!valasz.ok){
        throw new Error(await hibauzenet())
    }
    return valasz
}


export async function bejelentkezes(felhasznalonev, jelszo) {
    const valasz = await fetch('/auth/bejelentkezes', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({felhasznalonev, jelszo}),
    })

    if (!valasz.ok) {
        throw new Error("Hibás felhasználónév vagy jelszó")
    }
    return await valasz.text()
}

export async function regisztracio(adatok) {
    const valasz = await fetch('/auth/regisztracio', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(adatok)
    })

    if(!valasz.ok) {
        throw new Error(await hibauzenet(valasz))
    }
}

export async function helloLekeres(token){
    const valasz = await fetch('/hello/world', {
        headers: {Authorization: 'Bearer ' + token},
    })

    if (!valasz.ok) {
        throw new Error('Hiba: ' + valasz.status)
    }
    return await valasz.text()
}
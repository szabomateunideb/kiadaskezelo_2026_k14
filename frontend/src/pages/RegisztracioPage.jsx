import {useState} from "react";
import {regisztracio} from "../api.js";

const URES_URLAP = {
    nev: '',
    szuletesiDatum: '',
    felhasznalonev: '',
    jelszo: '',
    email: '',
    nem: '',
}

export default function RegisztracioPage({onVissza}){
    const [adatok, setAdatok] = useState(URES_URLAP)
    const [hiba, setHiba] = useState('')
    const [tolt, setTolt] = useState(false)
    const [sikeres, setSikeres] = useState(false)

    function valtozas(e) {
        setAdatok({ ...adatok, [e.target.name]: e.target.value })
    }

    async function kuldes(esemeny){
        esemeny.preventDefault()
        setHiba('')
        setTolt(true)
        try{
            await regisztracio({...adatok, nem: adatok.nem || null})
            setSikeres(true)
        } catch(e){
            setHiba(e.message)
        } finally {
            setTolt(false)
        }
    }

    if(sikeres){
        return (
            <div className="kartya">
                <h1>Sikeres regisztráció</h1>
                <p>Bejelentkezhetsz a(z) <b>{adatok.felhasznalonev}</b> felhasználónévvel</p>
                <button onClick={onVissza}>Tovább a bejelentkezéshez</button>
            </div>
        )
    }
    return (
        <form className="kartya" onSubmit={kuldes}>
            <h1>Regisztráció</h1>

            <label>
                Név
                <input name="nev"
                       value={adatok.nev}
                       onChange={valtozas}
                       required/>
            </label>

            <label>
                Születési dátum
                <input name="szuletesiDatum"
                       value={adatok.szuletesiDatum}
                       onChange={valtozas}
                       required/>
            </label>

            <label>
                Felhasználónév
                <input name="felhasznalonev"
                       value={adatok.felhasznalonev}
                       onChange={valtozas}
                       required/>
            </label>

            <label>
                Jelszó
                <input name="jelszo"
                       type="password"
                       value={adatok.jelszo}
                       onChange={valtozas}
                       required/>
            </label>

            <label>
                Email
                <input name="email"
                       value={adatok.email}
                       onChange={valtozas}
                       required/>
            </label>

            <label>
                Nem (nem kötelező)
                <select name="nem" value={adatok.nem} onChange={valtozas}>
                    <option value="">nincs megadva</option>
                    <option value="nő">nő</option>
                    <option value="férfi">férfi</option>
                    <option value="egyéb">egyéb</option>
                </select>
            </label>

            <button type="submit" disabled={tolt}>
                {tolt? 'Küldés...' : 'Regisztráció'}
            </button>
            <button type="button" className="masodlagos" onClick={onVissza}>
                Vissza a bejelentkezéshez
            </button>

            {hiba && <p className="hiba">{hiba}</p> }
        </form>
    )

}
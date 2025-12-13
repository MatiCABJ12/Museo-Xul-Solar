import {subscribeGETEvent, subscribePOSTEvent, startServer} from "soquetic"
import fs from 'fs'
startServer()

subscribeGETEvent("obras", obras) 

function obras() {
    let obras = JSON.parse(fs.readFileSync("../data/obras.json", "utf-8"))
    return obras
}

subscribeGETEvent("colección", coleccion)

function coleccion() {
    let coleccion = JSON.parse(fs.readFileSync("../data/coleccion.json", "utf-8"))
    return coleccion
}

subscribePOSTEvent("modificarColección", modificarColeccion)

function modificarColeccion(data) {
    let coleccion = JSON.parse(fs.readFileSync("../data/coleccion.json", "utf-8"))

    if (data.enColección) {
        coleccion.push(data.id)
        fs.writeFileSync("../data/coleccion.json", JSON.stringify(coleccion))
        return true
    }
    else {
        let nuevaColeccion = []
        for (let id of coleccion) {
            if (id !== data.id) {
                nuevaColeccion.push(id)
            }
        }
        fs.writeFileSync("../data/coleccion.json", JSON.stringify(nuevaColeccion))
        return true
    }
}

subscribeGETEvent("obrasColección", obrasColeccion)

function obrasColeccion() {
    let todasLasObras = JSON.parse(fs.readFileSync("../data/obras.json", "utf-8"))
    let coleccion = JSON.parse(fs.readFileSync("../data/coleccion.json", "utf-8"))
    let obrasEnColeccion = []
    for (let obra of todasLasObras) {
        if (coleccion.includes(obra.id)) {
            obrasEnColeccion.push(obra)
        }
    }

    return obrasEnColeccion
}
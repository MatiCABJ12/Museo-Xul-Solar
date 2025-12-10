import {subscribeGETEvent, subscribePOSTEvent, startServer} from "soquetic"
import fs from 'fs'

startServer()

subscribeGETEvent ("obras", obras) 

function obras() {
    let obras = JSON.parse(fs.readFileSync("../data/obras.json", "utf-8"))
    return obras
}

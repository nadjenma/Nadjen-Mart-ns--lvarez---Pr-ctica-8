const carta = require("./carta.json");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function pregunta(texto) {
    return new Promise(resolve => rl.question(texto, resolve));
}

class Restaurante {
    constructor(numMesas, cartaJson, precioDia) {
        this.numMesas = numMesas;
        this.cartaJson = cartaJson;
        this.precioDia = precioDia;
        this.mesas = [];
    }

    crearMesas() {
        for (let i = 0; i <= this.numMesas; i++) {
            this.mesas.push(new Mesa());
        }
    }
    mostrarMesas() {
        for (let i = 0; i < this.mesas.length - 1; i++) {
            let consumiciones = [];
            for (let cadaConsumicion of this.mesas[i].consumiciones) {
                consumiciones.push(cadaConsumicion);
            }
            console.log(`Mesa ${i + 1} (${this.mesas[i].libre ? "Libre" : "Ocupada"}):
Consumiciones:
    ${consumiciones.join("\n")}`);
        }
    }

    async seleccionarMesa() {
        let opcion = await pregunta("Número de mesa");
        this.mesas[parseInt(opcion)].menuMesa();
    }
}
let restaurante1 = new Restaurante(15, carta, 20);

class Mesa {
    constructor() {
        this.consumiciones = [];
        this.libre = true;
    };

    async pedirConsumicion() {
        for (let cadaPlato of carta) {
            console.log(`${cadaPlato.id}. ${cadaPlato.nombre}:
Tipo: ${cadaPlato.tipo}
Precio:`);
        }
        let opcion = await pregunta("Que quieres pedir?")
        if (opcion > 0 && opcion <= carta.length) {
            this.consumiciones.push(carta.find(x => x.id === parseInt(opcion) - 1));
            console.log(`${carta.find(x => x.id === parseInt(opcion) - 1).nombre} servido/a`)
            return this.menuMesa();
        } else {
            console.log(`No válido`)
        }
    }

    async menuMesa() {
        while (true) {
            console.log("1. Pedir consumicion");
            console.log("2. Pedir cuenta");
            console.log("3. Volver al menú principal");
            let opcion = await pregunta("Elige una opción:\n")
            console.clear();

            switch (parseInt(opcion)) {
                case 1:
                    this.pedirConsumicion();
                    await pregunta("Presiona enter para continuar...")
                    break;
                case 2:
                    this.pedirCuenta();
                    await pregunta("Presiona enter para continuar...")
                    break;
                case 3:
                    return menu();
            };
            console.clear();
        }
    }
}

async function menu() {
    restaurante1.crearMesas();
    while (true) {
        console.log("1. Mostrar mesas");
        console.log("2. Buscar mesa vacía");
        console.log("3. Seleccionar mesa");
        console.log("4. Salir");
        let opcion = await pregunta("Elige una opción:\n")
        console.clear();

        switch (parseInt(opcion)) {
            case 1:
                restaurante1.mostrarMesas();
                await pregunta("Presiona enter para continuar...")
                break;
            case 2:
                restaurante1.buscarMesa();
                await pregunta("Presiona enter para continuar...")
                break;
            case 3:
                restaurante1.seleccionarMesa();
                await pregunta("Presiona enter para continuar...")
                break;
            case 4:
                rl.close();
                process.exit(0);
        };
        console.clear();
    }
}

menu();
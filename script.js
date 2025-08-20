class ClienteCarro {
    #valor
    #placa
    #tempo
    constructor() {

        this.#valor = 0;
        this.#placa = "";
        this.#tempo = 0;

    }

    //métodos
    recebeValor(valor) {
        this.#valor = valor;

        if (this.#valor < 1) {
            alert("Valor insuficiente");
        }
        if (this.#valor > 3) {
            const troco = this.#valor - 3;
            document.getElementById("troco").textContent = `Troco: R$ ${troco.toFixed(2)}`;

        } else {
            document.getElementById("troco").textContent = "";
        }
    }

    recebePlaca(placa) {
        this.#placa = placa;
    }

    calculaTempo() {
        if (this.#valor >= 1 && this.#valor < 1.75) {

            return this.#tempo = 30;
        }
        else if (this.#valor >= 1.75 && this.#valor < 3) {
            return this.#tempo = 60;

        }
        else if (this.#valor >= 3) {

            return this.#tempo = 120;

        }
    }

    get valor() {
        return this.#valor;
    }
    get tempo() {
        return this.#tempo;
    }
    get placa() {
        return this.#placa;
    }

}

class Funcionario {
    constructor(carro) {

        this.carro = carro;

    }

    guardar() {

        const receberValor = parseFloat(document.getElementById("vdeposito").value);
        const recebePlaca = document.getElementById("placa").value;

        this.carro.recebeValor(receberValor);
        this.carro.recebePlaca(recebePlaca);
        this.carro.calculaTempo();
        this.mostrarTempo();


    }
    mostrarTempo() {
        document.getElementById("tempoEstacionado").textContent = `Carro: ${this.carro.placa}  \n
                     Tempo: ${this.carro.tempo} min restantes.`
    }

}

const carro = new ClienteCarro();
const funcionario = new Funcionario(carro);



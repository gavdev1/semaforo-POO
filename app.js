class Semaforo {
    constructor() {
        this.luces = {
            roja: document.getElementById('roja'),
            amarilla: document.getElementById('amarilla'),
            verde: document.getElementById('verde')
        };

        this.botones = {
            iniciar: document.getElementById('btnIniciar'),
            detener: document.getElementById('btnDetener')
        };

        this.estadoActual = 0;
        this.estados = ['roja', 'amarilla', 'verde'];
        this.intervalo = null;
        this.tiempoCambio = 5000;

        this.inicializar();
    }

    inicializar() {
        this.botones.iniciar.addEventListener('click', () => this.iniciar());
        this.botones.detener.addEventListener('click', () => this.detener());

        this.botones.detener.disabled = true;

        this.apagarTodas();
        this.encenderLuz('roja');
    }

    iniciar() {
        if (this.intervalo) return;

        this.botones.iniciar.disabled = true;
        this.botones.detener.disabled = false;

        this.intervalo = setInterval(() => {
            this.cambiarLuz();
        }, this.tiempoCambio);

        console.log('Semáforo iniciado');
    }

    detener() {
        if (this.intervalo) {
            clearInterval(this.intervalo);
            this.intervalo = null;
        }

        this.botones.iniciar.disabled = false;
        this.botones.detener.disabled = true;

        console.log('Semáforo detenido');
    }

    cambiarLuz() {
        this.apagarTodas();

        this.estadoActual = (this.estadoActual + 1) % this.estados.length;
        const nuevaLuz = this.estados[this.estadoActual];

        this.encenderLuz(nuevaLuz);

        console.log(`Luz activa: ${nuevaLuz}`);
    }

    encenderLuz(color) {
        this.luces[color].classList.add('activa');
    }

    apagarTodas() {
        Object.values(this.luces).forEach(luz => {
            luz.classList.remove('activa');
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Semaforo();
});

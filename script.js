class Pug {
    constructor(nombre) {
        this.nombre = nombre;
        this.hambre = 100;
        this.energia = 100;
        this.felicidad = 100;
        
        // Rutas (Asegúrate que estos son los nombres que SÍ te funcionaron)
        this.imagenes = {
            normal: "assets/pug_standard.png",
            comiendo: "assets/pug_comiendo.png",   // O el nombre que tengas ahora (comer.png?)
            durmiendo: "assets/pug_durmiendo.png", // Este sabemos que funciona
            jugando: "assets/pug_jugando.png"      // Revisa mayúscula/minúscula aquí
        };

        // --- PRECARGA DE IMÁGENES (El truco mágico) ---
        // Esto obliga al navegador a descargar todas las fotos YA,
        // para que estén listas cuando hagas clic.
        Object.values(this.imagenes).forEach(ruta => {
            const img = new Image();
            img.src = ruta;
        });
    }

    iniciar() {
        setInterval(() => {
            this.vivir();
            this.actualizarUI();
        }, 1000);

        this.conectarControles();
    }

    vivir() {
        this.hambre -= 2;      
        this.energia -= 1;
        this.felicidad -= 1;
        if (this.hambre < 0) this.hambre = 0;
        if (this.energia < 0) this.energia = 0;
        if (this.felicidad < 0) this.felicidad = 0;
    }

    comer() {
        if (this.hambre < 100) this.hambre += 10;
        this.actualizarUI();
    }

    jugar() {
        if (this.energia <= 10) {
            alert("¡Estoy muy cansado!"); 
            return;
        }
        this.felicidad += 15;
        this.energia -= 10;
        if (this.felicidad > 100) this.felicidad = 100;
        this.actualizarUI();
    }

    dormir() {
        this.energia += 20;
        this.hambre -= 5;
        if (this.energia > 100) this.energia = 100;
        this.actualizarUI();
    }

    conectarControles() {
        this.configurarBoton('btn-comer', 'comiendo', () => this.comer());
        this.configurarBoton('btn-jugar', 'jugando', () => this.jugar());
        this.configurarBoton('btn-dormir', 'durmiendo', () => this.dormir());
    }

    configurarBoton(idBoton, idImagen, accionLogica) {
        const boton = document.getElementById(idBoton);
        const imagenElement = document.getElementById('pug-image');

        if (!boton) return;

        boton.addEventListener('mousedown', () => {
            accionLogica();
            // Al estar precargada, el cambio será instantáneo
            imagenElement.src = this.imagenes[idImagen];
        });

        boton.addEventListener('mouseup', () => {
            imagenElement.src = this.imagenes.normal;
        });

        boton.addEventListener('mouseleave', () => {
            imagenElement.src = this.imagenes.normal;
        });
    }

    actualizarUI() {
        document.getElementById('bar-hambre').value = this.hambre;
        document.getElementById('bar-energia').value = this.energia;
        document.getElementById('bar-felicidad').value = this.felicidad;

        let estadoTexto = "normal";
        if (this.hambre < 30) estadoTexto = "hambriento 🌭";
        else if (this.felicidad < 30) estadoTexto = "triste 😢";
        else if (this.energia < 20) estadoTexto = "muriendo de sueño 😴";
        
        document.getElementById('status-text').innerText = `${this.nombre} está ${estadoTexto}`;
    }
}

const cooper = new Pug("Cooper");
cooper.iniciar();
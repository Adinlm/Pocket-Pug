class Pug {
    constructor(nombre) {
        this.nombre = nombre;
        // Estadísticas
        this.hambre = 100;
        this.energia = 100;
        this.felicidad = 100;
        
        // Sistema de Progresión (Victoria)
        this.nivel = 1;
        this.xp = 0;
        this.xpParaSiguienteNivel = 100; // Necesitas 100 puntos para subir de nivel
        this.nivelMaximo = 5; // Si llegas aquí, ganas
        
        this.juegoTerminado = false; // Bandera para detener el juego

        // Rutas de imágenes (Nombres en minúscula como arreglamos antes)
        this.imagenes = {
            normal: "assets/pug_standard.png",
            comiendo: "assets/comer.png",
            durmiendo: "assets/dormir.png",
            jugando: "assets/jugar.png"
        };

        // Precarga de imágenes
        Object.values(this.imagenes).forEach(ruta => { const img = new Image(); img.src = ruta; });
    }

    iniciar() {
        // Bucle del juego
        this.loop = setInterval(() => {
            if (!this.juegoTerminado) {
                this.vivir();
                this.verificarEstado(); // Chequea si murió o ganó
                this.actualizarUI();
            }
        }, 1000);

        this.conectarControles();
    }

    vivir() {
        // Dificultad: Baja stats
        this.hambre -= 3;      
        this.energia -= 2;
        this.felicidad -= 2;
    }

    verificarEstado() {
        // 1. CONDICIÓN DE DERROTA: Si algo llega a 0
        if (this.hambre <= 0 || this.energia <= 0 || this.felicidad <= 0) {
            this.finalizarJuego(false); // false = Perdió
        }
    }

    ganarExperiencia(cantidad) {
        if (this.juegoTerminado) return;

        this.xp += cantidad;
        
        // Subir de nivel
        if (this.xp >= this.xpParaSiguienteNivel) {
            this.nivel++;
            this.xp = 0; // Reseteamos XP (o podrías acumularla)
            this.xpParaSiguienteNivel += 50; // Cada nivel es más difícil
            
            // Efecto visual (alerta simple por ahora)
            alert(`¡${this.nombre} subió a Nivel ${this.nivel}! 🎂`);

            // 2. CONDICIÓN DE VICTORIA
            if (this.nivel >= this.nivelMaximo) {
                this.finalizarJuego(true); // true = Ganó
            }
        }
    }

    // Acciones del Usuario
    comer() {
        if (this.juegoTerminado) return;
        if (this.hambre < 100) {
            this.hambre += 10;
            this.ganarExperiencia(10); // Comer da 10 XP
        }
        this.actualizarUI();
    }

    jugar() {
        if (this.juegoTerminado) return;
        if (this.energia <= 10) { alert("¡Muy cansado!"); return; }
        
        this.felicidad += 15;
        this.energia -= 10;
        if (this.felicidad > 100) this.felicidad = 100;
        
        this.ganarExperiencia(15); // Jugar da más XP (15)
        this.actualizarUI();
    }

    dormir() {
        if (this.juegoTerminado) return;
        this.energia += 20;
        this.hambre -= 5;
        if (this.energia > 100) this.energia = 100;
        
        this.ganarExperiencia(5); // Dormir da poca XP (5)
        this.actualizarUI();
    }

    // Función para manejar el Fin del Juego
    finalizarJuego(victoria) {
        this.juegoTerminado = true;
        clearInterval(this.loop); // Detiene el tiempo

        const overlay = document.getElementById('game-overlay');
        const titulo = document.getElementById('titulo-final');
        const mensaje = document.getElementById('mensaje-final');
        
        overlay.classList.remove('hidden'); // Muestra la pantalla oscura

        if (victoria) {
            titulo.innerText = "¡VICTORIA! 🏆";
            titulo.style.color = "#ffe66d"; // Dorado
            mensaje.innerText = `${this.nombre} ha crecido sano y fuerte hasta el Nivel ${this.nivel}. ¡Eres un gran cuidador!`;
        } else {
            titulo.innerText = "GAME OVER 💀";
            titulo.style.color = "#ff6b6b"; // Rojo
            
            // Mensaje personalizado según la causa
            let causa = "";
            if (this.hambre <= 0) causa = "murió de hambre.";
            else if (this.energia <= 0) causa = "colapsó de agotamiento.";
            else if (this.felicidad <= 0) causa = "se escapó de tristeza.";
            
            mensaje.innerText = `${this.nombre} ${causa} Lo siento.`;
        }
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
            if (this.juegoTerminado) return; // No hacer nada si ya terminó
            accionLogica();
            imagenElement.src = this.imagenes[idImagen];
        });

        boton.addEventListener('mouseup', () => {
             if (this.juegoTerminado) return;
            imagenElement.src = this.imagenes.normal;
        });
        
        boton.addEventListener('mouseleave', () => {
             if (this.juegoTerminado) return;
            imagenElement.src = this.imagenes.normal;
        });
    }

    actualizarUI() {
        // Actualizar barras
        document.getElementById('bar-hambre').value = this.hambre;
        document.getElementById('bar-energia').value = this.energia;
        document.getElementById('bar-felicidad').value = this.felicidad;
        
        // Actualizar Nivel
        document.getElementById('nivel-display').innerText = `Lvl ${this.nivel}`;

        // Texto de estado
        let estadoTexto = "normal";
        if (this.hambre < 30) estadoTexto = "hambriento 🌭";
        else if (this.felicidad < 30) estadoTexto = "triste 😢";
        else if (this.energia < 20) estadoTexto = "muriendo de sueño 😴";
        document.getElementById('status-text').innerText = `${this.nombre} está ${estadoTexto}`;
    }
}

const cooper = new Pug("Cooper");
cooper.iniciar();
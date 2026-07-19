const tablero = document.getElementById("tablero");
const dificultad = document.getElementById("dificultad");

const btnIniciar = document.getElementById("btnIniciar");
const btnReiniciar = document.getElementById("btnReiniciar");

const tiempo = document.getElementById("tiempo");
const movimientos = document.getElementById("movimientos");
const puntaje = document.getElementById("puntaje");

const tablaRanking = document.getElementById("ranking");

const emojis = [
    "🐺​","🦊​","🦝​","🐱​",
    "🦁​","🐯​","🐹​","🐵​",
    "​🐶","🐨","🐸","🐰​"
];

let cartas = [];
let primeraCarta = null;
let segundaCarta = null;
let bloquear = false;

let movimientosRealizados = 0;
let parejas = 0;
let tiempoJuego = 0;
let cronometro = null;

let totalParejas = 0;

let ranking = [];

btnIniciar.addEventListener("click", iniciarJuego);
btnReiniciar.addEventListener("click", iniciarJuego);

function iniciarJuego(){

    clearInterval(cronometro);

    tiempoJuego = 0;
    movimientosRealizados = 0;
    parejas = 0;

    tiempo.textContent = 0;
    movimientos.textContent = 0;
    puntaje.textContent = 0;

    primeraCarta = null;
    segundaCarta = null;
    bloquear = false;

    let cantidad;

    switch(dificultad.value){

        case "facil":
            cantidad = 4;
            tablero.style.gridTemplateColumns="repeat(4,80px)";
        break;

        case "medio":
            cantidad = 6;
            tablero.style.gridTemplateColumns="repeat(4,80px)";
        break;

        case "dificil":
            cantidad = 8;
            tablero.style.gridTemplateColumns="repeat(4,80px)";
        break;

        case "experto":
            cantidad = 10;
            tablero.style.gridTemplateColumns="repeat(5,80px)";
        break;
    }

    totalParejas = cantidad;

    cartas = [];

    for(let i=0;i<cantidad;i++){

        cartas.push(emojis[i]);
        cartas.push(emojis[i]);

    }

    cartas.sort(()=>Math.random()-0.5);

    tablero.innerHTML="";

    cartas.forEach((emoji)=>{

        const carta=document.createElement("div");

        carta.classList.add("carta");

        carta.dataset.valor=emoji;

        carta.innerHTML="?";

        carta.addEventListener("click",voltearCarta);

        tablero.appendChild(carta);

    });

    cronometro=setInterval(()=>{

        tiempoJuego++;

        tiempo.textContent=tiempoJuego;

    },1000);

}

function voltearCarta(){

    if(bloquear) return;

    if(this.classList.contains("volteada")) return;

    if(this.classList.contains("acertada")) return;

    this.classList.add("volteada");

    this.innerHTML=this.dataset.valor;

    if(primeraCarta==null){

        primeraCarta=this;

        return;

    }

    segundaCarta=this;

    bloquear=true;

    movimientosRealizados++;

    movimientos.textContent=movimientosRealizados;

    if(primeraCarta.dataset.valor===segundaCarta.dataset.valor){

        primeraCarta.classList.add("acertada");

        segundaCarta.classList.add("acertada");

        parejas++;

        puntaje.textContent=parejas*100;

        primeraCarta=null;

        segundaCarta=null;

        bloquear=false;

        if(parejas===totalParejas){

            clearInterval(cronometro);

            guardarRanking();

            setTimeout(()=>{

                alert("¡Ganaste!");

            },300);

        }

    }else{

        setTimeout(()=>{

            primeraCarta.classList.remove("volteada");
            segundaCarta.classList.remove("volteada");

            primeraCarta.innerHTML="?";
            segundaCarta.innerHTML="?";

            primeraCarta=null;
            segundaCarta=null;

            bloquear=false;

        },800);

    }

}

function guardarRanking(){

    let nombre=prompt("Ingresa tu nombre");

    if(nombre==null || nombre==""){

        nombre="Jugador";

    }

    ranking.push({

        nombre:nombre,
        puntos:parejas*100

    });

    ranking.sort((a,b)=>b.puntos-a.puntos);

    ranking=ranking.slice(0,10);

    mostrarRanking();

}

function mostrarRanking(){

    tablaRanking.innerHTML="";

    ranking.forEach((jugador,index)=>{

        tablaRanking.innerHTML+=`

        <tr>

            <td>${index+1}</td>

            <td>${jugador.nombre}</td>

            <td>${jugador.puntos}</td>

        </tr>

        `;

    });

}
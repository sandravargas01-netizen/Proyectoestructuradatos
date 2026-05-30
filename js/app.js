let personajes = JSON.parse(localStorage.getItem("personajes")) || [

{
id:1,
descripcion:"Genio multimillonario",
habilidades:["Tecnología","Vuelo"],
nombrePersonaje:"Iron Man",
url_imagen:"https://picsum.photos/300/250?random=1",
edad:45,
altura:185,
esVillano:false
},

{
id:2,
descripcion:"Titán Loco",
habilidades:["Fuerza","Poder"],
nombrePersonaje:"Thanos",
url_imagen:"https://picsum.photos/300/250?random=2",
edad:1000,
altura:250,
esVillano:true
}

];

const contenedor =
document.getElementById("contenedorTarjetas");

const formulario =
document.getElementById("formPersonaje");

if(formulario){

mostrarPersonajes();

formulario.addEventListener("submit",(e)=>{

e.preventDefault();

const nuevo = {

id: Date.now(),

nombrePersonaje:
document.getElementById("nombrePersonaje").value,

descripcion:
document.getElementById("descripcion").value,

habilidades:
document.getElementById("habilidades").value.split(","),

url_imagen:
document.getElementById("url_imagen").value,

edad:
Number(document.getElementById("edad").value),

altura:
Number(document.getElementById("altura").value),

esVillano:
document.getElementById("esVillano").checked

};

personajes.push(nuevo);

mostrarPersonajes();

formulario.reset();

});

}

function mostrarPersonajes(){

contenedor.innerHTML="";

personajes.forEach(personaje=>{

contenedor.innerHTML += `

<div class="card">

<img src="${personaje.url_imagen}">

<h3>${personaje.nombrePersonaje}</h3>

<p>${personaje.descripcion}</p>

<p>Edad: ${personaje.edad}</p>

<p>Altura: ${personaje.altura}</p>

<p>Villano:
${personaje.esVillano ? "Sí" : "No"}
</p>

<button onclick="editar(${personaje.id})">
Editar
</button>

<button onclick="eliminar(${personaje.id})">
Eliminar
</button>

</div>
`;

});

}

function eliminar(id){

const indice =
personajes.findIndex(
personaje => personaje.id === id
);

personajes.splice(indice,1);

mostrarPersonajes();

}

function editar(id){

const personaje =
personajes.find(
personaje => personaje.id === id
);

document.getElementById("nombrePersonaje").value =
personaje.nombrePersonaje;

document.getElementById("descripcion").value =
personaje.descripcion;

document.getElementById("habilidades").value =
personaje.habilidades.join(",");

document.getElementById("url_imagen").value =
personaje.url_imagen;

document.getElementById("edad").value =
personaje.edad;

document.getElementById("altura").value =
personaje.altura;

document.getElementById("esVillano").checked =
personaje.esVillano;

eliminar(id);

}

function ordenarNombre(){

personajes.sort(
(a,b)=>
a.nombrePersonaje.localeCompare(
b.nombrePersonaje
)
);

mostrarPersonajes();

}

function ordenarEdad(){

personajes.sort(
(a,b)=>
a.edad-b.edad
);

mostrarPersonajes();

}
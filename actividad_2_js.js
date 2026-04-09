// 1. Duplicar números
const numeros1 = [2, 4, 6, 8, 10];
const duplicados = numeros1.map(num => num * 2);
console.log(duplicados); // [4, 8, 12, 16, 20]

// 2. Convertir nombres a mayúsculas
const nombres2 = ["ana", "luis", "marta", "pedro"];
const enMayusculas = nombres2.map(nombre => nombre.toUpperCase());
console.log(enMayusculas);

// 3. Longitudes de palabras
const palabras3 = ["sol", "computador", "mesa", "javascript"];
const longitudes = palabras3.map(palabra => palabra.length);
console.log(longitudes); // [3, 10, 4, 10]

// 4. Filtrar números pares
const numeros4 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pares = numeros4.filter(num => num % 2 === 0);
console.log(pares);

// 5. Filtrar palabras largas (> 5 letras)
const palabras5 = ["casa", "ventana", "sol", "computadora", "luz"];
const largas = palabras5.filter(palabra => palabra.length > 5);
console.log(largas);

// 6. Filtrar estudiantes aprobados (nota >= 3.0)
const estudiantes = 
    [{ nombre: "Ana", nota: 4.5 },
    { nombre: "Luis", nota: 2.8 },
    { nombre: "Marta", nota: 3.7 },
    { nombre: "Carlos", nota: 2.5 }];

const aprobados = estudiantes.filter(est => est.nota >= 3.0);
console.log(aprobados);

// 7. Sumar números
const numeros7 = [5, 10, 15, 20];[span_9](end_span)
const sumaTotal = numeros7.reduce((acc, num) => acc + num, 0);
console.log(sumaTotal); [span_10](start_span)
// 50

// 8. Multiplicar números (producto)
const numeros8 = [2, 3, 4];[span_11](end_span)
const producto = numeros8.reduce((acc, num) => acc * num, 1);
console.log(producto); [span_12](start_span)
// 24

// 9. Contar total de letras
const palabras9 = ["hola", "mundo", "js"];
const totalLetras = palabras9.reduce((acc, palabra) => acc + palabra.length, 0);
console.log(totalLetras);

const numerosBase = [45, 12, 78, 3, 19, 1];

// 10. Orden ascendente
const ascendente = [...numerosBase].sort((a, b) => a - b);

// 11. Orden descendente
const descendente = [...numerosBase].sort((a, b) => b - a);

// 12. Orden alfabético
const nombres12 = ["Pedro", "Ana", "Luis", "Carlos", "Marta"];
const nombresOrdenados = [...nombres12].sort();

// 13. Ordenar objetos por precio
const productos = [
    { nombre: "Teclado", precio: 120000 },
    { nombre: "Mouse", precio: 50000 },
    { nombre: "Monitor", precio: 800000 },
    { nombre: "USB", precio: 30000 }
];
const productosBaratos = [...productos].sort((a, b) => a.precio - b.precio);

// 14. Menú de día de la semana
function diaSemana(num) {
    switch(num) {
        case 1: return "Lunes";
        case 2: return "Martes";
        case 3: return "Miércoles";
        case 4: return "Jueves";
        case 5: return "Viernes";
        case 6: return "Sábado";
        case 7: return "Domingo";
        default: return "Día no válido";
    }
}

// 15. Clasificación de color
function clasificarColor(color) {
    switch(color.toLowerCase()) {
        case "rojo": return "Color de alerta";
        case "verde": return "Color de avance";
        case "amarillo": return "Color de precaución";
        default: return "Color no reconocido";
    }
}

// 16. Tabla del 5
let i = 1;
while (i <= 10) {
    console.log(`5 x ${i} = ${5 * i}`);
    i++;
}

// 17. Cuenta regresiva
let cuenta = 10;
while (cuenta >= 1) {
    console.log(cuenta);
    cuenta--;
}
console.log("¡Despegue!");

// 18. Sumar hasta 100
let suma = 0, numeroActual = 1, contador = 0;
while (suma < 100) {
    console.log(`Sumando: ${numeroActual}`);
    suma += numeroActual;
    numeroActual++;
    contador++;
}
console.log(`Suma final: ${suma}, Números necesarios: ${contador}`);

// 19. Filter + Map
const numeros19 = [3, 8, 15, 20, 7, 12, 1, 30];
const resultado19 = numeros19
    .filter(n => n > 10)
    .map(n => n * 2);
console.log(resultado19); // [30, 40, 24, 60]

// 20. Ejercicio integrador
const ventas = [
    { producto: "Mouse", cantidad: 3, precio: 50000 },
    { producto: "Teclado", cantidad: 2, precio: 120000 },
    { producto: "Monitor", cantidad: 1, precio: 800000 },
    { producto: "USB", cantidad: 5, precio: 30000 }
];

// Pasos 1, 2 y 3
const procesadoVentas = ventas
    .filter(v => v.cantidad >= 2)
    .sort((a, b) => b.precio - a.precio)
    .map(v => `${v.producto} - Total: ${v.cantidad * v.precio}`);

// Paso 4: Valor total de todas las ventas
const valorTotalVentas = ventas.reduce((acc, v) => acc + (v.cantidad * v.precio), 0);
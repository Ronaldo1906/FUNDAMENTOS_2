// 1. Duplicar números
[span_0](start_span)const numeros1 = [2, 4, 6, 8, 10];[span_0](end_span)
const duplicados = numeros1.map(num => num * 2);
console.log(duplicados); // [4, 8, 12, 16, 20]

// 2. Convertir nombres a mayúsculas
[span_1](start_span)const nombres2 = ["ana", "luis", "marta", "pedro"];[span_1](end_span)
const enMayusculas = nombres2.map(nombre => nombre.toUpperCase());
console.log(enMayusculas);

// 3. Longitudes de palabras
[span_2](start_span)const palabras3 = ["sol", "computador", "mesa", "javascript"];[span_2](end_span)
[span_3](start_span)const longitudes = palabras3.map(palabra => palabra.length);[span_3](end_span)
console.log(longitudes); // [3, 10, 4, 10]

// 4. Filtrar números pares
[span_4](start_span)const numeros4 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];[span_4](end_span)
const pares = numeros4.filter(num => num % 2 === 0);
console.log(pares);

// 5. Filtrar palabras largas (> 5 letras)
[span_5](start_span)const palabras5 = ["casa", "ventana", "sol", "computadora", "luz"];[span_5](end_span)
[span_6](start_span)const largas = palabras5.filter(palabra => palabra.length > 5);[span_6](end_span)
console.log(largas);

// 6. Filtrar estudiantes aprobados (nota >= 3.0)
[span_7](start_span)const estudiantes = [[span_7](end_span)
    [span_8](start_span){ nombre: "Ana", nota: 4.5 },[span_8](end_span)
    { nombre: "Luis", nota: 2.8 },
    { nombre: "Marta", nota: 3.7 },
    { nombre: "Carlos", nota: 2.5 }
];
const aprobados = estudiantes.filter(est => est.nota >= 3.0);
console.log(aprobados);

// 7. Sumar números
[span_9](start_span)const numeros7 = [5, 10, 15, 20];[span_9](end_span)
const sumaTotal = numeros7.reduce((acc, num) => acc + num, 0);
console.log(sumaTotal); [span_10](start_span)// 50[span_10](end_span)

// 8. Multiplicar números (producto)
[span_11](start_span)const numeros8 = [2, 3, 4];[span_11](end_span)
const producto = numeros8.reduce((acc, num) => acc * num, 1);
console.log(producto); [span_12](start_span)// 24[span_12](end_span)

// 9. Contar total de letras
[span_13](start_span)const palabras9 = ["hola", "mundo", "js"];[span_13](end_span)
const totalLetras = palabras9.reduce((acc, palabra) => acc + palabra.length, 0);
console.log(totalLetras);

[span_14](start_span)const numerosBase = [45, 12, 78, 3, 19, 1];[span_14](end_span)

// 10. Orden ascendente
[span_15](start_span)const ascendente = [...numerosBase].sort((a, b) => a - b);[span_15](end_span)

// 11. Orden descendente
[span_16](start_span)const descendente = [...numerosBase].sort((a, b) => b - a);[span_16](end_span)

// 12. Orden alfabético
[span_17](start_span)const nombres12 = ["Pedro", "Ana", "Luis", "Carlos", "Marta"];[span_17](end_span)
const nombresOrdenados = [...nombres12].sort();

// 13. Ordenar objetos por precio
[span_18](start_span)const productos = [[span_18](end_span)
    { nombre: "Teclado", precio: 120000 },
    { nombre: "Mouse", precio: 50000 },
    { nombre: "Monitor", precio: 800000 },
    { nombre: "USB", precio: 30000 }
];
const productosBaratos = [...productos].sort((a, b) => a.precio - b.precio);

// 14. Menú de día de la semana
function diaSemana(num) {
    [span_19](start_span)switch(num) {[span_19](end_span)
        [span_20](start_span)case 1: return "Lunes";[span_20](end_span)
        case 2: return "Martes";
        case 3: return "Miércoles";
        case 4: return "Jueves";
        case 5: return "Viernes";
        [span_21](start_span)case 6: return "Sábado";[span_21](end_span)
        case 7: return "Domingo";
        [span_22](start_span)default: return "Día no válido";[span_22](end_span)
    }
}

// 15. Clasificación de color
function clasificarColor(color) {
    [span_23](start_span)switch(color.toLowerCase()) {[span_23](end_span)
        [span_24](start_span)case "rojo": return "Color de alerta";[span_24](end_span)
        case "verde": return "Color de avance";
        case "amarillo": return "Color de precaución";
        [span_25](start_span)default: return "Color no reconocido";[span_25](end_span)
    }
}

// 16. Tabla del 5
let i = 1;
[span_26](start_span)while (i <= 10) {[span_26](end_span)
    console.log(`5 x ${i} = ${5 * i}`);
    i++;
}

// 17. Cuenta regresiva
let cuenta = 10;
[span_27](start_span)while (cuenta >= 1) {[span_27](end_span)
    console.log(cuenta);
    cuenta--;
}
[span_28](start_span)console.log("¡Despegue!");[span_28](end_span)

// 18. Sumar hasta 100
[span_29](start_span)let suma = 0, numeroActual = 1, contador = 0;[span_29](end_span)
while (suma < 100) {
    [span_30](start_span)console.log(`Sumando: ${numeroActual}`);[span_30](end_span)
    suma += numeroActual;
    numeroActual++;
    contador++;
}
[span_31](start_span)console.log(`Suma final: ${suma}, Números necesarios: ${contador}`);[span_31](end_span)

// 19. Filter + Map
[span_32](start_span)const numeros19 = [3, 8, 15, 20, 7, 12, 1, 30];[span_32](end_span)
const resultado19 = numeros19
    [span_33](start_span).filter(n => n > 10)[span_33](end_span)
    [span_34](start_span).map(n => n * 2);[span_34](end_span)
console.log(resultado19); // [30, 40, 24, 60]

// 20. Ejercicio integrador
[span_35](start_span)const ventas = [[span_35](end_span)
    { producto: "Mouse", cantidad: 3, precio: 50000 },
    { producto: "Teclado", cantidad: 2, precio: 120000 },
    { producto: "Monitor", cantidad: 1, precio: 800000 },
    { producto: "USB", cantidad: 5, precio: 30000 }
];

// Pasos 1, 2 y 3
const procesadoVentas = ventas
    [span_36](start_span).filter(v => v.cantidad >= 2)[span_36](end_span)
    [span_37](start_span).sort((a, b) => b.precio - a.precio)[span_37](end_span)
    [span_38](start_span).map(v => `${v.producto} - Total: ${v.cantidad * v.precio}`);[span_38](end_span)

// Paso 4: Valor total de todas las ventas
[span_39](start_span)const valorTotalVentas = ventas.reduce((acc, v) => acc + (v.cantidad * v.precio), 0);[span_39](end_span)
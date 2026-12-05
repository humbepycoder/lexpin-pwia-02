// function downloadFile(filename, callback) {
//     setTimeout(() =>{

//         callback(filename);

//     }, 2000);

//     }

//     downloadFile('GTASA', (file) => {
//         console.log(`Iniciando descarga de archivo: ${file}`);
//         console.log(`Descarga completada: ${file}`);
// });

// el corregido

// function downloadFile(filename, callback) {
//   console.log(`Iniciando descarga de ${filename}`);   // inmediato

//   setTimeout(() => {
//     callback(`Descarga completada: ${filename}`);     // el mensaje completo
//   }, 2000);
// }

// downloadFile("GTASA", (mensaje) => {
//   console.log(mensaje);
// });

// downloadFile("MC", (mensaje) => {
//   console.log(mensaje);
// });

//otro más

// function uploadPhoto(photoName, callback) {
//     console.log(`Subiendo ${photoName}...`);

//     setTimeout(() => {
//         callback(`Subida completada: ${photoName}`, 2.5);

//     }, 3000);

// }

// //callback hell
// uploadPhoto('humbe.jpg', (mensaje, tamañoMb) => {
//     console.log(`${mensaje} tamaño: (${tamañoMb}MB)`);

//     uploadPhoto('josue.jpg', (mensaje, tamañoMb) => {
//     console.log(`${mensaje} tamaño: (${tamañoMb * 1024}KB)`);
// });
// });

// function boilWater(callback) {
//   setTimeout(() => {
//     callback();
//   }, 2000);
// }

// function grindCoffee(callback) {
//   setTimeout(() => {
//     callback();
//   }, 1500);
// }

// function serveCoffee(callback) {
//   setTimeout(() => {
//     callback();
//   }, 1000);
// }

// boilWater(() => {
//   console.log("Agua hervida.");

//   grindCoffee(() => {
//     console.log("Café molido.");

//     serveCoffee(() => {
//       console.log("Café listo para tomar.");
//     });
//   });
// });

// boilWater()                          // llamada 1 (arranca ya)
//   .then(() => {
//     console.log("Agua hervida.");
//     return grindCoffee();            // llamada 2 (se hace cuando termina la 1)
//   })
//   .then(() => {
//     console.log("Café molido.");
//     return serveCoffee();            // llamada 3 (se hace cuando termina la 2)
//   })
//   .then(() => {
//     console.log("Café listo.");
//   });

function paso1(valor) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const resultado = valor + 1;
      resolve(resultado); // Resuelve la promesa con este valor
    }, 1000);
  });
}

function paso2(valor) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const resultado = valor * 2;
      resolve(resultado);
    }, 1000);
  });
}

function paso3(valor) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const resultado = valor + 10;
      resolve(resultado);
    }, 1000);
  });
}

paso1(5)
  .then((res1) => {
    return paso2(res1); // El return pasa la promesa al siguiente .then()
  })
  .then((res2) => {
    return paso3(res2);
  })
  .then((res3) => {
    console.log("Listo:", res3); // (5 + 1) * 2 + 10 = 22
  })
  .catch((error) => {
    console.error("Algo falló en algún paso:", error);
  });

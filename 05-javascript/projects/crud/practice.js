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

function boilWater(callback) {
  setTimeout(() => {
    callback();
  }, 2000);
}

function grindCoffee(callback) {
  setTimeout(() => {
    callback();
  }, 1500);
}

function serveCoffee(callback) {
  setTimeout(() => {
    callback();
  }, 1000);
}

boilWater(() => {
  console.log("Agua hervida.");

  grindCoffee(() => {
    console.log("Café molido.");

    serveCoffee(() => {
      console.log("Café listo para tomar.");
    });
  });
});

boilWater()                          // llamada 1 (arranca ya)
  .then(() => {
    console.log("Agua hervida.");
    return grindCoffee();            // llamada 2 (se hace cuando termina la 1)
  })
  .then(() => {
    console.log("Café molido.");
    return serveCoffee();            // llamada 3 (se hace cuando termina la 2)
  })
  .then(() => {
    console.log("Café listo.");
  });

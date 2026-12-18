// Página física del PDF (cada página interior contiene una doble página impresa).
export const catalogs = [
  {
    id: 'herramientas', title: 'Herramientas para grúas', size: '39,4 MB',
    products: [
      { id: 'grapa', name: 'Grapa hidráulica', page: 16, alt: 'Grapa de dos valvas abierta sobre tierra', use: 'Para recoger y descargar materiales a granel, como tierra o arena.' },
      { id: 'horquilla', name: 'Horquilla para pallets', page: 23, alt: 'Grúa de camión moviendo una carga paletizada con horquilla', use: 'Para cargar y descargar mercadería paletizada desde el camión.' },
      { id: 'barreno', name: 'Barreno hidráulico', page: 29, alt: 'Barreno suspendido de una grúa durante una perforación', use: 'Para perforar el suelo al instalar postes, carteles o cercos.' },
    ],
  },
  {
    id: 'montaje', title: 'Accesorios de montaje', size: '23,6 MB',
    products: [
      { id: 'estabilizador', name: 'Estabilizador frontal', page: 18, alt: 'Apoyo frontal desplegado debajo de la cabina del camión', use: 'Agrega un punto de apoyo en la parte delantera del vehículo.' },
      { id: 'deposito', name: 'Depósito de aceite', page: 10, alt: 'Depósito hidráulico con detalle de sus conexiones', use: 'Para almacenar el aceite del circuito hidráulico. La elección depende del caudal y del espacio en el chasis.' },
      { id: 'enfriador', name: 'Enfriador de aceite', page: 11, alt: 'Enfriador de aceite hidráulico con ventilador', use: 'Ayuda a disipar el calor del aceite durante ciclos de trabajo prolongados.' },
    ],
  },
] as const

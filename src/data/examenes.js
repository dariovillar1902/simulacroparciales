// Catálogo de exámenes: año, asignatura y examen por ruta.
// Alimenta el rótulo de cada lámina y la navegación por año.
export const examenes = {
  '/tdh/1P': { anio: '3°', asignatura: 'Tecnología del Hormigón', examen: '1° Parcial' },
  '/tdh/2P': { anio: '3°', asignatura: 'Tecnología del Hormigón', examen: '2° Parcial' },
  '/tdh/Coloquio': { anio: '3°', asignatura: 'Tecnología del Hormigón', examen: 'Coloquio' },
  '/hidraulica/final': { anio: '3°', asignatura: 'Hidráulica General y Aplicada', examen: 'Final - Teoría' },
  '/pyvn/1P': { anio: '5°', asignatura: 'Puertos y Vías Navegables', examen: '1° Parcial' },
  '/pyvn/2P': { anio: '5°', asignatura: 'Puertos y Vías Navegables', examen: '2° Parcial' },
  '/pyvn/final': { anio: '5°', asignatura: 'Puertos y Vías Navegables', examen: 'Final' },
  '/metalicas/final': { anio: '5°', asignatura: 'Construcciones Metálicas y de Madera', examen: 'Final' },
  '/ferrocarriles/final': { anio: '5°', asignatura: 'Ferrocarriles', examen: 'Final' },
  '/ae2/final': { anio: '5°', asignatura: 'Análisis Estructural 2', examen: 'Final' },
  '/organizacion-obras/final-teoria': { anio: '5°', asignatura: 'Organización y Conducción de Obras', examen: 'Final - Teoría' },
  '/organizacion-obras/final-practica': { anio: '5°', asignatura: 'Organización y Conducción de Obras', examen: 'Final - Práctica' },
};

export const examenPorRuta = (pathname) => examenes[pathname === '/' ? '/tdh/1P' : pathname];

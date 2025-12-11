import { db } from './json-db.js';

export async function seedDatabase() {
    console.log('Sembrando base de datos con datos de ejemplo...');
    
    const estudiantesEjemplo = [
        {
            nombre: "Ana García López",
            matricula: "A123456",
            carrera: "Ingeniería de Sistemas",
            semestre: 5,
            email: "ana.garcia@example.com",
            telefono: "3101234567",
            fecha_nacimiento: "2002-05-15"
        },
        {
            nombre: "Carlos Rodríguez",
            matricula: "B789012",
            carrera: "Medicina",
            semestre: 3,
            email: "carlos.rodriguez@example.com",
            telefono: "3209876543",
            fecha_nacimiento: "2003-08-22"
        }
    ];
    
    try {
        for (const estudiante of estudiantesEjemplo) {
            await db.createEstudiante(estudiante);
        }
        
        console.log('Base de datos sembrada exitosamente');
        const estudiantes = await db.getAllEstudiantes();
        console.log(`Total estudiantes: ${estudiantes.length}`);
        
        return true;
    } catch (error) {
        console.error('Error sembrando base de datos:', error);
        return false;
    }
}

// Ejecutar solo si se llama directamente
if (import.meta.url === `file://${process.argv[1]}`) {
    const main = async () => {
        try {
            const success = await seedDatabase();
            if (success) {
                console.log('Proceso completado');
                process.exit(0);
            } else {
                process.exit(1);
            }
        } catch (error) {
            console.error('Error fatal:', error);
            process.exit(1);
        }
    };
    
    main();
}
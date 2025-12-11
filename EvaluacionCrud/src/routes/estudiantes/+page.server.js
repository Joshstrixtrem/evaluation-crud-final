import { db } from '$lib/server/db/json-db.js';
import { fail } from '@sveltejs/kit';

await db.initialize();

export async function load({ url }) {
    try {
        const filters = {};
        const carrera = url.searchParams.get('carrera');
        const semestre = url.searchParams.get('semestre');
        const activo = url.searchParams.get('activo');
        
        if (carrera) filters.carrera = carrera;
        if (semestre) filters.semestre = semestre;
        if (activo !== null) filters.activo = activo === 'true';
        
        const estudiantes = await db.getAllEstudiantes(filters);
        const stats = await db.getStats();
        
        return {
            estudiantes,
            filters: {
                carrera,
                semestre,
                activo
            },
            stats
        };
    } catch (error) {
        console.error('Error cargando estudiantes:', error);
        return {
            estudiantes: [],
            filters: {},
            stats: null,
            error: 'Error cargando estudiantes'
        };
    }
}

export const actions = {
    crear: async ({ request }) => {
        const formData = await request.formData();
        
        const estudiante = {
            nombre: formData.get('nombre'),
            matricula: formData.get('matricula'),
            carrera: formData.get('carrera'),
            semestre: Number.parseInt(formData.get('semestre')) || 1,
            email: formData.get('email'),
            telefono: formData.get('telefono'),
            fecha_nacimiento: formData.get('fecha_nacimiento')
        };
        
        try {
            const nuevoEstudiante = await db.createEstudiante(estudiante);
            
            return {
                success: true,
                message: `Estudiante "${nuevoEstudiante.nombre}" creado exitosamente`,
                estudiante: nuevoEstudiante
            };
        } catch (error) {
            console.error('Error creando estudiante:', error);
            return fail(400, {
                error: error.message,
                formData: estudiante
            });
        }
    },
    
    eliminar: async ({ request }) => {
        const formData = await request.formData();
        const id = formData.get('id');
        
        try {
            await db.deleteEstudiante(id, true);
            return {
                success: true,
                message: 'Estudiante eliminado exitosamente',
                id
            };
        } catch (error) {
            console.error('Error eliminando estudiante:', error);
            return fail(404, {
                error: error.message
            });
        }
    }
};
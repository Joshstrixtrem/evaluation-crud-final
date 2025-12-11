import { db } from '$lib/server/db/json-db.js';
import { error, fail } from '@sveltejs/kit';

await db.initialize();

export async function load({ params }) {
    const { id } = params;
    
    if (!id || Number.isNaN(Number(id))) {
        throw error(400, 'ID de estudiante inválido. Debe ser un número.');
    }
    
    try {
        const estudiante = await db.getEstudianteById(id);
        
        if (!estudiante.activo) {
            return {
                estudiante,
                message: 'Este estudiante ha sido marcado como inactivo'
            };
        }
        
        return { estudiante };
    } catch (err) {
        console.error('Error cargando estudiante:', err);
        throw error(404, {
            message: `Estudiante con ID ${id} no encontrado`,
            suggestion: 'Verifica el ID o regresa al listado de estudiantes'
        });
    }
}

export const actions = {
    actualizar: async ({ params, request }) => {
        const { id } = params;
        const formData = await request.formData();
        
        const updates = {
            nombre: formData.get('nombre'),
            carrera: formData.get('carrera'),
            semestre: Number.parseInt(formData.get('semestre')),
            email: formData.get('email'),
            telefono: formData.get('telefono'),
            fecha_nacimiento: formData.get('fecha_nacimiento')
        };
        
        try {
            const estudianteActualizado = await db.updateEstudiante(id, updates);
            
            return {
                success: true,
                message: 'Estudiante actualizado exitosamente',
                estudiante: estudianteActualizado
            };
        } catch (err) {
            console.error('Error actualizando estudiante:', err);
            return fail(400, {
                success: false,
                error: err.message,
                updates
            });
        }
    },
    
    eliminar: async ({ params, request }) => {
        const { id } = params;
        const formData = await request.formData();
        const softDelete = formData.get('softDelete') !== 'false';
        
        try {
            await db.deleteEstudiante(id, softDelete);
            
            return {
                success: true,
                message: softDelete 
                    ? 'Estudiante marcado como inactivo' 
                    : 'Estudiante eliminado permanentemente',
                redirect: '/estudiantes'
            };
        } catch (err) {
            console.error('Error eliminando estudiante:', err);
            return fail(400, {
                success: false,
                error: err.message
            });
        }
    }
};
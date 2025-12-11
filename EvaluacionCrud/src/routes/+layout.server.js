import { db } from '$lib/server/db/json-db.js';

// Inicializar base de datos al cargar el layout
await db.initialize();

export async function load() {
    try {
        const stats = await db.getStats();
        
        return {
            appInfo: {
                name: 'Gestor Académico',
                version: '1.0.0',
                author: 'Estudiante ISO',
                course: 'Arquitectura de Navegación - SvelteKit'
            },
            dbStats: stats
        };
    } catch (error) {
        console.error('Error cargando datos globales:', error);
        return {
            appInfo: {
                name: 'Gestor Académico',
                version: '1.0.0'
            },
            dbStats: null
        };
    }
}
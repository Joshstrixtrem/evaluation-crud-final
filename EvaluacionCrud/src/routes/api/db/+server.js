import { db } from '$lib/server/db/json-db.js';
import { json } from '@sveltejs/kit';
import fs from 'node:fs/promises';
import path from 'node:path';

await db.initialize();

export async function GET({ url }) {
    const action = url.searchParams.get('action') || 'stats';
    
    try {
        switch (action) {
            case 'stats': {
                const stats = await db.getStats();
                return json({
                    success: true,
                    timestamp: new Date().toISOString(),
                    data: stats
                });
            }
                
            case 'backup': {
                const backupCreated = await db.createBackup();
                return json({
                    success: backupCreated,
                    message: backupCreated 
                        ? 'Backup creado exitosamente' 
                        : 'Error creando backup',
                    timestamp: new Date().toISOString()
                });
            }
                
            case 'info': {
                const dbInfo = await db.initialize();
                return json({
                    success: true,
                    data: {
                        collections: Object.keys(dbInfo).filter(k => k !== 'metadata'),
                        metadata: dbInfo.metadata,
                        totalRecords: dbInfo.metadata.totalRecords
                    }
                });
            }
                
            default: {
                return json({
                    success: false,
                    error: 'Acción no válida',
                    availableActions: ['stats', 'backup', 'info']
                }, { status: 400 });
            }
        }
    } catch (error) {
        return json({
            success: false,
            error: error.message,
            timestamp: new Date().toISOString()
        }, { status: 500 });
    }
}

export async function POST({ request }) {
    try {
        const body = await request.json();
        const { action } = body;
        
        switch (action) {
            case 'seed': {
                const { seedDatabase } = await import('$lib/server/db/seed.js');
                const result = await seedDatabase();
                return json({
                    success: result,
                    message: result 
                        ? 'Base de datos sembrada exitosamente' 
                        : 'Error sembrando base de datos'
                });
            }
                
            case 'reset': {
                const dbPath = path.join(process.cwd(), 'data', 'database.json');
                try {
                    await fs.unlink(dbPath);
                    console.log('Base de datos eliminada');
                } catch (deleteError) {
                    if (deleteError.code === 'ENOENT') {
                        console.log('Base de datos no existía, creando nueva');
                    } else {
                        throw deleteError;
                    }
                }
                
                await db.initialize();
                return json({
                    success: true,
                    message: 'Base de datos reiniciada'
                });
            }
                
            default: {
                return json({
                    success: false,
                    error: 'Acción no válida'
                }, { status: 400 });
            }
        }
    } catch (error) {
        console.error('Error en API POST:', error);
        return json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(process.cwd(), 'data', 'database.json');

class JSONDatabase {
    db = null;
    initialized = false;

    async initialize() {
        try {
            await fs.access(DB_PATH);
            const data = await fs.readFile(DB_PATH, 'utf-8');
            this.db = JSON.parse(data);
        } catch (error) {
            console.error('Error al cargar base de datos:', error);
            this.db = {
                estudiantes: [],
                metadata: {
                    version: "1.0.0",
                    created: new Date().toISOString(),
                    lastModified: null,
                    totalRecords: 0
                }
            };
            await this.save();
        }
        this.initialized = true;
        return this.db;
    }

    async save() {
        if (!this.db) await this.initialize();
        
        this.db.metadata.lastModified = new Date().toISOString();
        this.db.metadata.totalRecords = this.db.estudiantes.length;
        
        try {
            await fs.writeFile(
                DB_PATH,
                JSON.stringify(this.db, null, 2),
                'utf-8'
            );
            await this.createBackup();
            return true;
        } catch (error) {
            console.error('Error guardando base de datos:', error);
            return false;
        }
    }

    async createBackup() {
        try {
            const backupDir = path.join(process.cwd(), 'data', 'backup');
            await fs.mkdir(backupDir, { recursive: true });
            
            const timestamp = new Date().toISOString()
                .replaceAll(/[:.]/g, '-')
                .slice(0, 19);
            
            const backupPath = path.join(backupDir, `backup-${timestamp}.json`);
            
            await fs.writeFile(
                backupPath,
                JSON.stringify(this.db, null, 2),
                'utf-8'
            );
            
            const files = await fs.readdir(backupDir);
            const backupFiles = files
                .filter(f => f.startsWith('backup-') && f.endsWith('.json'))
                .sort()
                .reverse();
            
            for (let i = 5; i < backupFiles.length; i++) {
                await fs.unlink(path.join(backupDir, backupFiles[i]));
            }
            
            return true;
        } catch (error) {
            console.error('Error creando backup:', error);
            return false;
        }
    }

    async getAllEstudiantes(filters = {}) {
        if (!this.initialized) await this.initialize();
        
        let estudiantes = this.db.estudiantes;
        
        if (filters.activo !== undefined) {
            estudiantes = estudiantes.filter(e => e.activo === filters.activo);
        }
        
        if (filters.carrera) {
            estudiantes = estudiantes.filter(e => 
                e.carrera.toLowerCase().includes(filters.carrera.toLowerCase())
            );
        }
        
        if (filters.semestre) {
            estudiantes = estudiantes.filter(e => e.semestre === Number.parseInt(filters.semestre));
        }
        
        return estudiantes;
    }

    async getEstudianteById(id) {
        if (!this.initialized) await this.initialize();
        
        const estudiante = this.db.estudiantes.find(e => 
            e.id === Number.parseInt(id) || e.id === id
        );
        
        if (!estudiante) {
            throw new Error(`Estudiante con ID ${id} no encontrado`);
        }
        
        return estudiante;
    }

    async createEstudiante(data) {
        if (!this.initialized) await this.initialize();
        
        if (!data.nombre || data.nombre.trim().length < 2) {
            throw new Error('El nombre debe tener al menos 2 caracteres');
        }
        
        if (!data.matricula || !/^[A-Z0-9]{6,10}$/.test(data.matricula)) {
            throw new Error('La matrícula debe tener 6-10 caracteres alfanuméricos');
        }
        
        if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            throw new Error('Email inválido');
        }
        
        const lastId = this.db.estudiantes.length > 0
            ? Math.max(...this.db.estudiantes.map(e => e.id))
            : 0;
        
        const nuevoEstudiante = {
            id: lastId + 1,
            ...data,
            activo: true,
            fecha_creacion: new Date().toISOString(),
            fecha_actualizacion: new Date().toISOString()
        };
        
        this.db.estudiantes.push(nuevoEstudiante);
        await this.save();
        
        return nuevoEstudiante;
    }

    async updateEstudiante(id, updates) {
        if (!this.initialized) await this.initialize();
        
        const index = this.db.estudiantes.findIndex(e => 
            e.id === Number.parseInt(id) || e.id === id
        );
        
        if (index === -1) {
            throw new Error(`Estudiante con ID ${id} no encontrado`);
        }
        
        this.db.estudiantes[index] = {
            ...this.db.estudiantes[index],
            ...updates,
            fecha_actualizacion: new Date().toISOString()
        };
        
        await this.save();
        return this.db.estudiantes[index];
    }

    async deleteEstudiante(id, softDelete = true) {
        if (!this.initialized) await this.initialize();
        
        const index = this.db.estudiantes.findIndex(e => 
            e.id === Number.parseInt(id) || e.id === id
        );
        
        if (index === -1) {
            throw new Error(`Estudiante con ID ${id} no encontrado`);
        }
        
        if (softDelete) {
            this.db.estudiantes[index].activo = false;
            this.db.estudiantes[index].fecha_eliminacion = new Date().toISOString();
        } else {
            this.db.estudiantes.splice(index, 1);
        }
        
        await this.save();
        return true;
    }

    async getStats() {
        if (!this.initialized) await this.initialize();
        
        const total = this.db.estudiantes.length;
        const activos = this.db.estudiantes.filter(e => e.activo).length;
        const porCarrera = {};
        
        this.db.estudiantes.forEach(estudiante => {
            if (!porCarrera[estudiante.carrera]) {
                porCarrera[estudiante.carrera] = 0;
            }
            porCarrera[estudiante.carrera]++;
        });
        
        return {
            total,
            activos,
            inactivos: total - activos,
            porCarrera,
            ultimaModificacion: this.db.metadata.lastModified
        };
    }
}

let dbInstance = null;

export function getDB() {
    if (!dbInstance) {
        dbInstance = new JSONDatabase();
    }
    return dbInstance;
}

export const db = getDB();
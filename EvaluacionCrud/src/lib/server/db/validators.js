export function validateEstudiante(data) {
    const errors = [];
    
    if (!data.nombre || data.nombre.trim().length < 2) {
        errors.push('El nombre debe tener al menos 2 caracteres');
    }
    
    if (!data.matricula || !/^[A-Z0-9]{6,10}$/.test(data.matricula)) {
        errors.push('Matrícula inválida (6-10 caracteres alfanuméricos)');
    }
    
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push('Email inválido');
    }
    
    if (data.semestre && (data.semestre < 1 || data.semestre > 12)) {
        errors.push('El semestre debe estar entre 1 y 12');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
}

export function formatEstudiante(data) {
    return {
        ...data,
        nombre: data.nombre?.trim(),
        matricula: data.matricula?.toUpperCase(),
        email: data.email?.toLowerCase(),
        semestre: data.semestre ? Number.parseInt(data.semestre) : 1
    };
}
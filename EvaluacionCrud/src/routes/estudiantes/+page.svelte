<script>
    import { enhance } from '$app/forms';
    export let data;
    
    import EstudianteCard from '$lib/components/EstudianteCard.svelte';
    
    let showForm = false;
    let formData = {
        nombre: '',
        matricula: '',
        carrera: 'Ingeniería de Sistemas',
        semestre: 1,
        email: '',
        telefono: '',
        fecha_nacimiento: ''
    };
    
    let filters = {
        carrera: data.filters.carrera || '',
        semestre: data.filters.semestre || '',
        activo: data.filters.activo || ''
    };
    
    const carreras = [
        'Ingeniería de Sistemas',
        'Ingeniería Civil',
        'Medicina',
        'Derecho',
        'Administración',
        'Arquitectura',
        'Contabilidad',
        'Psicología'
    ];
</script>

<div class="page-header">
    <h1>👥 Gestión de Estudiantes</h1>
    <p class="subtitle">Administra los estudiantes del sistema académico</p>
</div>

{#if data.error}
    <div class="alert alert-error">
        {data.error}
    </div>
{/if}

<!-- Filtros -->
<div class="filters-section card">
    <h3>🔍 Filtros</h3>
    <form method="GET" class="filters-form">
        <div class="filter-grid">
            <div class="form-group">
                <label for="carrera" class="form-label">Carrera</label>
                <select 
                    id="carrera" 
                    name="carrera" 
                    bind:value={filters.carrera}
                    class="form-input"
                >
                    <option value="">Todas las carreras</option>
                    {#each carreras as carrera}
                        <option value={carrera}>{carrera}</option>
                    {/each}
                </select>
            </div>
            
            <div class="form-group">
                <label for="semestre" class="form-label">Semestre</label>
                <select 
                    id="semestre" 
                    name="semestre" 
                    bind:value={filters.semestre}
                    class="form-input"
                >
                    <option value="">Todos los semestres</option>
                    {#each Array.from({length: 12}, (_, i) => i + 1) as sem}
                        <option value={sem}>{sem}° Semestre</option>
                    {/each}
                </select>
            </div>
            
            <div class="form-group">
                <label for="activo" class="form-label">Estado</label>
                <select 
                    id="activo" 
                    name="activo" 
                    bind:value={filters.activo}
                    class="form-input"
                >
                    <option value="">Todos</option>
                    <option value="true">Activos</option>
                    <option value="false">Inactivos</option>
                </select>
            </div>
        </div>
        
        <div class="filter-actions">
            <button type="submit" class="btn btn-primary">
                Aplicar Filtros
            </button>
            <a href="/estudiantes" class="btn">
                Limpiar Filtros
            </a>
        </div>
    </form>
</div>

<!-- Botón para mostrar formulario -->
<div class="form-toggle">
    <button 
        on:click={() => showForm = !showForm}
        class="btn btn-primary"
    >
        {showForm ? 'Cancelar' : 'Agregar Nuevo Estudiante'}
    </button>
</div>

<!-- Formulario de creación -->
{#if showForm}
    <div class="create-form card">
        <h2>Nuevo Estudiante</h2>
        
        <form method="POST" action="?/crear" use:enhance>
            <div class="form-grid">
                <div class="form-group">
                    <label for="nombre" class="form-label">Nombre Completo *</label>
                    <input 
                        type="text" 
                        id="nombre" 
                        name="nombre" 
                        bind:value={formData.nombre}
                        class="form-input"
                        required
                        placeholder="Ej: Juan Pérez García"
                    />
                </div>
                
                <div class="form-group">
                    <label for="matricula" class="form-label">Matrícula *</label>
                    <input 
                        type="text" 
                        id="matricula" 
                        name="matricula" 
                        bind:value={formData.matricula}
                        class="form-input"
                        required
                        placeholder="Ej: A123456"
                    />
                </div>
                
                <div class="form-group">
                    <label for="carrera" class="form-label">Carrera *</label>
                    <select 
                        id="carrera" 
                        name="carrera" 
                        bind:value={formData.carrera}
                        class="form-input"
                        required
                    >
                        {#each carreras as carrera}
                            <option value={carrera}>{carrera}</option>
                        {/each}
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="semestre" class="form-label">Semestre *</label>
                    <select 
                        id="semestre" 
                        name="semestre" 
                        bind:value={formData.semestre}
                        class="form-input"
                        required
                    >
                        {#each Array.from({length: 12}, (_, i) => i + 1) as sem}
                            <option value={sem}>{sem}°</option>
                        {/each}
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="email" class="form-label">Email *</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        bind:value={formData.email}
                        class="form-input"
                        required
                        placeholder="ejemplo@universidad.edu"
                    />
                </div>
                
                <div class="form-group">
                    <label for="telefono" class="form-label">Teléfono</label>
                    <input 
                        type="tel" 
                        id="telefono" 
                        name="telefono" 
                        bind:value={formData.telefono}
                        class="form-input"
                        placeholder="3101234567"
                    />
                </div>
                
                <div class="form-group">
                    <label for="fecha_nacimiento" class="form-label">Fecha de Nacimiento</label>
                    <input 
                        type="date" 
                        id="fecha_nacimiento" 
                        name="fecha_nacimiento" 
                        bind:value={formData.fecha_nacimiento}
                        class="form-input"
                    />
                </div>
            </div>
            
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">
                    💾 Guardar Estudiante
                </button>
                <button 
                    type="button" 
                    on:click={() => showForm = false}
                    class="btn"
                >
                    Cancelar
                </button>
            </div>
        </form>
    </div>
{/if}

<!-- Listado de estudiantes -->
<div class="students-section">
    <div class="section-header">
        <h2>📋 Listado de Estudiantes</h2>
        <span class="badge">{data.estudiantes.length} estudiantes</span>
    </div>
    
    {#if data.estudiantes.length === 0}
        <div class="empty-state">
            <div class="empty-icon"></div>
            <h3>No hay estudiantes registrados</h3>
            <p>Comienza agregando tu primer estudiante usando el botón de arriba.</p>
            <button 
                on:click={() => showForm = true}
                class="btn btn-primary"
            >
                Agregar Primer Estudiante
            </button>
        </div>
    {:else}
        <div class="students-grid">
            {#each data.estudiantes as estudiante}
                <EstudianteCard {estudiante} />
            {/each}
        </div>
    {/if}
</div>

<!-- Estadísticas -->
{#if data.stats}
    <div class="stats-card card">
        <h3>Resumen</h3>
        <div class="stats-summary">
            <div class="stat-item">
                <span class="stat-label">Total:</span>
                <span class="stat-value">{data.stats.total}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Activos:</span>
                <span class="stat-value">{data.stats.activos}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Inactivos:</span>
                <span class="stat-value">{data.stats.inactivos}</span>
            </div>
        </div>
    </div>
{/if}

<style>
    .page-header {
        margin-bottom: 2rem;
        text-align: center;
    }
    
    .page-header h1 {
        font-size: 2rem;
        margin-bottom: 0.5rem;
    }
    
    .subtitle {
        color: var(--gray);
    }
    
    .filters-section {
        margin-bottom: 2rem;
    }
    
    .filters-section h3 {
        margin-bottom: 1rem;
    }
    
    .filter-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin-bottom: 1rem;
    }
    
    .filter-actions {
        display: flex;
        gap: 0.5rem;
    }
    
    .form-toggle {
        margin-bottom: 1rem;
        text-align: center;
    }
    
    .create-form {
        margin-bottom: 2rem;
        animation: slideDown 0.3s ease;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .create-form h2 {
        margin-bottom: 1.5rem;
    }
    
    .form-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1rem;
        margin-bottom: 1.5rem;
    }
    
    .form-actions {
        display: flex;
        gap: 0.5rem;
    }
    
    .students-section {
        margin-bottom: 2rem;
    }
    
    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }
    
    .badge {
        background: var(--primary);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: 1rem;
        font-size: 0.875rem;
        font-weight: 500;
    }
    
    .empty-state {
        text-align: center;
        padding: 3rem;
        background: #f8fafc;
        border-radius: 0.5rem;
        border: 2px dashed #cbd5e1;
    }
    
    .empty-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
    }
    
    .empty-state h3 {
        margin-bottom: 0.5rem;
        color: var(--dark);
    }
    
    .empty-state p {
        color: var(--gray);
        margin-bottom: 1.5rem;
    }
    
    .students-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
        gap: 1.5rem;
    }
    
    .stats-card {
        margin-top: 2rem;
    }
    
    .stats-summary {
        display: flex;
        gap: 2rem;
        justify-content: center;
    }
    
    .stat-item {
        text-align: center;
    }
    
    .stat-label {
        display: block;
        font-size: 0.875rem;
        color: var(--gray);
        margin-bottom: 0.25rem;
    }
    
    .stat-value {
        font-size: 1.5rem;
        font-weight: bold;
        color: var(--primary);
    }
</style>
<script>
    export let data;
</script>

<div class="hero">
    <h1>Mini-Gestor de Recursos</h1>
    <p class="subtitle">Sistema de gestion academica con SvelteKit + JSON Database</p>
</div>

<div class="features">
    <div class="feature-card">
        <div class="feature-icon">Gestión</div>
        <h3>Gestion Completa</h3>
        <p>CRUD completo de estudiantes con validaciones y formularios optimizados.</p>
    </div>
    
    <div class="feature-card">
        <div class="feature-icon">Rutas</div>
        <h3>Rutas Dinamicas</h3>
        <p>Sistema de navegacion con rutas dinamicas y manejo de errores 404.</p>
    </div>
    
    <div class="feature-card">
        <div class="feature-icon">Base</div>
        <h3>JSON Database</h3>
        <p>Base de datos local con archivos JSON, backups automaticos y validacion.</p>
    </div>
</div>

<div class="stats-section">
    <h2>Estadisticas del Sistema</h2>
    
    {#if data.dbStats}
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number">{data.dbStats.total}</div>
                <div class="stat-label">Total Estudiantes</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-number">{data.dbStats.activos}</div>
                <div class="stat-label">Estudiantes Activos</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-number">{data.dbStats.inactivos}</div>
                <div class="stat-label">Estudiantes Inactivos</div>
            </div>
        </div>
        
        <div class="quick-actions">
            <a href="/estudiantes" class="btn btn-primary">
                Ver Todos los Estudiantes
            </a>
            
            <a href="/estudiantes?crear=true" class="btn btn-secondary">
                Agregar Nuevo Estudiante
            </a>
            
            <a href="/api/db?action=stats" target="_blank" class="btn">
                Ver Estadisticas Detalladas
            </a>
        </div>
    {:else}
        <div class="alert alert-error">
            No se pudieron cargar las estadisticas. Verifica la base de datos.
        </div>
    {/if}
</div>

<style>
    .hero {
        text-align: center;
        margin-bottom: 3rem;
        padding: 2rem 0;
    }
    
    .hero h1 {
        font-size: 2.5rem;
        margin-bottom: 1rem;
        color: #1f2937;
    }
    
    .subtitle {
        font-size: 1.25rem;
        color: #6b7280;
        max-width: 600px;
        margin: 0 auto;
    }
    
    .features {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
        margin-bottom: 3rem;
    }
    
    .feature-card {
        background: white;
        padding: 2rem;
        border-radius: 0.5rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        text-align: center;
    }
    
    .feature-icon {
        font-size: 2rem;
        margin-bottom: 1rem;
        font-weight: bold;
        color: #3b82f6;
    }
    
    .feature-card h3 {
        margin-bottom: 1rem;
        color: #1f2937;
    }
    
    .stats-section {
        background: white;
        padding: 2rem;
        border-radius: 0.5rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    
    .stats-section h2 {
        margin-bottom: 2rem;
        text-align: center;
    }
    
    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin-bottom: 2rem;
    }
    
    .stat-card {
        text-align: center;
        padding: 1.5rem;
        background: #f8fafc;
        border-radius: 0.5rem;
    }
    
    .stat-number {
        font-size: 2rem;
        font-weight: bold;
        color: #3b82f6;
        margin-bottom: 0.5rem;
    }
    
    .stat-label {
        color: #6b7280;
        font-size: 0.875rem;
    }
    
    .quick-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
    }
    
    .btn {
        display: inline-block;
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 0.375rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
        text-decoration: none;
    }
    
    .btn-primary {
        background-color: #3b82f6;
        color: white;
    }
    
    .btn-primary:hover {
        background-color: #1d4ed8;
    }
    
    .btn-secondary {
        background: #10b981;
        color: white;
    }
    
    .btn-secondary:hover {
        opacity: 0.9;
    }
    
    .alert {
        padding: 1rem;
        border-radius: 0.375rem;
        margin-bottom: 1rem;
    }
    
    .alert-error {
        background-color: #fee2e2;
        color: #991b1b;
        border: 1px solid #fecaca;
    }
</style>
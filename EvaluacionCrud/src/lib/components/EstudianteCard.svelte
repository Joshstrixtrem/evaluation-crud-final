<script>
    export let estudiante;
    export let showActions = true;
    
    import { enhance } from '$app/forms';
</script>

<div class="estudiante-card">
    <div class="card-header">
        <h3>{estudiante.nombre}</h3>
        <span class="matricula">{estudiante.matricula}</span>
    </div>
    
    <div class="card-body">
        <div class="info-grid">
            <div class="info-item">
                <span class="label">Carrera:</span>
                <span class="value">{estudiante.carrera}</span>
            </div>
            <div class="info-item">
                <span class="label">Semestre:</span>
                <span class="value badge">{estudiante.semestre}</span>
            </div>
            <div class="info-item">
                <span class="label">Email:</span>
                <span class="value">{estudiante.email}</span>
            </div>
            <div class="info-item">
                <span class="label">Teléfono:</span>
                <span class="value">{estudiante.telefono || 'No especificado'}</span>
            </div>
        </div>
        
        {#if showActions}
            <div class="card-actions">
                <a href="/estudiantes/{estudiante.id}" class="btn btn-primary">
                    Ver Detalles
                </a>
                
                <form method="POST" action="/estudiantes?/eliminar" use:enhance style="display: inline;">
                    <input type="hidden" name="id" value={estudiante.id} />
                    <button type="submit" class="btn btn-danger">
                        Eliminar
                    </button>
                </form>
            </div>
        {/if}
    </div>
</div>

<style>
    .estudiante-card {
        background: white;
        border-radius: 0.5rem;
        overflow: hidden;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s, box-shadow 0.2s;
    }
    
    .estudiante-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    
    .card-header {
        background: #3b82f6;
        color: white;
        padding: 1rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .card-header h3 {
        margin: 0;
        font-size: 1.25rem;
    }
    
    .matricula {
        background: rgba(255, 255, 255, 0.2);
        padding: 0.25rem 0.5rem;
        border-radius: 0.25rem;
        font-size: 0.875rem;
    }
    
    .card-body {
        padding: 1rem;
    }
    
    .info-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.75rem;
        margin-bottom: 1rem;
    }
    
    .info-item {
        display: flex;
        flex-direction: column;
    }
    
    .label {
        font-size: 0.875rem;
        color: #6b7280;
        margin-bottom: 0.25rem;
    }
    
    .value {
        font-weight: 500;
    }
    
    .badge {
        display: inline-block;
        background: #3b82f6;
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 0.25rem;
        font-size: 0.875rem;
    }
    
    .card-actions {
        display: flex;
        gap: 0.5rem;
        margin-top: 1rem;
    }
</style>
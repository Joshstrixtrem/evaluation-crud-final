<script>
    import { enhance } from '$app/forms';
    import { page } from '$app/stores';
    export let data;
    
    let editMode = false;
    let editData = {};
    let showDeleteConfirm = false;
    
    // Inicializar datos de edición
    $: if (data.estudiante && !editMode) {
        editData = { ...data.estudiante };
    }
</script>

<div class="detail-page">
    <!-- Encabezado -->
    <div class="header-section">
        <a href="/estudiantes" class="back-link">← Volver al listado</a>
        
        <div class="header-actions">
            <button 
                on:click={() => editMode = !editMode}
                class="btn {editMode ? 'btn-danger' : 'btn-primary'}"
            >
                {editMode ? 'Cancelar Edición' : '✏️ Editar Estudiante'}
            </button>
            
            <button 
                on:click={() => showDeleteConfirm = true}
                class="btn btn-danger"
            >
                Eliminar
            </button>
        </div>
    </div>
    
    <!-- Mensajes -->
    {#if data.message}
        <div class="alert alert-warning">
            {data.message}
        </div>
    {/if}
    
    <!-- Vista normal o edición -->
    {#if !editMode}
        <!-- Vista de detalles -->
        <div class="detail-card card">
            <div class="detail-header">
                <h1>{data.estudiante.nombre}</h1>
                <div class="detail-badges">
                    <span class="badge badge-matricula">
                        {data.estudiante.matricula}
                    </span>
                    <span class="badge badge-carrera">
                        {data.estudiante.carrera}
                    </span>
                    <span class="badge badge-semestre">
                        {data.estudiante.semestre}° Semestre
                    </span>
                    {#if !data.estudiante.activo}
                        <span class="badge badge-inactive">
                            Inactivo
                        </span>
                    {:else}
                        <span class="badge badge-active">
                            Activo
                        </span>
                    {/if}
                </div>
            </div>
            
            <div class="detail-body">
                <div class="info-section">
                    <h3>Información Personal</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="label">Email:</span>
                            <span class="value">
                                <a href="mailto:{data.estudiante.email}">
                                    {data.estudiante.email}
                                </a>
                            </span>
                        </div>
                        
                        {#if data.estudiante.telefono}
                            <div class="info-item">
                                <span class="label">Teléfono:</span>
                                <span class="value">
                                    <a href="tel:{data.estudiante.telefono}">
                                        {data.estudiante.telefono}
                                    </a>
                                </span>
                            </div>
                        {/if}
                        
                        {#if data.estudiante.fecha_nacimiento}
                            <div class="info-item">
                                <span class="label">Fecha Nacimiento:</span>
                                <span class="value">
                                    {new Date(data.estudiante.fecha_nacimiento).toLocaleDateString('es-ES', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </span>
                            </div>
                        {/if}
                    </div>
                </div>
                
                <div class="info-section">
                    <h3>Información del Sistema</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="label">Fecha Creación:</span>
                            <span class="value">
                                {new Date(data.estudiante.fecha_creacion).toLocaleString('es-ES')}
                            </span>
                        </div>
                        
                        <div class="info-item">
                            <span class="label">Última Actualización:</span>
                            <span class="value">
                                {new Date(data.estudiante.fecha_actualizacion).toLocaleString('es-ES')}
                            </span>
                        </div>
                        
                        {#if data.estudiante.fecha_eliminacion}
                            <div class="info-item">
                                <span class="label">Fecha Eliminación:</span>
                                <span class="value">
                                    {new Date(data.estudiante.fecha_eliminacion).toLocaleString('es-ES')}
                                </span>
                            </div>
                        {/if}
                    </div>
                </div>
            </div>
        </div>
    {:else}
        <!-- Formulario de edición -->
        <div class="edit-form card">
            <h2>Editar Estudiante</h2>
            
            <form method="POST" action="?/actualizar" use:enhance>
                <div class="form-grid">
                    <div class="form-group">
                        <label for="nombre" class="form-label">Nombre Completo</label>
                        <input 
                            type="text" 
                            id="nombre" 
                            name="nombre" 
                            bind:value={editData.nombre}
                            class="form-input"
                            required
                        />
                    </div>
                    
                    <div class="form-group">
                        <label for="carrera" class="form-label">Carrera</label>
                        <select 
                            id="carrera" 
                            name="carrera" 
                            bind:value={editData.carrera}
                            class="form-input"
                            required
                        >
                            <option value="Ingeniería de Sistemas">Ingeniería de Sistemas</option>
                            <option value="Ingeniería Civil">Ingeniería Civil</option>
                            <option value="Medicina">Medicina</option>
                            <option value="Derecho">Derecho</option>
                            <option value="Administración">Administración</option>
                            <option value="Arquitectura">Arquitectura</option>
                            <option value="Contabilidad">Contabilidad</option>
                            <option value="Psicología">Psicología</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="semestre" class="form-label">Semestre</label>
                        <select 
                            id="semestre" 
                            name="semestre" 
                            bind:value={editData.semestre}
                            class="form-input"
                            required
                        >
                            {#each Array.from({length: 12}, (_, i) => i + 1) as sem}
                                <option value={sem}>{sem}°</option>
                            {/each}
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="email" class="form-label">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            bind:value={editData.email}
                            class="form-input"
                            required
                        />
                    </div>
                    
                    <div class="form-group">
                        <label for="telefono" class="form-label">Teléfono</label>
                        <input 
                            type="tel" 
                            id="telefono" 
                            name="telefono" 
                            bind:value={editData.telefono}
                            class="form-input"
                            placeholder="3101234567"
                        />
                    </div>
                    
                    <div class="form-group">
                        <label for="fecha_nacimiento" class="form-label">Fecha Nacimiento</label>
                        <input 
                            type="date" 
                            id="fecha_nacimiento" 
                            name="fecha_nacimiento" 
                            bind:value={editData.fecha_nacimiento}
                            class="form-input"
                        />
                    </div>
                </div>
                
                <div class="form-actions">
                    <button type="submit" class="btn btn-primary">
                        Guardar Cambios
                    </button>
                    <button 
                        type="button" 
                        on:click={() => editMode = false}
                        class="btn"
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    {/if}
</div>

<!-- Modal de confirmación de eliminación -->
{#if showDeleteConfirm}
    <div class="modal-overlay">
        <div class="modal card">
            <h3>Confirmar Eliminación</h3>
            <p>
                ¿Estás seguro de que deseas eliminar a 
                <strong>{data.estudiante.nombre}</strong>?
            </p>
            
            <form method="POST" action="?/eliminar" use:enhance>
                <div class="form-group">
                    <label class="form-label">
                        <input 
                            type="checkbox" 
                            name="softDelete" 
                            value="true" 
                            checked 
                        />
                        Eliminación suave (marcar como inactivo)
                    </label>
                    <small class="form-help">
                        Con eliminación suave, el estudiante se marca como inactivo pero 
                        se mantiene en la base de datos.
                    </small>
                </div>
                
                <div class="modal-actions">
                    <button type="submit" class="btn btn-danger">
                        Sí, Eliminar
                    </button>
                    <button 
                        type="button" 
                        on:click={() => showDeleteConfirm = false}
                        class="btn"
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    </div>
{/if}

<style>
    .detail-page {
        max-width: 800px;
        margin: 0 auto;
    }
    
    .header-section {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
    }
    
    .back-link {
        color: var(--primary);
        text-decoration: none;
        font-weight: 500;
    }
    
    .back-link:hover {
        text-decoration: underline;
    }
    
    .header-actions {
        display: flex;
        gap: 0.5rem;
    }
    
    .detail-card {
        animation: fadeIn 0.3s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .detail-header {
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 2px solid var(--border);
    }
    
    .detail-header h1 {
        margin-bottom: 1rem;
        color: var(--dark);
    }
    
    .detail-badges {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
    }
    
    .badge {
        padding: 0.25rem 0.75rem;
        border-radius: 1rem;
        font-size: 0.875rem;
        font-weight: 500;
    }
    
    .badge-matricula {
        background: #dbeafe;
        color: #1e40af;
    }
    
    .badge-carrera {
        background: #dcfce7;
        color: #166534;
    }
    
    .badge-semestre {
        background: #fef3c7;
        color: #92400e;
    }
    
    .badge-active {
        background: #d1fae5;
        color: #065f46;
    }
    
    .badge-inactive {
        background: #fee2e2;
        color: #991b1b;
    }
    
    .detail-body {
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }
    
    .info-section h3 {
        margin-bottom: 1rem;
        color: var(--dark);
        font-size: 1.25rem;
    }
    
    .info-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1rem;
    }
    
    .info-item {
        display: flex;
        flex-direction: column;
    }
    
    .label {
        font-size: 0.875rem;
        color: var(--gray);
        margin-bottom: 0.25rem;
    }
    
    .value {
        font-weight: 500;
        color: var(--dark);
    }
    
    .value a {
        color: var(--primary);
        text-decoration: none;
    }
    
    .value a:hover {
        text-decoration: underline;
    }
    
    .edit-form {
        animation: slideIn 0.3s ease;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-10px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .edit-form h2 {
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
    
    /* Modal */
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.2s ease;
    }
    
    .modal {
        max-width: 500px;
        width: 90%;
        animation: slideUp 0.3s ease;
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .modal h3 {
        margin-bottom: 1rem;
        color: var(--danger);
    }
    
    .modal p {
        margin-bottom: 1.5rem;
        line-height: 1.6;
    }
    
    .form-help {
        display: block;
        color: var(--gray);
        font-size: 0.875rem;
        margin-top: 0.25rem;
    }
    
    .modal-actions {
        display: flex;
        gap: 0.5rem;
        margin-top: 1.5rem;
    }
</style>
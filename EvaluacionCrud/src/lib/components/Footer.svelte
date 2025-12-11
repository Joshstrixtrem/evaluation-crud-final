<footer class="footer">
    <div class="container">
        <div class="footer-content">
            <div class="footer-section">
                <h3>Gestor Académico</h3>
                <p>Sistema de gestión de estudiantes</p>
                <p>ISO - Ingeniería de Software</p>
            </div>
            
            <div class="footer-section">
                <h3>Tecnologías</h3>
                <p>SvelteKit + JSON DB</p>
                <p>CRUD Completo</p>
                <p>Rutas Dinámicas</p>
            </div>
            
            <div class="footer-section">
                <h3>Entrega</h3>
                <p>Jueves 11 Diciembre 2025</p>
                <p>Profesor: Isaac Galviz</p>
            </div>
        </div>
        
        <div class="footer-bottom">
            <p>© 2025 Mini-Gestor de Recursos. Todos los derechos reservados.</p>
        </div>
    </div>
</footer>

<style>
    .footer {
        background: #1f2937;
        color: white;
        padding: 3rem 0 1rem;
        margin-top: 3rem;
    }
    
    .footer-content {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 2rem;
        margin-bottom: 2rem;
    }
    
    .footer-section h3 {
        margin-bottom: 1rem;
        color: #f9fafb;
    }
    
    .footer-section p {
        margin-bottom: 0.5rem;
        color: #d1d5db;
    }
    
    .footer-bottom {
        border-top: 1px solid #374151;
        padding-top: 1rem;
        text-align: center;
        color: #9ca3af;
    }
</style>
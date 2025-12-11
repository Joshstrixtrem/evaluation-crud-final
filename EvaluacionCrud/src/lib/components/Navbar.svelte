<script>
    import { page } from '$app/stores';
</script>

<nav class="navbar">
    <div class="container">
        <a href="/" class="logo">Gestor Académico</a>
        
        <div class="nav-links">
            <a 
                href="/" 
                class:active={$page.url.pathname === '/'}
            >
                Inicio
            </a>
            <a 
                href="/estudiantes" 
                class:active={$page.url.pathname === '/estudiantes' || $page.url.pathname.startsWith('/estudiantes/')}
            >
                Estudiantes
            </a>
            <a 
                href="/api/db?action=stats" 
                target="_blank"
                class="stats-link"
            >
                Estadísticas
            </a>
        </div>
    </div>
</nav>

<style>
    .navbar {
        background: white;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        padding: 1rem 0;
        position: sticky;
        top: 0;
        z-index: 100;
    }
    
    .navbar .container {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .logo {
        font-size: 1.5rem;
        font-weight: bold;
        color: #3b82f6;
        text-decoration: none;
    }
    
    .nav-links {
        display: flex;
        gap: 2rem;
        align-items: center;
    }
    
    .nav-links a {
        text-decoration: none;
        color: #6b7280;
        padding: 0.5rem 0;
        position: relative;
        transition: color 0.2s;
    }
    
    .nav-links a:hover {
        color: #3b82f6;
    }
    
    .nav-links a.active {
        color: #3b82f6;
        font-weight: 500;
    }
    
    .nav-links a.active::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 2px;
        background-color: #3b82f6;
    }
    
    .stats-link {
        background: #3b82f6;
        color: white !important;
        padding: 0.5rem 1rem !important;
        border-radius: 0.375rem;
    }
    
    .stats-link:hover {
        background: #1d4ed8;
    }
</style>
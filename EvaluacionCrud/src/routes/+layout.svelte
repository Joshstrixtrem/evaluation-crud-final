<script>
    import Navbar from '$lib/components/Navbar.svelte';
    import Footer from '$lib/components/Footer.svelte';
    import '../app.css';
</script>

<Navbar />

<main class="container">
    <slot />
</main>

<Footer />

<style>
    main {
        min-height: calc(100vh - 200px);
        padding: 2rem 0;
    }
</style>
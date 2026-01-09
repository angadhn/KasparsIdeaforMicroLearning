<script lang="ts">
	import '../app.css';
</script>

<div class="app-container">
	<slot />
</div>

<style>
	.app-container {
		width: 100%;
		height: 100vh;
		height: 100dvh; /* Dynamic viewport height for mobile */
		background: #0a0a0f;
		overflow: hidden;
	}
</style>

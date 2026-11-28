<script lang="ts">
	import '../app.css';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import DisclaimerModal from '#lib/components/DisclaimerModal.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<title>Advocate Saksham Anand | Patna High Court & District Courts • Bihar</title>
	<meta name="description" content="Advocate Saksham Anand — Independent legal practice before the Patna High Court and District Courts across Bihar. Criminal, bail, writ petitions, property, divorce, civil, cyber, and legal drafting." />
</svelte:head>

<div class="site-wrapper">
	<Header />
	<main class="site-main">
		{@render children()}
	</main>
	<Footer />
	<DisclaimerModal />
</div>

<style>
	.site-wrapper {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.site-main {
		flex: 1;
	}
</style>

<template>
	<footer class="TheFooter l-wrapper">
		<p>&copy; {{ new Date().getFullYear() }} {{ authorName }}</p>
		<a href="/imprint/">Imprint</a>
	</footer>
</template>

<style>
.TheFooter {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 0.5rem 2rem;
	padding-block: 2rem;
	color: var(--muted);
	font-size: 1rem;
}
</style>

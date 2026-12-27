<template>
	<div>
		<TheHeader />
		<main id="content" class="NotFound l-wrapper">
			<h1>{{ title }}</h1>
			<p>
				<a href="/">Back to the homepage</a>
			</p>
		</main>
		<TheFooter />
	</div>
</template>

<script setup lang="ts">
defineProps<{
	title: string;
}>();
</script>

<style>
.NotFound {
	padding-block: var(--section);

	h1 {
		margin-bottom: 1.5rem;
		font-size: clamp(2.25rem, 6vw, 4rem);
	}
}
</style>

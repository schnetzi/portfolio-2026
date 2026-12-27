<template>
	<figure class="ProjectFigure">
		<figcaption>{{ caption }}</figcaption>
		<slot />
	</figure>
</template>

<script setup lang="ts">
defineProps<{
	caption: string;
}>();
</script>

<style>
.ProjectFigure {
	container-type: inline-size;
	margin-top: 2.5rem;
	max-width: 44rem;
	font-size: 1rem;
	line-height: 1.5;

	figcaption {
		margin-bottom: 1rem;
		font-weight: 700;
	}

	fieldset {
		min-width: 0;
		border: 0;
	}

	@media print {
		display: none;
	}
}

.ProjectFigure__label {
	color: var(--muted);
	font-size: 0.875rem;
}
</style>

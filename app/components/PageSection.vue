<template>
	<section :id="id" class="PageSection l-wrapper l-columns" :aria-labelledby="`${id}-title`">
		<h2 :id="`${id}-title`">
			{{ title }}
		</h2>
		<div>
			<slot />
		</div>
	</section>
</template>

<script setup lang="ts">
defineProps<{
	id: string;
	title: string;
}>();
</script>

<style>
.PageSection {
	row-gap: 2rem;
	margin-top: var(--section);

	> h2 {
		align-self: start;

		@media (width >= 56rem) {
			position: sticky;
			top: 2rem;
		}
	}
}
</style>

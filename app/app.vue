<template>
	<div>
		<a href="#content" class="l-skip-link">Skip to content</a>
		<NuxtPage />
	</div>
</template>

<script setup lang="ts">
import font from '~/assets/fonts/schibsted-grotesk-latin.woff2';

useHead({
	link: [{ rel: 'preload', as: 'font', type: 'font/woff2', href: font, crossorigin: '' }],
});
</script>

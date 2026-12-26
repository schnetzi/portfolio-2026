<template>
	<NotFound title="Page not found" :status="404" />
</template>

<script setup lang="ts">
useHead({
	title: 'Page not found',
	meta: [{ name: 'robots', content: 'noindex' }],
});
</script>

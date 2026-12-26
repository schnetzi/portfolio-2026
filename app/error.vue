<template>
	<NotFound :title="title" :status="error.statusCode ?? 500" />
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{
	error: NuxtError;
}>();

const title = computed(() => props.error.statusMessage || 'Something went wrong');

useHead({ title });
</script>

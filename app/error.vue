<template>
	<NotFound :title="title" />
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{
	error: NuxtError;
}>();

const title = props.error.statusMessage || 'Something went wrong';

useHead({ title });
</script>

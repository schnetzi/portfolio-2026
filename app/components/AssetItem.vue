<template>
	<NuxtPicture
		:src="image.filename ?? undefined"
		:width="width"
		:height="height"
		:sizes="`${width}px`"
		densities="x1 x2"
		:img-attrs="{ alt: image.alt ?? '', loading: eager ? 'eager' : 'lazy', fetchpriority: eager ? 'high' : undefined }"
		class="AssetItem"
	/>
</template>

<script lang="ts" setup>
import type { StoryblokAsset } from '~~/types/types/storyblok';

const props = defineProps<{
	image: StoryblokAsset;
	width: number;
	eager?: boolean;
}>();

const height = computed(() => {
	const ratio = getAssetRatio(props.image.filename);

	return ratio && Math.round(props.width / ratio);
});
</script>

<style lang="scss">
.AssetItem {
  img {
    display: block;
    max-width: 100%;
    height: auto;
  }
}
</style>

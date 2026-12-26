<template>
	<div class="AvatarImage">
		<AssetItem :image="image" :width="185" eager />
	</div>
</template>

<script lang="ts" setup>
import type { StoryblokAsset } from '~~/types/types/storyblok';

defineProps<{
	image: StoryblokAsset;
}>();
</script>

<style lang="scss">
.AvatarImage {
  width: clamp(7.5rem, 24vw, 185px);
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 50%;
}
</style>

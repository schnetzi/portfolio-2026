<template>
	<main id="content" v-editable="blok" class="TheContent">
		<div class="l-wrapper">
			<component
				:is="loopBlok.component"
				v-for="loopBlok in blok.body"
				:key="loopBlok._uid"
				class="TheContent__item"
				:class="{ 'l-timeline l-timeline--heading': hasTimeline && loopBlok.component === 'richtext' }"
				:blok="loopBlok"
			/>
		</div>
	</main>
</template>

<script lang="ts" setup>
import type { TheContent } from '~~/types/types/100825/storyblok-components';

const props = defineProps<{
	blok: TheContent;
}>();

const hasTimeline = computed(() => props.blok.body?.some(({ component }) =>
	component === 'work-item' || component === 'education-item'));
</script>

<style lang="scss">
@use '~/assets/scss/spacing' as *;

.TheContent {
  padding-top: $space-lg;
  padding-bottom: $space-lg;

  &__item:not(.l-timeline, :last-child) {
    margin-bottom: $space-2xl;
  }
}
</style>

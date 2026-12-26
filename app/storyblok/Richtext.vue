<template>
	<div v-editable="blok" class="Richtext">
		<!-- eslint-disable-next-line vue/no-v-html -->
		<div v-html="richtext" />
	</div>
</template>

<script lang="ts" setup>
import type { Richtext } from '~~/types/types/100825/storyblok-components';

const props = defineProps<{
	blok: Richtext;
}>();

const richtext = computed(() => props.blok.text
	? renderRichText(props.blok.text)
	: '');
</script>

<style lang="scss">
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;
@use '~/assets/scss/variables' as *;

.Richtext {
  h2 {
    @include heading-2;

    &:not(:first-of-type) {
      margin-top: $space-xl;
    }
  }

  h3 {
    @include heading-4;

    margin-top: $space-lg;
    margin-bottom: $space-xs;
  }

  p {
    margin-top: $space-xs;
    max-width: $width-of-text;
    color: $color-gray;
  }
}
</style>

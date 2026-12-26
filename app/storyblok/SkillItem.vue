<template>
	<dd v-editable="blok" class="SkillItem">
		{{ blok.title }}
	</dd>
</template>

<script lang="ts" setup>
import type { SkillItem } from '~~/types/types/100825/storyblok-components';

defineProps<{
	blok: SkillItem;
}>();
</script>

<style lang="scss">
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/variables' as *;

.SkillItem {
  @include fluid-type(18px, $size-heading-h4-maximum);

  display: inline;
  line-height: 1.5;
  font-family: $font-family-secondary;

  // Slash between items, hidden from screen readers.
  &:not(:last-child)::after {
    content: ' / ' / '';
  }
}
</style>

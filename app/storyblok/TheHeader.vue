<template>
	<header v-editable="blok" class="TheHeader l-gradient">
		<h1 class="TheHeader__title l-wrapper">
			{{ blok.title }}
		</h1>

		<SvgoWaveHeader class="l-wave" aria-hidden="true" />
	</header>
</template>

<script lang="ts" setup>
import type { TheHeader } from '~~/types/types/100825/storyblok-components';

defineProps<{
	blok: TheHeader;
}>();
</script>

<style lang="scss">
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;

.TheHeader {
  padding-top: $space-2xl;

  &__title {
    @include heading-1;

    margin-bottom: $space-lg;
  }
}
</style>

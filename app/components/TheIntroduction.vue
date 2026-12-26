<template>
	<div v-editable="blok" class="TheIntroduction l-wrapper">
		<AvatarImage v-if="blok.image?.filename" :image="blok.image" />
		<div>
			<h1 class="TheIntroduction__title">
				<span>{{ blok.title }}</span>
			</h1>
			<p class="TheIntroduction__subtitle">
				<span>{{ blok.subtitle }}</span>
			</p>
		</div>
	</div>
</template>

<script setup lang="ts">
import type { Introduction } from '~~/types/types/100825/storyblok-components';

defineProps<{
	blok: Introduction;
}>();
</script>

<style lang="scss">
@use '~/assets/scss/media-queries' as *;
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;
@use '~/assets/scss/variables' as *;

.TheIntroduction {
  $animation-time: 0.5s;

  display: grid;
  gap: $space-lg;

  // Same columns as the career line below, so name and job titles share one edge.
  @include tablet {
    grid-template-columns: $width-of-timeline-aside minmax(0, 1fr);
    align-items: center;
  }

  @include desktop {
    column-gap: calc(2 * #{$space-lg});
  }

  &__title,
  &__subtitle {
    --delay: 0.1s;

    position: relative;
    width: fit-content;

    span {
      animation: appear 0s calc(var(--delay) + #{$animation-time * 0.5}) both;
    }

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background-color: $color-white;
      transform: scaleX(0);
      animation: wipe $animation-time ease-in var(--delay);
    }
  }

  &__title {
    @include heading-1;

    margin-bottom: $space-md;
  }

  &__subtitle {
    @include heading-4;

    --delay: 0.3s;

    max-width: $width-of-content-block-s;
  }
}

@keyframes wipe {
  0% {
    transform: scaleX(0);
    transform-origin: right;
  }

  45% {
    transform: scaleX(1);
    transform-origin: right;
  }

  55% {
    transform: scaleX(1);
    transform-origin: left;
  }

  100% {
    transform: scaleX(0);
    transform-origin: left;
  }
}

@keyframes appear {
  from {
    opacity: 0;
  }
}
</style>

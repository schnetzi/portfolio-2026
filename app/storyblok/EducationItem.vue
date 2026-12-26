<template>
	<article v-editable="blok" class="EducationItem l-timeline">
		<div class="EducationItem__time">
			<TimeBubble
				v-if="blok.start_year"
				:from-year="blok.start_year"
				:to-year="blok.end_year"
			/>
		</div>
		<div>
			<h3 class="EducationItem__title">
				{{ blok.degree ? `${blok.title}, ${blok.degree}` : blok.title }}
			</h3>
			<p class="EducationItem__university">
				{{ blok.university }}
			</p>
			<p
				v-for="paragraph in toParagraphs(blok.description)"
				:key="paragraph"
				class="EducationItem__description"
			>
				{{ paragraph }}
			</p>
		</div>
	</article>
</template>

<script lang="ts" setup>
import type { EducationItem } from '~~/types/types/100825/storyblok-components';

defineProps<{
	blok: EducationItem;
}>();
</script>

<style lang="scss">
@use '~/assets/scss/media-queries' as *;
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;
@use '~/assets/scss/variables' as *;

.EducationItem {
  &__time {
    margin-bottom: $space-sm;
  }

  &__title {
    @include heading-4;

    margin-bottom: $space-2xs;
  }

  &__university {
    color: $color-primary-dark;
    font-weight: $font-weight-bold;
  }

  &__description {
    margin-top: $space-xs;
    max-width: $width-of-text;
    color: $color-gray;
  }
}
</style>

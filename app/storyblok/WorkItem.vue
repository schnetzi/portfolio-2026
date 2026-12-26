<template>
	<article v-editable="blok" class="WorkItem l-timeline">
		<p class="WorkItem__date">
			<span>{{ toMonthAndYear(blok.start_date) }} –</span>
			<span>{{ blok.end_date ? toMonthAndYear(blok.end_date) : 'now' }}</span>
		</p>
		<div class="WorkItem__body">
			<div class="WorkItem__description">
				<h3 class="WorkItem__title">
					{{ blok.company_name ? `${blok.title} at ${blok.company_name}` : blok.title }}
				</h3>
				<p v-for="paragraph in toParagraphs(blok.description)" :key="paragraph">
					{{ paragraph }}
				</p>
			</div>
			<AssetItem
				v-if="blok.image?.filename"
				class="WorkItem__image"
				:image="blok.image"
				:width="400"
			/>
		</div>
	</article>
</template>

<script lang="ts" setup>
import type { WorkItem } from '~~/types/types/100825/storyblok-components';

defineProps<{
	blok: WorkItem;
}>();
</script>

<style lang="scss">
@use '~/assets/scss/media-queries' as *;
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;
@use '~/assets/scss/variables' as *;

.WorkItem {
  &__date {
    @include heading-3;

    display: flex;
    flex-wrap: wrap;
    gap: 0 1ch;
    margin-bottom: $space-xs;
    color: $color-gray;
    font-family: $font-family-secondary;

    @include tablet {
      flex-direction: column;
      line-height: 1;
    }
  }

  &__title {
    @include heading-4;
  }

  // The text always stays next to the line, so the job titles share one edge.
  &__body {
    display: flex;
    flex-direction: column;
    gap: $space-md $space-xl;

    @include desktop {
      flex-direction: row;
      align-items: flex-start;
    }
  }

  &__description {
    flex: 1;

    p {
      margin-top: $space-xs;
      max-width: $width-of-text;
      color: $color-gray;
    }
  }

  &__image {
    max-width: 400px;

    @include desktop {
      flex: 0 0 340px;
    }
  }
}
</style>

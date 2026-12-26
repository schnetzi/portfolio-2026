<template>
	<div>
		<TheHeader :blok="{ title, component: 'the-header', _uid: 'error' }" />
		<main id="content" class="l-wrapper">
			<article class="NotFound__entry l-timeline">
				<p class="NotFound__status">
					{{ status }}
				</p>
				<div>
					<h2 class="NotFound__title">
						This stop is not on my career line
					</h2>
					<p>
						<a href="/">Back to the homepage</a>
					</p>
				</div>
			</article>
		</main>
	</div>
</template>

<script setup lang="ts">
defineProps<{
	title: string;
	status: number;
}>();
</script>

<style lang="scss">
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;
@use '~/assets/scss/variables' as *;

.NotFound {
  // The page is too short to scroll, so the line is drawn from the start.
  &__entry::before,
  &__entry::after {
    animation: none !important;
  }

  &__status {
    @include heading-3;

    line-height: 1;
    color: $color-gray;
    font-family: $font-family-secondary;
  }

  &__title {
    @include heading-4;

    margin-bottom: $space-xs;
  }
}
</style>

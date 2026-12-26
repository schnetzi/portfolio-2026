<template>
	<div class="TimeBubble">
		<span>{{ fromYear }}</span>
		<span>–</span>
		<span>{{ toYear || 'now' }}</span>
	</div>
</template>

<script lang="ts" setup>
defineProps<{
	fromYear: string;
	toYear?: string;
}>();
</script>

<style lang="scss">
@use '~/assets/scss/media-queries' as *;
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;
@use '~/assets/scss/variables' as *;

.TimeBubble {
  display: inline-flex;
  gap: $space-2xs;
  padding: 0 $space-sm;
  border-radius: 100px;
  background: linear-gradient(222deg, $color-primary-dark, $color-black);
  color: $color-white;
  line-height: 1.8;
  font-family: $font-family-secondary;

  @include tablet {
    width: 8.125rem;
    height: 8.125rem;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0;
  }
}
</style>

<template>
	<div v-editable="blok" class="FooterContact l-wrapper">
		<h2 class="FooterContact__title">
			{{ blok.title }}
		</h2>
		<p class="FooterContact__text">
			{{ blok.subtitle }}
		</p>
		<a v-if="email" :href="`mailto:${email}?subject=Request%20from%20Website`" class="l-button">
			{{ blok.call_to_action_text }}
		</a>
	</div>
</template>

<script setup lang="ts">
import type { FooterContact } from '~~/types/types/100825/storyblok-components';

const props = defineProps<{
	blok: FooterContact;
}>();

const email = computed(() => props.blok.call_to_action_link?.email);
</script>

<style lang="scss">
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;
@use '~/assets/scss/variables' as *;

.FooterContact {
  text-align: center;

  &__title {
    @include heading-2;

    margin-bottom: $space-md;
  }

  &__text {
    @include fluid-type($size-heading-h4-minimum, $size-heading-h3-maximum);

    margin-right: auto;
    margin-bottom: $space-lg;
    margin-left: auto;
    max-width: $width-of-footer-content-block;
    line-height: 1.3;
    letter-spacing: 0.3px;
    text-wrap: balance;
  }
}
</style>

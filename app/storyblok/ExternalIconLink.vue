<template>
	<a
		v-editable="icon"
		:href="url"
		class="ExternalIconLink"
		:class="{ 'ExternalIconLink--swap': icon.icon_hover?.filename }"
		rel="noopener"
		:target="isEmail ? undefined : '_blank'"
		:title="icon.title"
		:aria-label="icon.title"
	>
		<img
			class="ExternalIconLink__icon"
			:src="icon.icon?.filename ?? undefined"
			alt=""
			width="65"
			height="65"
		>
		<img
			v-if="icon.icon_hover?.filename"
			class="ExternalIconLink__icon ExternalIconLink__icon--filled"
			:src="icon.icon_hover.filename"
			alt=""
			width="65"
			height="65"
		>
	</a>
</template>

<script setup lang="ts">
import type { FooterIcon } from '~~/types/types/100825/storyblok-components';

const props = defineProps<{
	icon: FooterIcon;
}>();

const isEmail = computed(() => props.icon.link?.linktype === 'email');
const url = computed(() => isEmail.value
	? `mailto:${props.icon.link?.email}`
	: props.icon.link?.url);
</script>

<style lang="scss">
.ExternalIconLink {
  display: grid;
  border-radius: 50%;

  &__icon {
    grid-area: 1 / 1;
    transition: opacity 0.2s;

    &--filled {
      opacity: 0;
    }
  }

  &--swap:is(:hover, :focus-visible) &__icon {
    opacity: 0;

    &--filled {
      opacity: 1;
    }
  }
}
</style>

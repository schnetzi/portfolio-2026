<template>
	<div v-editable="blok" class="ContactInformation">
		<h2>{{ blok.headline }}</h2>
		<address>
			<p>{{ blok.name }}</p>
			<p v-if="blok.street">
				{{ blok.street }}
			</p>
			<p>{{ blok.postalCode }} {{ blok.city }}</p>
			<a v-if="blok.email?.email" :href="`mailto:${blok.email.email}`">{{ blok.email.email }}</a>
			<a v-if="blok.telephone" :href="`tel:${blok.telephone.replace(/\s/g, '')}`">{{ blok.telephone }}</a>
		</address>
	</div>
</template>

<script setup lang="ts">
import type { ContactInformation } from '~~/types/types/100825/storyblok-components';

defineProps<{
	blok: ContactInformation;
}>();
</script>

<style lang="scss">
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;
@use '~/assets/scss/variables' as *;

.ContactInformation {
  h2 {
    @include heading-2;

    margin-bottom: $space-sm;
  }

  address {
    color: $color-gray;
    font-style: normal;
  }

  a {
    display: block;
    margin-top: $space-2xs;
    width: max-content;

    &:hover {
      color: $color-black;
    }
  }
}
</style>

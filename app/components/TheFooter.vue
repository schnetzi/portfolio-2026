<template>
	<footer v-editable="blok" class="TheFooter l-gradient">
		<SvgoWaveFooter class="TheFooter__backgroundWave" aria-hidden="true" />

		<FooterContact v-if="footerContactData" :blok="footerContactData" />

		<div class="TheFooter__icons">
			<ExternalIconLink
				v-for="icon in blok.externalIcons"
				:key="icon._uid"
				:icon="icon"
			/>
		</div>

		<nav class="TheFooter__navigation" aria-label="Footer">
			<!-- Generated at build time, so the year can differ in the browser. -->
			<span data-allow-mismatch="text">&copy; {{ new Date().getFullYear() }}</span>
			<NuxtLink to="/">{{ blok.copyright }}</NuxtLink>

			<template v-for="link in blok.links" :key="link._uid">
				<NuxtLink
					v-if="link.link?.cached_url"
					:to="link.link.cached_url"
					class="TheFooter__link"
				>
					{{ link.link.cached_url }}
				</NuxtLink>
			</template>
		</nav>
	</footer>
</template>

<script setup lang="ts">
import type { TheFooter } from '~~/types/types/100825/storyblok-components';

const props = defineProps<{
	blok: TheFooter;
}>();

const footerContactData = computed(() => props.blok.contact?.[0]);
</script>

<style lang="scss">
@use '~/assets/scss/spacing' as *;

.TheFooter {
  margin-top: $space-lg;

  &__backgroundWave {
    display: block;
    margin-bottom: $space-xl;
    width: 100%;
    height: auto;
    transform: translateY(-1px); // hides a sub-pixel gap above the wave
  }

  &__icons {
    display: flex;
    justify-content: center;
    gap: $space-lg;
    margin-top: $space-2xl;
    margin-bottom: $space-xl;
  }

  &__navigation {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: $space-xs $space-md;
    padding-bottom: $space-xl;
  }

  &__link {
    text-transform: capitalize;
  }
}
</style>

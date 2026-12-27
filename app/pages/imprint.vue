<template>
	<div>
		<TheHeader />
		<main id="content" class="ImprintPage l-wrapper">
			<h1>Imprint</h1>

			<h2>Contact</h2>
			<address>
				{{ authorName }}<br>
				{{ site.imprint_address }}<br>
				<a :href="`mailto:${site.email}`">{{ site.email }}</a>
			</address>

			<h2>Data protection</h2>
			<template v-for="section in site.privacy" :key="section._uid">
				<h3>{{ section.title }}</h3>
				<p v-for="paragraph in section.text.split(/\n\s*\n/)" :key="paragraph">
					{{ paragraph }}
				</p>
			</template>
		</main>
		<TheFooter />
	</div>
</template>

<script setup lang="ts">
const site = await useSite();

usePageSeo(`Imprint – ${authorName}`, `Contact details and data protection information for the website of ${authorName}.`);
</script>

<style>
.ImprintPage {
	padding-block: clamp(2rem, 6vw, 5rem);

	h1 {
		font-size: clamp(2.25rem, 6vw, 4rem);
		font-weight: 800;
	}

	h2 {
		margin-top: 3rem;
		margin-bottom: 1rem;
	}

	h3 {
		margin-top: 1.75rem;
		font-size: 1.125rem;
	}

	p,
	address {
		margin-top: 0.5rem;
		max-width: 65ch;
		color: var(--muted);
		font-style: normal;
	}
}
</style>

<template>
	<div class="HomePage">
		<TheHeader />

		<main id="content">
			<div class="HomePage__header">
				<section class="HomePage__hero l-wrapper l-columns">
					<div class="HomePage__photo">
						<img :src="photo" alt="Portrait of Paul Schnetzinger" width="600" height="600" fetchpriority="high">
					</div>
					<p class="HomePage__role HomePage__reveal">
						<span>{{ site.role }}&nbsp;·&nbsp;{{ site.city }}</span>
					</p>
					<div class="HomePage__lead">
						<h1 class="HomePage__reveal">
							<span>{{ site.heading }}</span>
						</h1>
						<p class="HomePage__intro">
							{{ site.intro }}
						</p>
						<p class="HomePage__actions">
							<a :href="`mailto:${site.email}`" class="HomePage__button">Get in touch</a>
							<a :href="site.linkedin">LinkedIn</a>
						</p>
					</div>
				</section>
				<svg viewBox="0 0 1920 464" preserveAspectRatio="none" aria-hidden="true">
					<path d="M1920 464V320c-180-72-331 48-625 0-294-47-426-151-623-241S213-7 82 9L0 17v447h1920z" />
				</svg>
			</div>

			<section id="work" class="HomePage__work l-wrapper" aria-labelledby="work-title">
				<h2 id="work-title">
					Selected work
				</h2>
				<WorkProject v-for="project in site.projects" :key="project._uid" :project="project" />
			</section>

			<PageSection id="experience" title="Experience">
				<ol class="HomePage__career">
					<li v-for="job in site.jobs" :key="job._uid" class="l-columns">
						<p class="HomePage__period">
							{{ job.period }}
						</p>
						<div>
							<h3>{{ job.title }}, {{ job.company }}</h3>
							<p>{{ job.text }}</p>
						</div>
					</li>
				</ol>
			</PageSection>

			<PageSection id="side-projects" title="Side projects">
				<ul class="HomePage__grid">
					<li v-for="project in site.side_projects" :key="project._uid">
						<h3>
							<a v-if="project.url" :href="project.url">{{ project.title }}</a>
							<template v-else>
								{{ project.title }}
							</template>
						</h3>
						<p>{{ project.text }}</p>
					</li>
				</ul>
			</PageSection>

			<PageSection id="skills" title="Skills from all my work">
				<dl class="HomePage__rows">
					<div v-for="skill in site.skills" :key="skill._uid" class="l-columns">
						<dt>{{ skill.group }}</dt>
						<dd>{{ skill.items }}</dd>
					</div>
				</dl>
			</PageSection>

			<PageSection id="education" title="Education and certifications">
				<ul class="HomePage__rows">
					<li v-for="entry in site.education" :key="entry._uid" class="l-columns">
						<p class="HomePage__period">
							{{ entry.period }}
						</p>
						<div>
							<h3>{{ entry.title }}</h3>
							<p v-if="entry.place">
								{{ entry.place }}
							</p>
						</div>
					</li>
				</ul>
			</PageSection>

			<section id="contact" class="HomePage__contact l-wrapper" aria-labelledby="contact-title">
				<h2 id="contact-title">
					{{ site.contact_heading }}
				</h2>
				<ul>
					<li><a :href="`mailto:${site.email}`">{{ site.email }}</a></li>
					<li><a :href="site.linkedin">LinkedIn</a></li>
					<li><a :href="site.github">GitHub</a></li>
				</ul>
			</section>
		</main>

		<TheFooter />
	</div>
</template>

<script setup lang="ts">
import photo from '~/assets/paul-schnetzinger.webp';

const site = await useSite();

usePageSeo(`${authorName} – ${site.role}, ${site.city}`, site.description);

const { siteUrl } = useRuntimeConfig().public;

useHead({
	script: [{
		type: 'application/ld+json',
		innerHTML: {
			'@context': 'https://schema.org',
			'@type': 'Person',
			'name': authorName,
			'jobTitle': site.role,
			'description': site.description,
			'url': new URL('/', siteUrl).href,
			'image': new URL('/paul-schnetzinger.jpg', siteUrl).href,
			'email': `mailto:${site.email}`,
			'address': { '@type': 'PostalAddress', 'addressLocality': site.city, 'addressCountry': 'AT' },
			'worksFor': { '@type': 'Organization', 'name': 'haelsi' },
			'alumniOf': site.education.filter(({ place }) => place).map(({ place }) => ({ '@type': 'CollegeOrUniversity', 'name': place })),
			'knowsLanguage': ['de', 'en'],
			'sameAs': [site.linkedin, site.github],
		},
	}],
});
</script>

<style>
.HomePage {
	isolation: isolate;
}

/* White text on the artwork. Multiplying darkens it to a contrast of at least 4.7:1. */
.HomePage .TheHeader,
.HomePage__header {
	color: #ffffff;

	a:hover {
		color: #ffffff;
	}

	a {
		text-decoration-color: currentcolor;
	}

	:focus-visible {
		outline-color: #ffffff;
	}
}

.HomePage__header {
	position: relative;

	&::before {
		content: '';
		position: absolute;
		z-index: -1;
		inset: -12rem 0 0; /* reaches behind the navigation, the rest is cut off at the top of the page */
		background: linear-gradient(#3f99a5, #3f99a5), url('~/assets/header.jpg') center / cover;
		background-color: #142542;
		background-blend-mode: multiply, normal;
	}

	svg {
		display: block;
		margin-bottom: -1px; /* hides a sub-pixel gap below the wave */
		width: 100%;
		height: clamp(5rem, 14vw, 13rem);
		fill: var(--page);
	}

	@media print {
		color: inherit;

		&::before,
		svg {
			display: none;
		}
	}
}

.HomePage__hero {
	padding-block: clamp(1rem, 6vw, 5rem) 2rem;
	row-gap: 1.25rem;

	/* Phones: photo next to the role, so the button stays on the first screen. */
	@media (width < 56rem) {
		grid-template-columns: auto minmax(0, 1fr);
		column-gap: 1.25rem;
		align-items: center;
	}

	h1 {
		font-size: clamp(2rem, 4.6vw, 3.5rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}
}

.HomePage__photo {
	align-self: start;
	width: clamp(4.5rem, 20vw, 8rem);

	img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 50%;
	}
}

.HomePage__role {
	font-weight: 700;
}

/* A white bar wipes over each line and leaves the text behind. */
.HomePage__reveal {
	--delay: 0.1s;

	@media (prefers-reduced-motion: no-preference) {
		span {
			background: linear-gradient(#ffffff, #ffffff) no-repeat left / 0 100%;
			-webkit-box-decoration-break: clone;
			box-decoration-break: clone; /* one bar per line */
			animation:
				wipe 0.5s ease-in var(--delay),
				appear 0s calc(var(--delay) + 0.25s) both;
		}
	}
}

h1.HomePage__reveal {
	--delay: 0.3s;
}

@keyframes wipe {
	0% {
		background-position: right;
		background-size: 0 100%;
	}

	45% {
		background-position: right;
		background-size: 100% 100%;
	}

	55% {
		background-position: left;
		background-size: 100% 100%;
	}

	100% {
		background-position: left;
		background-size: 0 100%;
	}
}

@keyframes appear {
	from {
		color: transparent;
	}
}

.HomePage__lead {
	@media (width < 56rem) {
		grid-column: 1 / -1;
	}
}

@media (width >= 56rem) {
	.HomePage__photo {
		grid-row: 1 / 3;
		width: var(--aside);
	}
}

.HomePage__intro {
	margin-top: 1.5rem;
	max-width: 60ch;
	font-size: clamp(1.125rem, 1.6vw, 1.3125rem);
}

.HomePage__actions {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 1rem 2rem;
	margin-top: 1.75rem;
	font-weight: 700;

	a:not(.HomePage__button) {
		padding-block: 0.5rem;
	}

	@media print {
		display: none;
	}
}

/* Button padding also makes the link easy to tap. */
.HomePage__header .HomePage__button {
	display: inline-block;
	max-width: 100%;
	padding: 0.875rem min(1.75rem, 6vw);
	border-radius: 0.5rem;
	background-color: #ffffff;
	color: #142542;
	text-decoration: none;

	&:hover {
		color: #142542;
		text-decoration: underline;
	}
}

.HomePage__work {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: clamp(4rem, 8vw, 6.5rem);
	margin-top: clamp(1.5rem, 4vw, 3rem);

	> h2 {
		margin-bottom: -2rem;

		/* Next to the first project, like the other section headings */
		@media (width >= 56rem) {
			position: absolute;
			margin-top: 0.5rem;
		}
	}
}

.HomePage__rows {
	> * {
		padding-block: 1.5rem;
		border-top: 1px solid var(--line);
		break-inside: avoid;
	}

	h3,
	dt {
		font-size: 1.25rem;
		font-weight: 700;
		line-height: 1.3;
		letter-spacing: -0.01em;
	}

	h3 + p {
		margin-top: 0.5rem;
		max-width: 62ch;
	}

	h3 + p,
	dd {
		color: var(--muted);
	}
}

.HomePage__career {
	--aside: 11rem;
	--line-position: 0.4375rem;

	@media (width >= 56rem) {
		--line-position: calc(var(--aside) + var(--gap) / 2);
	}

	li {
		position: relative;
		padding-bottom: 2.75rem;
		padding-left: 2rem;
		break-inside: avoid;

		@media (width >= 56rem) {
			padding-left: 0;
		}
	}

	li:last-child {
		padding-bottom: 0;
	}

	/* The line, from one dot to the next */
	li:not(:last-child)::before {
		content: '';
		position: absolute;
		top: 0.9rem;
		bottom: -0.9rem;
		left: calc(var(--line-position) - 1px);
		width: 2px;
		background: linear-gradient(var(--accent), var(--accent)) no-repeat 0 0 / 100% 100%, var(--line);
	}

	li::after {
		content: '';
		position: absolute;
		top: 0.5rem;
		left: calc(var(--line-position) - 0.4375rem);
		width: 0.875rem;
		height: 0.875rem;
		border: 2px solid var(--accent);
		border-radius: 50%;
		background-color: var(--accent);
	}

	/* Scrolling draws the line. The tracked area is a thin band, so each job picks up where the last one stopped. */
	@supports (animation-timeline: view()) {
		@media screen and (prefers-reduced-motion: no-preference) {
			li:not(:last-child)::before {
				animation: draw-line linear both;
				animation-timeline: view(block 59% 40%);
			}

			li::after {
				animation: fill-dot linear both;
				animation-timeline: view(block 59% 40%);
			}
		}
	}

	h3 {
		font-size: 1.25rem;
		line-height: 1.4;
		letter-spacing: -0.01em;
	}

	h3 + p {
		margin-top: 0.5rem;
		max-width: 62ch;
		color: var(--muted);
	}
}

@keyframes draw-line {
	from {
		background-size: 100% 0%, auto;
	}
}

@keyframes fill-dot {
	from {
		border-color: var(--line);
		background-color: var(--page);
	}
}

.HomePage__period {
	color: var(--muted);
	font-variant-numeric: tabular-nums;
}

.HomePage__grid {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 2rem var(--gap);

	@media (width >= 40rem) {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	h3 {
		margin-bottom: 0.5rem;
		font-size: 1.25rem;
		line-height: 1.3;
	}

	p {
		color: var(--muted);
	}
}

.HomePage__contact {
	margin-block: var(--section);

	h2 {
		max-width: 26ch;
		font-size: clamp(1.75rem, 3.6vw, 2.5rem);
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 2.5rem;
		margin-top: 1.5rem;
		font-weight: 700;
	}

	li {
		max-width: 100%;
	}

	a {
		display: inline-block;
		max-width: 100%;
		padding-block: 0.5rem;
	}
}
</style>

<template>
	<article class="WorkProject l-columns" :class="{ 'WorkProject--compact': compact }">
		<header>
			<h3>{{ project.title }}</h3>
			<p class="WorkProject__result">
				{{ project.result }}
			</p>
		</header>
		<p class="WorkProject__meta">
			{{ project.years }}<br>
			{{ project.stack }}
		</p>
		<div class="WorkProject__body">
			<dl>
				<div v-if="project.problem && !compact">
					<dt>Problem</dt>
					<dd>{{ project.problem }}</dd>
				</div>
				<div>
					<dt>What I did</dt>
					<dd>
						{{ project.work }}
						<ul v-if="project.details">
							<li v-for="detail in project.details.split('\n')" :key="detail">
								{{ detail }}
							</li>
						</ul>
					</dd>
				</div>
			</dl>
			<component :is="figure" v-if="figure" />
		</div>
	</article>
</template>

<script setup lang="ts">
import type { Component } from 'vue';
import type { Project } from '~/composables/useSite';
import { BookingCalendar, OnboardingFigure, RedactionFigure } from '#components';

const props = defineProps<{
	project: Project;
	compact?: boolean;
}>();

// Figures belong to one project each. The keys are the ids of the projects in Storyblok, which stay the same when texts or the order change.
const figures: Record<string, Component> = {
	'148c9131-b7ab-417c-82f8-176cb411c096': OnboardingFigure,
	'991ee68e-1f83-46e8-a07a-fe7bbdf1397b': BookingCalendar,
	'af0f39b6-9fb4-4ef4-be8f-9331ba7d8893': RedactionFigure,
};

const figure = figures[props.project._uid];
</script>

<style>
.WorkProject {
	--title: clamp(1.75rem, 3.6vw, 2.5rem);

	row-gap: 1.25rem;

	header {
		break-inside: avoid;
		break-after: avoid;
	}

	h3 {
		max-width: 26ch;
		font-size: var(--title);
		font-weight: 700;
	}

	dl {
		display: grid;
		gap: 1.25rem;
		max-width: 62ch;
	}

	dt {
		font-weight: 700;
	}

	dd {
		color: var(--muted);
	}

	dd ul {
		margin-top: 0.5rem;
		padding-left: 1.25rem;
		list-style: disc;
	}

	dd li {
		margin-top: 0.375rem;
	}

	@media (width >= 56rem) {
		header,
		.WorkProject__body {
			grid-column: 2;
		}

		.WorkProject__meta {
			grid-row: 2;
		}
	}
}

.WorkProject__result {
	margin-top: 0.75rem;
	max-width: 38ch;
	color: var(--accent);
	font-size: clamp(1.25rem, 2.2vw, 1.5rem);
	font-weight: 700;
	line-height: 1.35;
}

.WorkProject--compact {
	--title: 1.5rem;

	.WorkProject__result {
		margin-top: 0.5rem;
		font-size: 1.125rem;
	}
}

.WorkProject__meta {
	color: var(--muted);
	font-size: 1rem;
	line-height: 1.75;
}
</style>

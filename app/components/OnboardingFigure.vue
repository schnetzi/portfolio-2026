<template>
	<ProjectFigure caption="What a patient has to do to get into the portal">
		<div v-for="path in paths" :key="path.name" class="OnboardingFigure" :class="{ 'OnboardingFigure--now': path.now }">
			<p class="ProjectFigure__label">
				{{ path.name }}
			</p>
			<ol>
				<li v-for="step in path.steps" :key="step">
					{{ step }}
				</li>
			</ol>
		</div>
	</ProjectFigure>
</template>

<script setup lang="ts">
const paths = [
	{ name: 'Before', now: false, steps: ['Doctor’s visit', 'Register', 'Fill in personal details', 'Patient portal'] },
	{ name: 'Now', now: true, steps: ['Doctor’s visit', 'Open the email link', 'Patient portal'] },
];
</script>

<style>
.OnboardingFigure {
	--track: var(--muted);

	margin-top: 1.5rem;

	ol {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		margin-top: 0.625rem;
	}

	li {
		position: relative;
		padding: 1.625rem 0.75rem 0 0;
		color: var(--muted);
		font-size: clamp(0.875rem, 2.4vw, 1rem);
		line-height: 1.35;

		&::before,
		&::after {
			content: '';
			position: absolute;
		}

		/* The way to the next step */
		&:not(:last-child)::before {
			top: calc(0.4375rem - 1px);
			left: 0.4375rem;
			width: 100%;
			height: 2px;
			background-color: var(--track);
			transform-origin: left;
		}

		&::after {
			top: 0;
			left: 0;
			width: 0.875rem;
			height: 0.875rem;
			border: 2px solid var(--track);
			border-radius: 50%;
			background-color: var(--page);
		}

		&:last-child::after {
			background-color: var(--track);
		}
	}
}

/* Same columns as above, so the missing step stays visible as a gap. */
.OnboardingFigure--now {
	--track: var(--accent);

	li {
		color: var(--ink);
	}

	li:nth-child(2) {
		grid-column: span 2;
	}
}

/* Too narrow for four columns, or very large text: the steps go down instead. */
@container (width < 18em) {
	.OnboardingFigure {
		ol {
			grid-template-columns: minmax(0, 1fr);
		}

		li {
			grid-column: auto;
			padding: 0 0 1rem 1.75rem;
			font-size: 1rem;

			&:not(:last-child)::before {
				top: 0.4375rem;
				left: calc(0.4375rem - 1px);
				width: 2px;
				height: 100%;
				transform-origin: top;
			}

			&::after {
				top: 0.25rem;
			}
		}
	}
}

@media (forced-colors: active) {
	.OnboardingFigure li {
		--track: CanvasText;

		&::before,
		&::after {
			forced-color-adjust: none;
		}

		&:not(:last-child)::after {
			background-color: Canvas;
		}
	}
}

@supports (animation-timeline: view()) {
	@media screen and (prefers-reduced-motion: no-preference) {
		.OnboardingFigure li:not(:last-child)::before {
			animation: draw-track linear both;
			animation-timeline: view();
			animation-range: entry 100% cover 30%;
		}
	}
}

@keyframes draw-track {
	from {
		scale: 0;
	}
}
</style>

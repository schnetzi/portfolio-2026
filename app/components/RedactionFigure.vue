<template>
	<ProjectFigure caption="Example: what the language model never sees">
		<div class="RedactionFigure">
			<div>
				<p class="ProjectFigure__label">
					What a colleague writes
				</p>
				<p>
					<template v-for="part in message" :key="part.text">
						<mark v-if="part.type">{{ part.text }}</mark>
						<template v-else>
							{{ ` ${part.text} ` }}
						</template>
					</template>
				</p>
			</div>
			<div>
				<p class="ProjectFigure__label">
					What the model gets
				</p>
				<p>
					<template v-for="part in message" :key="part.text">
						<strong v-if="part.type">{{ part.type }}</strong>
						<template v-else>
							{{ ` ${part.text} ` }}
						</template>
					</template>
				</p>
			</div>
		</div>
	</ProjectFigure>
</template>

<script setup lang="ts">
const message: { text: string; type?: string }[] = [
	{ text: 'Draft a friendly email to' },
	{ text: 'Maria Muster', type: 'person' },
	{ text: 'at' },
	{ text: 'maria@example.com', type: 'email' },
	{ text: 'about the appointment on' },
	{ text: '12 March', type: 'date' },
];
</script>

<style>
.RedactionFigure {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 1.5rem 2.5rem;

	@container (width >= 34em) {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	p + p {
		margin-top: 0.5rem;
		font-size: 1.125rem;
		line-height: 1.75;
	}

	mark {
		background: none;
		color: inherit;
		text-decoration: underline 2px var(--accent);
		text-underline-offset: 0.25em;
	}

	strong {
		padding: 0.0625rem 0.5rem;
		border-radius: 0.125rem;
		background-color: var(--ink);
		color: var(--page);
		font-size: 1rem;

		@media (forced-colors: active) {
			forced-color-adjust: none;
			background-color: CanvasText;
			color: Canvas;
		}
	}
}
</style>

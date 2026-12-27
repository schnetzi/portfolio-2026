<template>
	<!-- Several sources merge into the one line that runs through the page. Coordinates are pixels, x = 0 is that line. -->
	<svg class="HeroLines" aria-hidden="true">
		<!-- The nested svg moves its content to the right end, so the corners keep their shape at every width. -->
		<svg x="100%" class="HeroLines__sources">
			<g v-for="source in sources" :key="source.y" :style="{ '--delay': `${source.delay}s` }">
				<path pathLength="1" :d="source.path" />
				<circle :cx="source.x + 88" :cy="source.exit" r="5" />
			</g>
		</svg>
		<g class="HeroLines__bundle">
			<line v-for="source in sources" :key="source.y" pathLength="1" x1="100%" :y1="source.y" :x2="source.merge" :y2="source.y" />
		</g>
		<g class="HeroLines__merge">
			<path v-for="source in sources" :key="source.y" pathLength="1" :d="`M${source.merge} ${source.y} L${source.merge - Math.abs(source.y - main)} ${main}`" />
		</g>
		<g class="HeroLines__main">
			<path pathLength="1" :d="`M${merges[2]} ${main} H28 Q0 ${main} 0 ${main + 28}`" />
			<line pathLength="1" x1="0" :y1="main + 28" x2="0" y2="100%" />
		</g>
	</svg>
</template>

<script setup lang="ts">
const main = 32;
const radius = 28;

// The lines start far outside of the screen, so they also reach the edge of very wide ones. The negative delay skips most of that part.
// The outer lines leave first and merge last, so they never cross.
const merges = [188, 260, 270, 224, 152];

const sources = [0, 1, 2, 3, 4].map((index) => {
	const y = 12 + index * 10;
	const x = radius + (4 - index) * 10;
	const exit = 150 + index * 92;

	return {
		x,
		y,
		exit,
		merge: merges[index]!,
		delay: index * 0.08 - 0.4,
		path: `M1600 ${exit} H${x + radius} Q${x} ${exit} ${x} ${exit - radius} V${y + radius} Q${x} ${y} ${x - radius} ${y} H0`,
	};
});
</script>

<style>
.HeroLines {
	position: absolute;
	z-index: -1;
	top: 0;
	left: var(--line-position);
	width: calc(100% - var(--line-position));
	height: 100%;
	overflow: visible;
	fill: none;
	stroke: #3fd0c9;
	stroke-width: 2;

	circle {
		fill: var(--deep);
	}

	@media print {
		display: none;
	}
}

/* Below this width there is no free space next to the text, so the lines just run off the screen. */
.HeroLines__sources {
	display: none;
	overflow: visible;
}

.HeroLines__sources,
.HeroLines__bundle,
.HeroLines__merge {
	stroke: color-mix(in srgb, #3fd0c9 45%, var(--deep));
}

@media (width >= 75rem) {
	/* The free space starts at a fixed distance from the centre, because the text column is centred. */
	.HeroLines {
		width: calc(50vw + 27.5rem - var(--line-position));
	}

	.HeroLines__sources {
		display: initial;
	}
}

@media (prefers-reduced-motion: no-preference) {
	.HeroLines {
		path,
		line {
			stroke-dasharray: 1;
			animation: draw-path 0.6s linear var(--delay, 0s) both;
		}

		circle {
			animation: show-source 0.3s ease-out calc(var(--delay) + 0.5s) both;
		}
	}

	.HeroLines__sources path {
		animation-duration: 1s;
	}

	.HeroLines__bundle {
		--delay: 0.75s;
	}

	.HeroLines__merge {
		--delay: 1.25s;
	}

	.HeroLines .HeroLines__main {
		path {
			--delay: 1.2s;
		}

		line {
			--delay: 1.75s;

			animation-timing-function: ease-out;
		}
	}
}

@keyframes draw-path {
	from {
		stroke-dashoffset: 1;
	}
}

@keyframes show-source {
	from {
		opacity: 0;
	}
}
</style>

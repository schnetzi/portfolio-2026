<template>
	<header v-editable="blok" class="LandingpageHeader l-gradient l-gradient--glow">
		<TheIntroduction v-if="blok.introduction[0]" :blok="blok.introduction[0]" />

		<div class="l-wrapper">
			<div class="LandingpageHeader__career">
				<div v-if="currentWork" class="LandingpageHeader__now">
					<p class="LandingpageHeader__date">
						now
					</p>
					<div class="LandingpageHeader__work">
						<a href="#content" class="LandingpageHeader__job">
							{{ currentWork.company_name ? `${currentWork.title} at ${currentWork.company_name}` : currentWork.title }}
						</a>
						<a v-if="email" :href="`mailto:${email}?subject=Request%20from%20Website`" class="l-button">
							{{ contact?.call_to_action_text }}
						</a>
					</div>
				</div>
				<SkillList v-if="blok.skills?.length" :skills="blok.skills" />
			</div>
		</div>

		<div class="LandingpageHeader__wave">
			<SvgoWaveHeader class="l-wave" aria-hidden="true" />
		</div>
	</header>
</template>

<script lang="ts" setup>
import type { FooterContact, LandingpageHeader, WorkItem } from '~~/types/types/100825/storyblok-components';

const props = defineProps<{
	blok: LandingpageHeader;
	currentWork?: WorkItem;
	contact?: FooterContact;
}>();

const email = computed(() => props.contact?.call_to_action_link?.email);
</script>

<style lang="scss">
@use '~/assets/scss/media-queries' as *;
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;
@use '~/assets/scss/variables' as *;

.LandingpageHeader {
  padding-top: $space-2xl;
  overflow: hidden;

  // The line starts at the current job and runs behind the wave.
  &__career {
    @include career-columns;

    display: block;
    position: relative;
    margin-top: $space-xl;
    padding-left: 0;

    &::before {
      content: '';
      position: absolute;
      top: 1rem;
      bottom: -30vw;
      left: calc(var(--line-position) - 1px);
      width: 2px;
      background-color: $color-white;
      transform-origin: top;
      animation: grow-line 1.2s 0.6s ease-out both;
    }
  }

  &__now {
    @include career-columns;

    position: relative;
    margin-bottom: $space-xl;

    &::after {
      content: '';
      position: absolute;
      top: 0.5rem;
      left: calc(var(--line-position) - 9px);
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background-color: $color-white;
      box-shadow: 0 0 0 6px rgba($color-white, 0.35);
    }
  }

  &__date {
    @include heading-3;

    line-height: 1;
    font-family: $font-family-secondary;
  }

  &__work {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: $space-md;

    // Keeps the job on one line with "now", although the button is taller.
    .l-button {
      @include desktop {
        margin-block: calc(-1 * #{$space-sm});
      }
    }
  }

  &__job {
    @include heading-4;
  }

  // The same line in the page colour, cut to the shape of the wave.
  &__wave {
    position: relative;

    &::after {
      @include career-columns;

      content: '';
      display: block;
      position: absolute;
      inset: 0;
      padding: 0;
      background: linear-gradient($color-primary, $color-primary) no-repeat;
      background-position-x: calc(
        max(#{$width-of-outer-space}, (100% + 2px - #{$width-of-page-content}) / 2) + var(--line-position) - 1px
      );
      background-size: 2px 100%;
      mask: url('~/assets/img/wave-header.svg') 0 0 / 100% 100%;
    }
  }

  .l-wave {
    position: relative;
  }

  @media print {
    padding-top: 0;

    &__career::before,
    &__now::after,
    &__wave {
      display: none;
    }
  }
}

@keyframes grow-line {
  from {
    transform: scaleY(0);
  }
}
</style>

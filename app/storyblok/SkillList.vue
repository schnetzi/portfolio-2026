<template>
	<div class="SkillList">
		<dl
			v-for="skillList in skills"
			:key="skillList._uid"
			v-editable="skillList"
			class="SkillList__block"
		>
			<dt class="SkillList__title">
				{{ skillList.title }}
			</dt>
			<div>
				<SkillItem
					v-for="skillItem in skillList.body"
					:key="skillItem._uid"
					:blok="skillItem"
				/>
			</div>
		</dl>
	</div>
</template>

<script lang="ts" setup>
import type { SkillList } from '~~/types/types/100825/storyblok-components';

defineProps<{
	skills: SkillList[];
}>();
</script>

<style lang="scss">
@use '~/assets/scss/mixins' as *;
@use '~/assets/scss/spacing' as *;

.SkillList {
  margin-bottom: $space-lg;

  &__block {
    @include career-columns;

    margin-bottom: $space-md;
  }

  &__title {
    @include heading-4;

    margin-bottom: $space-2xs;
    text-transform: uppercase;
    letter-spacing: 3px;
  }
}
</style>

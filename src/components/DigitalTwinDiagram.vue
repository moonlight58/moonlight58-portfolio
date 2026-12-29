<template>
  <figure
    class="twin-diagram"
    :class="{ 'twin-diagram--compact': compact }"
    :aria-label="$t('projectsPage.mdtDmr.diagram.label')"
  >
    <div class="twin-diagram__node">
      <span class="twin-diagram__node-label">{{ $t('projectsPage.mdtDmr.diagram.simulatorLabel') }}</span>
      <strong>VisibleSim</strong>
      <span class="twin-diagram__detail">{{ $t('projectsPage.mdtDmr.diagram.simulatorDetail') }}</span>
    </div>
    <div class="twin-diagram__sync" aria-hidden="true">
      <span>↔</span>
      <small>{{ $t('projectsPage.mdtDmr.diagram.sync') }}</small>
    </div>
    <div class="twin-diagram__node">
      <span class="twin-diagram__node-label">{{ $t('projectsPage.mdtDmr.diagram.robotLabel') }}</span>
      <strong>{{ $t('projectsPage.mdtDmr.diagram.robot') }}</strong>
      <span class="twin-diagram__detail">{{ $t('projectsPage.mdtDmr.diagram.robotDetail') }}</span>
    </div>
    <figcaption class="twin-diagram__caption">
      {{ $t('projectsPage.mdtDmr.diagram.caption') }}
    </figcaption>
  </figure>
</template>

<script setup>
defineProps({
  compact: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped>
.twin-diagram {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 150px minmax(0, 1fr);
  align-items: center;
  gap: 20px;
  padding: 32px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-tint);
}

.twin-diagram__node {
  min-height: 132px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 20px 24px;
  border: 1px solid var(--border-mid);
  border-radius: var(--radius-sm);
  background: var(--bg);
}

.twin-diagram__node-label,
.twin-diagram__detail {
  color: var(--text-3);
  font-size: 12px;
}

.twin-diagram__node strong {
  margin: 5px 0;
  color: var(--text);
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 500;
}

.twin-diagram__sync {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: var(--accent);
}

.twin-diagram__sync span {
  font-size: 30px;
  line-height: 1;
}

.twin-diagram__sync small {
  color: var(--text-3);
  font-size: 11px;
  text-align: center;
}

.twin-diagram__caption {
  grid-column: 1 / -1;
  color: var(--text-3);
  font-size: 12px;
  text-align: center;
}

.twin-diagram--compact {
  width: 100%;
  height: 100%;
  min-height: 280px;
  grid-template-columns: minmax(0, 1fr) 100px minmax(0, 1fr);
  gap: 12px;
  padding: 24px;
  border: 0;
  border-radius: 0;
  aspect-ratio: 16 / 9;
}

.twin-diagram--compact .twin-diagram__node {
  min-height: 116px;
  padding: 16px;
}

@media (max-width: 700px) {
  .twin-diagram {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 20px;
  }

  .twin-diagram__node {
    min-height: 108px;
  }

  .twin-diagram__sync span {
    transform: rotate(90deg);
  }

  .twin-diagram__caption {
    margin-top: 8px;
  }

  .twin-diagram--compact {
    height: auto;
    min-height: 0;
    grid-template-columns: 1fr;
    padding: 16px;
    aspect-ratio: auto;
  }

  .twin-diagram--compact .twin-diagram__node {
    min-height: 68px;
    padding: 10px 14px;
  }

  .twin-diagram--compact .twin-diagram__sync {
    flex-direction: row;
    justify-content: center;
  }

  .twin-diagram--compact .twin-diagram__sync span {
    font-size: 22px;
  }

  .twin-diagram--compact .twin-diagram__caption {
    margin-top: 0;
  }
}
</style>

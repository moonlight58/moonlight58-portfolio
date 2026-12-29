<template>
  <main class="mdt-page">
    <header class="mdt-hero">
      <div class="mdt-hero__inner">
        <RouterLink :to="{ path: '/', hash: '#work' }" class="back-link">
          <ArrowIcon direction="left" /> {{ $t('common.back') }}
        </RouterLink>

        <div class="mdt-hero__intro">
          <p class="mdt-hero__eyebrow">{{ $t('projectsPage.mdtDmr.hero.eyebrow') }}</p>
          <h1 class="mdt-hero__title">MDT-DMR</h1>
          <p class="mdt-hero__full-title">{{ $t('projectsPage.mdtDmr.hero.fullTitle') }}</p>
          <p class="mdt-hero__summary">{{ $t('projectsPage.mdtDmr.hero.summary') }}</p>
        </div>

        <DigitalTwinDiagram />
      </div>
    </header>

    <div class="mdt-content">
      <section class="mdt-section" aria-labelledby="mdt-problem-title">
        <p class="mdt-section__kicker">{{ $t('projectsPage.mdtDmr.problem.kicker') }}</p>
        <div class="mdt-section__body">
          <h2 id="mdt-problem-title">{{ $t('projectsPage.mdtDmr.problem.title') }}</h2>
          <p>{{ $t('projectsPage.mdtDmr.problem.description') }}</p>
        </div>
      </section>

      <section class="mdt-section" aria-labelledby="mdt-system-title">
        <p class="mdt-section__kicker">{{ $t('projectsPage.mdtDmr.system.kicker') }}</p>
        <div class="mdt-section__body">
          <h2 id="mdt-system-title">{{ $t('projectsPage.mdtDmr.system.title') }}</h2>
          <p>{{ $t('projectsPage.mdtDmr.system.description') }}</p>
        </div>
      </section>

      <section class="mdt-section mdt-section--contribution" aria-labelledby="mdt-work-title">
        <p class="mdt-section__kicker">{{ $t('projectsPage.mdtDmr.contribution.kicker') }}</p>
        <div class="mdt-section__body">
          <h2 id="mdt-work-title">{{ $t('projectsPage.mdtDmr.contribution.title') }}</h2>
          <p>{{ $t('projectsPage.mdtDmr.contribution.description') }}</p>
          <p class="mdt-section__note">{{ $t('projectsPage.mdtDmr.contribution.statusNote') }}</p>
        </div>
      </section>

      <RouterLink :to="{ path: '/', hash: '#work' }" class="mdt-back-link">
        <ArrowIcon direction="left" /> {{ $t('projectsPage.mdtDmr.backToWork') }}
      </RouterLink>
    </div>
  </main>
</template>

<script setup>
import DigitalTwinDiagram from '@/components/DigitalTwinDiagram.vue'
</script>

<style scoped>
.mdt-page {
  min-height: 70vh;
}

.mdt-hero {
  padding: 104px 40px 72px;
  background: var(--bg);
}

.mdt-hero__inner,
.mdt-content {
  width: min(100%, var(--max-w));
  margin: 0 auto;
}

.mdt-hero__intro {
  max-width: 760px;
  margin: 64px 0 52px;
}

.mdt-hero__eyebrow,
.mdt-section__kicker {
  color: var(--accent);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.mdt-hero__eyebrow {
  margin-bottom: 12px;
}

.mdt-hero__title {
  color: var(--text);
  font-family: var(--font-serif);
  font-size: clamp(3rem, 8vw, 5.5rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
}

.mdt-hero__full-title {
  max-width: 640px;
  margin-top: 14px;
  color: var(--text-2);
  font-size: clamp(1.1rem, 2vw, 1.45rem);
  line-height: 1.4;
}

.mdt-hero__summary {
  max-width: 620px;
  margin-top: 20px;
  color: var(--text-2);
  font-size: 16px;
  line-height: 1.7;
}

.mdt-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 22px;
  color: var(--text-3);
  font-size: 13px;
}

.mdt-status__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

.mdt-content {
  padding: 0 40px 96px;
}

.mdt-section {
  display: grid;
  grid-template-columns: 180px minmax(0, 680px);
  gap: 40px;
  padding: 52px 0;
  border-top: 1px solid var(--border);
}

.mdt-section__kicker {
  padding-top: 8px;
}

.mdt-section__body h2 {
  margin-bottom: 16px;
  color: var(--text);
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 500;
  line-height: 1.2;
}

.mdt-section__body p {
  color: var(--text-2);
  font-size: 16px;
  line-height: 1.75;
}

.mdt-section__body .mdt-section__note {
  margin-top: 18px;
  color: var(--text-3);
  font-size: 14px;
}

.mdt-section--contribution {
  border-bottom: 1px solid var(--border);
}

.mdt-back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 32px;
  color: var(--text-2);
  font-size: 14px;
  transition: color 0.2s;
}

.mdt-back-link:hover {
  color: var(--accent);
}

@media (max-width: 700px) {
  .mdt-hero {
    padding: 88px 20px 52px;
  }

  .mdt-hero__intro {
    margin: 48px 0 36px;
  }

  .mdt-content {
    padding: 0 20px 72px;
  }

  .mdt-section {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 36px 0;
  }
}
</style>

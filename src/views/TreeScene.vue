<template>
  <main class="guide-page">
    <article class="guide">
      <header class="guide__header">
        <RouterLink :to="{ path: '/', hash: '#work' }" class="guide__back">
          <ArrowIcon direction="left" /> {{ $t('common.back') }}
        </RouterLink>
        <p class="guide__eyebrow">TreeScene · Documentation</p>
        <h1>TreeScene User Guide</h1>
        <p class="guide__byline">Author: Gaël RÖTHLIN - M1 IoT</p>
        <p class="guide__intro">Build animated 3D scenes from a tree of blocks, then explore them in the viewer.</p>
      </header>

      <section aria-labelledby="introduction">
        <h2 id="introduction">Introduction</h2>
        <p>TreeScene builds an animated 3D scene from a tree described in a JSON file. It has two parts:</p>
        <ul>
          <li><strong>The viewer</strong> reads a scene file and displays it.</li>
          <li><strong>The block editor</strong> creates scene files by snapping blocks together, without writing JSON by hand.</li>
        </ul>
        <p>It is written in C++ with Qt 6 and OpenGL.</p>
      </section>

      <section aria-labelledby="installation">
        <h2 id="installation">Installation</h2>
        <p>You need Qt 6 with the Widgets, OpenGL and OpenGLWidgets modules.</p>
        <ol>
          <li>Unzip the archive and open the <code>.pro</code> file in Qt Creator.</li>
          <li>Choose a Desktop Qt 6 kit.</li>
          <li>Run <strong>Build → Run qmake</strong>, then press <kbd>Ctrl</kbd>+<kbd>R</kbd>.</li>
        </ol>
        <p>The application starts with a built-in demonstration scene.</p>
      </section>

      <section aria-labelledby="scene-organisation">
        <h2 id="scene-organisation">How a scene is organised</h2>
        <p>A scene is a tree. The camera is the root. <strong>A node affects everything below it, and nothing beside it</strong>, so an effect is placed above the shapes it applies to.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Block</th><th>Purpose</th><th>Values</th></tr></thead>
            <tbody>
              <tr><td>camera</td><td>Root of the scene</td><td>distance, background, up to 2 lights</td></tr>
              <tr><td>group</td><td>Combines several branches</td><td>none</td></tr>
              <tr><td>cube</td><td>Shape</td><td>size, texture, emissive</td></tr>
              <tr><td>cylinder</td><td>Shape</td><td>radius, height, texture, emissive</td></tr>
              <tr><td>sphere</td><td>Shape</td><td>radius, texture, emissive</td></tr>
              <tr><td>torus</td><td>Shape</td><td>radius, tube, texture, emissive</td></tr>
              <tr><td>rotate</td><td>Effect</td><td>axis, angle (degrees), speed (degrees per second)</td></tr>
              <tr><td>translate</td><td>Effect</td><td>offset</td></tr>
              <tr><td>scale</td><td>Effect</td><td>factor</td></tr>
            </tbody>
          </table>
        </div>
        <p>The Y axis points up.</p>

        <h3>Order of effects</h3>
        <p>Effects apply from the shape upwards: the one closest to the shape acts first.</p>
        <ul>
          <li><strong>rotate</strong> above <strong>translate</strong> makes the shape orbit around the center.</li>
          <li><strong>translate</strong> above <strong>rotate</strong> moves the shape, which then spins on itself.</li>
        </ul>

        <h3>Anchoring</h3>
        <p>A block placed inside another is anchored to it and follows its movements, including when the parent is a shape. A shape’s dimensions are not passed to its children, but a <strong>scale</strong> block is.</p>
      </section>

      <section aria-labelledby="viewer">
        <h2 id="viewer">Using the viewer</h2>
        <div class="table-wrap"><table><thead><tr><th>Action</th><th>How</th></tr></thead><tbody>
          <tr><td>Orbit around the scene</td><td>Drag with the mouse</td></tr>
          <tr><td>Zoom</td><td>Scroll</td></tr>
          <tr><td>Open a scene file</td><td><strong>Open scene…</strong></td></tr>
          <tr><td>Open the block editor</td><td><strong>Block editor…</strong></td></tr>
        </tbody></table></div>
      </section>

      <section aria-labelledby="editor">
        <h2 id="editor">Using the block editor</h2>
        <div class="table-wrap"><table><thead><tr><th>Action</th><th>How</th></tr></thead><tbody>
          <tr><td>Add a block</td><td>Drag it from the left onto its parent, or click to add a loose block</td></tr>
          <tr><td>Move a block and its children</td><td>Drag it. The yellow line shows where it will land</td></tr>
          <tr><td>Edit values</td><td>Select the block and use the right panel</td></tr>
          <tr><td>Fold or unfold a branch</td><td>Click the arrow on the block</td></tr>
          <tr><td>Delete a block</td><td>Select it, then press <strong>Delete</strong> or <strong>Backspace</strong></td></tr>
          <tr><td>Undo and redo</td><td><strong>Undo</strong> and <strong>Redo</strong> buttons, or <kbd>Ctrl</kbd>+<kbd>Z</kbd> and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd></td></tr>
          <tr><td>Zoom</td><td><kbd>Ctrl</kbd> + scroll</td></tr>
          <tr><td>Open an existing file</td><td><strong>Load…</strong></td></tr>
          <tr><td>Save and display</td><td><strong>Save &amp; run…</strong></td></tr>
        </tbody></table></div>
        <p>Blocks that are not attached to the camera are not saved.</p>
      </section>

      <section aria-labelledby="solar-example">
        <h2 id="solar-example">Example 1: open the solar system</h2>
        <p>This scene started as an idea to test the system on something larger than a few shapes.</p>
        <ol>
          <li>In the viewer, click <strong>Open scene…</strong>.</li>
          <li>Select <code>solar.json</code> in the <code>solar</code> folder.</li>
          <li>Drag to look around, and scroll to zoom.</li>
        </ol>
        <p>The Moon orbits the Earth while the Earth orbits the Sun, which shows how nested rotations combine. Sizes and distances are not to scale.</p>
        <figure><img :src="solarSystemImage" alt="TreeScene solar system in the viewer"><figcaption>The solar system in the viewer.</figcaption></figure>
      </section>

      <section aria-labelledby="orbit-example">
        <h2 id="orbit-example">Example 2: a cube orbiting a cylinder</h2>
        <ol>
          <li>Click <strong>Block editor…</strong>. The canvas already contains a camera.</li>
          <li>Drag <strong>cylinder</strong> onto the camera.</li>
          <li>Drag <strong>rotate</strong> onto the camera, below the cylinder. It turns at 45 degrees per second.</li>
          <li>Drag <strong>translate</strong> into this rotate block. Its offset is 3 along X.</li>
          <li>Drag <strong>scale</strong> into the translate block, and set its factor to 0.5, 0.5, 0.5.</li>
          <li>Drag a second <strong>rotate</strong> into the scale block, and set its speed to 90.</li>
          <li>Drag <strong>cube</strong> into this last rotate block.</li>
          <li>Click <strong>Save &amp; run…</strong> and choose a file name.</li>
        </ol>
        <p>The small cube now orbits the cylinder while spinning on itself. The cylinder stays still because it is beside the effects, not below them.</p>
        <figure><img :src="blockEditorImage" alt="Finished block tree in the editor"><figcaption>The finished blocks in the editor.</figcaption></figure>
        <figure>
          <video controls playsinline preload="metadata" :poster="orbitPoster">
            <source :src="orbitVideo" type="video/mp4">
            Your browser cannot play this MP4. <a :href="orbitVideo">Download the video</a>.
          </video>
          <figcaption>The result in the viewer. Use the controls to play, pause, or seek.</figcaption>
        </figure>
      </section>

      <section aria-labelledby="invalid-example">
        <h2 id="invalid-example">Example 3: an invalid file</h2>
        <ol><li>Create a file named <code>broken.json</code> with this content:</li></ol>
        <pre><code>{ "type": "camera", "children": [ { "type": "cubee", "size": 1 } ] }</code></pre>
        <ol start="2"><li>In the viewer, click <strong>Open scene…</strong> and select it.</li></ol>
        <p>An error message reports the unknown type <code>cubee</code> and where it is in the tree. The previous scene stays on screen.</p>
        <figure><img :src="invalidFileImage" alt="Error message for unknown block type cubee"><figcaption>The error message.</figcaption></figure>
      </section>

      <section aria-labelledby="troubleshooting">
        <h2 id="troubleshooting">Troubleshooting</h2>
        <div class="table-wrap"><table><thead><tr><th>Problem</th><th>What to check</th></tr></thead><tbody>
          <tr><td>A texture cannot be loaded</td><td>Image paths are relative to the scene file’s folder</td></tr>
          <tr><td>Changes to the built-in scene do not appear</td><td>Rebuild the application</td></tr>
          <tr><td>A block is missing from the saved file</td><td>It must be attached to the camera</td></tr>
          <tr><td>A shape looks very dark</td><td>It faces away from the lights. Tick <strong>Full brightness</strong> if needed</td></tr>
        </tbody></table></div>
      </section>
    </article>
  </main>
</template>

<script setup>
import solarSystemImage from '@/assets/tree-scene-media/solar-system.png'
import blockEditorImage from '@/assets/tree-scene-media/block-editor.png'
import orbitPoster from '@/assets/tree-scene-media/cube-orbit-poster.jpg'
import orbitVideo from '@/assets/tree-scene-media/cube-orbit.mp4'
import invalidFileImage from '@/assets/tree-scene-media/invalid-file.png'
</script>

<style scoped>
:global(body) {
  color-scheme: light;
}

.guide-page {
  min-height: 100vh;
  padding: 2rem 1.25rem 3rem;
  background: #f3f5f7;
  color: #20252b;
  font: 16px/1.6 system-ui, sans-serif;
}

.guide {
  width: min(100%, 920px);
  margin: 0 auto;
  padding: clamp(1.25rem, 5vw, 3.5rem);
  color: #20252b;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 18px #17212b14;
}

.guide__header { padding-bottom: 0; border: 0; }
.guide__back { display: inline-flex; align-items: center; gap: 8px; color: #526170; }
.guide__back:hover { color: #145a9e; }
.guide__eyebrow { display: none; }
.guide h1, .guide h2, .guide h3 { color: #152b42; line-height: 1.2; }
.guide h1 { margin: 1.5rem 0 0; font-size: 2.4rem; font-weight: 700; }
.guide__byline { margin: .7rem 0 0; color: #5b6874; }
.guide__intro { display: none; }
.guide section { padding-top: 0; }
.guide h2 { margin: 2.4rem 0 1rem; padding-bottom: .35rem; border-bottom: 1px solid #dce3e9; font-size: 1.5rem; font-weight: 700; }
.guide h3 { margin: 1.8rem 0 1rem; font-size: 1.17rem; }
.guide p { margin: 1rem 0; }
.guide ul, .guide ol { padding-left: 2rem; }
.guide li { padding-left: 0; margin: 0; }
.guide strong { color: inherit; font-weight: 700; }
.guide code { padding: .08rem .3rem; border-radius: 3px; background: #f0f3f6; color: inherit; font-size: .9em; }
.guide kbd { padding: 0; border: 0; background: transparent; font: inherit; }
.table-wrap { width: 100%; overflow-x: auto; margin: 1rem 0 1.5rem; }
.guide table { width: 100%; min-width: 540px; border-collapse: collapse; font-size: inherit; }
.guide th, .guide td { padding: .55rem .7rem; border: 1px solid #d7dfe6; text-align: left; vertical-align: top; }
.guide th { background: #edf3f8; font-weight: 700; }
.guide figure { margin: 1.5rem 0; }
.guide figure img, .guide video { display: block; width: 100%; max-height: 620px; object-fit: contain; background: #17212b; border-radius: 6px; }
.guide figcaption { margin-top: .45rem; color: #526170; font-size: .92rem; }
.guide pre { overflow-x: auto; padding: 1rem; border-radius: 6px; background: #f0f3f6; }
.guide pre code { padding: 0; background: transparent; }
.guide a { color: #145a9e; }

@media (max-width: 600px) {
  .guide-page { margin: 0; padding: 0; }
  .guide { border-radius: 0; }
  .guide table { font-size: .9rem; }
}
</style>

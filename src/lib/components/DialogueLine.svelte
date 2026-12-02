<script>
  import { lang } from '../stores/lang.js';
  import { UI } from '../i18n/ui.js';
  import { audioOf } from '../engine/dialogues.js';

  export let task;
  export let revealed;
  export let playing;
  export let play;

  let id = null;
  let step = 0;

  $: L = UI[$lang];
  $: src = audioOf(task.id);
  $: if (task.id !== id) {
    id = task.id;
    step = 0;
    play(src);
  }
  $: showLt = step >= 1 || revealed;
  $: showTr = step >= 2 || revealed;
</script>

<div class="line">
  <button class="play" class:on={playing === src} type="button" on:mousedown|preventDefault on:click={() => play(src)} title={L.dlgListen} aria-label={L.dlgListen}>
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M19 5a10 10 0 0 1 0 14"></path></svg>
  </button>
  <div class="said">
    <div class="row">
      <div class="lt" class:hid={!showLt}>{task.q.lt}</div>
      {#if !showLt}<button class="peek" type="button" on:mousedown|preventDefault on:click={() => (step = 1)}>{L.dlgShowText}</button>{/if}
    </div>
    <div class="row">
      <div class="tr" class:hid={!showTr}>{task.q[$lang]}</div>
      {#if showLt && !showTr}<button class="peek" type="button" on:mousedown|preventDefault on:click={() => (step = 2)}>{L.dlgShowTr}</button>{/if}
    </div>
  </div>
</div>
<div class="card-kicker you">{L.dlgYou}</div>

<style>
  .line { display: flex; align-items: center; gap: 14px; padding-right: 40px; margin-bottom: var(--space-4); min-height: 56px; }
  .play {
    flex: none; width: 56px; height: 56px; padding: 0; display: flex; align-items: center; justify-content: center;
    border: 1px solid var(--color-accent); border-radius: 50%; background: var(--color-accent-100);
    color: var(--color-accent-700); cursor: pointer; -webkit-appearance: none; appearance: none; -webkit-tap-highlight-color: transparent;
    transition: background .15s, color .15s;
  }
  .play:hover, .play.on { background: var(--color-accent); color: var(--color-surface); }
  .play:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }
  .said { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
  .row { position: relative; }
  .hid { visibility: hidden; }
  .lt { font-family: var(--font-heading); font-size: clamp(18px, 3cqw, 22px); line-height: 1.25; }
  .tr { font-size: 14px; color: var(--color-neutral-600); }
  .peek {
    position: absolute; left: 0; top: 0; padding: 0; border: 0; background: none; cursor: pointer; font: inherit; font-size: 14px;
    color: var(--color-accent-700); text-decoration: underline dotted; text-underline-offset: 4px;
  }
  .you { text-align: center; margin-bottom: 6px; }
</style>

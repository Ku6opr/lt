<script>
  import { onMount, onDestroy } from 'svelte';
  import { lang } from '../stores/lang.js';
  import { UI } from '../i18n/ui.js';
  import { dayKey, dialogueStore } from '../stores/daily.js';
  import { dialogueOfDay, DIALOGUE_PHRASES, audioOf } from '../engine/dialogues.js';
  import DailyScreen from './DailyScreen.svelte';
  import DialogueLine from './DialogueLine.svelte';

  export let onBack;
  export let onReview = null;

  const dlg = dialogueOfDay(dayKey(new Date()));
  const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  const audio = typeof Audio === 'function' ? new Audio() : null;
  let playing = null;

  function play(src) {
    if (!audio) return;
    audio.pause();
    audio.src = src;
    playing = src;
    audio.play().catch(() => (playing = null));
  }
  if (audio) audio.onended = audio.onerror = () => (playing = null);
  onDestroy(() => audio && audio.pause());
  onMount(() => {
    if (dlg) for (const t of dlg.turns) fetch(audioOf(t.id)).catch(() => {});
  });

  $: L = UI[$lang];
</script>

{#if dlg}
  <DailyScreen
    {onBack}
    {onReview}
    tasks={dlg.turns}
    store={dialogueStore}
    byId={DIALOGUE_PHRASES}
    kickerKey="dlgKicker"
    titleKey="dlgTitle"
    reportLabel={'Діалог дня ' + dlg.id}
    reportKey="dialogue"
    autofocus={!touch}
  >
    <svelte:fragment slot="line" let:task let:revealed>
      <DialogueLine {task} {revealed} {playing} {play} />
    </svelte:fragment>
  </DailyScreen>
{:else}
  <div class="lt-wrap">
    <button class="btn btn-secondary" type="button" on:click={onBack}>{L.back}</button>
  </div>
{/if}

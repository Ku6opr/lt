<script>
  import { topics } from '../../topics/index.js';
  import { lang, LANGS } from '../stores/lang.js';
  import { UI } from '../i18n/ui.js';
  import { progress } from '../stores/progress.js';
  import { masteryOf } from '../stores/mastery.js';
  import DailyTask from './DailyTask.svelte';
  import { pictureStore, dialogueStore, dayKey } from '../stores/daily.js';
  import { vocab, dueCount } from '../stores/vocab.js';
  export let onEnter;
  export let onDaily;
  export let onDialogue;
  export let onPicture;
  export let onVocab;

  const pictures = pictureStore.state;
  $: pictureDone = !!$pictures.days[dayKey(new Date())];
  const dialogues = dialogueStore.state;
  $: dialogueDone = !!$dialogues.days[dayKey(new Date())];
  $: vocabSize = Object.keys($vocab.words).length;
  $: vocabDue = dueCount($vocab.words, dayKey(new Date()));

  $: L = UI[$lang];
  $: pctOf = (id) => Math.round(masteryOf($progress, id).pct * 100);
  const ISSUE_TITLE = { uk: 'Запит уроку: ', ru: 'Запрос урока: ', en: 'Lesson request: ' };
  $: issueUrl = 'https://github.com/Ku6opr/lt/issues/new?title=' + encodeURIComponent(ISSUE_TITLE[$lang] || ISSUE_TITLE.uk);

  const CATS = [
    { id: 'verb', c: 'var(--color-accent-500)', tint: 'var(--color-accent-100)', line: 'solid', w: '3px' },
    { id: 'noun', c: 'var(--color-accent-800)', tint: 'var(--color-accent-200)', line: 'solid', w: '2px' },
    { id: 'adj', c: 'var(--color-neutral-700)', tint: 'var(--color-neutral-100)', line: 'solid', w: '1px' },
    { id: 'pron', c: 'var(--color-accent-600)', tint: 'var(--color-accent-100)', line: 'dashed', w: '3px' },
    { id: 'num', c: 'var(--color-neutral-500)', tint: 'var(--color-neutral-200)', line: 'dashed', w: '2px' },
    { id: 'adv', c: 'var(--color-neutral-800)', tint: 'var(--color-neutral-100)', line: 'dotted', w: '3px' }
  ];
  const DEPTH = Math.max(...topics.map((t) => t.depth)) + 1;
  const rows = [];
  for (let d = 0; d < DEPTH; d++) rows.push(CATS.map((cat) => ({ cat, topic: topics.find((t) => t.cat === cat.id && t.depth === d) || null })));

  function setLang(id) { lang.set(id); }
</script>

<div class="lt-wrap lt-home">
  <header class="hero">
    <div class="card-kicker kicker">{L.appKicker}</div>
    <div class="actions">
      <button class="btn btn-secondary pic-btn" class:done={dialogueDone} type="button" on:click={onDialogue}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        {L.dlgButton}{#if dialogueDone}<span class="pic-ok" title={L.dlgDone}>✓</span>{/if}
      </button>
      <button class="btn btn-secondary pic-btn" class:done={pictureDone} type="button" on:click={onPicture}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="m21 17-5-5-9 8"></path></svg>
        {L.picButton}{#if pictureDone}<span class="pic-ok" title={L.picDone}>✓</span>{/if}
      </button>
      {#if vocabSize}
        <button class="btn btn-secondary vocab-btn" type="button" on:click={onVocab}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5a2.5 2.5 0 0 0 0 5H20"></path></svg>
          {L.vocabButton}{#if vocabDue}<span class="vocab-due">{vocabDue}</span>{/if}
        </button>
      {/if}
    </div>
    <div class="langsel" role="group" aria-label={L.language}>
      {#each LANGS as lg}
        <button class="lang-opt" class:active={$lang === lg.id} type="button" on:click={() => setLang(lg.id)} title={lg.label}>{lg.short}</button>
      {/each}
    </div>
    <h1>{L.chooseTopic}</h1>
    <div class="daily-slot"><DailyTask onStart={onDaily} /></div>
  </header>

  <div class="map lt-scroll">
    <div class="mapgrid">
      {#each CATS as cat}
        <div class="cathead" style="color:{cat.c};border-bottom:{cat.w} {cat.line} {cat.c}">{L.catNames[cat.id]}</div>
      {/each}
      {#each rows as row}
        {#each row as cell}
          {#if cell.topic}
            <button
              class="cell"
              type="button"
              on:click={() => onEnter(cell.topic.id)}
              title={cell.topic.title[$lang] + (pctOf(cell.topic.id) > 0 ? ' · ' + pctOf(cell.topic.id) + '%' : '')}
              style="border-left:3px {cell.cat.line} {cell.cat.c};background:{cell.cat.tint}"
            >
              <span class="sym">{cell.topic.glyph}</span>
              <span class="short">{cell.topic.short[$lang]}</span>
              {#if pctOf(cell.topic.id) > 0}
                <span class="bar"><span class="bar-fill" style="width:{pctOf(cell.topic.id)}%;background:{pctOf(cell.topic.id) >= 100 ? 'var(--color-accent-700)' : cell.cat.c}"></span></span>
              {/if}
            </button>
          {:else}
            <div class="gapcell"></div>
          {/if}
        {/each}
      {/each}
    </div>
  </div>

  <a class="soon" href={issueUrl} target="_blank" rel="noopener noreferrer">
    <span>{L.soon}</span>
    <span class="soon-ask">{L.soonAsk}</span>
  </a>
</div>

<style>
  .lt-home { padding-block: clamp(20px, 6cqw, 56px); }

  .hero {
    display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 6px 12px;
    grid-template-areas: 'kicker actions lang' 'title daily daily';
    margin-bottom: clamp(24px, 5cqw, 44px);
  }
  .kicker { grid-area: kicker; }
  .actions { grid-area: actions; display: flex; align-items: center; gap: 12px; }
  .langsel { grid-area: lang; }
  .hero h1 { grid-area: title; font-size: clamp(32px, 6.4cqw, 50px); line-height: 1.04; margin: 0; }
  .daily-slot { grid-area: daily; justify-self: end; margin-left: 20px; }
  .pic-btn { gap: 8px; border-color: var(--color-accent); color: var(--color-accent-700); }
  .pic-ok { color: #4a9d5b; margin-left: 2px; }
  .vocab-btn { gap: 8px; border-color: var(--color-accent); color: var(--color-accent-700); }
  .vocab-due { min-width: 20px; height: 20px; padding: 0 6px; box-sizing: border-box; border-radius: 999px; background: var(--color-accent); color: #fff; font-size: 12px; line-height: 20px; text-align: center; }

  @container (max-width: 599px) {
    .hero { grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: 'kicker lang' 'title title' 'actions actions' 'daily daily'; row-gap: 14px; }
    .actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .actions .btn { min-height: 44px; }
    .actions .vocab-btn { grid-column: 1 / -1; }
    .daily-slot { justify-self: stretch; margin-left: 0; }
  }

  .langsel { display: inline-flex; flex: none; border: 1px solid var(--color-divider); border-radius: 999px; overflow: hidden; background: var(--color-surface); }
  .lang-opt {
    -webkit-appearance: none; appearance: none; border: 0; cursor: pointer;
    padding: 6px 12px; font-family: var(--font-heading); font-size: 12px; font-weight: 600;
    letter-spacing: .05em; color: var(--color-neutral-500); background: transparent; transition: color .15s, background .15s;
  }
  .lang-opt + .lang-opt { border-left: 1px solid var(--color-divider); }
  .lang-opt:hover { color: var(--color-text); }
  .lang-opt.active { background: var(--color-accent); color: #fff; }

  .map { overflow-x: auto; }
  .mapgrid {
    display: grid;
    grid-template-columns: repeat(6, minmax(104px, 1fr));
    gap: clamp(8px, 1.4cqw, 10px);
    min-width: max-content;
    width: 100%;
  }

  .cathead {
    font-family: var(--font-heading); font-weight: 600;
    font-size: clamp(11px, 1.7cqw, 13.5px);
    text-align: center; padding: 0 4px 7px;
  }

  .cell {
    display: flex; flex-direction: column; justify-content: flex-end; align-items: stretch;
    text-align: left; width: 100%; min-height: clamp(70px, 12cqw, 96px);
    padding: clamp(7px, 1.4cqw, 11px) clamp(8px, 1.6cqw, 12px);
    border: 1px solid var(--color-divider); border-radius: var(--radius-md);
    cursor: pointer;
    transition: border-color .14s, transform .14s, box-shadow .14s;
  }
  .cell:hover { border-color: var(--color-accent); transform: translateY(-2px); box-shadow: var(--shadow-sm); }
  .cell:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }

  .sym { font-family: var(--font-heading); font-size: clamp(15px, 2.4cqw, 21px); line-height: 1.1; color: var(--color-text); }
  .short { font-size: clamp(9.5px, 1.5cqw, 11.5px); line-height: 1.3; color: var(--color-neutral-700); margin-top: 3px; }

  .bar { display: block; height: 3px; border-radius: 2px; background: var(--color-neutral-300); overflow: hidden; margin-top: clamp(6px, 1cqw, 8px); }
  .bar-fill { display: block; height: 100%; }

  .gapcell { border: 1px dashed var(--color-divider); border-radius: var(--radius-md); min-height: clamp(70px, 12cqw, 96px); }

  .soon {
    display: flex; flex-direction: column; gap: 4px; align-items: center;
    border: 1px dashed var(--color-divider); border-radius: var(--radius-lg);
    padding: clamp(16px, 2.6cqw, 22px); text-align: center;
    color: var(--color-neutral-500); font-size: 13px;
    text-decoration: none; cursor: pointer; margin-top: clamp(12px, 2cqw, 16px);
    transition: border-color .16s, box-shadow .16s, transform .16s;
  }
  .soon:hover { border-color: var(--color-accent); box-shadow: 0 6px 20px rgba(60,45,20,.09); transform: translateY(-1px); }
  .soon:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }
  .soon-ask { font-family: var(--font-heading); font-weight: 600; font-size: 13px; color: var(--color-accent); }
  .soon:hover .soon-ask { text-decoration: underline; }
</style>

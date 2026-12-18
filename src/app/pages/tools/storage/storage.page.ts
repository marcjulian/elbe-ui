import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ElbMarkdownImports } from '@elbe/ui/markdown';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { simpleGithub } from '@ng-icons/simple-icons';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { config } from '../../../config';
import { markdownHighlighter } from '../../../highlight';
import { H2, H3 } from '../../../ui/heading';
import { Preview } from '../../../ui/preview';
import { StorageNotePreview } from './storage-note.preview';

/** Wrap a code body in a fenced, syntax-highlighted markdown block. */
const code = (body: string, language = 'ts') => ['```' + language, body.trim(), '```'].join('\n');

@Component({
  selector: 'elb-storage-page',
  imports: [
    H2,
    H3,
    NgIcon,
    HlmButtonImports,
    ElbMarkdownImports,
    RouterLink,
    Preview,
    StorageNotePreview,
  ],
  providers: [provideIcons({ simpleGithub })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-2">
      <div class="flex justify-between">
        <h1 class="text-3xl font-semibold">Storage</h1>
        <a
          hlmBtn
          variant="outline"
          size="sm"
          href="${config.github}/tree/main/libs/elbe/storage/src/lib"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in
          <ng-icon name="simpleGithub" />
        </a>
      </div>
      <p class="text-muted-foreground max-w-2xl text-balance">
        Zero-dependency adapters and reactive signals for <code>localStorage</code>,
        <code>sessionStorage</code>, and cookies — SSR-safe and synced across tabs and same-origin
        iframes.
      </p>
    </div>

    <elb-preview class="mt-6">
      <elb-storage-note-preview />
    </elb-preview>

    <elb-h2 id="signals"> Signals </elb-h2>
    <div class="typeset mt-2">
      <p>
        Call <code>injectLocalStorage</code>, <code>injectSessionStorage</code>, or
        <code>injectCookieStorage</code> in an injection context to bind a key to a reactive signal
        with <code>set</code>, <code>update</code>, and <code>remove</code> helpers.
      </p>
      <elb-markdown class="mt-6 block" [content]="signalsSnippet" [highlighter]="highlighter" />
    </div>

    <elb-h3 id="templates"> Templates </elb-h3>
    <div class="typeset mt-2">
      <p>
        The returned handle is a standard Angular signal, so templates and <code>computed</code>
        values react automatically.
      </p>
      <elb-markdown class="mt-6 block" [content]="templateSnippet" [highlighter]="highlighter" />
    </div>

    <elb-h2 id="adapters"> Adapters </elb-h2>
    <div class="typeset mt-2">
      <p>
        Use <code>createLocalStorage</code>, <code>createSessionStorage</code>, or
        <code>createCookieStorage</code> outside an injection context — for example, when
        configuring <a routerLink="/tools/theme">Theme</a> persistence in
        <code>app.config.ts</code> or sharing an adapter with <code>injectStorage</code>.
      </p>
      <elb-markdown class="mt-6 block" [content]="adaptersSnippet" [highlighter]="highlighter" />
    </div>

    <elb-h2 id="json"> JSON values </elb-h2>
    <div class="typeset mt-2">
      <p>
        Values are stored as raw strings by default (so <code>'dark'</code> is stored as
        <code>dark</code>, matching inline pre-paint scripts and cookies). Pass
        <code>jsonCodec()</code> or a custom <code>StorageCodec</code> to persist structured data.
      </p>
      <elb-markdown class="mt-6 block" [content]="jsonSnippet" [highlighter]="highlighter" />
    </div>

    <elb-h2 id="cookies"> Cookies &amp; SSR </elb-h2>
    <div class="typeset mt-2">
      <p>
        <code>injectCookieStorage</code> reads Angular's <code>REQUEST</code> cookie header on the
        server when available, so server-rendered views match the browser on the first paint. In
        supported browsers it also listens to <code>window.cookieStore</code> for cross-tab changes.
      </p>
      <elb-markdown class="mt-6 block" [content]="cookieSnippet" [highlighter]="highlighter" />
    </div>

    <elb-h2 id="behavior"> Behavior </elb-h2>
    <div class="typeset mt-2">
      <ul>
        <li>
          <strong>Hydration-safe:</strong> browser-only storages (<code>localStorage</code> and
          <code>sessionStorage</code>) start as <code>null</code> and sync in
          <code>afterNextRender</code>.
        </li>
        <li>
          <strong>Cross-tab &amp; iframe sync:</strong> listens to native <code>storage</code>
          events and broadcasts same-tab writes to every adapter or signal sharing the same key.
        </li>
        <li>
          <strong>Automatic cleanup:</strong> signal helpers unsubscribe via
          <code>DestroyRef</code>.
        </li>
        <li>
          <strong>Safe fallback:</strong> storage errors (private mode, restricted iframes, quota
          exceeded) are caught and return <code>null</code> / <code>false</code> without throwing.
        </li>
      </ul>
    </div>
  `,
})
export class StoragePage {
  protected readonly highlighter = markdownHighlighter;

  protected readonly signalsSnippet = code(`
import { injectLocalStorage, injectSessionStorage, injectCookieStorage } from '@elbe/ui/storage';

@Component({ ... })
export class Notes {
  protected readonly note = injectLocalStorage('note');
  protected readonly draft = injectSessionStorage('draft');
  protected readonly sidebar = injectCookieStorage('sidebar_state');

  save() {
    this.note.set('Buy milk');
  }

  clear() {
    this.note.remove();
  }
}
`);

  protected readonly templateSnippet = code(
    `<p>{{ note() ?? 'No note saved' }}</p>
<button (click)="note.set('Buy milk')">Save</button>
<button (click)="note.remove()">Clear</button>`,
    'html',
  );

  protected readonly adaptersSnippet = code(`
import { createLocalStorage } from '@elbe/ui/storage';
import { provideTheme } from '@elbe/ui/theme';

export const appConfig: ApplicationConfig = {
  providers: [
    provideTheme({
      storage: createLocalStorage('theme'),
    }),
  ],
};
`);

  protected readonly jsonSnippet = code(`
import { injectLocalStorage, jsonCodec } from '@elbe/ui/storage';

interface Filters {
  query: string;
  onlyOpen: boolean;
}

const filters = injectLocalStorage<Filters>('filters', {
  codec: jsonCodec<Filters>(),
});

filters.set({ query: 'angular', onlyOpen: true });
filters.update((current) => (current ? { ...current, onlyOpen: false } : null));
`);

  protected readonly cookieSnippet = code(`
import { injectCookieStorage } from '@elbe/ui/storage';

const sidebar = injectCookieStorage<'expanded' | 'collapsed'>('sidebar_state', {
  path: '/',
  maxAge: 60 * 60 * 24 * 7,
  sameSite: 'lax',
});
`);
}

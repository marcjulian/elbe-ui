import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ElbMarkdownImports } from '@elbe/ui/markdown';
import { injectMediaQuery } from '@elbe/ui/media';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { simpleGithub } from '@ng-icons/simple-icons';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { config } from '../../../config';
import { markdownHighlighter } from '../../../highlight';
import { H2, H3 } from '../../../ui/heading';

/** Wrap a code body in a fenced, syntax-highlighted markdown block. */
const code = (body: string, language = 'ts') => ['```' + language, body.trim(), '```'].join('\n');

@Component({
  selector: 'elb-media-query-page',
  imports: [H2, H3, NgIcon, HlmButtonImports, ElbMarkdownImports, RouterLink],
  providers: [provideIcons({ simpleGithub })],
  template: `
    <div class="flex flex-col gap-2">
      <div class="flex justify-between">
        <h1 class="text-3xl font-semibold">Media Query</h1>
        <a
          hlmBtn
          variant="outline"
          size="sm"
          href="${config.github}/tree/main/libs/elbe/media/src/lib"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in
          <ng-icon name="simpleGithub" />
        </a>
      </div>
      <p class="text-muted-foreground max-w-2xl text-balance">
        Track a CSS media query as a signal. It follows resizes and orientation changes, stays safe
        on the server, and cleans itself up.
      </p>
    </div>

    <div class="typeset mt-2">
      <p>
        Current viewport:
        <strong>{{ isDesktop() ? 'desktop' : 'mobile' }}</strong>
        (<code>{{ isDesktop() ? '≥ 768px' : '< 768px' }}</code
        >)
      </p>
    </div>

    <elb-h2 id="usage"> Usage </elb-h2>
    <div class="typeset mt-2">
      <p>
        Call <code>injectMediaQuery</code> in an injection context, like other <code>inject</code>
        functions, and keep the returned signal.
      </p>
      <elb-markdown class="mt-6 block" [content]="usageSnippet" [highlighter]="highlighter" />
    </div>

    <elb-h3 id="templates"> Templates </elb-h3>
    <div class="typeset mt-2">
      <p>
        Read the signal directly in your templates or derive from it with <code>computed</code>.
      </p>
      <elb-markdown class="mt-6 block" [content]="templateSnippet" [highlighter]="highlighter" />
    </div>

    <elb-h2 id="behavior"> Behavior </elb-h2>
    <div class="typeset mt-2">
      <ul>
        <li>
          The signal starts as <code>false</code>. It syncs in <code>afterNextRender</code>, so
          server rendering and hydration never touch <code>matchMedia</code>.
        </li>
        <li>
          It listens to the query's <code>change</code> event and updates the signal when the
          viewport changes.
        </li>
        <li>The listener is removed with <code>DestroyRef</code>; no manual cleanup is needed.</li>
      </ul>
    </div>

    <elb-h2 id="examples"> Examples </elb-h2>
    <div class="typeset mt-2">
      <p>
        The
        <a routerLink="/components/drawer" fragment="responsive">responsive drawer</a>
        example renders a dialog on desktop and a drawer on mobile, keeping the open state across
        the breakpoint.
      </p>
    </div>
  `,
})
export class MediaQueryPage {
  protected readonly isDesktop = injectMediaQuery('(min-width: 768px)');

  protected readonly highlighter = markdownHighlighter;

  protected readonly usageSnippet = code(`
import { injectMediaQuery } from '@elbe/ui/media';

@Component({ ... })
export class EditProfile {
  protected readonly isDesktop = injectMediaQuery('(min-width: 768px)');
}
`);

  protected readonly templateSnippet = code(
    `@if (isDesktop()) {
  <hlm-dialog>...</hlm-dialog>
} @else {
  <elb-drawer-content>...</elb-drawer-content>
}`,
    'html',
  );
}

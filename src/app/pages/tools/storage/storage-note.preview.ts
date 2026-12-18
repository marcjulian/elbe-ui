import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  injectCookieStorage,
  injectLocalStorage,
  injectSessionStorage,
  type StorageKind,
  type StorageSignal,
} from '@elbe/ui/storage';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmToggleGroupImports } from '@spartan-ng/helm/toggle-group';

interface StorageChoice {
  readonly kind: StorageKind;
  readonly label: string;
  readonly signal: StorageSignal<string>;
  readonly lasts: string;
}

function isStorageKind(value: unknown): value is StorageKind {
  return value === 'local' || value === 'session' || value === 'cookie';
}

@Component({
  selector: 'elb-storage-note-preview',
  imports: [HlmToggleGroupImports, HlmFieldImports, HlmInputImports, HlmButtonImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex w-full max-w-md flex-col gap-6' },
  template: `
    <hlm-toggle-group
      variant="outline"
      [nullable]="false"
      [value]="picked()"
      (valueChange)="onPickedChange($event)"
      aria-label="Keep the note in"
    >
      @for (choice of choices; track choice.kind) {
        <button hlmToggleGroupItem [value]="choice.kind">{{ choice.label }}</button>
      }
    </hlm-toggle-group>

    <hlm-field-group>
      <hlm-field>
        <label hlmFieldLabel for="storage-note">Note</label>
        <input
          hlmInput
          id="storage-note"
          type="text"
          [value]="note() ?? ''"
          [disabled]="!available()"
          [placeholder]="available() ? 'Type, then reload the page' : 'Unavailable here'"
          aria-describedby="storage-note-description"
          (input)="onNoteInput($event)"
        />
        <p hlmFieldDescription id="storage-note-description">
          {{ available() ? active().lasts : 'This browser blocks it here.' }}
        </p>
      </hlm-field>

      <div class="flex items-center justify-between gap-2">
        <span class="text-muted-foreground text-xs">
          Value: <code>{{ note() ?? 'null' }}</code>
        </span>
        <button
          hlmBtn
          type="button"
          variant="outline"
          size="sm"
          [disabled]="note() === null"
          (click)="active().signal.remove()"
        >
          Clear Note
        </button>
      </div>
    </hlm-field-group>
  `,
})
export class StorageNotePreview {
  protected readonly choices: readonly StorageChoice[] = [
    {
      kind: 'local',
      label: 'localStorage',
      signal: injectLocalStorage('elbe-note'),
      lasts: 'Stays until cleared, in every tab.',
    },
    {
      kind: 'session',
      label: 'sessionStorage',
      signal: injectSessionStorage('elbe-note'),
      lasts: 'Stays while this tab is open.',
    },
    {
      kind: 'cookie',
      label: 'Cookie',
      signal: injectCookieStorage('elbe-note'),
      lasts: 'Stays a year, and the server reads it too.',
    },
  ];

  protected readonly picked = signal<StorageKind>('local');

  protected readonly active = computed(
    () => this.choices.find((choice) => choice.kind === this.picked()) ?? this.choices[0],
  );

  protected readonly note = computed(() => this.active().signal());
  protected readonly available = computed(() => this.active().signal.available());

  protected onPickedChange(value: unknown) {
    if (isStorageKind(value)) {
      this.picked.set(value);
    }
  }

  protected onNoteInput(event: Event) {
    this.active().signal.set((event.target as HTMLInputElement).value);
  }
}

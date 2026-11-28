import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type CalloutType = 'note' | 'tip' | 'result' | 'in-the-box' | 'still-add';

type CalloutIcon = 'check' | 'box' | 'plus';

interface CalloutConfig {
  label: string;
  alert: string;
  icon?: CalloutIcon;
  stacked?: boolean;
}

const CALLOUTS: Record<CalloutType, CalloutConfig> = {
  note: { label: 'Note:', alert: 'alert-primary' },
  tip: { label: 'Tip:', alert: 'alert-info' },
  result: { label: 'You should now see:', alert: 'alert-success', icon: 'check' },
  'in-the-box': { label: 'In the box', alert: 'alert-info', icon: 'box', stacked: true },
  'still-add': { label: 'You still add', alert: 'alert-warning', icon: 'plus', stacked: true },
};

@Component({
  selector: 'app-callout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'd-block' },
  template: `
    <div class="alert d-flex align-items-start gap-2 h-100 mb-0" [class]="config().alert">
      @if (config().icon; as icon) {
        <svg
          class="flex-shrink-0 mt-1"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          @switch (icon) {
            @case ('check') {
              <polyline points="20 6 9 17 4 12" />
            }
            @case ('box') {
              <path d="M21 8 12 3 3 8v8l9 5 9-5ZM3 8l9 5 9-5M12 13v8" stroke-width="2" />
            }
            @case ('plus') {
              <path d="M12 5v14M5 12h14" />
            }
          }
        </svg>
      }
      <div class="flex-grow-1">
        <strong [class.d-block]="config().stacked" [class.mb-2]="config().stacked">{{
          config().label
        }}</strong>&ngsp;<ng-content />
      </div>
    </div>
  `,
})
export class CalloutComponent {
  readonly type = input.required<CalloutType>();

  protected readonly config = computed(() => CALLOUTS[this.type()]);
}

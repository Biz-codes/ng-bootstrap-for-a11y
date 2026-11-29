import { CodeFile } from '../../../../shared/components/code-viewer/code-viewer';

export const SOURCES: readonly CodeFile[] = [
  {
    name: 'toolbar.html',
    language: 'xml',
    code: '<div class="d-inline-flex gap-2 p-2 bg-body border rounded-3">\n  <button type="button" class="btn btn-outline-secondary" aria-label="Edit" ngbTooltip="Edit">\n    <svg\n      width="20"\n      height="20"\n      viewBox="0 0 24 24"\n      fill="none"\n      stroke="currentColor"\n      stroke-width="2"\n      stroke-linecap="round"\n      stroke-linejoin="round"\n      aria-hidden="true"\n      focusable="false"\n    >\n      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />\n    </svg>\n  </button>\n  <button type="button" class="btn btn-outline-secondary" aria-label="Delete" ngbTooltip="Delete">\n    <svg\n      width="20"\n      height="20"\n      viewBox="0 0 24 24"\n      fill="none"\n      stroke="currentColor"\n      stroke-width="2"\n      stroke-linecap="round"\n      stroke-linejoin="round"\n      aria-hidden="true"\n      focusable="false"\n    >\n      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />\n    </svg>\n  </button>\n  <button type="button" class="btn btn-outline-secondary" aria-label="Share" ngbTooltip="Share">\n    <svg\n      width="20"\n      height="20"\n      viewBox="0 0 24 24"\n      fill="none"\n      stroke="currentColor"\n      stroke-width="2"\n      stroke-linecap="round"\n      stroke-linejoin="round"\n      aria-hidden="true"\n      focusable="false"\n    >\n      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" />\n    </svg>\n  </button>\n</div>',
  },
  {
    name: 'toolbar.ts',
    language: 'typescript',
    code: "import { ChangeDetectionStrategy, Component } from '@angular/core';\nimport { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';\n\n@Component({\n  selector: 'app-toolbar',\n  imports: [NgbTooltip],\n  changeDetection: ChangeDetectionStrategy.OnPush,\n  templateUrl: './toolbar.html',\n})\nexport class ToolbarComponent {}",
  },
];

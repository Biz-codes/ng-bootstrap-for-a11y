import { CodeFile } from '../../shared/components/code-viewer/code-viewer';
import { ScreenshotCallout } from '../../shared/components/screenshot/screenshot';

export interface RefactorStep {
  number: number;
  files: readonly CodeFile[];
  beyondDefaults: boolean;
  watchOut: boolean;
  screenshot: boolean;
}

const placeholderFile: CodeFile = {
  name: '[file name]',
  language: 'xml',
  code: [
    '<!-- [Unchanged context line] -->',
    '<!-- [Added line: the change this step makes] -->',
    '<!-- [Unchanged context line] -->',
  ].join('\n'),
  added: [2],
};

const closeDelayFile: CodeFile = {
  name: 'toolbar.html',
  language: 'xml',
  code: [
    '<button',
    '  type="button"',
    '  class="btn btn-outline-secondary"',
    '  aria-label="Edit"',
    '  ngbTooltip="Edit"',
    '  [closeDelay]="200"',
    '>',
  ].join('\n'),
  added: [6],
};

export const SCREENSHOT_CALLOUTS: readonly ScreenshotCallout[] = [
  { x: 30, y: 30 },
  { x: 65, y: 60 },
];

export const REFACTOR_STEPS: readonly RefactorStep[] = [
  { number: 1, files: [placeholderFile], beyondDefaults: false, watchOut: false, screenshot: true },
  { number: 2, files: [placeholderFile], beyondDefaults: true, watchOut: true, screenshot: false },
  { number: 3, files: [placeholderFile], beyondDefaults: true, watchOut: false, screenshot: true },
  { number: 4, files: [closeDelayFile], beyondDefaults: true, watchOut: false, screenshot: false },
];

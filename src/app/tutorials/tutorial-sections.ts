export interface TutorialSectionInfo {
  id: string;
  heading: string;
}

export const TUTORIAL_SECTIONS = {
  ticket: { id: 'ticket', heading: 'The ticket' },
  current: { id: 'current-implementation', heading: 'Current implementation' },
  testingBefore: { id: 'manual-testing-before', heading: 'Manual testing: before' },
  unboxing: { id: 'unboxing', heading: 'Unboxing' },
  refactor: { id: 'refactor', heading: 'Refactor, step by step' },
  final: { id: 'final-implementation', heading: 'Final implementation' },
  automated: { id: 'automated-tests', heading: 'Automated tests' },
  testingAfter: { id: 'manual-testing-after', heading: 'Manual testing: after' },
} as const satisfies Record<string, TutorialSectionInfo>;

export const TUTORIAL_SECTION_LIST: readonly TutorialSectionInfo[] =
  Object.values(TUTORIAL_SECTIONS);

export interface TutorialOutline {
  intro: string;
  body: string;
  sections: readonly { id: string; topic: string }[];
}

export const SETUP_OUTLINE: TutorialOutline = {
  intro: '[Intro: what the reader sets up, and what they need before starting]',
  body: '[Steps, commands, and what the reader should see]',
  sections: [
    { id: 'installation', topic: 'installation' },
    { id: 'imports', topic: 'imports' },
    { id: 'setup', topic: 'project setup' },
  ],
};

export const MANUAL_TESTING_OUTLINE: TutorialOutline = {
  intro: '[Intro: why manual testing is still needed after automated tests pass]',
  body: '[What to check, the tools and steps, and what a pass looks like]',
  sections: [
    { id: 'keyboard-navigation', topic: 'keyboard navigation' },
    { id: 'screen-readers', topic: 'screen readers: NVDA and JAWS' },
    { id: 'developer-tools', topic: 'browser developer tools and axe DevTools' },
    { id: 'other-checks', topic: 'other checks' },
  ],
};

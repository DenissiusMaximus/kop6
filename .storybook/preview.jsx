import '../src/app/index.css';

export const globalTypes = {
  theme: {
    description: 'Тема',
    toolbar: {
      title: 'Тема',
      icon: 'circlehollow',
      dynamicTitle: true,
      items: [
        { value: 'light', title: 'Світла' },
        { value: 'dark', title: 'Темна' },
      ],
    },
  },
};

export const initialGlobals = { theme: 'light' };

export const decorators = [
  (Story, context) => {
    document.documentElement.classList.toggle('dark', context.globals.theme === 'dark');
    return (
      <div className="bg-canvas p-lg text-fg">
        <Story />
      </div>
    );
  },
];

export const parameters = {
  layout: 'fullscreen',
};

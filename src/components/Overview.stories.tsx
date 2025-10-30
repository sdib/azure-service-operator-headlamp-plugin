import { Meta, StoryFn } from '@storybook/react';
import AsoOverview from './Overview';

const meta: Meta = {
  title: 'Components/Overview',
  component: AsoOverview,
};

export default meta;

export const Default: StoryFn<typeof AsoOverview> = () => <AsoOverview />;

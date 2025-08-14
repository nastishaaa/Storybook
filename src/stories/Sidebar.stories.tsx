import type { Meta, StoryFn } from "@storybook/react";
import Sidebar from '../components/Sidebar/Sidebar';
import { useState } from "react";

export default {
  title: "Navigation/Sidebar",
  component: Sidebar,
} as Meta;

const Template: StoryFn<any> = (args) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>Toggle Sidebar</button>
      <Sidebar {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export const OneLevel = Template.bind({});
OneLevel.args = {
  items: [
    { label: "Home" },
    { label: "About" },
  ],
};

export const TwoLevel = Template.bind({});
TwoLevel.args = {
  items: [
    { label: "Home" },
    {
      label: "Products",
      subItems: [
        { label: "Product 1" },
        { label: "Product 2" },
      ],
    },
    { label: "About" },
  ],
};

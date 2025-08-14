import type { Meta, StoryFn } from "@storybook/react";
import Input from '../components/Input/Input';

export default {
    title: "Input", 
    component: Input,
} as Meta;

const Template: StoryFn<any> = (args) => <Input {...args} />;

export const Text = Template.bind({});
Text.args = {
    type: "text",
    clearable: true,
};

export const Password = Template.bind({});
Password.args = {
    type: "password",
    clearable: false,
};

export const Number = Template.bind({});
Number.args = {
    type: "number",
    clearable: true,
};

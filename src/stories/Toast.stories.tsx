import type { Meta, StoryFn } from "@storybook/react";
import Toast from '../components/Toast/Toast';

export default {
    title: "Feedback/Toast",
    component: Toast,
} as Meta;

const Template: StoryFn<any> = (args) => <Toast {...args} />;

export const Success = Template.bind({});
Success.args = {
    message: "success",
    duration: 3000,
};

export const Error = Template.bind({});
Error.args = {
    message: "error",
    duration: 3000,
};

export const Warning = Template.bind({});
Warning.args = {
    message: "warning",
    duration: 5000,
};

export const Info = Template.bind({});
Info.args = {
    message: "info",
    duration: 4000,
}
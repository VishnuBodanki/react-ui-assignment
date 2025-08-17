import React from "react";
import InputField, { InputFieldProps } from "./InputField";
import { Meta, StoryObj } from "@storybook/react-webpack5";

// Storybook meta
const meta: Meta<InputFieldProps> = {
  title: "Components/InputField",
  component: InputField,
};

export default meta;
type Story = StoryObj<InputFieldProps>;

// Default story
export const Default: Story = {
  args: {
    label: "Your Name",
    placeholder: "Enter your name",
    helperText: "Type your full name",
    value: "",
    disabled: false,
    invalid: false,
    variant: "outlined",
    size: "md",
  },
};

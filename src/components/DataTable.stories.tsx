import React from "react";
import DataTable, { DataTableProps, Column } from "./DataTable";
import { Meta, StoryObj } from "@storybook/react-webpack5";

// Columns and data
const columns: Column<{ name: string; email: string }>[] = [
  { key: "1", title: "Name", dataIndex: "name", sortable: true },
  { key: "2", title: "Email", dataIndex: "email", sortable: true },
];

const data = [
  { name: "Vishnu", email: "vishnu@example.com" },
  { name: "Harshini", email: "harshini@example.com" },
];

// Storybook meta
const meta: Meta<DataTableProps<{ name: string; email: string }>> = {
  title: "Components/DataTable",
  component: DataTable,
};

export default meta;
type Story = StoryObj<DataTableProps<{ name: string; email: string }>>;

// Default story
export const Default: Story = {
  args: {
    data,
    columns,
    selectable: true,
  },
};

import type { Meta, StoryObj } from "@storybook/react";
import { Combobox } from "./Combobox";
import { useState } from "react";
import type { TreeNodeId } from "./Combobox.types";


const meta: Meta<typeof Combobox> = {
  component: Combobox,
};

export default meta;

type Story = StoryObj<typeof Combobox>;

export const Default: Story = {
    render: () => {
        const [value, setValue] = useState<TreeNodeId[]>([]);
        return (
          <Combobox
            placeholder="Select items"
            value={value}
            onChange={setValue}
          />
        );
      },
};

import { useState, useEffect } from "react";
import {
  TextInput,
  NumberInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  Select,
  Textarea,
} from "@mantine/core";
import { useAddMenuDataMutation, useUpdateMenuDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const MenuForm = ({ onClose, sectionId, existingItems = [] }) => {
  const [menuItems, setMenuItems] = useState(
  existingItems.length > 0
    ? existingItems.map(item => ({ ...item })) // create a new copy
    : [{ name: "", description: "", price: 0, section: "left" }]
);


  const [addMenuData, { isLoading: adding }] = useAddMenuDataMutation();
  const [updateMenuData, { isLoading: updating }] = useUpdateMenuDataMutation();

  const handleAddMenuItem = () => {
    setMenuItems([...menuItems, { name: "", description: "", price: 0, section: "left" }]);
  };

  const handleRemoveMenuItem = (index) => {
    setMenuItems(menuItems.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!menuItems.length) {
      toast.error("Add at least one menu item");
      return;
    }

    try {
      if (existingItems.length > 0) {
        // Update existing section
        await updateMenuData({ sectionId, items: menuItems }).unwrap();
        toast.success("Menu items updated successfully!");

         if (onClose) onClose();
      } else {
        // Add new section items
        await addMenuData({ sectionId, items: menuItems }).unwrap();
        toast.success("Menu items added successfully!");

        setMenuItems([{ name: "", description: "", price: 0, section: "left" }]);
      }
     
    } catch (err) {
      console.error("Error saving menu items:", err);
      toast.error("Failed to save menu items");
    }
  };

  return (
    <Paper shadow="md" radius="xl" p="xl" withBorder className="bg-gradient-to-r from-purple-100 to-purple-50">
      <Title order={2} mb="lg" className="text-[#874f83] text-center">
        {existingItems.length > 0 ? "Edit Menu Items" : "Add Menu Items"}
      </Title>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="space-y-6"
      >
        {menuItems.map((item, index) => (
          <div key={index} className="mb-4">
            <Group grow align="flex-end">
              <TextInput
                label="Name"
                placeholder="Dish Name"
                value={item.name}
                onChange={(e) => {
                  const updated = [...menuItems];
                  updated[index].name = e.target.value;
                  setMenuItems(updated);
                }}
              />
              <NumberInput
                label="Price"
                placeholder={0}
                value={item.price}
                onChange={(val) => {
                  const updated = [...menuItems];
                  updated[index].price = val;
                  setMenuItems(updated);
                }}
              />
              <Select
                label="Section"
                data={["left", "right"]}
                value={item.section}
                onChange={(val) => {
                  const updated = [...menuItems];
                  updated[index].section = val;
                  setMenuItems(updated);
                }}
              />
            </Group>

            <Textarea
              label="Description"
              placeholder="Dish description"
              mt="sm"
              value={item.description}
              onChange={(e) => {
                const updated = [...menuItems];
                updated[index].description = e.target.value;
                setMenuItems(updated);
              }}
            />

            {/* <Button color="red" variant="light" mt="sm" onClick={() => handleRemoveMenuItem(index)}>
              Remove Item
            </Button> */}

            <Divider my="sm" />
          </div>
        ))}

        {/* <Button variant="filled" color="purple" onClick={handleAddMenuItem}>
          + Add Menu Item
        </Button> */}

        <Divider my="lg" />

        <Group position="right">
          <Button type="submit" color="purple" loading={adding || updating}>
            {adding || updating ? "Saving..." : existingItems.length > 0 ? "Update Menu Items" : "Save Menu Items"}
          </Button>
        </Group>
      </form>
    </Paper>
  );
};

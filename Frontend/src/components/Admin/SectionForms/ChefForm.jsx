import { useState, useEffect } from "react";
import {
  TextInput,
  Textarea,
  FileInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  ActionIcon,
} from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";
import {
  useAddChefDataMutation,
  useUpdateChefDataMutation,
} from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const ChefForm = ({
  onClose,
  mode = "addToSection",
  sectionId,
  chefData = null,
}) => {
  const [chefs, setChefs] = useState([]);
  const [addChefData, { isLoading: adding }] = useAddChefDataMutation();
  const [updateChefData, { isLoading: updating }] = useUpdateChefDataMutation();

  // Initialize form
  useEffect(() => {
    if (chefData) setChefs([{ ...chefData }]); // Editing a single chef
    else setChefs([{ name: "", designation: "", bio: "", image: null }]); // Adding new chef
  }, [chefData]);

  const handleAddChef = () =>
    setChefs([...chefs, { name: "", designation: "", bio: "", image: null }]);
  const handleRemoveChef = (index) =>
    setChefs(chefs.filter((_, i) => i !== index));

  const handleSubmit = async () => {
  if (!sectionId) return toast.error("Section not found!");

  // Prepare chefs array
  const chefsToSend = chefs.map((chef) => ({
    name: chef.name,
    designation: chef.designation,
    bio: chef.bio,
  }));

  const formData = new FormData();
  formData.append("sectionId", sectionId);
  formData.append("chefs", JSON.stringify(chefsToSend)); // Send JSON string

  // Attach images
  chefs.forEach((chef, index) => {
    if (chef.image) formData.append(`images[${index}]`, chef.image);
  });

  try {
    await addChefData(formData).unwrap();
    toast.success("Chefs added successfully!");
    setChefs([{ name: "", designation: "", bio: "", image: null }]);
  } catch (err) {
    console.error("Error:", err);
    toast.error("Operation failed!");
  }
};


  return (
    <Paper
      shadow="md"
      radius="xl"
      p="xl"
      withBorder
      className="bg-gradient-to-r from-purple-100 to-purple-50"
    >
      <Title order={2} mb="lg" className="text-[#874f83]">
        {mode === "editChef" ? "Edit Chef" : "Add Chefs"}
      </Title>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="space-y-6"
      >
        {chefs.map((chef, index) => (
          <Paper
            key={index}
            shadow="xs"
            radius="md"
            p="md"
            className="bg-white"
          >
            <Group grow align="flex-end">
              <TextInput
                label="Name"
                placeholder="Chef Name"
                value={chef.name}
                onChange={(e) => {
                  const updated = [...chefs];
                  updated[index].name = e.target.value;
                  setChefs(updated);
                }}
              />
              <TextInput
                label="Designation"
                placeholder="Head Chef"
                value={chef.designation}
                onChange={(e) => {
                  const updated = [...chefs];
                  updated[index].designation = e.target.value;
                  setChefs(updated);
                }}
              />
            </Group>

            <Textarea
              label="Bio"
              placeholder="Short biography..."
              mt="sm"
              value={chef.bio}
              onChange={(e) => {
                const updated = [...chefs];
                updated[index].bio = e.target.value;
                setChefs(updated);
              }}
            />

            <FileInput
              label="Upload Image"
              placeholder="Choose image file"
              accept="image/*"
              mt="sm"
              value={chef.image}
              onChange={(file) => {
                const updated = [...chefs];
                updated[index].image = file;
                setChefs(updated);
              }}
            />

            {/* {mode !== "editChef" && (
              <ActionIcon color="red" variant="light" mt="sm" onClick={() => handleRemoveChef(index)}>
                <IconTrash size={16} />
              </ActionIcon>
            )} */}
          </Paper>
        ))}

        {/* {mode !== "editChef" && (
          <Button variant="filled" color="purple" onClick={handleAddChef}>+ Add Chef</Button>
        )} */}

        <Divider />
        <Group position="right">
          <Button type="submit" color="purple" loading={adding || updating}>
            {adding || updating
              ? "Saving..."
              : mode === "editChef"
              ? "Update Chef"
              : "Add Chefs"}
          </Button>
        </Group>
      </form>
    </Paper>
  );
};

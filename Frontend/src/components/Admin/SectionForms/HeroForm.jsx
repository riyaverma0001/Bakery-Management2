import { useState } from "react";
import {
  TextInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  FileInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useAddHeroMutation, useUpdateHeroMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";
import config from "../../../config";

export const HeroForm = ({ onClose, initialData }) => {
  const [showImage, setShowImage] = useState(false); // toggle for viewing image

  const form = useForm({
    initialValues: {
      title: initialData?.title || "",
      subtitle: initialData?.subtitle || "",
      buttonText: initialData?.buttonText || "",
      buttonLink: initialData?.buttonLink || "",
      backgroundImage: null,
    },
  });

  const [addHero, { isLoading: adding }] = useAddHeroMutation();
  const [updateHero, { isLoading: updating }] = useUpdateHeroMutation();

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("subtitle", values.subtitle);
      formData.append("buttonText", values.buttonText);
      formData.append("buttonLink", values.buttonLink);

      if (values.backgroundImage) formData.append("backgroundImage", values.backgroundImage);

      if (initialData?._id) {
        await updateHero({ id: initialData._id, formData }).unwrap();
        toast.success("Hero updated successfully!");
        if (onClose) onClose();
      } else {
        await addHero(formData).unwrap();
        toast.success("Hero added successfully!");
        form.setValues({
          title: "",
          subtitle: "",
          buttonText: "",
          buttonLink: "",
          backgroundImage: null,
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to save hero section");
    }
  };

  return (
    <Paper shadow="md" radius="xl" p="xl" withBorder className="bg-gradient-to-r from-purple-100 to-purple-50">
      <Title order={2} mb="lg" className="text-[#874f83]">
        {initialData ? "Edit Hero Section" : "Add Hero Section"}
      </Title>

      <form
        onSubmit={(e) => { e.preventDefault(); handleSubmit(form.values); }}
        className="space-y-6"
      >
        <TextInput label="Title" placeholder="Hero Title" {...form.getInputProps("title")} />
        <TextInput label="Subtitle" placeholder="Hero Subtitle" {...form.getInputProps("subtitle")} />
        <TextInput label="Button Text" placeholder="Click Here" {...form.getInputProps("buttonText")} />
        <TextInput label="Button Link" placeholder="/get-started" {...form.getInputProps("buttonLink")} />

        {/* Existing Background Image */}
        {initialData?.backgroundImage && !form.values.backgroundImage && (
          <div className="mb-2">
            <span
              className="text-purple-600 underline cursor-pointer"
              onClick={() => setShowImage(!showImage)}
            >
              {showImage ? "Hide Image" : "View Image"}
            </span>
            {showImage && (
              <img
                src={initialData.backgroundImage.startsWith("/uploads")
                  ? `${config.API_URL}${initialData.backgroundImage}`
                  : initialData.backgroundImage}
                alt="Hero Background"
                className="w-full h-48 object-cover rounded-md mt-2"
              />
            )}
          </div>
        )}

        {/* New Image Upload */}
        <FileInput
          label="Background Image"
          placeholder="Choose image file"
          accept="image/*"
          value={form.values.backgroundImage}
          onChange={(file) => form.setFieldValue("backgroundImage", file)}
        />

        <Divider my="lg" />
        <Group position="right">
          <Button type="submit" color="purple" loading={adding || updating}>
            {initialData ? "Update Hero" : "Add Hero"}
          </Button>
        </Group>
      </form>
    </Paper>
  );
};

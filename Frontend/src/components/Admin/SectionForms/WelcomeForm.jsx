import { useState } from "react";
import {
  TextInput,
  Textarea,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  FileInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useAddWelcomeMutation, useUpdateWelcomeMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";
import config from "../../../config";

export const WelcomeForm = ({ onClose, initialData }) => {
  const [showImage, setShowImage] = useState(false); // toggle for viewing image

  const [addWelcome, { isLoading: adding }] = useAddWelcomeMutation();
  const [updateWelcome, { isLoading: updating }] = useUpdateWelcomeMutation();

  const form = useForm({
    initialValues: {
      heading: initialData?.heading || "",
      subHeading: initialData?.subHeading || "",
      description: initialData?.description || "",
      buttonText: initialData?.buttonText || "",
      buttonLink: initialData?.buttonLink || "",
      image: null,
    },
  });

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("heading", values.heading);
      formData.append("subHeading", values.subHeading);
      formData.append("description", values.description);
      formData.append("buttonText", values.buttonText);
      formData.append("buttonLink", values.buttonLink);

      if (values.image) formData.append("image", values.image);

      if (initialData?._id) {
        await updateWelcome({ id: initialData._id, formData }).unwrap();
        toast.success("Welcome section updated!");
        if (onClose) onClose();
      } else {
        await addWelcome(formData).unwrap();
        toast.success("Welcome section added!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to save welcome section");
    }
  };

  return (
    <Paper shadow="md" radius="xl" p="xl" withBorder className="bg-gradient-to-r from-purple-100 to-purple-50">
      <Title order={2} mb="lg" className="text-[#874f83]">
        {initialData ? "Edit Welcome Section" : "Add Welcome Section"}
      </Title>

      <form
        onSubmit={(e) => { e.preventDefault(); handleSubmit(form.values); }}
        className="space-y-6"
      >
        <TextInput label="Heading" placeholder="Welcome to Our Bakery" {...form.getInputProps("heading")} />
        <TextInput label="Sub Heading" placeholder="Freshly Baked Every Day" {...form.getInputProps("subHeading")} />
        <Textarea label="Description" placeholder="We offer the finest baked goods..." {...form.getInputProps("description")} />
        <TextInput label="Button Text" placeholder="Learn More" {...form.getInputProps("buttonText")} />
        <TextInput label="Button Link" placeholder="/about-us" {...form.getInputProps("buttonLink")} />

        {/* Existing Image with View/Hide toggle */}
        {initialData?.image && !form.values.image && (
          <div className="mb-2">
            <span
              className="text-purple-600 underline cursor-pointer"
              onClick={() => setShowImage(!showImage)}
            >
              {showImage ? "Hide Image" : "View Image"}
            </span>
            {showImage && (
              <img
                src={initialData.image.startsWith("/uploads")
                  ? `${config.API_URL}${initialData.image}`
                  : initialData.image}
                alt="Welcome Section"
                className="w-full h-48 object-cover rounded-md mt-2"
              />
            )}
          </div>
        )}

        {/* New Image Upload */}
        <FileInput
          label="Image"
          placeholder="Choose image file"
          accept="image/*"
          value={form.values.image}
          onChange={(file) => form.setFieldValue("image", file)}
        />

        <Divider my="lg" />
        <Group position="right">
          <Button type="submit" color="purple" loading={adding || updating}>
            {initialData ? "Update Welcome" : "Add Welcome"}
          </Button>
        </Group>
      </form>
    </Paper>
  );
};

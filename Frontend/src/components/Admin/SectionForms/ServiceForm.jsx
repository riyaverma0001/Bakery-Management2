import { useState, useEffect } from "react";
import {
  TextInput,
  Textarea,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  FileInput,
  Image,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useAddServiceMutation, useUpdateServiceMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";
import config from "../../../config";

export const ServiceForm = ({ onClose, mode = "addService", serviceData = null }) => {
  const [addService, { isLoading: adding }] = useAddServiceMutation();
  const [updateService, { isLoading: updating }] = useUpdateServiceMutation();
  const [showImage, setShowImage] = useState(false);

  const form = useForm({
    initialValues: {
      title: serviceData?.title || "",
      description: serviceData?.description || "",
      image: null, // new upload
    },
  });

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);

      if (values.image) formData.append("image", values.image);

      if (mode === "editService" && serviceData?._id) {
        formData.append("serviceId", serviceData._id);
        await updateService(formData).unwrap();
        toast.success("Service updated successfully!");
        if (onClose) onClose();
      } else {
        await addService(formData).unwrap();
        toast.success("Service added successfully!");
        form.setValues({ title: "", description: "", image: null });
      }
    } catch (err) {
      console.error("Error saving service:", err);
      toast.error("Operation failed!");
    }
  };

  return (
    <Paper shadow="md" radius="xl" p="xl" withBorder className="bg-gradient-to-r from-purple-100 to-purple-50">
      <Title order={2} mb="lg" className="text-[#874f83]">
        {mode === "editService" ? "Edit Service" : "Add Service"}
      </Title>

      <form
        onSubmit={(e) => { e.preventDefault(); handleSubmit(form.values); }}
        className="space-y-6"
      >
        <TextInput label="Title" placeholder="Service Title" {...form.getInputProps("title")} />
        <Textarea label="Description" placeholder="Describe the service..." mt="sm" {...form.getInputProps("description")} />

        <FileInput
          label="Service Image"
          placeholder="Choose image file"
          accept="image/*"
          mt="sm"
          value={form.values.image}
          onChange={(file) => form.setFieldValue("image", file)}
        />

        {/* Preview / View toggle */}
        {(serviceData?.image || form.values.image) && (
          <div className="mt-2">
            <span
              className="text-purple-600 underline cursor-pointer"
              onClick={() => setShowImage(!showImage)}
            >
              {showImage ? "Hide Image" : "View Image"}
            </span>
            {showImage && (
              <Image
                src={
                  form.values.image
                    ? URL.createObjectURL(form.values.image)
                    : serviceData.image.startsWith("/uploads")
                    ? `${config.API_URL}${serviceData.image}`
                    : serviceData.image
                }
                alt="Service"
                width={150}
                height={150}
                mt="sm"
                radius="md"
              />
            )}
          </div>
        )}

        <Divider my="lg" />
        <Group position="right">
          <Button type="submit" color="purple" loading={adding || updating}>
            {adding || updating ? "Saving..." : mode === "editService" ? "Update Service" : "Save Service"}
          </Button>
        </Group>
      </form>
    </Paper>
  );
};

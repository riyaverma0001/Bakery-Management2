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
import {
  useGetAdminDashboardDataQuery,
  useAddSpecialRecipeDataMutation,
  useUpdateSpecialRecipeDataMutation,
} from "../../../app/ApiSlice";
import toast from "react-hot-toast";
import config from "../../../config";

export const SpecialRecipeForm = ({ onClose, recipeData = null }) => {
  const [addSpecialRecipeData, { isLoading }] = useAddSpecialRecipeDataMutation();
  const [updateSpecialRecipeData, { isLoading: updating }] = useUpdateSpecialRecipeDataMutation();

  const [showImage, setShowImage] = useState(false);
  const [showBgImage, setShowBgImage] = useState(false);

  const form = useForm({
    initialValues: {
      heading: "",
      description: "",
      buttonText: "",
      buttonLink: "",
      image: null,
      backgroundImage: null,
    },
  });

  useEffect(() => {
    if (recipeData) {
      form.setValues({
        heading: recipeData.heading || "",
        description: recipeData.description || "",
        buttonText: recipeData.buttonText || "",
        buttonLink: recipeData.buttonLink || "",
        image: null,
        backgroundImage: null,
      });
    } else {
      form.reset();
    }
  }, [recipeData]);

  const handleSubmit = async (values) => {
    const formData = new FormData();
    formData.append("heading", values.heading);
    formData.append("description", values.description);
    formData.append("buttonText", values.buttonText);
    formData.append("buttonLink", values.buttonLink);

    if (values.image) formData.append("image", values.image);
    if (values.backgroundImage) formData.append("backgroundImage", values.backgroundImage);

    try {
      if (recipeData?._id) {
        formData.append("recipeId", recipeData._id);
        await updateSpecialRecipeData(formData).unwrap();
        toast.success("Special Recipe updated successfully!");
        if (onClose) onClose();
      } else {
        await addSpecialRecipeData(formData).unwrap();
        toast.success("Special Recipe added successfully!");
        form.reset();
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Operation failed!");
    }
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      <main className="flex-1 p-6">
        <Paper
          shadow="md"
          radius="xl"
          p="xl"
          withBorder
          className="bg-gradient-to-r from-purple-100 to-purple-50"
        >
          <Title order={2} mb="lg" className="text-[#874f83]">
            Special Recipe Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            <TextInput
              label="Heading"
              placeholder="Delicious Chocolate Cake"
              {...form.getInputProps("heading")}
            />

            <Textarea
              label="Description"
              placeholder="A rich and creamy chocolate cake recipe..."
              {...form.getInputProps("description")}
            />

            <TextInput
              label="Button Text"
              placeholder="View Recipe"
              {...form.getInputProps("buttonText")}
            />

            <TextInput
              label="Button Link"
              placeholder="/recipe/chocolate-cake"
              {...form.getInputProps("buttonLink")}
            />

            {/* Main Image */}
            <FileInput
              label="Image"
              placeholder="Choose image file"
              accept="image/*"
              value={form.values.image}
              onChange={(file) => form.setFieldValue("image", file)}
            />
            {(recipeData?.image || form.values.image) && (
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
                        : recipeData.image.startsWith("/uploads")
                        ? `${config.API_URL}${recipeData.image}`
                        : recipeData.image
                    }
                    alt="Recipe"
                    width={150}
                    height={150}
                    mt="sm"
                    radius="md"
                  />
                )}
              </div>
            )}

            {/* Background Image */}
            <FileInput
              label="Background Image"
              placeholder="Choose background image"
              accept="image/*"
              value={form.values.backgroundImage}
              onChange={(file) => form.setFieldValue("backgroundImage", file)}
            />
            {(recipeData?.backgroundImage || form.values.backgroundImage) && (
              <div className="mt-2">
                <span
                  className="text-purple-600 underline cursor-pointer"
                  onClick={() => setShowBgImage(!showBgImage)}
                >
                  {showBgImage ? "Hide Background" : "View Background"}
                </span>
                {showBgImage && (
                  <Image
                    src={
                      form.values.backgroundImage
                        ? URL.createObjectURL(form.values.backgroundImage)
                        : recipeData.backgroundImage.startsWith("/uploads")
                        ? `${config.API_URL}${recipeData.backgroundImage}`
                        : recipeData.backgroundImage
                    }
                    alt="Background"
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
              <Button type="submit" color="purple" loading={isLoading || updating}>
                {isLoading || updating ? "Saving..." : "Save Special Recipe"}
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};

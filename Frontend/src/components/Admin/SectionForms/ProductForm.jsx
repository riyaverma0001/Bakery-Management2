import { useState, useEffect } from "react";
import {
  TextInput,
  Textarea,
  NumberInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  FileInput,
  Checkbox,
  Image,
} from "@mantine/core";
import { useAddProductSectionMutation, useUpdateProductMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";
import config from "../../../config";

export const AddProductForm = ({ onClose, initialValues, sectionData }) => {
  const [products, setProducts] = useState([
    {
      name: "",
      image: null,
      description: "",
      price: 0,
      mrp: 0,
      category: "",
      recipe: "",
      isAvailable: true,
    },
  ]);

  const [showImages, setShowImages] = useState({}); // track which image is shown

  const [addProduct, { isLoading: adding }] = useAddProductSectionMutation();
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();

  useEffect(() => {
    if (initialValues) {
      setProducts([
        {
          ...initialValues,
          image: null, // keep file input empty
        },
      ]);
    }
  }, [initialValues]);

  const handleSubmit = async () => {
    try {
      const product = products[0];
      const formData = new FormData();

      formData.append("name", product.name);
      formData.append("description", product.description);
      formData.append("price", product.price);
      formData.append("mrp", product.mrp);
      formData.append("category", product.category);
      formData.append("recipe", product.recipe);
      formData.append("isAvailable", product.isAvailable ? "true" : "false");

      if (product.image) formData.append("image", product.image);
      if (sectionData?._id) formData.append("sectionId", sectionData._id);

      if (initialValues?._id) {
        await updateProduct({ id: initialValues._id, formData }).unwrap();
        toast.success("Product updated successfully!");
        if (onClose) onClose();
      } else {
        await addProduct(formData).unwrap();
        toast.success("Product added successfully!");
        setProducts([
          {
            name: "",
            image: null,
            description: "",
            price: 0,
            mrp: 0,
            category: "",
            recipe: "",
            isAvailable: true,
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.data?.error || "Failed to save product");
    }
  };

  return (
    <Paper shadow="md" radius="xl" p="xl" withBorder className="bg-gradient-to-r from-purple-100 to-purple-50">
      <Title order={2} mb="lg" className="text-[#874f83]">
        {initialValues ? "Edit Product" : "Add Product"}
      </Title>

      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="space-y-6">
        <Divider my="md" label="Product Details" />

        {products.map((product, index) => (
          <Paper key={index} shadow="sm" p="md" my="sm" className="bg-white border border-gray-200 rounded-lg">
            <Group grow align="flex-end">
              <TextInput
                label="Name"
                placeholder="Chocolate Cake"
                value={product.name}
                onChange={(e) => {
                  const updated = [...products];
                  updated[index].name = e.target.value;
                  setProducts(updated);
                }}
              />

              <FileInput
                label="Image"
                placeholder="Choose image file"
                accept="image/*"
                value={product.image}
                onChange={(file) => {
                  const updated = [...products];
                  updated[index].image = file;
                  setProducts(updated);
                }}
              />
            </Group>

            {/* View Image toggle */}
            {(product.image || initialValues?.image) && (
              <div className="mt-2">
                <span
                  className="text-purple-600 underline cursor-pointer"
                  onClick={() =>
                    setShowImages((prev) => ({
                      ...prev,
                      [index]: !prev[index],
                    }))
                  }
                >
                  {showImages[index] ? "Hide Image" : "View Image"}
                </span>

                {showImages[index] && (
                  <Image
                    src={
                      product.image
                        ? URL.createObjectURL(product.image)
                        : initialValues.image.startsWith("/uploads")
                        ? `${config.API_URL}${initialValues.image}`
                        : initialValues.image
                    }
                    alt={product.name}
                    width={150}
                    height={150}
                    mt="sm"
                    radius="md"
                  />
                )}
              </div>
            )}

            <Textarea
              label="Description"
              placeholder="Delicious chocolate cake..."
              mt="sm"
              value={product.description}
              onChange={(e) => {
                const updated = [...products];
                updated[index].description = e.target.value;
                setProducts(updated);
              }}
            />

            <Group grow mt="sm">
              <NumberInput
                label="Price"
                value={product.price}
                onChange={(val) => {
                  const updated = [...products];
                  updated[index].price = val;
                  setProducts(updated);
                }}
              />
              <NumberInput
                label="MRP"
                value={product.mrp}
                onChange={(val) => {
                  const updated = [...products];
                  updated[index].mrp = val;
                  setProducts(updated);
                }}
              />
              <TextInput
                label="Category"
                placeholder="Cakes"
                value={product.category}
                onChange={(e) => {
                  const updated = [...products];
                  updated[index].category = e.target.value;
                  setProducts(updated);
                }}
              />
            </Group>

            <Textarea
              label="Recipe"
              placeholder="Flour, Sugar, Chocolate..."
              mt="sm"
              value={product.recipe}
              onChange={(e) => {
                const updated = [...products];
                updated[index].recipe = e.target.value;
                setProducts(updated);
              }}
            />

            <Checkbox
              label="Available"
              mt="sm"
              checked={product.isAvailable}
              onChange={(e) => {
                const updated = [...products];
                updated[index].isAvailable = e.currentTarget.checked;
                setProducts(updated);
              }}
            />
          </Paper>
        ))}

        <Divider my="lg" />
        <Group position="right">
          <Button type="submit" color="purple" loading={adding || updating}>
            {initialValues ? "Update Product" : "Save Product"}
          </Button>
        </Group>
      </form>
    </Paper>
  );
};

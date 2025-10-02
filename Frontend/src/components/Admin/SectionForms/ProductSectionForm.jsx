import { useState } from "react";
import {
  TextInput,
  Button,
  Group,
  Paper,
  Title,
  Divider,
  NumberInput,
  FileInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconTrash, IconPlus } from "@tabler/icons-react";
import { useAddProductSectionMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const ProductForm = ({ onClose }) => {
  const [products, setProducts] = useState([]); // embedded products with images
  const [addProductSection] = useAddProductSectionMutation();

  const form = useForm({
    initialValues: {
      sectionHeading: "",
      sectionSubheading: "",
      product: {
        name: "",
        description: "",
        price: "",
        mrp: "",
        category: "",
        recipe: "",
        isAvailable: true,
        image: null,
      },
    },
  });

  const handleAddProduct = () => {
    const newProduct = { ...form.values.product };

    if (!newProduct.name || !newProduct.price) {
      toast.error("Product name and price are required");
      return;
    }

    setProducts([...products, newProduct]);
    form.setFieldValue("product", {
      name: "",
      description: "",
      price: "",
      mrp: "",
      category: "",
      recipe: "",
      isAvailable: true,
      image: null,
    });
  };

  const handleRemoveProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const handleSubmit = async (values) => {
    if (products.length === 0) {
      toast.error("Please add at least one product!");
      return;
    }

    const formData = new FormData();
    formData.append("sectionHeading", values.sectionHeading);
    formData.append("sectionSubheading", values.sectionSubheading);
    formData.append("products", JSON.stringify(products.map((p, i) => {
      const { image, ...rest } = p;
      return rest;
    })));

    // attach images
    products.forEach((p, i) => {
      if (p.image) {
        formData.append(`productImage_${i}`, p.image);
      }
    });

    try {
      await addProductSection(formData).unwrap();
      toast.success("Product Section saved!");
      if (onClose) onClose();
      form.reset();
      setProducts([]);
    } catch (error) {
      console.error("Error saving section:", error);
      toast.error("Something went wrong!");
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
          className="bg-gradient-to-r from-pink-100 to-pink-50"
        >
          <Title order={2} mb="lg" className="text-[#d6336c]">
            Product Section Form
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
            className="space-y-6"
          >
            <TextInput
              label="Section Heading"
              placeholder="Our Best Products"
              {...form.getInputProps("sectionHeading")}
            />
            <TextInput
              label="Section Subheading"
              placeholder="Freshly baked daily"
              mt="sm"
              {...form.getInputProps("sectionSubheading")}
            />

            <Divider my="md" label="Add Product to Section" />

            {/* Product inputs */}
            <TextInput
              label="Product Name"
              {...form.getInputProps("product.name")}
            />
            <TextInput
              label="Description"
              {...form.getInputProps("product.description")}
            />
            <NumberInput
              label="Price"
              {...form.getInputProps("product.price")}
            />
            <NumberInput
              label="MRP"
              {...form.getInputProps("product.mrp")}
            />
            <TextInput
              label="Category"
              {...form.getInputProps("product.category")}
            />
            <TextInput
              label="Recipe"
              {...form.getInputProps("product.recipe")}
            />
            <FileInput
              label="Product Image"
              accept="image/*"
              onChange={(file) =>
                form.setFieldValue("product.image", file)
              }
            />

            <Button
              leftSection={<IconPlus size={16} />}
              onClick={handleAddProduct}
              variant="light"
            >
              Add Product
            </Button>

            <Divider my="sm" label="Selected Products" />

            <div className="max-h-48 overflow-y-auto pr-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {products.map((product, index) => (
                  <Paper
                    key={index}
                    shadow="sm"
                    p="md"
                    className="bg-white border border-gray-200 rounded-lg"
                  >
                    <Group position="apart">
                      <div>
                        <b>{product.name}</b> – ₹{product.price}
                        <p className="text-sm text-gray-600">
                          {product.description}
                        </p>
                      </div>
                      <Button
                        color="red"
                        variant="light"
                        leftSection={<IconTrash size={16} />}
                        onClick={() => handleRemoveProduct(index)}
                      >
                        Remove
                      </Button>
                    </Group>
                  </Paper>
                ))}
              </div>
            </div>

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="pink">
                Save Product Section
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};

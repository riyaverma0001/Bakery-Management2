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
  Image,
} from "@mantine/core";
import { useAddBlogDataMutation, useUpdateBlogDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const BlogForm = ({ sectionId, editData, onClose }) => {
  const [blogs, setBlogs] = useState([
    { title: "", subtitle: "", description: "", image: null, preview: null, showImage: false },
  ]);

  const [addBlogData, { isLoading: adding }] = useAddBlogDataMutation();
  const [updateBlogData, { isLoading: updating }] = useUpdateBlogDataMutation();

  // Prefill form if editing
  useEffect(() => {
    if (editData && editData.length > 0) {
      setBlogs(
        editData.map((blog) => ({
          title: blog.title || "",
          subtitle: blog.subtitle || "",
          description: blog.description || "",
          image: null,               // leave FileInput blank
          preview: blog.image || null, // existing image preview
          showImage: false,          // hidden by default
        }))
      );
    }
  }, [editData]);

  const handleAddBlog = () => {
    setBlogs([...blogs, { title: "", subtitle: "", description: "", image: null, preview: null, showImage: false }]);
  };

  const handleRemoveBlog = (index) => {
    setBlogs(blogs.filter((_, i) => i !== index));
  };

  const toggleImage = (index) => {
    const updated = [...blogs];
    updated[index].showImage = !updated[index].showImage;
    setBlogs(updated);
  };

  const handleSubmit = async () => {
    const formData = new FormData();

    if (sectionId) formData.append("sectionId", sectionId);
    if (editData && editData[0]?._id) formData.append("blogId", editData[0]._id);

    const blogsPayload = blogs.map((blog) => ({
      title: blog.title,
      subtitle: blog.subtitle,
      description: blog.description,
    }));
    formData.append("blogs", JSON.stringify(blogsPayload));

    blogs.forEach((blog) => {
      if (blog.image) formData.append("image", blog.image);
    });

    try {
      if (editData) {
        await updateBlogData(formData).unwrap();
        toast.success("Blog updated successfully!");
        if (onClose) onClose();
      } else {
        await addBlogData(formData).unwrap();
        toast.success("Blog added successfully!");
        setBlogs([{ title: "", subtitle: "", description: "", image: null, preview: null, showImage: false }]);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to save blog");
    }
  };

  return (
    <Paper shadow="md" radius="xl" p="xl" withBorder>
      <Title order={3} mb="lg" className="text-center text-[#874f83]">
        {editData ? "Edit Blog" : "Add Blog"}
      </Title>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        {blogs.map((blog, index) => (
          <div key={index} className="mb-4">
            <Group grow>
              <TextInput
                label="Title"
                placeholder="Blog Title"
                value={blog.title}
                onChange={(e) => {
                  const updated = [...blogs];
                  updated[index].title = e.target.value;
                  setBlogs(updated);
                }}
              />
              <TextInput
                label="Subtitle"
                placeholder="Subtitle"
                value={blog.subtitle}
                onChange={(e) => {
                  const updated = [...blogs];
                  updated[index].subtitle = e.target.value;
                  setBlogs(updated);
                }}
              />
            </Group>

            <Textarea
              label="Description"
              placeholder="Blog description..."
              mt="sm"
              value={blog.description}
              onChange={(e) => {
                const updated = [...blogs];
                updated[index].description = e.target.value;
                setBlogs(updated);
              }}
            />

            {/* View Image text */}
            {blog.preview && (
              <Button
                variant="subtle"
                color="purple"
                size="xs"
                mt="sm"
                onClick={() => toggleImage(index)}
              >
                {blog.showImage ? "Hide Image" : "View Image"}
              </Button>
            )}

            {/* Image preview toggled */}
            {blog.showImage && blog.preview && (
              <Image
                src={blog.preview}
                alt="Preview"
                width={150}
                mt="sm"
                style={{ borderRadius: "8px" }}
              />
            )}

            <FileInput
              label="Blog Image"
              placeholder="Upload image"
              mt="sm"
              value={blog.image}
              onChange={(file) => {
                const updated = [...blogs];
                updated[index].image = file;
                updated[index].preview = URL.createObjectURL(file);
                setBlogs(updated);
              }}
            />

            <Divider my="sm" />
          </div>
        ))}

        <Divider my="lg" />

        <Group position="right">
          <Button type="submit" color="purple" loading={adding || updating}>
            Save Blog
          </Button>
        </Group>
      </form>
    </Paper>
  );
};

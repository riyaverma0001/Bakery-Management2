import { useState, useEffect } from "react";
import { TextInput, Button, Group, Paper, Title, Divider } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useAddFooterDataMutation, useUpdateFooterDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const FooterForm = ({ onClose, editData }) => {
  const form = useForm({
    initialValues: {
      leftText: "",
      rightText: "",
    },
  });

  const [links, setLinks] = useState([{ name: "", link: "" }]);

  useEffect(() => {
    if (editData) {
      form.setValues({
        leftText: editData.leftText || "",
        rightText: editData.rightText || "",
      });
      setLinks(editData.links?.length ? [...editData.links] : [{ name: "", link: "" }]);
    } else {
      form.reset();
      setLinks([{ name: "", link: "" }]);
    }
  }, [editData]);

  const [addFooterData, { isLoading }] = useAddFooterDataMutation();
  const [updateFooterData, { isLoading: updating }] = useUpdateFooterDataMutation();

  const handleSubmit = async (values) => {
    try {
      if (editData) {
        await updateFooterData({ id: editData._id, ...values, links }).unwrap();
        toast.success("Footer updated successfully!");
      } else {
        await addFooterData({ ...values, links }).unwrap();
        toast.success("Footer created successfully!");
      }
      if (onClose) onClose();
    } catch (err) {
      console.error(err);
      toast.error("Error saving footer");
    }
  };

  const handleLinkChange = (index, field, value) => {
    const newLinks = links.map((l, i) =>
      i === index ? { ...l, [field]: value } : l
    );
    setLinks(newLinks);
  };

  return (
    <Paper shadow="md" radius="xl" p="xl" withBorder className="bg-gradient-to-r from-purple-100 to-purple-50">
      <Title order={2} mb="lg" className="text-[#874f83]">Footer Section Form</Title>

      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(form.values); }} className="space-y-6">
        <TextInput label="Left Text" placeholder="© 2025 My Store" {...form.getInputProps("leftText")} />
        <TextInput label="Right Text" placeholder="All rights reserved" {...form.getInputProps("rightText")} />

        <Divider label="Links" />
        <div className="space-y-4">
          {links.map((l, index) => (
            <Group key={l._id || index} grow>
              <TextInput
                label="Name"
                placeholder="Privacy Policy"
                value={l.name}
                onChange={(e) => handleLinkChange(index, "name", e.target.value)}
              />
              <TextInput
                label="Link"
                placeholder="/privacy"
                value={l.link}
                onChange={(e) => handleLinkChange(index, "link", e.target.value)}
              />
            </Group>
          ))}
          <Button variant="light" color="purple" onClick={() => setLinks([...links, { name: "", link: "" }])}>
            + Add Link
          </Button>
        </div>

        <Divider />
        <Group position="right">
          <Button type="submit" color="purple" loading={isLoading}>
            Save Footer Section
          </Button>
        </Group>
      </form>
    </Paper>
  );
};

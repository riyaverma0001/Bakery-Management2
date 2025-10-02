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
} from "@mantine/core";
import { useForm } from "@mantine/form";
import {
  useAddClientDataMutation,
  useUpdateClientDataMutation,
} from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const ClientForm = ({ onClose, sectionData, clientData, mode }) => {
  // mode = "editClient" OR "add"

  const form = useForm({
    initialValues: {
      sectionHeading: sectionData?.sectionHeading || "",
    },
  });

  // if editing → prefill with clientData, else → empty fields
  const [clients, setClients] = useState(
    mode === "editClient"
      ? [
          {
            ...clientData,
            image: null, // File object for new upload
            existingImage: clientData.image, // old image preview
          },
        ]
      : [{ clientName: "", feedback: "", designation: "", image: null }]
  );

  const [addClientData, { isLoading }] = useAddClientDataMutation();
  const [updateClientData] = useUpdateClientDataMutation();

  const handleAddClient = () => {
    setClients([
      ...clients,
      { clientName: "", feedback: "", designation: "", image: null },
    ]);
  };

  const handleRemoveClient = (index) => {
    setClients(clients.filter((_, i) => i !== index));
  };

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();

      if (mode !== "editClient" && !sectionData?._id) {
        // Only include sectionHeading when creating/editing a whole section
        formData.append("sectionHeading", values.sectionHeading);
      }

      // For edit → single client update
      if (mode === "editClient") {
  formData.append("sectionId", sectionData._id);
  formData.append("clientId", clientData._id);
  formData.append("clientName", clients[0].clientName);
  formData.append("feedback", clients[0].feedback);
  formData.append("designation", clients[0].designation);

  if (clients[0].image) formData.append("image", clients[0].image);

  await updateClientData(formData).unwrap();
  toast.success("Client updated successfully!");

  if (onClose) onClose();
}
else {
        // For add
        clients.forEach((client) => {
          formData.append("clientName", client.clientName);
          formData.append("feedback", client.feedback);
          formData.append("designation", client.designation);
          if (client.image) formData.append("image", client.image);
        });

        if (sectionData?._id) {
          formData.append("sectionId", sectionData._id);
        }

        await addClientData(formData).unwrap();
        toast.success(
          sectionData?._id
            ? "Client(s) added successfully!"
            : "Client Section saved successfully!"
        );
        setClients([{ clientName: "", feedback: "", designation: "", image: null }]);
      form.reset(); // reset section heading if present
      }

      
    } catch (err) {
      console.error("Error saving client section:", err);
      toast.error("Failed to save client section");
    }
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-50">
      <main className="flex-1 p-4 md:p-8">
        <Paper
          shadow="md"
          radius="xl"
          p="xl"
          withBorder
          className="bg-gradient-to-r from-purple-100 to-purple-50"
        >
          <Title
            order={2}
            mb="lg"
            className="text-[#874f83] text-center md:text-left"
          >
            {mode === "editClient"
              ? `Edit Client: ${clientData?.clientName}`
              : sectionData?._id
              ? `Add Client(s) to ${sectionData.sectionHeading}`
              : "Client Section Form"}
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(form.values);
            }}
          >
            {/* Only show section heading if creating/editing a section */}
            {mode !== "editClient" && !sectionData?._id && (
              <TextInput
                label="Section Heading"
                placeholder="Our Clients"
                {...form.getInputProps("sectionHeading")}
              />
            )}

            <Divider my="md" label="Clients" />

            {clients.map((client, index) => (
              <div key={index} className="mb-4">
                <Group grow align="flex-end">
                  <TextInput
                    label="Client Name"
                    placeholder="John Doe"
                    value={client.clientName}
                    onChange={(e) => {
                      const updated = [...clients];
                      updated[index].clientName = e.target.value;
                      setClients(updated);
                    }}
                  />
                  <TextInput
                    label="Designation"
                    placeholder="CEO, Company"
                    value={client.designation}
                    onChange={(e) => {
                      const updated = [...clients];
                      updated[index].designation = e.target.value;
                      setClients(updated);
                    }}
                  />
                </Group>

                <Textarea
                  label="Feedback"
                  placeholder="Client feedback here..."
                  mt="sm"
                  value={client.feedback}
                  onChange={(e) => {
                    const updated = [...clients];
                    updated[index].feedback = e.target.value;
                    setClients(updated);
                  }}
                />

                <FileInput
  label="Client Image"
  placeholder="Upload new image (optional)"
  accept="image/*"
  mt="sm"
  value={client.image} // File object only
  onChange={(file) => {
    const updated = [...clients];
    updated[index].image = file;        // set new file
    updated[index].existingImage = null; // remove old preview
    setClients(updated);
  }}
/>

{/* Preview old image if no new file */}
{client.existingImage && !client.image && (
  <img
    src={`http://localhost:4000${client.existingImage}`}
    alt={client.clientName}
    style={{ width: "100px", marginTop: "10px", borderRadius: "8px" }}
  />
)}

{/* Preview new file if uploaded */}
{client.image && (
  <img
    src={URL.createObjectURL(client.image)}
    alt={client.clientName}
    style={{ width: "100px", marginTop: "10px", borderRadius: "8px" }}
  />
)}


                {/* {mode !== "editClient" && (
                  <Button
                    color="red"
                    variant="light"
                    mt="sm"
                    onClick={() => handleRemoveClient(index)}
                  >
                    Remove Client
                  </Button>
                )} */}

                <Divider my="sm" />
              </div>
            ))}

            {/* {mode !== "editClient" && (
              <Button variant="filled" color="purple" onClick={handleAddClient}>
                + Add Client
              </Button>
            )} */}

            <Divider my="lg" />

            <Group position="right">
              <Button type="submit" color="purple">
                {mode === "editClient"
                  ? "Update Client"
                  : sectionData?._id
                  ? "Add Clients"
                  : "Save Client Section"}
              </Button>
            </Group>
          </form>
        </Paper>
      </main>
    </div>
  );
};

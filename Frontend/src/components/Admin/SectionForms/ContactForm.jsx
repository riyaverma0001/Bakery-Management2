import { useEffect, useState } from "react";
import { TextInput, FileInput, Button, Group, Paper, Title, Text } from "@mantine/core";
import { useAddContactMutation, useUpdateContactDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";

export const ContactForm = ({ onClose, addType, contactId, editData }) => {
  const [addContact, { isLoading: isAdding }] = useAddContactMutation();
  const [updateContact, { isLoading: isUpdating }] = useUpdateContactDataMutation();

  const [contactInfo, setContactInfo] = useState({ storeName: "", aboutText: "", phone: "", email: "", address: "" });
  const [socialIcons, setSocialIcons] = useState([{ platform: "", link: "", image: null, preview: null, showImage: false }]);
  const [quickLinks, setQuickLinks] = useState([{ name: "", link: "" }]);
  const [workTimes, setWorkTimes] = useState([{ day: "", time: "" }]);

  useEffect(() => {
    if (editData) {
      if (addType === "contactInfo") {
        setContactInfo({
          storeName: editData.storeName || "",
          phone: editData.phone || "",
          email: editData.email || "",
          address: editData.address || "",
          aboutText: editData.aboutText || "",
        });
      } else if (addType === "socialIcon") {
        setSocialIcons([{ ...editData, image: null, preview: editData.image || null, showImage: false }]);
      } else if (addType === "quickLink") {
        setQuickLinks([{ ...editData }]);
      } else if (addType === "workTime") {
        setWorkTimes([{ ...editData }]);
      }
    } else {
      setContactInfo({ storeName: "", aboutText: "", phone: "", email: "", address: "" });
      setSocialIcons([{ platform: "", link: "", image: null, preview: null, showImage: false }]);
      setQuickLinks([{ name: "", link: "" }]);
      setWorkTimes([{ day: "", time: "" }]);
    }
  }, [editData, addType]);

  const toggleImage = (index) => {
    const updated = [...socialIcons];
    updated[index].showImage = !updated[index].showImage;
    setSocialIcons(updated);
  };

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("id", contactId);
      if (editData?._id) formData.append("itemId", editData._id);

      if (addType === "contactInfo") {
        formData.append("contactInfo", JSON.stringify([contactInfo]));
      } else if (addType === "socialIcon") {
        const icon = socialIcons[0];
        formData.append("socialIcons", JSON.stringify([{
          platform: icon.platform,
          link: icon.link,
          image: icon.image?.name || ""
        }]));

        if (icon.image instanceof File) {
          formData.append(`socialIcons[0][image]`, icon.image);
        }
      } else if (addType === "quickLink") {
        formData.append("quickLinks", JSON.stringify([quickLinks[0]]));
      } else if (addType === "workTime") {
        formData.append("workTimes", JSON.stringify([workTimes[0]]));
      }

      if (editData) {
        await updateContact(formData).unwrap();
        toast.success("Updated successfully!");
      } else {
        await addContact(formData).unwrap();
        toast.success("Added successfully!");
      }

      if (onClose) onClose();
    } catch (err) {
      console.error(err);
      toast.error(editData ? "Failed to update data" : "Failed to add data");
    }
  };

  const isSubmitting = isAdding || isUpdating;

  return (
    <Paper p="xl" radius="xl" shadow="md" className="bg-gradient-to-r from-purple-100 to-purple-50">
      <Title order={2} mb="lg" className="text-[#874f83]">
        {editData ? "Edit" : "Add"} {addType === "contactInfo" ? "Contact Info" : addType === "socialIcon" ? "Social Icon" : addType === "quickLink" ? "Quick Link" : "Work Time"}
      </Title>

      {addType === "contactInfo" && (
        <>
          <TextInput label="Store Name" placeholder="Store Name" mb="sm" value={contactInfo.storeName} onChange={e => setContactInfo({ ...contactInfo, storeName: e.target.value })} />
          <TextInput label="Phone" placeholder="Phone" mb="sm" value={contactInfo.phone} onChange={e => setContactInfo({ ...contactInfo, phone: e.target.value })} />
          <TextInput label="Email" placeholder="Email" mb="sm" value={contactInfo.email} onChange={e => setContactInfo({ ...contactInfo, email: e.target.value })} />
          <TextInput label="Address" placeholder="Address" mb="sm" value={contactInfo.address} onChange={e => setContactInfo({ ...contactInfo, address: e.target.value })} />
          <TextInput label="About Text" placeholder="About Text" mb="sm" value={contactInfo.aboutText} onChange={e => setContactInfo({ ...contactInfo, aboutText: e.target.value })} />
        </>
      )}

      {addType === "socialIcon" && socialIcons.map((s, idx) => (
        <Group key={idx} grow mb="sm" align="flex-start">
          <TextInput
            placeholder="Platform"
            value={s.platform}
            onChange={e => { const tmp = [...socialIcons]; tmp[idx].platform = e.target.value; setSocialIcons(tmp); }}
          />
          <TextInput
            placeholder="Link"
            value={s.link}
            onChange={e => { const tmp = [...socialIcons]; tmp[idx].link = e.target.value; setSocialIcons(tmp); }}
          />
          <FileInput
            accept="image/*"
            value={s.image}
            onChange={file => {
              const tmp = [...socialIcons];
              tmp[idx].image = file;
              tmp[idx].preview = URL.createObjectURL(file);
              tmp[idx].showImage = false;
              setSocialIcons(tmp);
            }}
          />

          {/* View Image Text */}
          {s.preview && (
            <Text
              component="span"
              style={{ color: "#d6336c", cursor: "pointer", marginTop: 8 }}
              onClick={() => toggleImage(idx)}
            >
              {s.showImage ? "Hide Image" : "View Image"}
            </Text>
          )}

          {/* Preview Image */}
          {s.showImage && s.preview && (
            <div style={{
              marginTop: 8,
              display: "block",
              padding: "2px",
              backgroundColor: "#f9d6e0", // purple background
              borderRadius: "20px"
            }}>
              <img
                src={s.preview}
                alt="Social Icon"
                style={{ width: 50, height: 50, borderRadius: "50%" }} // round image
              />
            </div>
          )}
        </Group>
      ))}

      {addType === "quickLink" && quickLinks.map((q, idx) => (
        <Group key={idx} grow mb="sm">
          <TextInput placeholder="Name" value={q.name} onChange={e => { const tmp = [...quickLinks]; tmp[idx].name = e.target.value; setQuickLinks(tmp); }} />
          <TextInput placeholder="Link" value={q.link} onChange={e => { const tmp = [...quickLinks]; tmp[idx].link = e.target.value; setQuickLinks(tmp); }} />
        </Group>
      ))}

      {addType === "workTime" && workTimes.map((w, idx) => (
        <Group key={idx} grow mb="sm">
          <TextInput placeholder="Day" value={w.day} onChange={e => { const tmp = [...workTimes]; tmp[idx].day = e.target.value; setWorkTimes(tmp); }} />
          <TextInput placeholder="Time" value={w.time} onChange={e => { const tmp = [...workTimes]; tmp[idx].time = e.target.value; setWorkTimes(tmp); }} />
        </Group>
      ))}

      <Button variant="light" color="purple" onClick={handleSubmit} loading={isSubmitting}>
        {editData ? "Update" : "Add"} {addType === "contactInfo" ? "Contact Info" : addType === "socialIcon" ? "Social Icon" : addType === "quickLink" ? "Quick Link" : "Work Time"}
      </Button>
    </Paper>
  );
};

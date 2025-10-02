import { useState, useEffect } from "react";
import { TextInput, FileInput, Button, Group, Paper, Title } from "@mantine/core";
import { useAddHeaderDataMutation, useUpdateHeaderDataMutation } from "../../../app/ApiSlice";
import toast from "react-hot-toast";
import config from "../../../config";

export const HeaderForm = ({ onClose, addType, headerId, editData }) => {
  const [addHeaderData, { isLoading: adding }] = useAddHeaderDataMutation();
  const [updateHeaderData, { isLoading: updating }] = useUpdateHeaderDataMutation();

  // Contact info state
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [logo, setLogo] = useState(null);
  const [showLogo, setShowLogo] = useState(false);

  // NavLinks state
  const [navLinks, setNavLinks] = useState([{ name: "", link: "" }]);

  // SocialIcons state
  const [socialIcons, setSocialIcons] = useState([{ platform: "", link: "", image: null }]);
  const [showSocialImage, setShowSocialImage] = useState([false]);

  // Prefill data if editing
  useEffect(() => {
    if (editData) {
      if (addType === "contact") {
        setPhone(editData.contact?.phone || "");
        setEmail(editData.contact?.email || "");
        setLogo(editData.logo || null);
        setShowLogo(false);
      }
      if (addType === "navLink") setNavLinks([{ ...editData }]);
      if (addType === "socialIcon") {
        setSocialIcons([{ ...editData }]);
        setShowSocialImage([false]);
      }
    } else {
      setNavLinks([{ name: "", link: "" }]);
      setSocialIcons([{ platform: "", link: "", image: null }]);
      setShowLogo(false);
      setShowSocialImage([false]);
    }
  }, [editData, addType]);

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("id", headerId);

      if (addType === "contact") {
        const contactData = { phone, email };
        formData.append("contact", JSON.stringify(contactData));
        if (logo instanceof File) formData.append("logo", logo);
      }

      if (addType === "navLink") {
        formData.append("navLinks", JSON.stringify(navLinks));
        if (editData?._id) formData.append("itemId", editData._id);
      }

      if (addType === "socialIcon") {
        formData.append("socialIcons", JSON.stringify(socialIcons));
        if (editData?._id) formData.append("itemId", editData._id);
        const fileToUpload = socialIcons[0].image;
        if (fileToUpload instanceof File) formData.append("image", fileToUpload);
      }

      if (editData) {
        await updateHeaderData(formData).unwrap();
        toast.success("Updated successfully!");
        if (onClose) onClose();
      } else {
        await addHeaderData(formData).unwrap();
        toast.success("Added successfully!");
        setPhone("");
        setEmail("");
        setLogo(null);
        setNavLinks([{ name: "", link: "" }]);
        setSocialIcons([{ platform: "", link: "", image: null }]);
        setShowLogo(false);
        setShowSocialImage([false]);
      }
    } catch (err) {
      console.error(err);
      toast.error(editData ? "Failed to update" : "Failed to add");
    }
  };

  return (
    <Paper p="xl" radius="xl" shadow="md" className="bg-gradient-to-r from-purple-100 to-purple-50">
      <Title order={2} mb="lg" className="text-[#874f83]">
        {editData ? "Edit" : "Add"}{" "}
        {addType === "navLink"
          ? "Navigation Link"
          : addType === "socialIcon"
          ? "Social Icon"
          : "Contact Info"}
      </Title>

      {/* Contact Info */}
      {addType === "contact" && (
        <>
          <TextInput
            label="Phone"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            mb="sm"
          />
          <TextInput
            label="Email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            mb="sm"
          />
          <FileInput
            label="Logo"
            placeholder="Upload Logo"
            accept="image/*"
            value={logo instanceof File ? logo : null}
            onChange={setLogo}
            mb="sm"
          />
          {logo && !(logo instanceof File) && (
            <div className="mb-2">
              <span
                className="text-purple-600 underline cursor-pointer"
                onClick={() => setShowLogo(!showLogo)}
              >
                {showLogo ? "Hide Logo" : "View Logo"}
              </span>
              {showLogo && (
                <div className="mt-2">
                  <img
                    src={logo.startsWith("/uploads") ? `${config.API_URL}${logo}` : logo}
                    alt="Logo"
                    className="w-24 h-24 object-contain rounded"
                  />
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Navigation Links */}
      {addType === "navLink" &&
        navLinks.map((link, idx) => (
          <Group key={idx} grow mb="sm">
            <TextInput
              placeholder="Name"
              value={link.name}
              onChange={(e) => {
                const tmp = [...navLinks];
                tmp[idx].name = e.target.value;
                setNavLinks(tmp);
              }}
            />
            <TextInput
              placeholder="Link"
              value={link.link}
              onChange={(e) => {
                const tmp = [...navLinks];
                tmp[idx].link = e.target.value;
                setNavLinks(tmp);
              }}
            />
          </Group>
        ))}

      {/* Social Icons */}
      {addType === "socialIcon" &&
        socialIcons.map((icon, idx) => (
          <Group key={idx} grow mb="sm" direction="column">
            <Group grow>
              <TextInput
                placeholder="Platform"
                value={icon.platform}
                onChange={(e) => {
                  const tmp = [...socialIcons];
                  tmp[idx].platform = e.target.value;
                  setSocialIcons(tmp);
                }}
              />
              <FileInput
                accept="image/*"
                value={icon.image instanceof File ? icon.image : null}
                onChange={(file) => {
                  const tmp = [...socialIcons];
                  tmp[idx].image = file;
                  setSocialIcons(tmp);
                }}
              />
              <TextInput
                placeholder="Link"
                value={icon.link}
                onChange={(e) => {
                  const tmp = [...socialIcons];
                  tmp[idx].link = e.target.value;
                  setSocialIcons(tmp);
                }}
              />
            </Group>

            {/* Show preview for existing image */}
            {icon.image && !(icon.image instanceof File) && (
              <div className="mt-1">
                <span
                  className="text-purple-600 underline cursor-pointer"
                  onClick={() => {
                    const tmp = [...showSocialImage];
                    tmp[idx] = !tmp[idx];
                    setShowSocialImage(tmp);
                  }}
                >
                  {showSocialImage[idx] ? "Hide Image" : "View Image"}
                </span>
                {showSocialImage[idx] && (
                  <div className="mt-2">
                    <img
                      src={
                        icon.image.startsWith("/uploads")
                          ? `http://localhost:4000${icon.image}`
                          : icon.image
                      }
                      alt="Social Icon"
                      className="w-16 h-16 object-contain rounded"
                    />
                  </div>
                )}
              </div>
            )}
          </Group>
        ))}

      <Button
        variant="light"
        color="purple"
        onClick={handleSubmit}
        loading={adding || updating}
      >
        {editData ? "Update" : "Add"}{" "}
        {addType === "navLink"
          ? "Navigation Link"
          : addType === "socialIcon"
          ? "Social Icon"
          : "Contact Info"}
      </Button>
    </Paper>
  );
};

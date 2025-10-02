import { useState } from "react";
import {
  Table,
  Paper,
  Title,
  Divider,
  Image,
  ActionIcon,
  Tooltip,
  Modal,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import { TbSquareToggle } from "react-icons/tb";
import {
  useGetAdminDashboardDataQuery,
  useGetContactsQuery,
  useDeleteContactDataMutation,
} from "../../../app/ApiSlice";
import {
  IconPlus,
  IconTrash,
  IconEdit,
  IconMenu2,
  IconX,
  IconChevronDown,
  IconChevronRight,
} from "@tabler/icons-react";
import { ContactForm } from "../SectionForms/ContactForm";
import toast from "react-hot-toast";
import config from "../../../config";

export const AllContacts = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [currentContactId, setCurrentContactId] = useState(null);
  const [editData, setEditData] = useState(null);
  const [openSections, setOpenSections] = useState({});

  const { data } = useGetAdminDashboardDataQuery();
  const { data: contactsData, isLoading, refetch } = useGetContactsQuery();
  const [deleteContactItem] = useDeleteContactDataMutation();

  const navlinks = data?.adminDashboardData?.[0]?.navbarLinks;

  const toggleSection = (contactId, sectionType) => {
    setOpenSections((prev) => ({
      ...prev,
      [`${contactId}-${sectionType}`]: !prev[`${contactId}-${sectionType}`],
    }));
  };

  const handleDeleteItem = async (contactId, type, itemId) => {
    if (!itemId) return;
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await deleteContactItem({ contactId, type, itemId }).unwrap();
        toast.success("Item deleted successfully!");
        refetch();
      } catch (err) {
        console.error(err);
        toast.error("Failed to delete item");
      }
    }
  };

  const handleAddEdit = (contact, type, item) => {
    setModalType(type);
    setCurrentContactId(contact._id);
    setEditData(item);
    setModalOpen(true);
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
       <div
              className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white/80 backdrop-blur-md shadow-xl transition-transform duration-300 ease-in-out
              ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
            >
              {/* Close button for mobile */}
              <div className="flex justify-end p-4 md:hidden">
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-200 transition"
                >
                 <TbSquareToggle/> 
                </button>
              </div>
      
              {/* Scrollable nav */}
              <div className="h-[calc(100vh-64px)] overflow-y-auto">
                <Sidebar navlinks={navlinks} activePath="/admin/allContacts" />
              </div>
            </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <button
            className="md:hidden p-2 rounded bg-purple-100 hover:bg-purple-200 transition"
            onClick={() => setSidebarOpen(true)}
          >
             <TbSquareToggle/> 
          </button>

        <div className="p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <Title order={2} className="text-[#874f83]">
              All Contacts
            </Title>
          </div>

          {isLoading ? (
            <p>Loading contacts...</p>
          ) : contactsData?.contactData?.length === 0 ? (
            <p>No contacts found.</p>
          ) : (
            <div className="overflow-y-auto max-h-[75vh] space-y-6">
              {contactsData.contactData.map((contact) => (
                <Paper
                  key={contact._id}
                  shadow="lg"
                  radius="xl"
                  p="md"
                  withBorder
                  className="bg-gradient-to-r from-purple-100 to-purple-50"
                >
                  {/* Contact Header */}
                  <div className="flex justify-between items-center mb-3">
                    <Title order={4}>{contact.contactInfo.storeName}</Title>
                    <div className="flex gap-2">
                      <Tooltip label="Edit Contact Info" withArrow>
                        <ActionIcon
                          color="blue"
                          variant="light"
                          onClick={() =>
                            handleAddEdit(contact, "contactInfo", {
  ...contact.contactInfo,
  aboutText: contact.aboutText || ""
})

                          }
                        >
                          <IconEdit size={16} />
                        </ActionIcon>
                      </Tooltip>
                      {/* <Tooltip label="Delete Contact Info" withArrow>
                        <ActionIcon
                          color="red"
                          variant="light"
                          onClick={() =>
                            handleDeleteItem(contact._id, "contactInfo", contact.contactInfo._id)
                          }
                        >
                          <IconTrash size={16} />
                        </ActionIcon>
                      </Tooltip> */}
                    </div>
                  </div>

                  {contact.aboutText && (
                    <p className="text-gray-600 my-1">{contact.aboutText}</p>
                  )}

                  {/* Contact Info */}
                  {contact.contactInfo && (
                    <div className="flex flex-col gap-2 mb-2 text-gray-700">
                      {contact.contactInfo.phone && (
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">📞 Phone:</span>
                          <span style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>{contact.contactInfo.phone}</span>
                        </div>
                      )}
                      {contact.contactInfo.email && (
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">📧 Email:</span>
                          <span style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>{contact.contactInfo.email}</span>
                        </div>
                      )}
                      {contact.contactInfo.address && (
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">📍 Address:</span>
                          <span style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>{contact.contactInfo.address}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Work Times */}
                  <div>
                    <div
                      className="flex items-center justify-between mb-2 cursor-pointer"
                      onClick={() => toggleSection(contact._id, "workTime")}
                    >
                      <div className="flex items-center gap-2">
                        {openSections[`${contact._id}-workTime`] ? (
                          <IconChevronDown size={18} />
                        ) : (
                          <IconChevronRight size={18} />
                        )}
                        <Title order={5} className="text-[#874f83]">
                          Work Times
                        </Title>
                      </div>
                      <Tooltip label="Add Work Time" withArrow>
                        <ActionIcon
                          color="purple"
                          variant="filled"
                          onClick={() => handleAddEdit(contact, "workTime", null)}
                        >
                          <IconPlus size={16} />
                        </ActionIcon>
                      </Tooltip>
                    </div>

                    {openSections[`${contact._id}-workTime`] && (
                      <Table striped highlightOnHover withTableBorder>
                        <Table.Thead className="sticky top-0 bg-purple-50 z-10">
                          <Table.Tr>
                            <Table.Th>Day</Table.Th>
                            <Table.Th>Time</Table.Th>
                            <Table.Th>Action</Table.Th>
                          </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                          {contact.workTimes.map((time) => (
                            <Table.Tr key={time._id}>
                              <Table.Td>{time.day}</Table.Td>
                              <Table.Td>{time.time}</Table.Td>
                              <Table.Td className="flex gap-2">
                                <Tooltip label="Edit Work Time" withArrow>
                                  <ActionIcon
                                    color="blue"
                                    variant="light"
                                    size="sm"
                                    onClick={() => handleAddEdit(contact, "workTime", time)}
                                  >
                                    <IconEdit size={16} />
                                  </ActionIcon>
                                </Tooltip>
                                <Tooltip label="Delete Work Time" withArrow>
                                  <ActionIcon
                                    color="red"
                                    variant="light"
                                    size="sm"
                                    onClick={() =>
                                      handleDeleteItem(contact._id, "workTime", time._id)
                                    }
                                  >
                                    <IconTrash size={16} />
                                  </ActionIcon>
                                </Tooltip>
                              </Table.Td>
                            </Table.Tr>
                          ))}
                        </Table.Tbody>
                      </Table>
                    )}
                  </div>

                  {/* Quick Links */}
                  <div>
                    <div
                      className="flex items-center justify-between mb-2 cursor-pointer"
                      onClick={() => toggleSection(contact._id, "quickLink")}
                    >
                      <div className="flex items-center gap-2">
                        {openSections[`${contact._id}-quickLink`] ? (
                          <IconChevronDown size={18} />
                        ) : (
                          <IconChevronRight size={18} />
                        )}
                        <Title order={5} className="text-[#874f83]">
                          Quick Links
                        </Title>
                      </div>
                      <Tooltip label="Add Quick Link" withArrow>
                        <ActionIcon
                          color="purple"
                          variant="filled"
                          onClick={() => handleAddEdit(contact, "quickLink", null)}
                        >
                          <IconPlus size={16} />
                        </ActionIcon>
                      </Tooltip>
                    </div>

                    {openSections[`${contact._id}-quickLink`] && (
                      <Table striped highlightOnHover withTableBorder>
                        <Table.Thead className="sticky top-0 bg-purple-50 z-10">
                          <Table.Tr>
                            <Table.Th>Name</Table.Th>
                            <Table.Th>Link</Table.Th>
                            <Table.Th>Action</Table.Th>
                          </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                          {contact.quickLinks.map((link) => (
                            <Table.Tr key={link._id}>
                              <Table.Td>{link.name}</Table.Td>
                              <Table.Td>{link.link}</Table.Td>
                              <Table.Td className="flex gap-2">
                                <Tooltip label="Edit Quick Link" withArrow>
                                  <ActionIcon
                                    color="blue"
                                    variant="light"
                                    size="sm"
                                    onClick={() => handleAddEdit(contact, "quickLink", link)}
                                  >
                                    <IconEdit size={16} />
                                  </ActionIcon>
                                </Tooltip>
                                <Tooltip label="Delete Quick Link" withArrow>
                                  <ActionIcon
                                    color="red"
                                    variant="light"
                                    size="sm"
                                    onClick={() =>
                                      handleDeleteItem(contact._id, "quickLink", link._id)
                                    }
                                  >
                                    <IconTrash size={16} />
                                  </ActionIcon>
                                </Tooltip>
                              </Table.Td>
                            </Table.Tr>
                          ))}
                        </Table.Tbody>
                      </Table>
                    )}
                  </div>

                  {/* Social Icons */}
                  <div>
                    <div
                      className="flex items-center justify-between mb-2 cursor-pointer"
                      onClick={() => toggleSection(contact._id, "socialIcon")}
                    >
                      <div className="flex items-center gap-2">
                        {openSections[`${contact._id}-socialIcon`] ? (
                          <IconChevronDown size={18} />
                        ) : (
                          <IconChevronRight size={18} />
                        )}
                        <Title order={5} className="text-[#874f83]">
                          Social Icons
                        </Title>
                      </div>
                      <Tooltip label="Add Social Icon" withArrow>
                        <ActionIcon
                          color="purple"
                          variant="filled"
                          onClick={() => handleAddEdit(contact, "socialIcon", null)}
                        >
                          <IconPlus size={16} />
                        </ActionIcon>
                      </Tooltip>
                    </div>

                    {openSections[`${contact._id}-socialIcon`] && (
                      <Table striped highlightOnHover withTableBorder>
                        <Table.Thead className="sticky top-0 bg-purple-50 z-10">
                          <Table.Tr>
                            <Table.Th>Icon</Table.Th>
                            <Table.Th>Platform</Table.Th>
                            <Table.Th>Link</Table.Th>
                            <Table.Th>Action</Table.Th>
                          </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                          {contact.socialIcons.map((icon) => (
                            <Table.Tr key={icon._id}>
                              <Table.Td>
                                {icon.image ? (
                                  <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center overflow-hidden">
                                    <Image
                                    src={
                  icon.image?.startsWith("/uploads")
                    ? `${config.API_URL}${icon.image}` // backend uploaded image
                    : icon.image // React frontend local image
                }  
                                      alt={icon.platform}
                                      width={16}
                                      height={16}
                                      fit="contain"
                                    />
                                  </div>
                                ) : (
                                  <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center text-white text-xs">
                                    N/A
                                  </div>
                                )}
                              </Table.Td>
                              <Table.Td>{icon.platform}</Table.Td>
                              <Table.Td>{icon.link}</Table.Td>
                              <Table.Td className="flex gap-2">
                                <Tooltip label="Edit Social Icon" withArrow>
                                  <ActionIcon
                                    color="blue"
                                    variant="light"
                                    size="sm"
                                    onClick={() => handleAddEdit(contact, "socialIcon", icon)}
                                  >
                                    <IconEdit size={16} />
                                  </ActionIcon>
                                </Tooltip>
                                <Tooltip label="Delete Social Icon" withArrow>
                                  <ActionIcon
                                    color="red"
                                    variant="light"
                                    size="sm"
                                    onClick={() =>
                                      handleDeleteItem(contact._id, "socialIcon", icon._id)
                                    }
                                  >
                                    <IconTrash size={16} />
                                  </ActionIcon>
                                </Tooltip>
                              </Table.Td>
                            </Table.Tr>
                          ))}
                        </Table.Tbody>
                      </Table>
                    )}
                  </div>
                </Paper>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          modalType
            ? editData
              ? `Edit ${modalType}`
              : `Add ${modalType}`
            : "Edit Contact"
        }
        size="xl"
        centered
      >
        <ContactForm
          contactId={currentContactId}
          addType={modalType}
          editData={editData}
          onClose={() => {
            setModalOpen(false);
            setModalType(null);
            setCurrentContactId(null);
            setEditData(null);
            refetch();
          }}
        />
      </Modal>
    </div>
  );
};

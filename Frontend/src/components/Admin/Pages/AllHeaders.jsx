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
  useGetHeaderQuery,
  useDeleteHeaderDataMutation,
} from "../../../app/ApiSlice";
import {
  IconPlus,
  IconTrash,
  IconMenu2,
  IconX,
  IconChevronDown,
  IconChevronRight,
  IconPhone,
  IconMail,
  IconEdit,
} from "@tabler/icons-react";
import { HeaderForm } from "../SectionForms/HeaderForm";
import toast from "react-hot-toast";
import config from "../../../config";

export const AllHeaders = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [modalType, setModalType] = useState(null);
  const [currentHeaderId, setCurrentHeaderId] = useState(null);
  const [editData, setEditData] = useState(null); // store data for editing

  const [openSections, setOpenSections] = useState({});

  const { data } = useGetAdminDashboardDataQuery();
  const { data: headerData, isLoading, refetch } = useGetHeaderQuery();
  const [deleteHeaderItem] = useDeleteHeaderDataMutation();

  const navlinks = data?.adminDashboardData?.[0]?.navbarLinks;

  const handleDeleteItem = async (headerId, type, itemId) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await deleteHeaderItem({ headerId, type, itemId }).unwrap();
        toast.success("Item deleted successfully!");
        refetch();
      } catch (err) {
        console.error(err);
        toast.error("Failed to delete item");
      }
    }
  };

  const toggleSection = (headerId, sectionType) => {
    setOpenSections((prev) => ({
      ...prev,
      [`${headerId}-${sectionType}`]: !prev[`${headerId}-${sectionType}`],
    }));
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
          <Sidebar navlinks={navlinks} activePath="/admin/allHeaders" />
        </div>
      </div>

      {/* Main content */}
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
              All Headers
            </Title>
          </div>

          {isLoading ? (
            <p>Loading headers...</p>
          ) : headerData?.headerData?.length === 0 ? (
            <p>No headers found.</p>
          ) : (
            <div className="overflow-y-auto max-h-[75vh] pr-2 space-y-6">
              {headerData?.headerData?.map((header) => (
                <Paper
                  key={header._id}
                  shadow="lg"
                  radius="xl"
                  p="md"
                  withBorder
                  className="bg-gradient-to-r from-purple-100 to-purple-50 relative"
                >
                  {/* Logo + Contact Info */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-4 relative">
                    {header.logo && (
                      <div className="w-24 h-24 overflow-hidden rounded-full bg-white flex items-center justify-center shadow-md border border-purple-200">
                        <Image
                          src={
                            header.logo?.startsWith("/uploads")
                              ? `${config.API_URL}${header.logo}`
                              : header.logo
                          }
                          alt="Logo"
                          width={96}
                          height={96}
                          fit="contain"
                        />
                      </div>
                    )}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-gray-700">
                        <IconPhone size={18} className="text-[#aa5fa4]" />
                        <span className="font-medium">
                          {header.contact?.phone || "N/A"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <IconMail size={18} className="text-[#aa5fa4]" />
                        <span className="font-medium">
                          {header.contact?.email || "N/A"}
                        </span>
                      </div>
                    </div>

                    {/* Move edit button more right */}
                    <Tooltip label="Edit Contact Info" withArrow>
                      <ActionIcon
                        color="blue"
                        variant="light"
                        size="lg"
                        className="absolute top-0 right-4"
                        onClick={() => {
                          setModalType("contact"); // <-- set type to contact
                          setCurrentHeaderId(header._id);
                          setEditData(header); // pass the whole header so form can prefill
                          setModalOpen(true);
                        }}
                      >
                        <IconEdit size={20} />
                      </ActionIcon>
                    </Tooltip>
                  </div>

                  <Divider my="sm" />

                  {/* Navbar Links Section */}
                  <div className="flex items-center justify-between mb-2 cursor-pointer">
                    <div
                      className="flex items-center gap-2"
                      onClick={() => toggleSection(header._id, "navLink")}
                    >
                      {openSections[`${header._id}-navLink`] ? (
                        <IconChevronDown size={18} />
                      ) : (
                        <IconChevronRight size={18} />
                      )}
                      <Title order={4} className="text-[#874f83]">
                        Navigation Links
                      </Title>
                    </div>
                    <Tooltip label="Add Navigation Link" withArrow>
                      <ActionIcon
                        color="purple"
                        variant="filled"
                        size="sm"
                        onClick={() => {
                          setModalType("navLink");
                          setCurrentHeaderId(header._id);
                          setEditData(null);
                          setModalOpen(true);
                        }}
                      >
                        <IconPlus size={16} />
                      </ActionIcon>
                    </Tooltip>
                  </div>

                  {openSections[`${header._id}-navLink`] && (
                    <div className="overflow-y-auto max-h-48 mb-3 border rounded-lg">
                      <Table striped highlightOnHover withTableBorder>
                        <Table.Thead className="sticky top-0 bg-purple-50 z-10 text-[16px]">
                          <Table.Tr >
                            <Table.Th>Name</Table.Th>
                            <Table.Th>Link</Table.Th>
                            <Table.Th>Action</Table.Th>
                          </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                          {header.navLinks?.map((link, idx) => (
                            <Table.Tr key={idx}>
                              <Table.Td>{link.name}</Table.Td>
                              <Table.Td>{link.link}</Table.Td>
                              <Table.Td className="flex gap-2">
                                <Tooltip label="Edit Link" withArrow>
                                  <ActionIcon
                                    color="blue"
                                    variant="light"
                                    size="sm"
                                    onClick={() => {
                                      setModalType("navLink");
                                      setCurrentHeaderId(header._id);
                                      setEditData(link);
                                      setModalOpen(true);
                                    }}
                                  >
                                    <IconEdit size={16} />
                                  </ActionIcon>
                                </Tooltip>
                                <Tooltip label="Delete Link" withArrow>
                                  <ActionIcon
                                    color="red"
                                    variant="light"
                                    size="sm"
                                    onClick={() =>
                                      handleDeleteItem(
                                        header._id,
                                        "navLink",
                                        link._id
                                      )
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
                    </div>
                  )}

                  {/* Social Icons Section */}
                  <div className="flex items-center justify-between mb-2 cursor-pointer">
                    <div
                      className="flex items-center gap-2"
                      onClick={() => toggleSection(header._id, "socialIcon")}
                    >
                      {openSections[`${header._id}-socialIcon`] ? (
                        <IconChevronDown size={18} />
                      ) : (
                        <IconChevronRight size={18} />
                      )}
                      <Title order={4} className="text-[#874f83]">
                        Social Icons
                      </Title>
                    </div>
                    <Tooltip label="Add Social Icon" withArrow>
                      <ActionIcon
                        color="purple"
                        variant="filled"
                        size="sm"
                        onClick={() => {
                          setModalType("socialIcon");
                          setCurrentHeaderId(header._id);
                          setEditData(null);
                          setModalOpen(true);
                        }}
                      >
                        <IconPlus size={16} />
                      </ActionIcon>
                    </Tooltip>
                  </div>

                  {openSections[`${header._id}-socialIcon`] && (
                    <div className="overflow-y-auto max-h-48 border rounded-lg">
                      <Table striped highlightOnHover withTableBorder>
                        <Table.Thead className="sticky top-0 bg-purple-50 z-10 text-[16px]">
                          <Table.Tr>
                            <Table.Th>Platform</Table.Th>
                            <Table.Th>Image</Table.Th>
                            <Table.Th>Link</Table.Th>
                            <Table.Th>Action</Table.Th>
                          </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                          {header.socialIcons?.map((icon, idx) => (
                            <Table.Tr key={idx}>
                              <Table.Td>{icon.platform}</Table.Td>
                              <Table.Td className="p-1 flex justify-center">
                                {icon.image && (
                                  <div className="w-12 h-12 overflow-hidden rounded-full bg-[#aa5fa4] flex items-center justify-center">
                                    <Image
                                      src={
                                        icon.image?.startsWith("/uploads")
                                          ? `${config.API_URL}${icon.image}`
                                          : icon.image
                                      }
                                      alt={icon.platform}
                                      width={48}
                                      height={48}
                                      fit="cover"
                                    />
                                  </div>
                                )}
                              </Table.Td>
                              <Table.Td>{icon.link}</Table.Td>
                              <Table.Td className="flex gap-2">
                                <Tooltip label="Edit Icon" withArrow>
                                  <ActionIcon
                                    color="blue"
                                    variant="light"
                                    size="sm"
                                    onClick={() => {
                                      setModalType("socialIcon");
                                      setCurrentHeaderId(header._id);
                                      setEditData(icon);
                                      setModalOpen(true);
                                    }}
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
                                      handleDeleteItem(
                                        header._id,
                                        "socialIcon",
                                        icon._id
                                      )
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
                    </div>
                  )}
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
  title={modalType === "contact" ? "Edit Contact Info" : editData ? "Edit Section" : "Add Section"}
  size="xl"
  centered
>
  {modalType && (
    <HeaderForm
      headerId={currentHeaderId}
      addType={modalType}  // contact/navLink/socialIcon
      editData={editData}
      onClose={() => {
        setModalOpen(false);
        setModalType(null);
        setCurrentHeaderId(null);
        setEditData(null);
        refetch();
      }}
    />
  )}
</Modal>

    </div>
  );
};

import { useState } from "react";
import {
  Table,
  Paper,
  Title,
  Group,
  Image,
  ActionIcon,
  Tooltip,
  Modal,
  ScrollArea,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import {
  useGetAdminDashboardDataQuery,
  useGetChefsQuery,
  useDeleteChefDataMutation,
} from "../../../app/ApiSlice";
import { IconPlus, IconTrash, IconEdit } from "@tabler/icons-react";
import { TbSquareToggle } from "react-icons/tb";
import { ChefForm } from "../SectionForms/ChefForm";
import toast from "react-hot-toast";
import config from "../../../config";

export const AllChefs = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState(null);
  const [editingChef, setEditingChef] = useState(null);

  const { data } = useGetAdminDashboardDataQuery();
  const { data: chefData, isLoading } = useGetChefsQuery();
  const [deleteChefData] = useDeleteChefDataMutation();
  const navlinks = data?.adminDashboardData?.[0]?.navbarLinks;

  const handleEditChef = (section, chef) => {
    setEditingSection(section);
    setEditingChef(chef);
    setModalOpen(true);
  };

  const handleDeleteChef = async (sectionId, chefId) => {
    if (window.confirm("Are you sure you want to delete this Chef?")) {
      try {
        await deleteChefData({ sectionId, chefId }).unwrap();
        toast.success("Chef deleted successfully!");
      } catch (error) {
        console.error("Delete Error:", error);
        toast.error("Failed to delete Chef");
      }
    }
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white/80 backdrop-blur-md shadow-xl transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
      >
        <div className="flex justify-end p-4 md:hidden">
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
             <TbSquareToggle/>
          </button>
        </div>
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/admin/allChefs" />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 h-screen overflow-y-auto">
        <button
          className="md:hidden p-2 m-2 rounded bg-purple-100 hover:bg-purple-200 transition"
          onClick={() => setSidebarOpen(true)}
        >
          <TbSquareToggle/> 
        </button>

        <div className="p-4 md:p-6 w-full max-w-full">
          <div className="flex items-center justify-between mb-4">
            <Title order={2} className="text-[#874f83]">
              All Chef Sections
            </Title>
            {/* Optional Add Section Button */}
            {/* <Tooltip label="Add New Chef Section" withArrow>
              <ActionIcon
                color="purple"
                variant="filled"
                size="lg"
                onClick={() => {
                  setEditingSection(null);
                  setEditingChef(null);
                  setModalOpen(true);
                }}
              >
                <IconPlus size={20} />
              </ActionIcon>
            </Tooltip> */}
          </div>

          {isLoading ? (
            <p>Loading chefs...</p>
          ) : chefData?.chefData?.length === 0 ? (
            <p>No chef sections found.</p>
          ) : (
            <ScrollArea type="always" scrollbarSize={6}>
              {chefData.chefData.map((section) => (
                <Paper
                  key={section._id}
                  shadow="sm"
                  radius="md"
                  p="md"
                  withBorder
                  className="mb-6 bg-white"
                >
                  <div className="flex justify-between items-center mb-3">
                    <Title order={3} className="text-[#874f83]">
                      {section.sectionHeading || "Chefs Section"}
                    </Title>
                    <Tooltip label="Add Chef" withArrow>
                      <ActionIcon
                        color="purple"
                        variant="filled"
                        size="lg"
                        onClick={() => {
                          setEditingSection(section);
                          setEditingChef(null);
                          setModalOpen(true);
                        }}
                      >
                        <IconPlus size={20} />
                      </ActionIcon>
                    </Tooltip>
                  </div>

                  <ScrollArea type="always" scrollbarSize={6}>
                    <Table
                      striped
                      highlightOnHover
                      withTableBorder
                      withColumnBorders
                      className="min-w-[900px]"
                    >
                      <Table.Thead>
                        <Table.Tr>
                          <Table.Th>Image</Table.Th>
                          <Table.Th>Name</Table.Th>
                          <Table.Th>Designation</Table.Th>
                          <Table.Th>Bio</Table.Th>
                          <Table.Th className="text-center">Actions</Table.Th>
                        </Table.Tr>
                      </Table.Thead>
                      <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                        {section.chefs.map((chef) => (
                          <Table.Tr key={chef._id}>
                            <Table.Td>
                              <div className="w-12 h-12 overflow-hidden rounded-full mx-auto">
                                <Image
                                  src={
                                    chef.image?.startsWith("/uploads")
                                      ? `${config.API_URL}${chef.image}`
                                      : chef.image
                                  }
                                  alt={chef.name}
                                  fit="cover"
                                  className="w-full h-full"
                                />
                              </div>
                            </Table.Td>
                            <Table.Td>{chef.name}</Table.Td>
                            <Table.Td>{chef.designation}</Table.Td>
                            <Table.Td className="max-w-[200px] truncate">{chef.bio}</Table.Td>
                            <Table.Td>
                              <Group spacing="xs" position="center">
                                <Tooltip label="Edit Chef" withArrow>
                                  <ActionIcon
                                    color="blue"
                                    variant="light"
                                    size="sm"
                                    onClick={() => handleEditChef(section, chef)}
                                  >
                                    <IconEdit size={16} />
                                  </ActionIcon>
                                </Tooltip>
                                <Tooltip label="Delete Chef" withArrow>
                                  <ActionIcon
                                    color="red"
                                    variant="light"
                                    size="sm"
                                    onClick={() => handleDeleteChef(section._id, chef._id)}
                                  >
                                    <IconTrash size={16} />
                                  </ActionIcon>
                                </Tooltip>
                              </Group>
                            </Table.Td>
                          </Table.Tr>
                        ))}
                      </Table.Tbody>
                    </Table>
                  </ScrollArea>
                </Paper>
              ))}
            </ScrollArea>
          )}
        </div>
      </main>

      {/* Modal */}
      <Modal
        opened={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingSection(null);
          setEditingChef(null);
        }}
        title={
          editingChef
            ? `Edit ${editingChef.name}`
            : editingSection
            ? `Add Chef to ${editingSection.sectionHeading}`
            : "Add Chef"
        }
        size="xl"
        centered
      >
        <ChefForm
          sectionId={editingSection?._id}
          chefData={editingChef}
          mode={editingChef ? "editChef" : "addToSection"}
          onClose={() => {
            setModalOpen(false);
            setEditingSection(null);
            setEditingChef(null);
          }}
        />
      </Modal>
    </div>
  );
};

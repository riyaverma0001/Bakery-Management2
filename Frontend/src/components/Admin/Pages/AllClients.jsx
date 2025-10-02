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
  Divider,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import {
  useGetAdminDashboardDataQuery,
  useGetClientsQuery,
  useDeleteClientMutation,
} from "../../../app/ApiSlice";
import { TbSquareToggle } from "react-icons/tb";
import { IconPlus, IconTrash, IconEdit } from "@tabler/icons-react";
import { ClientForm } from "../SectionForms/ClientForm";
import toast from "react-hot-toast";
import config from "../../../config";

export const AllClients = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState(null);
  const [editingClient, setEditingClient] = useState(null);

  const { data } = useGetAdminDashboardDataQuery();
  const { data: clientData, isLoading } = useGetClientsQuery();
  const [deleteClient] = useDeleteClientMutation();
  const navlinks = data?.adminDashboardData?.[0]?.navbarLinks;

  const handleEditClient = (section, client) => {
    setEditingSection(section);
    setEditingClient(client);
    setModalOpen(true);
  };

  const handleDeleteClient = async (sectionId, clientId) => {
    if (window.confirm("Are you sure you want to delete this Client?")) {
      try {
        await deleteClient({ sectionId, clientId }).unwrap();
        toast.success("Client deleted successfully!");
      } catch (error) {
        console.error("Delete Error:", error);
        toast.error("Failed to delete client");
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
          <Sidebar navlinks={navlinks} activePath="/admin/allClients" />
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 h-screen overflow-y-auto">
        <button
          className="md:hidden p-2 m-2 rounded bg-purple-100 hover:bg-purple-200 transition"
          onClick={() => setSidebarOpen(true)}
        >
          <TbSquareToggle/>
        </button>

        <div className="p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <Title order={2} className="text-[#874f83]">
              All Clients
            </Title>
          </div>

          {isLoading ? (
            <p>Loading clients...</p>
          ) : clientData?.clientData?.length === 0 ? (
            <p>No clients found.</p>
          ) : (
            <ScrollArea type="always" scrollbarSize={6}>
              {clientData.clientData.map((section) => (
                <Paper
                  key={section._id}
                  shadow="sm"
                  radius="md"
                  p="md"
                  withBorder
                  className="mb-6 bg-gradient-to-r from-purple-100 to-purple-50"
                >
                  {/* Section header */}
                  <div className="flex justify-between items-center mb-3">
                    <Title order={3} className="text-[#874f83]">
                      {section.sectionHeading || "Clients Section"}
                    </Title>

                    <Tooltip label="Add Client" withArrow>
                      <ActionIcon
                        color="purple"
                        variant="filled"
                        size="lg"
                        onClick={() => {
                          setEditingSection(section);
                          setEditingClient(null);
                          setModalOpen(true);
                        }}
                      >
                        <IconPlus size={20} />
                      </ActionIcon>
                    </Tooltip>
                  </div>

                  <Divider my="sm" />

                  {/* Clients table */}
                  <Table
                    striped
                    highlightOnHover
                    withColumnBorders
                    withTableBorder
                    verticalSpacing="sm"
                    fontSize="sm"
                    className="min-w-[900px]"
                  >
                    <Table.Thead className="sticky top-0 bg-purple-50 z-10">
                      <Table.Tr>
                        <Table.Th>Image</Table.Th>
                        <Table.Th>Name</Table.Th>
                        <Table.Th>Designation</Table.Th>
                        <Table.Th>Feedback</Table.Th>
                        <Table.Th className="text-center">Actions</Table.Th>
                      </Table.Tr>
                    </Table.Thead>

                    <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                      {section.clients.map((client) => (
                        <Table.Tr key={client._id}>
                          <Table.Td className="p-1 flex justify-center items-center">
                            <div className="w-10 h-10 overflow-hidden rounded-full bg-[#aa5fa4]">
                              <Image
                                src={
                                  client.image?.startsWith("/uploads") ||
                                  client.image?.startsWith("../images")
                                    ? client.image?.startsWith("../")
                                      ? client.image.replace("..", `${config.API_URL}`)
                                      : `${config.API_URL}${client.image}`
                                    : client.image
                                }
                                alt={client.clientName}
                                fit="cover"
                                className="w-full h-full"
                              />
                            </div>
                          </Table.Td>
                          <Table.Td>{client.clientName}</Table.Td>
                          <Table.Td>{client.designation}</Table.Td>
                          <Table.Td className="max-w-[200px] truncate">{client.feedback}</Table.Td>
                          <Table.Td>
                            <Group spacing="xs" position="center">
                              <Tooltip label="Edit Client" withArrow>
                                <ActionIcon color="blue" variant="light" size="sm"
                                  onClick={() => handleEditClient(section, client)}
                                >
                                  <IconEdit size={16} />
                                </ActionIcon>
                              </Tooltip>
                              <Tooltip label="Delete Client" withArrow>
                                <ActionIcon color="red" variant="light" size="sm"
                                  onClick={() => handleDeleteClient(section._id, client._id)}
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
          setEditingClient(null);
        }}
        title={
          editingClient
            ? `Edit ${editingClient.clientName}`
            : editingSection
            ? `Add Client to ${editingSection.sectionHeading}`
            : "Add New Client Section"
        }
        size="xl"
        centered
      >
        <ClientForm
          onClose={() => {
            setModalOpen(false);
            setEditingSection(null);
            setEditingClient(null);
          }}
          sectionData={editingSection}
          clientData={editingClient}
          mode={editingClient ? "editClient" : "add"}
        />
      </Modal>
    </div>
  );
};

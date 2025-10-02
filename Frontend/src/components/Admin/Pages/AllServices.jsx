import { useState } from "react";
import {
  Paper,
  Title,
  Image,
  ActionIcon,
  Tooltip,
  Modal,
  Table,
  ScrollArea,
  Group,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import {
  useGetAdminDashboardDataQuery,
  useGetServicesQuery,
  useDeleteServiceDataMutation,
} from "../../../app/ApiSlice";
import { TbSquareToggle } from "react-icons/tb";
import { IconPlus, IconTrash, IconEdit } from "@tabler/icons-react";
import { ServiceForm } from "../SectionForms/ServiceForm";
import toast from "react-hot-toast";
import config from "../../../config";

export const AllServices = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const { data } = useGetAdminDashboardDataQuery();
  const { data: serviceData, isLoading } = useGetServicesQuery();
  const [deleteServiceData] = useDeleteServiceDataMutation();

  const navlinks = data?.adminDashboardData?.[0]?.navbarLinks;

  const handleEdit = (service) => {
    setEditingService(service);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        await deleteServiceData(id).unwrap();
        toast.success("Service deleted successfully!");
      } catch (error) {
        console.error(error);
        toast.error("Failed to delete service");
      }
    }
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white/80 backdrop-blur-md shadow-xl transition-transform duration-300 ease-in-out
        ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0`}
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
          <Sidebar navlinks={navlinks} activePath="/admin/allServices" />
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
              All Services
            </Title>
            <Tooltip label="Add New Service" withArrow>
              <ActionIcon
                color="purple"
                variant="filled"
                size="lg"
                onClick={() => {
                  setEditingService(null);
                  setModalOpen(true);
                }}
              >
                <IconPlus size={20} />
              </ActionIcon>
            </Tooltip>
          </div>

          {isLoading ? (
            <p>Loading services...</p>
          ) : serviceData?.serviceData?.length === 0 ? (
            <p>No services found.</p>
          ) : (
            <ScrollArea type="always" scrollbarSize={6}>
              <Paper
                shadow="sm"
                p="md"
                className="bg-white rounded-lg min-w-full"
              >
                <Table
                  striped
                  highlightOnHover
                  withTableBorder
                  withColumnBorders
                  className="min-w-[900px]"
                >
                  <Table.Thead>
                    <Table.Tr className="text-[16px]">
                      <Table.Th>Image</Table.Th>
                      <Table.Th>Title</Table.Th>
                      <Table.Th>Description</Table.Th>
                      <Table.Th className="text-center">Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>

                  <Table.Tbody
                    style={{
                      fontFamily: "Roboto, Arial, Helvetica, sans-serif",
                    }}
                  >
                    {serviceData?.serviceData?.map((service) => (
                      <Table.Tr key={service._id}>
                        <Table.Td className="p-2 flex justify-center">
                          <div className="w-12 h-12 overflow-hidden rounded-full bg-purple-200 flex items-center justify-center">
                            <Image
                              src={
                                service.image?.startsWith("/uploads")
                                  ? `${config.API_URL}${service.image}`
                                  : service.image
                              }
                              alt={service.title}
                              fit="cover"
                              className="w-full h-full"
                            />
                          </div>
                        </Table.Td>

                        <Table.Td>{service.title}</Table.Td>
                        <Table.Td className="max-w-[200px] truncate">
                          {service.description}
                        </Table.Td>
                        <Table.Td>
                          <Group spacing="xs" position="center">
                            <Tooltip label="Edit" withArrow withinPortal>
                              <ActionIcon
                                color="blue"
                                variant="light"
                                size="sm"
                                onClick={() => handleEdit(service)}
                              >
                                <IconEdit size={16} />
                              </ActionIcon>
                            </Tooltip>
                            <Tooltip label="Delete" withArrow withinPortal>
                              <ActionIcon
                                color="red"
                                variant="light"
                                size="sm"
                                onClick={() => handleDelete(service._id)}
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
            </ScrollArea>
          )}
        </div>
      </main>

      {/* Modal */}
      <Modal
        opened={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingService(null);
        }}
        title={editingService ? "Edit Service" : "Add New Service"}
        size="lg"
        centered
      >
        <ServiceForm
          onClose={() => {
            setModalOpen(false);
            setEditingService(null);
          }}
          mode={editingService ? "editService" : "addService"}
          serviceData={editingService || null}
        />
      </Modal>
    </div>
  );
};

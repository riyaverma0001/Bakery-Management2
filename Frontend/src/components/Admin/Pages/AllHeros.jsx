import { useState } from "react";
import {
  Paper,
  Title,
  Image,
  ActionIcon,
  Tooltip,
  Modal,
  Table,
  Badge,
  ScrollArea,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import { TbSquareToggle } from "react-icons/tb";
import {
  useGetAdminDashboardDataQuery,
  useGetHeroQuery,
  useDeleteHeroDataMutation,
} from "../../../app/ApiSlice";
import { IconPlus, IconTrash, IconEdit } from "@tabler/icons-react";
import { HeroForm } from "../SectionForms/HeroForm";
import toast from "react-hot-toast";
import config from "../../../config";

export const AllHeros = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingHero, setEditingHero] = useState(null);

  const { data } = useGetAdminDashboardDataQuery();
  const { data: heroData, isLoading, refetch } = useGetHeroQuery();
  const [deleteHero] = useDeleteHeroDataMutation();

  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  const handleEdit = (hero) => {
    setEditingHero(hero);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this hero section?")) {
      try {
        await deleteHero(id).unwrap();
        toast.success("Hero section deleted successfully!");
        refetch();
      } catch (error) {
        console.error(error);
        toast.error("Failed to delete hero section");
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
          <Sidebar navlinks={navlinks} activePath="/admin/allHeros" />
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col w-[80vw]">
        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 m-2 rounded bg-purple-100 hover:bg-purple-200 transition"
          onClick={() => setSidebarOpen(true)}
        >
          <TbSquareToggle/> 
        </button>

        {/* Page Content */}
        <div className="p-4 md:p-6 w-full max-w-full">
          <div className="flex items-center justify-between mb-4">
            <Title order={2} className="text-[#874f83]">
              All Hero Sections
            </Title>
            <Tooltip label="Add New Hero Section" withArrow>
              <ActionIcon
                color="purple"
                variant="filled"
                size="lg"
                onClick={() => {
                  setEditingHero(null);
                  setModalOpen(true);
                }}
              >
                <IconPlus size={20} />
              </ActionIcon>
            </Tooltip>
          </div>

          {isLoading ? (
            <p>Loading hero sections...</p>
          ) : heroData?.heroData?.length === 0 ? (
            <p>No hero sections found.</p>
          ) : (
            // ✅ Scrollable table using Mantine ScrollArea
            <ScrollArea className="md:overflow-x-hidden" type="always" scrollbarSize={6}>
              <Paper shadow="sm" p="md" className="bg-white rounded-lg min-w-full">
                <Table
                  striped
                  highlightOnHover
                  withTableBorder
                  withColumnBorders
                  className="min-w-[900px]" // ensures scroll on small screens
                >
                  <Table.Thead>
                    <Table.Tr className="text-[16px]">
                      <Table.Th>Background</Table.Th>
                      <Table.Th>Title</Table.Th>
                      <Table.Th>Subtitle</Table.Th>
                      <Table.Th>Button</Table.Th>
                      <Table.Th className="text-center">Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                    {heroData?.heroData?.map((hero) => (
                      <Table.Tr key={hero._id}>
                        <Table.Td className="p-2">
                          {hero.backgroundImage ? (
                            <div className="w-16 h-16 overflow-hidden rounded bg-gray-200">
                              <Image
                                src={
                                  hero.backgroundImage.startsWith("/uploads")
                                    ? `${config.API_URL}${hero.backgroundImage}`
                                    : hero.backgroundImage
                                }
                                alt="Background"
                                fit="cover"
                                width="100%"
                                height="100%"
                              />
                            </div>
                          ) : (
                            <Badge color="gray">No Image</Badge>
                          )}
                        </Table.Td>
                        <Table.Td>{hero.title || "—"}</Table.Td>
                        <Table.Td>{hero.subtitle || "—"}</Table.Td>
                        <Table.Td>
                          {hero.buttonText ? (
                            <>
                              <span className="font-medium">{hero.buttonText}</span>{" "}
                              →{" "}
                              <a
                                href={hero.buttonLink}
                                target="_blank"
                                rel="noreferrer"
                                className="text-purple-600 underline"
                              >
                                {hero.buttonLink}
                              </a>
                            </>
                          ) : (
                            "—"
                          )}
                        </Table.Td>
                        <Table.Td>
                          <div className="flex justify-center gap-2">
                            <Tooltip label="Edit" withArrow withinPortal>
                              <ActionIcon
                                color="blue"
                                variant="light"
                                size="sm"
                                onClick={() => handleEdit(hero)}
                              >
                                <IconEdit size={16} />
                              </ActionIcon>
                            </Tooltip>
                            <Tooltip label="Delete" withArrow withinPortal>
                              <ActionIcon
                                color="red"
                                variant="light"
                                size="sm"
                                onClick={() => handleDelete(hero._id)}
                              >
                                <IconTrash size={16} />
                              </ActionIcon>
                            </Tooltip>
                          </div>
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
        onClose={() => setModalOpen(false)}
        title={editingHero ? "Edit Hero Section" : "Add Hero Section"}
        size="lg"
        centered
      >
        <HeroForm
          onClose={() => setModalOpen(false)}
          initialData={editingHero}
        />
      </Modal>
    </div>
  );
};

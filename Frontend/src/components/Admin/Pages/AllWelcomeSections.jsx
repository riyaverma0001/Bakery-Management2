import { useState } from "react";
import {
  Table,
  Paper,
  Title,
  Image,
  ActionIcon,
  Tooltip,
  Modal,
  ScrollArea,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import {
  useGetAdminDashboardDataQuery,
  useGetWelcomeQuery,
  useDeleteWelcomeDataMutation,
} from "../../../app/ApiSlice";
import { IconPlus, IconTrash, IconEdit } from "@tabler/icons-react";
import { TbSquareToggle } from "react-icons/tb";
import { WelcomeForm } from "../SectionForms/WelcomeForm";
import toast from "react-hot-toast";
import config from "../../../config";

export const AllWelcomeSections = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingWelcome, setEditingWelcome] = useState(null);

  const { data } = useGetAdminDashboardDataQuery();
  const { data: welcomeData, isLoading, refetch } = useGetWelcomeQuery();
  const [deleteWelcome] = useDeleteWelcomeDataMutation();

  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  const handleEdit = (section) => {
    setEditingWelcome(section);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this section?")) {
      try {
        await deleteWelcome(id).unwrap();
        toast.success("Welcome section deleted successfully!");
        refetch();
      } catch (error) {
        console.error("Delete Error:", error);
        toast.error("Failed to delete Welcome Section");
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
          <Sidebar navlinks={navlinks} activePath="/admin/allWelcomes" />
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col w-[80vw] p-4 md:p-6">
        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded bg-purple-100 hover:bg-purple-200 transition mb-2"
          onClick={() => setSidebarOpen(true)}
        >
           <TbSquareToggle/> 
        </button>

        <div className="flex items-center justify-between mb-4">
          <Title order={2} className="text-[#874f83]">
            All Welcome Sections
          </Title>
          <Tooltip label="Add New Welcome Section" withArrow>
            <ActionIcon
              color="purple"
              variant="filled"
              size="lg"
              onClick={() => {
                setEditingWelcome(null);
                setModalOpen(true);
              }}
            >
              <IconPlus size={20} />
            </ActionIcon>
          </Tooltip>
        </div>

        {isLoading ? (
          <p>Loading welcome sections...</p>
        ) : welcomeData?.welcomeData?.length === 0 ? (
          <p>No welcome sections found.</p>
        ) : (
          // ✅ Scrollable table using Mantine ScrollArea for mobile only
          <ScrollArea className="md:overflow-x-hidden" type="always" scrollbarSize={6}>
            <Paper shadow="sm" p="md" className="bg-white rounded-lg min-w-full">
              <Table
                striped
                highlightOnHover
                withColumnBorders
                withTableBorder
                className="min-w-[900px]" // ensures horizontal scroll on mobile
              >
                <thead className="text-[16px]">
                  <tr>
                    <th>Image</th>
                    <th>Heading</th>
                    <th>Subheading</th>
                    <th>Description</th>
                    <th>Button</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                  {welcomeData?.welcomeData?.map((section) => (
                    <tr key={section._id}>
                      <td className="px-4 py-2">
                        {section.image && (
                          <Image
                            src={
                              section.image.startsWith("/uploads") || section.image.startsWith("../images")
                                ? section.image.startsWith("../")
                                  ? section.image.replace("..", `${config.API_URL}`)
                                  : `${config.API_URL}${section.image}`
                                : section.image
                            }
                            alt={section.heading || "Section Image"}
                            width={80}
                            height={60}
                            fit="cover"
                            radius="sm"
                          />
                        )}
                      </td>
                      <td className="px-4 py-2">{section.heading || "-"}</td>
                      <td className="px-4 py-2">{section.subHeading || "-"}</td>
                      <td className="px-4 py-2">{section.description || "-"}</td>
                      <td className="px-4 py-2">
                        {section.buttonText ? (
                          <a
                            href={section.buttonLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600 underline"
                          >
                            {section.buttonText}
                          </a>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-2">
                          <Tooltip label="Edit" withArrow withinPortal>
                            <ActionIcon
                              color="blue"
                              variant="light"
                              size="sm"
                              className="!p-1"
                              onClick={() => handleEdit(section)}
                            >
                              <IconEdit size={16} />
                            </ActionIcon>
                          </Tooltip>
                          <Tooltip label="Delete" withArrow withinPortal>
                            <ActionIcon
                              color="red"
                              variant="light"
                              size="sm"
                              className="!p-1"
                              onClick={() => handleDelete(section._id)}
                            >
                              <IconTrash size={16} />
                            </ActionIcon>
                          </Tooltip>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Paper>
          </ScrollArea>
        )}
      </main>

      {/* Modal for Welcome Form */}
      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingWelcome ? "Edit Welcome Section" : "Add Welcome Section"}
        size="lg"
        centered
      >
        <WelcomeForm
          onClose={() => setModalOpen(false)}
          initialData={editingWelcome}
        />
      </Modal>
    </div>
  );
};

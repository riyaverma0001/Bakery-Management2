import { useState } from "react";
import {
  Paper,
  Title,
  Divider,
  Loader,
  Group,
  ActionIcon,
  Modal,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import { TbSquareToggle } from "react-icons/tb";
import {
  IconEdit,
  IconTrash,
  IconPlus,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";
import {
  useGetAdminDashboardDataQuery,
  useGetMenuQuery,
  useDeleteMenuDataMutation,
} from "../../../app/ApiSlice";
import { MenuForm } from "../SectionForms/MenuForm";
import toast from "react-hot-toast";

export const AllMenus = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false); // modal state
  const [selectedSectionId, setSelectedSectionId] = useState(null); // <-- add this

  const [editingItems, setEditingItems] = useState([]);

  const { data: adminData } = useGetAdminDashboardDataQuery();
  const { data: menuData, isLoading } = useGetMenuQuery();
  const [deleteMenuData] = useDeleteMenuDataMutation();
  const navlinks = adminData?.adminDashboardData?.[0]?.navbarLinks;

  const handleEditSection = (id) => toast.info(`Edit section ${id}`);
  const handleDeleteSection = async (id) => {
    if (window.confirm("Are you sure you want to delete this Menu?")) {
      try {
        await deleteMenuData(id).unwrap();
        toast.success("Menu deleted successfully!");
      } catch (error) {
        console.error("Delete Error:", error);
        toast.error("Failed to delete Menu");
      }
    }
  };

  const handleEditItem = (sectionId, item) => {
    setSelectedSectionId(sectionId); // section we are editing
    setEditingItems([item]); // item(s) to prefill
    setModalOpen(true); // open modal
  };

  const handleDeleteItem = async (sectionId, menuId) => {
    if (window.confirm("Are you sure you want to delete this menu item?")) {
      try {
        // Backend route should handle deletion of client inside section
        await deleteMenuData({ sectionId, menuId }).unwrap();
        toast.success("menu item deleted successfully!");
      } catch (error) {
        console.error("Delete Error:", error);
        toast.error("Failed to delete menu item");
      }
    }
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      {/* Sidebar (responsive) */}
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
          <Sidebar navlinks={navlinks} activePath="/admin/allMenus" />
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col">
       {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded bg-purple-100 hover:bg-purple-200 transition"
            onClick={() => setSidebarOpen(true)}
          >
            <TbSquareToggle/>
          </button>

        <div className="p-4 md:p-6">
          {/* Page Header with Add button */}
          <div className="flex items-center justify-between mb-4">
            <Title order={2} className="text-[#874f83]">
              Menu Sections
            </Title>
          </div>

          {isLoading ? (
            <Loader />
          ) : (
            <div className="overflow-y-auto max-h-[75vh] space-y-6 pr-2">
              {menuData?.menuData?.map((section) => (
                <Paper
                  key={section._id}
                  shadow="lg"
                  radius="xl"
                  p="md"
                  withBorder
                  className="bg-gradient-to-r from-purple-100 to-purple-50 hover:shadow-xl transition-shadow"
                >
                  {/* Section Header */}
                  <div className="flex items-center justify-between mb-2">
                    <Title order={4}>{section.heading || "No Heading"}</Title>

                    <ActionIcon
                      color="purple"
                      variant="filled"
                      size="lg"
                      title="Add New Menu Section"
                      onClick={() => {
                        setSelectedSectionId(section._id);
                        setModalOpen(true);
                      }}
                    >
                      <IconPlus size={20} />
                    </ActionIcon>
                  </div>

                  <p className="text-gray-600 mb-4">
                    {section.subheading || "No Subheading"}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {["left", "right"].map((sec) => (
                      <div key={sec}>
                        {section.items
                          .filter((item) => item.section === sec)
                          .map((item) => (
                            <Paper
                              key={item._id}
                              shadow="xs"
                              p="sm"
                              className="border border-gray-200 rounded-lg mb-2 hover:bg-gray-50 transition-colors"
                            >
                              <Group position="apart" align="center">
                                <div>
                                  <b>{item.name}</b> – ₹{item.price}
                                  <p className="text-sm" style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>{item.description}</p>
                                </div>
                                <Group spacing="xs">
                                  <ActionIcon
                                    color="blue"
                                    variant="light"
                                    onClick={() =>
                                      handleEditItem(section._id, item)
                                    }
                                  >
                                    <IconEdit size={16} />
                                  </ActionIcon>

                                  <ActionIcon
                                    color="red"
                                    variant="light"
                                    onClick={() =>
                                      handleDeleteItem(section._id, item._id)
                                    } // Pass section._id here
                                  >
                                    <IconTrash size={16} />
                                  </ActionIcon>
                                </Group>
                              </Group>
                            </Paper>
                          ))}
                      </div>
                    ))}
                  </div>
                </Paper>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal for Menu Form */}
      <Modal
        opened={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingItems([]); // clear after close
        }}
        title={
          editingItems.length > 0 ? "Edit Menu Item" : "Add New Menu Section"
        }
        size="xl"
        centered
      >
        <MenuForm
          onClose={() => setModalOpen(false)}
          sectionId={selectedSectionId}
          existingItems={editingItems} // pass existing items
        />
      </Modal>
    </div>
  );
};

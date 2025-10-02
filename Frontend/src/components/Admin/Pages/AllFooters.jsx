import { useState } from "react";
import { Paper, Title, Loader, Group, ActionIcon, Tooltip, Modal, Table } from "@mantine/core";
import { Sidebar } from "../Sidebar";
import { useGetAdminDashboardDataQuery, useGetFooterQuery, useDeleteFooterDataMutation } from "../../../app/ApiSlice";
import { IconMenu2, IconX, IconPlus, IconEdit, IconTrash } from "@tabler/icons-react";
import toast from "react-hot-toast";
import { FooterForm } from "../SectionForms/FooterForm";
import { TbSquareToggle } from "react-icons/tb";

export const AllFooters = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [editFooterData, setEditFooterData] = useState(null);

  const { data: adminData } = useGetAdminDashboardDataQuery();
  const { data: footerData, isLoading } = useGetFooterQuery();
  const [deleteFooterData] = useDeleteFooterDataMutation();

  const navlinks = adminData?.adminDashboardData?.[0]?.navbarLinks;

  const handleEditFooter = (footer) => {
  setEditFooterData(footer); // pass the footer object
  setModalOpen(true);
};

  const handleDeleteFooter = async (id) => {
    if (window.confirm("Are you sure you want to delete this Footer?")) {
      try {
        await deleteFooterData(id).unwrap();
        toast.success("Footer deleted successfully!");
      } catch (error) {
        console.error("Delete Error:", error);
        toast.error("Failed to delete Footer");
      }
    }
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
          <Sidebar navlinks={navlinks} activePath="/admin/allFooters" />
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

        <div className="p-4 md:p-6 flex flex-col h-full">
          {/* Header with Plus Icon */}
          <div className="flex justify-between items-center mb-4 flex-shrink-0">
            <Title order={2} className="text-[#874f83]">Footer Sections</Title>
            {/* <Tooltip label="Add New Footer" withArrow>
              <ActionIcon color="pink" variant="filled" size="lg" onClick={() => setModalOpen(true)}>
                <IconPlus size={20} />
              </ActionIcon>
            </Tooltip> */}
          </div>

          {/* Table */}
          <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500 scrollbar-track-purple-100" style={{ maxHeight: "calc(100vh - 140px)" }}>
            {isLoading ? (
              <Loader size="sm" />
            ) : (
              <Table
                striped
                highlightOnHover
                withBorder
                verticalSpacing="sm"
                className="bg-white border border-purple-200"
              >
                <thead className="bg-purple-100 text-[#874f83] uppercase text-sm">
                  <tr>
                    <th className="px-4 py-2">Left Text</th>
                    <th className="px-4 py-2">Right Text</th>
                    <th className="px-4 py-2">Links</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {footerData?.footerData?.map((footer) => (
                    <tr key={footer._id} className="hover:bg-pink-50">
                      <td className="px-4 py-2 text-gray-700">{footer.leftText}</td>
                      <td className="px-4 py-2 text-gray-700">{footer.rightText}</td>
                      <td className="px-4 py-2">
                        {footer.links.length > 0 ? (
                          footer.links.map((link) => (
                            <div key={link._id} className="flex flex-col">
                              <span className="font-semibold text-[#874f83]">{link.name}</span>
                              <a href={link.link} target="_blank" rel="noreferrer" className="text-[#874f83] hover:underline truncate">{link.link}</a>
                            </div>
                          ))
                        ) : (
                          <span className="text-gray-400">No links</span>
                        )}
                      </td>
                      <td className="px-4 py-2">
                        <Group spacing="xs">
                          <Tooltip label="Edit Footer" withArrow>
                            <ActionIcon color="purple" variant="light" onClick={() => handleEditFooter(footer)}>
                              <IconEdit size={18} />
                            </ActionIcon>
                          </Tooltip>
                          {/* <Tooltip label="Delete Footer" withArrow>
                            <ActionIcon color="red" variant="light" onClick={() => handleDeleteFooter(footer._id)}>
                              <IconTrash size={18} />
                            </ActionIcon>
                          </Tooltip> */}
                        </Group>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </div>
        </div>
      </main>

      {/* Modal for Footer Form */}
      <Modal opened={modalOpen} onClose={() => setModalOpen(false)} title="Add New Footer" size="lg" centered>
<FooterForm
  onClose={() => setModalOpen(false)}
  editData={editFooterData}
/>
      </Modal>
    </div>
  );
};
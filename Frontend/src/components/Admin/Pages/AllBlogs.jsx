import { useState } from "react";
import {
  Paper,
  Title,
  Loader,
  Group,
  ActionIcon,
  Image,
  Tooltip,
  Modal,
  Table,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import {
  useGetAdminDashboardDataQuery,
  useGetBlogsQuery,
  useDeleteBlogDataMutation,
} from "../../../app/ApiSlice";
import { TbSquareToggle } from "react-icons/tb";
import {
  IconEdit,
  IconTrash,
  IconPlus,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";
import toast from "react-hot-toast";
import { BlogForm } from "../SectionForms/BlogForm";
import config from "../../../config";

export const AllBlogs = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);

  const { data: adminData } = useGetAdminDashboardDataQuery();
  const { data: blogData, isLoading } = useGetBlogsQuery();
  const [deleteBlogData] = useDeleteBlogDataMutation();

  const navlinks = adminData?.adminDashboardData?.[0]?.navbarLinks;

  const handleEditBlog = (sectionId, blog) => {
    setSelectedSectionId(sectionId);
    setEditingBlog(blog);
    setModalOpen(true);
  };

  const handleDeleteBlog = async (sectionId, blogId) => {
    if (window.confirm("Are you sure you want to delete this Blog?")) {
      try {
        await deleteBlogData({ sectionId, blogId }).unwrap();
        toast.success("Blog deleted successfully!");
      } catch (error) {
        console.error("Delete Error:", error);
        toast.error("Failed to delete Blog");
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
            className="p-2 rounded-full hover:bg-gray-200 transition hover:cursor-e-resize"
          >
           <TbSquareToggle />
          </button>
        </div>

        {/* Scrollable nav */}
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/admin/allBlogs" />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <button
            className="md:hidden p-2 rounded bg-purple-100 hover:bg-purple-200 transition hover:cursor-e-resize"
            onClick={() => setSidebarOpen(true)}
          >
            <TbSquareToggle />
          </button>

        <div className="p-4 md:p-6">
          <Title order={2} className="text-[#874f83] mb-4">
            Blog Sections
          </Title>

          {isLoading ? (
            <Loader size="sm" />
          ) : (
            <div className="space-y-6 overflow-y-auto max-h-[75vh] pr-2">
              {blogData?.blogData?.map((section) => (
                <Paper
                  key={section._id}
                  shadow="lg"
                  radius="xl"
                  p="md"
                  className="bg-gradient-to-r from-purple-100 to-purple-50 hover:shadow-xl transition-shadow"
                >
                  {/* Section Header */}
                  {/* Section Header */}
                  <div className="flex items-center justify-between mb-3">
                    <Title order={4}>
                      {section.sectionHeading || "No Heading"}
                    </Title>
                    <ActionIcon
                      color="purple"
                      variant="filled"
                      onClick={() => {
                        setSelectedSectionId(section._id);
                        setModalOpen(true);
                      }}
                    >
                      <IconPlus size={18} />
                    </ActionIcon>
                  </div>

                  <p className="text-gray-600 mb-2">
                    {section.sectionSubheading || "No Subheading"}
                  </p>
                  {section.bgText && (
                    <p className="text-sm mb-2 text-gray-500" style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                      {section.bgText}
                    </p>
                  )}
                  {section.bgImage && (
                    <div className="w-48 h-32 mb-4 rounded-lg overflow-hidden shadow-sm">
                      <Image
                        src={
                          section.bgImage.startsWith("../")
                            ? section.bgImage.replace(
                                "..",
                                `${config.API_URL}`
                              )
                            : section.bgImage.startsWith("/uploads")
                            ? `${config.API_URL}${section.bgImage}`
                            : section.bgImage
                        }
                        alt={section.sectionHeading}
                        width={192}
                        height={128}
                        fit="cover"
                        className="rounded-lg object-cover"
                      />
                    </div>
                  )}

                  {/* Blogs Table */}
                  <div className="overflow-x-auto"> 
                    <Table
                      striped
                      highlightOnHover
                      verticalSpacing="sm"
                      withColumnBorders={false}
                      className="[&_*]:border-0 text-sm sm:text-base"
                    >
                      <thead className="bg-purple-50">
                        <tr className="text-gray-700">
                          <th className="px-2 sm:px-4 py-2 text-left">Image</th>
                          <th className="px-2 sm:px-4 py-2 text-left">Title</th>
                          <th className="px-2 sm:px-4 py-2 hidden sm:table-cell">
                            Subtitle
                          </th>
                          <th className="px-2 sm:px-4 py-2 hidden sm:table-cell">
                            Description
                          </th>
                          <th className="px-2 sm:px-4 py-2 text-center">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                        {section.blogs.map((blog) => (
                          <tr key={blog._id} className="border-b">
                            {/* Blog Image */}
                            <td className="px-2 sm:px-4 py-2 text-center">
                              {blog.image && (
                                <div className="w-[40px] h-[40px] sm:w-[45px] sm:h-[45px] overflow-hidden mx-auto">
                                  <Image
                                    src={
                                      blog.image.startsWith("../")
                                        ? blog.image.replace(
                                            "..",
                                            `${config.API_URL}`
                                          )
                                        : blog.image.startsWith("/uploads")
                                        ? `${config.API_URL}${blog.image}`
                                        : blog.image
                                    }
                                    alt={blog.title}
                                    width={45}
                                    height={45}
                                    className="rounded-full object-cover"
                                  />
                                </div>
                              )}
                            </td>

                            {/* Blog Title */}
                            <td className="px-2 sm:px-4 py-2 font-semibold text-gray-800">
                              {blog.title}
                              {/* Show subtitle below title in mobile */}
                              <p className="text-gray-500 text-xs sm:hidden">
                                {blog.subtitle}
                              </p>
                              {/* Show description below title in mobile */}
                              <p className="text-gray-400 text-xs mt-1 sm:hidden line-clamp-2">
                                {blog.description}
                              </p>
                            </td>

                            {/* Desktop-only Subtitle */}
                            <td className="px-2 sm:px-4 py-2 hidden sm:table-cell">
                              {blog.subtitle}
                            </td>

                            {/* Desktop-only Description */}
                            <td className="px-2 sm:px-4 py-2 hidden sm:table-cell max-w-xs truncate">
                              {blog.description}
                            </td>

                            {/* Actions */}
                            <td className="px-2 sm:px-4 py-2">
                              <div className="flex gap-2 justify-center">
                                <Tooltip label="Edit Blog" withArrow>
                                  <ActionIcon
                                    color="blue"
                                    variant="light"
                                    size="md"
                                    onClick={() =>
                                      handleEditBlog(section._id, blog)
                                    }
                                  >
                                    <IconEdit size={18} />
                                  </ActionIcon>
                                </Tooltip>
                                <Tooltip label="Delete Blog" withArrow>
                                  <ActionIcon
                                    color="red"
                                    variant="light"
                                    size="md"
                                    onClick={() =>
                                      handleDeleteBlog(section._id, blog._id)
                                    }
                                  >
                                    <IconTrash size={18} />
                                  </ActionIcon>
                                </Tooltip>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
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
        onClose={() => {
          setModalOpen(false);
          setEditingBlog(null);
        }}
        title={editingBlog ? "Edit Blog" : "Add Blog"}
        size="xl"
        centered
      >
        <BlogForm
          sectionId={selectedSectionId}
          editData={editingBlog ? [editingBlog] : null}
          onClose={() => {
            setModalOpen(false);
            setEditingBlog(null);
          }}
        />
      </Modal>
    </div>
  );
};

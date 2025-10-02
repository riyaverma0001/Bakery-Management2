import { useState } from "react";
import {
  Paper,
  Title,
  ActionIcon,
  Tooltip,
  Modal,
  Table,
  Image,
  Badge,
  ScrollArea,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import { IconPlus, IconTrash, IconEdit } from "@tabler/icons-react";
import {
  useGetAdminDashboardDataQuery,
  useGetProductsQuery,
  useDeleteProductSectionMutation,
} from "../../../app/ApiSlice";
import { TbSquareToggle } from "react-icons/tb";
import { AddProductForm } from "../SectionForms/ProductForm";
import toast from "react-hot-toast";
import config from "../../../config";

export const AllProductSections = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  const { data: adminData } = useGetAdminDashboardDataQuery();
  const { data: productData, isLoading } = useGetProductsQuery();
  const [deleteProductSection] = useDeleteProductSectionMutation();
  const navlinks = adminData?.adminDashboardData[0]?.navbarLinks;

  const handleEditSection = (section) => {
    setEditingSection(section);
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleEditProduct = (product, section) => {
    setEditingProduct(product);
    setEditingSection(section);
    setModalOpen(true);
  };

  const handleAddProduct = (section) => {
    setEditingProduct(null);
    setEditingSection(section);
    setModalOpen(true);
  };

  const handleDeleteSection = async (id) => {
    if (!window.confirm("Are you sure you want to delete this Product Section?")) return;
    try {
      await deleteProductSection(id).unwrap();
      toast.success("Product Section deleted successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete Product Section");
    }
  };

  const handleDeleteProduct = async (sectionId, productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProductSection({ sectionId, productId }).unwrap();
      toast.success("Product deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product");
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
          <Sidebar navlinks={navlinks} activePath="/admin/allProductSections" />
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 h-screen overflow-y-auto">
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
              Product Sections
            </Title>
          </div>

          {isLoading ? (
            <p>Loading product sections...</p>
          ) : productData?.productData?.length === 0 ? (
            <p>No product sections found.</p>
          ) : (
            <ScrollArea type="always" scrollbarSize={6}>
              {productData?.productData?.map((section) => (
                <Paper key={section._id} shadow="sm" p="md" className="bg-white rounded-lg mb-6 min-w-full">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <Title order={3} className="text-base md:text-lg">{section.sectionHeading || "No Heading"}</Title>
                      <p className="text-gray-600 text-sm md:text-base">{section.sectionSubheading || "No Subheading"}</p>
                    </div>
                    <Tooltip label="Add Product" withArrow>
                      <ActionIcon
                        color="purple"
                        variant="filled"
                        size="lg"
                        onClick={() => handleAddProduct(section)}
                      >
                        <IconPlus size={20} />
                      </ActionIcon>
                    </Tooltip>
                  </div>

                  {section.products.length > 0 ? (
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
                          <Table.Th>Category</Table.Th>
                          <Table.Th>Price</Table.Th>
                          <Table.Th>MRP</Table.Th>
                          <Table.Th>Recipe</Table.Th>
                          <Table.Th>Status</Table.Th>
                          <Table.Th className="text-center">Actions</Table.Th>
                        </Table.Tr>
                      </Table.Thead>
                      <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                        {section.products.map((product) => (
                          <Table.Tr key={product._id}>
                            <Table.Td>
                              <div className="w-12 h-12 overflow-hidden rounded-full bg-gray-200">
                                <Image
                                  src={
                                    product.image?.startsWith("/uploads")
                                      ? `${config.API_URL}${product.image}`
                                      : product.image
                                  }
                                  alt={product.name}
                                  fit="cover"
                                  width="100%"
                                  height="100%"
                                />
                              </div>
                            </Table.Td>
                            <Table.Td>{product.name}</Table.Td>
                            <Table.Td>{product.category}</Table.Td>
                            <Table.Td>₹{product.price}</Table.Td>
                            <Table.Td>₹{product.mrp}</Table.Td>
                            <Table.Td className="max-w-[120px] truncate">{product.recipe}</Table.Td>
                            <Table.Td>
                              {product.isAvailable ? (
                                <Badge color="green" size="sm">A</Badge>
                              ) : (
                                <Badge color="red" size="sm">NA</Badge>
                              )}
                            </Table.Td>
                            <Table.Td>
                              <div className="flex justify-center gap-2">
                                <Tooltip label="Edit" withArrow>
                                  <ActionIcon
                                    color="blue"
                                    variant="light"
                                    size="sm"
                                    onClick={() => handleEditProduct(product, section)}
                                  >
                                    <IconEdit size={16} />
                                  </ActionIcon>
                                </Tooltip>
                                <Tooltip label="Delete" withArrow>
                                  <ActionIcon
                                    color="red"
                                    variant="light"
                                    size="sm"
                                    onClick={() => handleDeleteProduct(section._id, product._id)}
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
                  ) : (
                    <p className="text-gray-500 mt-2">No products in this section.</p>
                  )}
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
          setEditingProduct(null);
        }}
        size="lg"
        centered
      >
        <AddProductForm
          onClose={() => {
            setModalOpen(false);
            setEditingSection(null);
            setEditingProduct(null);
          }}
          sectionData={editingSection}
          initialValues={editingProduct}
        />
      </Modal>
    </div>
  );
};

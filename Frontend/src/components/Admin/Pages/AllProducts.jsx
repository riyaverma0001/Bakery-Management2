import { useState } from "react";
import {
  Table,
  Paper,
  Title,
  Divider,
  Group,
  Badge,
  Image,
  ActionIcon,
  Tooltip,
  Modal,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";

import {
  useGetAdminDashboardDataQuery,
  useGetProductDataQuery,
  useDeleteProductMutation,
} from "../../../app/ApiSlice";
import { IconPlus, IconTrash, IconEdit, IconMenu2, IconX } from "@tabler/icons-react";
import toast from "react-hot-toast";
import { AddProductForm } from "../SectionForms/ProductForm";

export const AllProducts = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { data } = useGetAdminDashboardDataQuery();
  const { data: getProductData, isLoading } = useGetProductDataQuery();
  const [deleteProduct] = useDeleteProductMutation();
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(id).unwrap();
      toast.success("Product deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error(err?.data?.error || "Failed to delete product");
    }
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      {/* Sidebar */}
      {mobileSidebarOpen && <div className="fixed inset-0 z-20 bg-opacity-50 md:hidden" onClick={() => setMobileSidebarOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 z-30 bg-white shadow-lg transition-transform duration-300 ease-in-out w-64 md:relative ${sidebarOpen ? "translate-x-0" : "-translate-x-64"} hidden md:block`}>
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/admin/allProducts" />
        </div>
      </aside>

      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transition-transform duration-300 ease-in-out md:hidden ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between p-4 border-b">
          <Title order={4}>Menu</Title>
          <ActionIcon onClick={() => setMobileSidebarOpen(false)}>
            <IconX size={20} />
          </ActionIcon>
        </div>
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/allProducts" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <div className="md:hidden flex items-center p-4 bg-white shadow">
          <ActionIcon variant="light" color="pink" onClick={() => setMobileSidebarOpen(true)}>
            <IconMenu2 size={20} />
          </ActionIcon>
          <Title order={3} className="ml-4 text-[#d6336c]">All Products</Title>
        </div>

        <div className="p-4 md:p-6">
          <Paper shadow="md" radius="xl" p="md" withBorder className="bg-gradient-to-r from-pink-100 to-pink-50">
            <div className="flex items-center justify-between mb-3">
              <Title order={2} className="text-[#d6336c]">All Products</Title>
              <Tooltip label="Add New Product" withArrow>
                <ActionIcon color="pink" variant="filled" size="lg" onClick={() => { setSelectedProduct(null); setModalOpen(true); }}>
                  <IconPlus size={20} />
                </ActionIcon>
              </Tooltip>
            </div>

            <Divider my="sm" />

            {isLoading ? <p>Loading products...</p> : (
              <div className="overflow-x-auto overflow-y-auto max-h-[500px]">
                <Table striped highlightOnHover withTableBorder withColumnBorders verticalSpacing="xs" fontSize="sm">
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Image</Table.Th>
                      <Table.Th>Name</Table.Th>
                      <Table.Th>Category</Table.Th>
                      <Table.Th>Price</Table.Th>
                      <Table.Th>MRP</Table.Th>
                      <Table.Th>Description</Table.Th>
                      <Table.Th>Recipe</Table.Th>
                      <Table.Th>Status</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {getProductData?.productData?.map((product) => (
                      <Table.Tr key={product._id}>
                        <Table.Td className="bg-pink-100 p-1 flex justify-center items-center">
                          <div className="w-10 h-10 overflow-hidden rounded-full bg-[#f195b2]">
                            <Image
                              src={product.image?.startsWith("/uploads") ? `http://localhost:3000${product.image}` : product.image}
                              alt={product.name}
                              fit="cover"
                              className="w-full h-full"
                            />
                          </div>
                        </Table.Td>
                        <Table.Td>{product.name}</Table.Td>
                        <Table.Td>{product.category}</Table.Td>
                        <Table.Td>₹{product.price}</Table.Td>
                        <Table.Td>₹{product.mrp}</Table.Td>
                        <Table.Td className="max-w-[120px] truncate">{product.description}</Table.Td>
                        <Table.Td className="max-w-[120px] truncate">{product.recipe}</Table.Td>
                        <Table.Td>{product.isAvailable ? <Badge color="green" size="sm">A</Badge> : <Badge color="red" size="sm">NA</Badge>}</Table.Td>
                        <Table.Td>
                          <Group spacing="xs">
                            <Tooltip label="Edit" withArrow withinPortal>
                              <ActionIcon color="blue" variant="light" size="sm" onClick={() => handleEdit(product)}>
                                <IconEdit size={16} />
                              </ActionIcon>
                            </Tooltip>
                            <Tooltip label="Delete" withArrow withinPortal>
                              <ActionIcon color="red" variant="light" size="sm" onClick={() => handleDelete(product._id)}>
                                <IconTrash size={16} />
                              </ActionIcon>
                            </Tooltip>
                          </Group>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
            )}
          </Paper>
        </div>
      </main>

      {/* Modal */}
      <Modal
        opened={modalOpen}
        onClose={() => { setModalOpen(false); setSelectedProduct(null); }}
        title={selectedProduct ? "Edit Product" : "Add Product"}
        size="lg"
        centered
      >
        <AddProductForm initialValues={selectedProduct} onClose={() => { setModalOpen(false); setSelectedProduct(null); }} />
      </Modal>
    </div>
  );
};

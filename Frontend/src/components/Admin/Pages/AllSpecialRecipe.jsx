import { useState } from "react";
import {
  Paper,
  Title,
  Loader,
  Button,
  ActionIcon,
  Tooltip,
  Table,
  Image,
  ScrollArea,
  Group,
  Modal,
} from "@mantine/core";
import { Sidebar } from "../Sidebar";
import { TbSquareToggle } from "react-icons/tb";
import {
  useGetAdminDashboardDataQuery,
  useGetSpecialRecipeQuery,
  useDeleteSpecialRecipeDataMutation,
} from "../../../app/ApiSlice";
import { IconPlus, IconTrash, IconEdit } from "@tabler/icons-react";
import { SpecialRecipeForm } from "../SectionForms/SpecialRecipeForm";
import toast from "react-hot-toast";
import config from "../../../config";

export const AllSpecialRecipe = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);

  const { data: adminData } = useGetAdminDashboardDataQuery();
  const { data: specialData, isLoading } = useGetSpecialRecipeQuery();
  const [deleteSpecialRecipeData] = useDeleteSpecialRecipeDataMutation();
  const navlinks = adminData?.adminDashboardData?.[0]?.navbarLinks;

  const handleEdit = (recipe) => {
    setEditingRecipe(null);
    setTimeout(() => {
      setEditingRecipe(recipe);
      setModalOpen(true);
    }, 0);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this Special Recipe?")) {
      try {
        await deleteSpecialRecipeData(id).unwrap();
        toast.success("Special Recipe deleted successfully!");
      } catch (error) {
        console.error(error);
        toast.error("Failed to delete Special Recipe");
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
          <Sidebar navlinks={navlinks} activePath="/admin/allSpecialRecipes" />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col w-[80vw]">
        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 m-2 rounded bg-purple-100 hover:bg-purple-200 transition"
          onClick={() => setSidebarOpen(true)}
        >
         <TbSquareToggle/> 
        </button>

        {/* Header */}
        <div className="flex justify-between items-center mb-4 p-4 md:p-6">
          <Title order={2} className="text-[#874f83]">
            Special Recipes
          </Title>
          <Tooltip label="Add New Special Recipe" withArrow>
            <ActionIcon
              color="purple"
              variant="filled"
              size="lg"
              onClick={() => {
                setEditingRecipe(null);
                setModalOpen(true);
              }}
            >
              <IconPlus size={20} />
            </ActionIcon>
          </Tooltip>
        </div>

        {/* Table */}
        {isLoading ? (
          <Loader size="sm" />
        ) : specialData?.specialRecipeData?.length === 0 ? (
          <p className="p-4">No special recipes found.</p>
        ) : (
          <ScrollArea type="always" scrollbarSize={6}>
            <Paper shadow="sm" p="md" className="bg-white rounded-lg min-w-full">
              <Table
                striped
                highlightOnHover
                withColumnBorders
                withTableBorder
                className="min-w-[900px]"
              >
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Heading</Table.Th>
                    <Table.Th>Description</Table.Th>
                    <Table.Th>Image</Table.Th>
                    <Table.Th>Background</Table.Th>
                    <Table.Th>Button</Table.Th>
                    <Table.Th className="text-center">Actions</Table.Th>
                  </Table.Tr>
                </Table.Thead>

                <Table.Tbody style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                  {specialData?.specialRecipeData?.map((recipe) => (
                    <Table.Tr key={recipe._id}>
                      <Table.Td>{recipe.heading}</Table.Td>
                      <Table.Td className="max-w-[200px] truncate">{recipe.description}</Table.Td>
                      <Table.Td>
                        {recipe.image && (
                          <div className="w-12 h-12 overflow-hidden rounded-md">
                            <Image
                              src={
                                recipe.image.startsWith("/uploads")
                                  ? `${config.API_URL}${recipe.image}`
                                  : recipe.image
                              }
                              alt={recipe.heading}
                              width={48}
                              height={48}
                              fit="cover"
                            />
                          </div>
                        )}
                      </Table.Td>
                      <Table.Td>
                        {recipe.backgroundImage && (
                          <div
                            className="w-20 h-12 bg-cover bg-center rounded"
                            style={{
                              backgroundImage: `url(${
                                recipe.backgroundImage.startsWith("/uploads")
                                  ? `${config.API_URL}${recipe.backgroundImage}`
                                  : recipe.backgroundImage
                              })`,
                            }}
                          />
                        )}
                      </Table.Td>
                      <Table.Td>
                        {recipe.buttonText && recipe.buttonLink && (
                          <Button
                            component="a"
                            href={recipe.buttonLink}
                            color="purple"
                            variant="light"
                            size="sm"
                          >
                            {recipe.buttonText}
                          </Button>
                        )}
                      </Table.Td>
                      <Table.Td>
                        <Group spacing="xs" position="center">
                          <Tooltip label="Edit" withArrow>
                            <ActionIcon color="blue" variant="light" size="sm" onClick={() => handleEdit(recipe)}>
                              <IconEdit size={16} />
                            </ActionIcon>
                          </Tooltip>
                          <Tooltip label="Delete" withArrow>
                            <ActionIcon color="red" variant="light" size="sm" onClick={() => handleDelete(recipe._id)}>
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
      </main>

      {/* Modal */}
      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingRecipe ? "Edit Special Recipe" : "Add Special Recipe"}
        size="lg"
        centered
      >
        <SpecialRecipeForm onClose={() => setModalOpen(false)} recipeData={editingRecipe} />
      </Modal>
    </div>
  );
};

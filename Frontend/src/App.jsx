import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './components/Home'
import { Login } from './components/Login'
import { Signup } from './components/Signup'
import { ToasterMessage } from './components/ToasterMessage'

import './index.css'
import { Cart } from './components/Cart'
import { AdminDashboard } from './components/Admin/AdminDashboard'
import { HeaderForm } from './components/Admin/SectionForms/HeaderForm'
import { HeroForm } from './components/Admin/SectionForms/HeroForm'
import { WelcomeForm } from './components/Admin/SectionForms/WelcomeForm'
import { ProductForm } from './components/Admin/SectionForms/ProductSectionForm'
import { AddProductForm } from './components/Admin/SectionForms/ProductForm'
import { SpecialRecipeForm } from './components/Admin/SectionForms/SpecialRecipeForm'
import { ServiceForm } from './components/Admin/SectionForms/ServiceForm'
import { MenuForm } from './components/Admin/SectionForms/MenuForm'
import { ClientForm } from './components/Admin/SectionForms/ClientForm'
import { ChefForm } from './components/Admin/SectionForms/ChefForm'
import { BlogForm } from './components/Admin/SectionForms/BlogForm'
import { ContactForm } from './components/Admin/SectionForms/ContactForm'
import { FooterForm } from './components/Admin/SectionForms/FooterForm'
import { AdminLogin } from './components/Admin/AdminLogin'
import { AdminSignup } from './components/Admin/AdminSignup'
import { AllProducts } from './components/Admin/Pages/AllProducts'
import { AllServices } from './components/Admin/Pages/AllServices'
import { AllClients } from './components/Admin/Pages/AllClients'
import { AllChefs } from './components/Admin/Pages/AllChefs'
import { AllHeaders } from './components/Admin/Pages/AllHeaders'
import { AllHeros } from './components/Admin/Pages/AllHeros'
import { AllWelcomeSections } from './components/Admin/Pages/AllWelcomeSections'
import { AllProductSections } from './components/Admin/Pages/AllProductSections'
import { AllSpecialRecipe } from './components/Admin/Pages/AllSpecialRecipe'
import { AllMenus } from './components/Admin/Pages/AllMenus'
import { AllBlogs } from './components/Admin/Pages/AllBlogs'
import { AllContacts } from './components/Admin/Pages/AllContacts'
import { AllFooters } from './components/Admin/Pages/AllFooters'

const App = () => {
  return (
    <>
        <BrowserRouter>
            <Routes>
                {/* user */}
                <Route path='/' element={<Home/>} />
                <Route path='/api/login' element={<Login/>} />
                <Route path='/api/signup' element={<Signup/>} />
                <Route path='/api/cart/:id' element={<Cart/>} />
                <Route path='/api/adminDashboard' element={<AdminDashboard/>} />
                {/* section forms */}
                <Route path='/headerForm' element={<HeaderForm/>} />
                <Route path='/heroForm' element={<HeroForm/>} />
                <Route path='/welcomeForm' element={<WelcomeForm/>} />
                <Route path='/productSectionForm' element={<ProductForm/>} />
                <Route path='/addProduct' element={<AddProductForm/>} />
                <Route path='/specialRecipeForm' element={<SpecialRecipeForm/>} />
                <Route path='/serviceForm' element={<ServiceForm/>} />
                <Route path='/menuForm' element={<MenuForm/>} />
                <Route path='/clientForm' element={<ClientForm/>} />
                {/* <Route path='/chefForm' element={<ChefForm/>} /> */}
                <Route path='/blogForm' element={<BlogForm/>} />
                {/* <Route path='/contactForm' element={<ContactForm/>} /> */}
                {/* <Route path='/footerForm' element={<FooterForm/>} /> */}
                {/* admin */}
                <Route path='/api/admin/login' element={<AdminLogin/>} />
                <Route path='/api/admin/signup' element={<AdminSignup/>} />
                {/* admin pages display */}
                <Route path='/admin/allProducts' element={<AllProducts/>} />
                <Route path='/admin/allServices' element={<AllServices/>} />
                <Route path='/admin/allClients' element={<AllClients/>} />
                <Route path='/admin/allChefs' element={<AllChefs/>} />
                <Route path='/admin/allHeaders' element={<AllHeaders/>} />
                <Route path='/admin/allHeros' element={<AllHeros/>} />
                <Route path='/admin/allWelcomes' element={<AllWelcomeSections/>} />
                <Route path='/admin/allProductSections' element={<AllProductSections/>} />
                <Route path='/admin/allSpecialRecipes' element={<AllSpecialRecipe/>} />
                <Route path='/admin/allMenus' element={<AllMenus/>} />
                <Route path='/admin/allBlogs' element={<AllBlogs/>} />
                <Route path='/admin/allContacts' element={<AllContacts/>} />
                <Route path='/admin/allFooters' element={<AllFooters/>} />
            </Routes>
        </BrowserRouter>
        <ToasterMessage/>
    </> 
  )
}

export default App;
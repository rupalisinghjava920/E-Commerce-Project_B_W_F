import { Routes, Route } from 'react-router-dom';
import './App.css';
import Register from './user/Register';
import Header from './user/Header';
import Login from './user/Login';
import Home from './user/Home';
import ForgotPassword from './user/ForgotPassword';
import VerifyOtp from './user/VerifyOtp';
import ResetPassword from './user/ResetPassword';
import Dashboard from './admin/Dashboard';
import AddProduct from './admin/AddPrduct';
import ViewProduct from './admin/ViewProduct';
import ProductDetail from './user/ProductDetail';
import { CartProvider } from "./context/CartContext";
import Cart from './user/Cart';
import Order from './user/Order';
import { useState } from 'react';
import Checkout from './user/Checkout';
import Pending from './admin/Pending';
import OrderPending from './admin/OrderPending';
import Category from './admin/Category';
import Brand from './admin/Brand';
import UpdateProduct from './admin/UpdateProduct';
import Approved from './admin/Approved';
import OrderApproved from './admin/OrderApproved';
import Rejected from './admin/Rejected';
import OrderRejected from './admin/OrderRejected';
import OrderDelivery from './admin/OrderDelivery';
import Return from './admin/Return';
import OrderSuccess from './user/OrderSuccess';
import ViewCategory from './admin/ViewCategory';
import CategoryUpdate from './admin/CategoryUpdate';
import ViewBrand from './admin/ViewBrand';
import BrandUpdate from './admin/BrandUpdate';
import OrderDelivereds from './delivery-boy/OrderDelivereds';
// import Apperror from './shares/Apperror';
import AdminRoute from "./components/AdminRoute";
import AllOrders from './admin/AllOrders';
import OrderDelivered from './admin/OrderDelivered';
import AllDelivered from './delivery-boy/AllDelivered';

function App() {

  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div>
      <CartProvider>
      
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Routes>
          <Route path='/' element={<Home searchTerm={searchTerm} />} />
          <Route path='/product/:productId' element={<ProductDetail />} />
          <Route path='/order' element={<Order />} />
          <Route path='/success' element={<OrderSuccess />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/forgot-password' element={<ForgotPassword/>} />
          <Route path='/verifyOtp' element={<VerifyOtp/>} />
          <Route path='/reset-password' element={<ResetPassword />} />
          <Route path='/login' element={<Login />}></Route>
          <Route path='/register' element={<Register />}></Route>

          <Route path="/admin/dashboard" element={
            <AdminRoute>
              <Dashboard />
            </AdminRoute>
          } />

          <Route path='/admin/add-product' element={
            <AdminRoute>
              <AddProduct />
            </AdminRoute>

          } />

          <Route path='/admin/view-product' element={
            <AdminRoute>
              <ViewProduct />
            </AdminRoute>
          } />

          <Route path="/admin/update-product/:productId" element={
            <AdminRoute>
              <UpdateProduct />
            </AdminRoute>
          } />

          <Route path='/admin/category' element={
            <AdminRoute>
              <Category />
            </AdminRoute>
          } />

          <Route path='/admin/view-category' element={
            <AdminRoute>
              <ViewCategory />
            </AdminRoute>
          } />

          <Route path='/admin/category-update/:id' element={
            <AdminRoute>
              <CategoryUpdate />
            </AdminRoute>
          } />

          <Route path='/admin/brand' element={
            <AdminRoute>
              <Brand />
            </AdminRoute>
          } />

          <Route path="/admin/view-brand" element={
            <AdminRoute>
              <ViewBrand />
            </AdminRoute>
          } />

          <Route path="/admin/update-brand/:id" element={
            <AdminRoute>
              <BrandUpdate />
            </AdminRoute>
          } />

          <Route path='/admin/pending' element={
            <AdminRoute>
              <Pending />
            </AdminRoute>
          } />

          <Route path="/admin/approved" element={
            <AdminRoute>
              <Approved />
            </AdminRoute>
          } />

          <Route path="/admin/rejected" element={
            <AdminRoute>
              <Rejected />
            </AdminRoute>
          } />

          <Route path='/admin/order/delivery' element={
            <AdminRoute>
              <OrderDelivery />
            </AdminRoute>
          } />

          <Route path="/admin/return" element={
            <AdminRoute>
              <Return />
            </AdminRoute>
          } />

          <Route path="/admin/orders/pending" element={
            <AdminRoute>
              <OrderPending />
            </AdminRoute>
          } />

          <Route path="/admin/orders/approved" element={
            <AdminRoute>
              <OrderApproved />
            </AdminRoute>
          } />

          <Route path="/admin/orders/rejected" element={
            <AdminRoute>
              <OrderRejected />
            </AdminRoute>
          } />
           <Route path="/admin/orders/delivered" element={
            <AdminRoute>
              <OrderDelivered />
            </AdminRoute>
          } />

          <Route path="/admin/orders/all-orders" element={
            <AdminRoute>
              <AllOrders />
            </AdminRoute>
          } />

          <Route path="delivery_boy/order-delivereds" element={<OrderDelivereds/>} />
           <Route path="delivery_boy/all-delivered" element={<AllDelivered/>} />


        </Routes>

      </CartProvider>
    </div >
  );
}

export default App;

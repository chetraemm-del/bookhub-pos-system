import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Customer from "./pages/customer/Customer";
import { Toaster } from "react-hot-toast";
import Signin from "./pages/auth/Signin";
import CreateCustomer from "./pages/customer/CreateCustomer";
import EditCustomer from "./pages/customer/EditCustomer";
import Supplier from "./pages/supplier/Supplier.jsx";
import CreateSupplier from "./pages/supplier/CreateSupplier";
import EditSupplier from "./pages/supplier/EditSupplier";
import Category from "./pages/category/Category";
import CreateCategory from "./pages/category/CreateCategory";
import EditCategory from "./pages/category/EditCategory";
import Protected from "./components/Protected"
import NotFound from "./pages/NotFound";
import Unauthorization from "./pages/Unauthorization";
import AuthRedirect from "./components/AuthRedirect";
import Product from "./pages/product/Product";
import CreateBook from "./pages/product/CreateBook";
import CreateStationery from "./pages/product/CreateStationery";
import EditProduct from "./pages/product/EditProduct";
import Purchase from "./pages/purchase/Purchase";
import CreatePurchase from "./pages/purchase/CreatePurchase";
import ListSale from "./pages/sale/ListSale";
import Invoice from "./pages/sale/InvoiceNumber";
import POS from "./pages/sale/POS";
import StockReport from "./pages/report/StockReport";
import SaleReport from "./pages/report/SaleReport";
import User from "./pages/User/User";
import CreateUser from "./pages/User/CreateUser";
import EditUser from "./pages/User/EditUser";

function App() {
  return (
    <>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Protected allowedRole={["super", "admin"]}>
                  <AdminLayout />
                </Protected>}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customer" element={<Customer />}></Route>
            <Route path="/customer/create" element={<CreateCustomer />}></Route>
            <Route path="/customer/edit/:id" element={<EditCustomer />}></Route>

            <Route path="/supplier" element={<Supplier />}></Route>
            <Route path="/supplier/create" element={<CreateSupplier />}></Route>
            <Route path="/supplier/edit/:id" element={<EditSupplier />}></Route>

            <Route path="/category" element={<Category />}></Route>
            <Route path="/category/create" element={<CreateCategory />}></Route>
            <Route path="/category/edit/:id" element={<EditCategory />}></Route>

            <Route path="/product" element = {<Product/>}></Route>
            <Route path="/product/create/book" element = {<CreateBook/>}></Route>
            <Route path="/product/create/stationery" element = {<CreateStationery/>}></Route>
            <Route path="/product/edit/:id" element = {<EditProduct/>}></Route>

            <Route path="/purchase" element = {<Purchase/>}></Route>
            <Route path="/purchase/create" element = {<CreatePurchase/>}></Route>

            <Route path="/sale/list" element = {<ListSale/>}></Route>
            <Route path="/sale/pos" element = {<POS/>}></Route>

            <Route path="/report/sale" element={<SaleReport />}></Route>
              <Route path="/report/stock" element={<StockReport />}></Route>

              <Route path="/user" element={<User />}></Route>
              <Route path="/user/create" element={<CreateUser />}></Route>
              <Route path="/user/edit/:id" element={<EditUser />}></Route>
          </Route>
          <Route
              path="/sale/invoice/:id"
              element={
                <Protected allowedRole={["admin", "cashier", "super"]}>
                  <Invoice />
                </Protected>
              }
            ></Route>
          <Route
            path="/cashier/pos"
            element={
              <Protected allowedRole={["cashier"]}>
                <POS />
              </Protected>
            }
          ></Route>
          <Route path="/signin" element={<AuthRedirect><Signin /></AuthRedirect>}></Route>
          <Route path="/aunthorization" element={<Unauthorization />}></Route>
            <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

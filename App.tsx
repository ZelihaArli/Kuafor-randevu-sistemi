import { Navigate, Route, Routes } from "react-router-dom";
import RequireRole from "./auth/RequireRole";

import CustomerLoginPage from "./pages/CustomerLoginPage";
import CustomerRegisterPage from "./pages/CustomerRegisterPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import StaffLoginPage from "./pages/StaffLoginPage";

import ServicesPage from "./pages/ServicesPage";
import BookingsPage from "./pages/BookingsPage";
import CustomerLayout from "./layouts/CustomerLayout";
import CustomerHomePage from "./pages/CustomerHomePage";
import BookPage from "./pages/BookPage";

import StaffLayout from "./layouts/StaffLayout";
import StaffWorkingHoursPage from "./pages/StaffWorkingHoursPage";
import StaffBookingsPage from "./pages/StaffBookingsPage";
import AdminStaffPage from "./pages/AdminStaffPage";

import AdminWorkingHoursPage from "./pages/AdminStaffWorkingHoursPage"; // ✅ senin saat sayfan
import AdminBookingsPage from "./pages/AdminBookingsPage";
// ✅ ADMIN
import AdminLayout from "./layouts/AdminLayout";
import AdminServicesPage from "./pages/AdminServicesPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* AUTH */}
      <Route path="/login" element={<CustomerLoginPage />} />
      <Route path="/register" element={<CustomerRegisterPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/staff/login" element={<StaffLoginPage />} />

      {/* CUSTOMER */}
      <Route
        path="/app"
        element={
          <RequireRole role="CUSTOMER" redirectTo="/login">
            <CustomerLayout />
          </RequireRole>
        }
      >
        <Route index element={<CustomerHomePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="book" element={<BookPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="availability" element={<Navigate to="/app/book" replace />} />
      </Route>

     
 <Route
  path="/admin"
  element={
    <RequireRole role="ADMIN" redirectTo="/admin/login">
      <AdminLayout />
    </RequireRole>
  }
>
  <Route index element={<Navigate to="/admin/services" replace />} />
  <Route path="services" element={<AdminServicesPage />} />
  <Route path="staff" element={<AdminStaffPage />} />
  <Route path="hours" element={<AdminWorkingHoursPage />} />
   <Route path="bookings" element={<AdminBookingsPage />} />
  {/* <Route path="bookings" element={<AdminBookingsPage />} /> */}
</Route>


      {/* ✅ STAFF (korumalı + nested) */}
      <Route
        path="/staff"
        element={
          <RequireRole role="STAFF" redirectTo="/staff/login">
            <StaffLayout />
          </RequireRole>
        }
      >
        <Route index element={<Navigate to="/staff/bookings" replace />} />
        <Route path="bookings" element={<StaffBookingsPage />} />
        <Route path="hours" element={<StaffWorkingHoursPage />} />
      </Route>

      <Route path="*" element={<div style={{ padding: 24 }}>404</div>} />
    </Routes>
  );
}

import { Outlet } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

import {
  LayoutContainer,
  ContentContainer,
} from "./Layout.Styled";

const AdminLayout = () => {
     console.log("AdminLayout rendered"); // Debugging line
  return (
    <>
      <AdminNavbar />

      <LayoutContainer>
        <AdminSidebar />

        <ContentContainer>
          <Outlet />
        </ContentContainer>
      </LayoutContainer>
    </>
  );
};

export default AdminLayout;
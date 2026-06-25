import AddIcon from "@mui/icons-material/Add";
import ChecklistIcon from "@mui/icons-material/Checklist";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import { NavLink } from "react-router-dom";

import {
  SidebarContainer,
  SidebarLink,
  MenuText,
} from "./Layout.Styled";

const menuItems = [
  {
    label: "Add Items",
    path: "/admin/add-item",
    icon: <AddIcon />,
  },
  {
    label: "List Items",
    path: "/admin/list-items",
    icon: <ChecklistIcon />,
  },
  {
    label: "Orders",
    path: "/admin/orders",
    icon: <ReceiptLongIcon />,
  },
];

const AdminSidebar = () => {
  return (
    <SidebarContainer>
      {menuItems.map((item) => (
        <SidebarLink key={item.path} to={item.path}>
          {item.icon}

          <MenuText>
            {item.label}
          </MenuText>
        </SidebarLink>
      ))}
    </SidebarContainer>
  );
};

export default AdminSidebar;
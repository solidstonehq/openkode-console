import { Avatar, Menu } from '@mantine/core';
import { Logout } from 'tabler-icons-react';
import { logout } from "../../services/admin";

function UserMenu() {

  const logOut = async() => {
    await logout();
  };
  
  return (
    <Menu 
    control={
        <Avatar className="pointer" size={40} />
    }
    style={{ width: 140}}>
    <Menu.Item  className="text-muted font-medium font-weight-bold" style={{  marginLeft: 5 }} onClick={logOut} icon={<Logout size={20} style={{  marginRight: 18 }} />}>Log out</Menu.Item>
    </Menu>
  );
}

export default UserMenu;
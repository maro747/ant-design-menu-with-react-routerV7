import type { MenuProps } from 'antd';
import { Menu } from 'antd';
import { useNavigate, Outlet } from 'react-router';


const items = [
  {
    label: 'Home',
    key: '',
  },

  {
    label: 'Products',
    key: 'SubMenu',
    children: [
      {
        type: 'group',
        label: 'Aerospace',
        children: [
          { label: 'Project Management Systems', key: 'productmain1' },
          { label: 'Communication Software', key: 'productmain2' },
        ],
      },
      {
        type: 'group',
        label: 'Energy',
        children: [
          { label: 'Oil and Gas Expense Application', key: 'sidemenu' },
        ],
      },
    ],
  },
  {
    label: 'Customers',
    key: 'Submenu',
    children: [
      { label: 'Customer #1', key: 'customerOne' },
      { label: 'Customer #2', key: 'customerTwo' },
    ],
  },
  {
    label: 'Contact Us',
    key: 'contact',
  },
];


const MainMenu = () => {
  const navigate = useNavigate();

  const onClick: MenuProps['onClick'] = (e) => {
    navigate(e.key);

  }


  return (
    <>
      <Menu onClick={onClick} style={{ backgroundColor: 'silver' }} mode='horizontal' items={items} />
      <Outlet />
    </>

  );


};

export default MainMenu;
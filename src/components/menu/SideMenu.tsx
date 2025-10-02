import { useEffect } from 'react';

import type { MenuProps } from 'antd';
import { Menu, Col, Row } from 'antd';
import { Outlet, useNavigate } from 'react-router';


type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  {
    key: 'sub1',
    label: 'Oil Industry',
    children: [
      {
        key: 'g1',
        label: 'Group 1',
        type: 'group',
        children: [
          { label: 'Oil Product One', key: 'product/1' },
          { label: 'Oil Product Two', key: 'product/2' },
        ],
      },
      {
        key: 'g2',
        label: 'Group 2',
        type: 'group',
        children: [
          { label: 'Oil Product Three', key: 'product/3' },
          { label: 'Oil Product Four', key: 'product/4' },
        ],
      },
    ],
  },
  {
    key: 'sub2',
    label: 'Gas Industry',
    children: [
      {
        key: 'g1',
        label: 'Group 3',
        type: 'group',
        children: [
          { label: 'Gas Product Five', key: 'product/5' },
          { label: 'Gas Product Six', key: 'product/6' },
        ],
      },

    ],
  },


];

const SideMenu = () => {
  const navigate = useNavigate();
  const onClick: MenuProps['onClick'] = (e) => {
    navigate(e.key);
  }

  useEffect(() => {
    navigate('product/1');
  }, [navigate]);

  return (
    <>
      <Row>
        <Col span={4}>
          <Menu
            style={{ backgroundColor: 'whitesmoke' }}
            defaultSelectedKeys={['product/1']}
            defaultOpenKeys={['sub1', 'sub2']}
            mode='inline'
            items={items}
            onClick={onClick}

          />

        </Col>
        <Col span={20}>
          <Outlet />
        </Col>

      </Row>
    </>

  );
}

export default SideMenu;
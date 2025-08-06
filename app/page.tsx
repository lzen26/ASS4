'use client'
import { useEffect } from 'react';
import Link from 'next/link';
import {
  Layout,
  Menu,
  Typography,
  Card,
  Avatar,
  Space,
  Button,
  message,
} from 'antd';
import {
  UserOutlined,
  IdcardOutlined,
  BookOutlined,
  StarOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

export default function DashboardPage() {
  useEffect(() => {
    message.success('🚀 Welcome to your space dashboard!');
  }, []);

  return (
    <Layout style={{ minHeight: '100vh', background: 'linear-gradient(#000010, #000)' }}>
      <Header style={{ background: '#0d0d2b' }}>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['dashboard']} style={{ background: 'transparent' }}>
          <Menu.Item key="dashboard">Dashboard</Menu.Item>
          <Menu.Item key="profile">
            <Link href="/profile">Profile</Link>
          </Menu.Item>
          <Menu.Item key="home">
            <Link href="pages">Home</Link>
          </Menu.Item>
        </Menu>
      </Header>

      <Content style={{ padding: '60px 20px', display: 'flex', justifyContent: 'center' }}>
        <Card
          style={{
            width: 420,
            backgroundColor: '#1a1a40',
            border: '1px solid #333',
            color: '#fff',
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.1)',
          }}
          headStyle={{ backgroundColor: '#14142b', color: '#fff' }}
          title={
            <Space>
              <Avatar size={48} icon={<UserOutlined />} />
              <Title level={4} style={{ margin: 0, color: '#fff' }}>Student Dashboard</Title>
            </Space>
          }
        >
          <Space direction="vertical" size="middle" style={{ color: '#fff' }}>
            <Text style={{ color: '#ccc' }}><IdcardOutlined /> Full Name: <strong>Ken</strong></Text>
            <Text style={{ color: '#ccc' }}><IdcardOutlined /> Status: <strong>student</strong></Text>
            <Text style={{ color: '#ccc' }}><BookOutlined /> Semester: <strong>1</strong></Text>
            <Text style={{ color: '#ccc' }}><StarOutlined /> score: <strong>5</strong></Text>
            <Text style={{ color: '#ccc' }}><CheckCircleOutlined /> School:<strong style={{ color: '#0f0' }}>Tri Ratna</strong></Text>

            <Space style={{ marginTop: 16 }}>
              <Button type="primary">View Profile</Button>
              <Button type="default">Log Out</Button>
            </Space>
          </Space>
        </Card>
      </Content>
    </Layout>
  );
}

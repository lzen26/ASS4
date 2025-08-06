'use client';
import Link from 'next/link';
import { Layout, Typography, Button, Space } from 'antd';
import { RocketOutlined, DashboardOutlined } from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

export default function HomePage() {
  return (
    <Layout style={{ minHeight: '100vh', background: 'linear-gradient(#000010, #000)', color: '#fff' }}>
      <Header style={{ background: '#0d0d2b' }}>
        <div style={{ color: '#fff', fontSize: '20px', fontWeight: 'bold' }}>
          🚀 halaman beranda
        </div>
      </Header>

      <Content style={{ padding: '60px 20px', textAlign: 'center' }}>
        <Space direction="vertical" size="large">
          <Title style={{ color: '#0ff' }}>selamat datang di beranda</Title>
          <Paragraph style={{ color: '#ccc', maxWidth: 600, margin: '0 auto' }}>
            simple dashboard
          </Paragraph>

          <Space>
            <Link href="/dashboard">
              <Button type="primary" icon={<DashboardOutlined />}>Go to Dashboard</Button>
            </Link>
            <Link href="/profile">
              <Button type="default" icon={<RocketOutlined />}>View Profile</Button>
            </Link>
          </Space>
        </Space>
      </Content>

      <Footer style={{ textAlign: 'center', background: 'transparent', color: '#555' }}>
        © 2025 Space Student System. All rights reserved.
      </Footer>
    </Layout>
  );
}

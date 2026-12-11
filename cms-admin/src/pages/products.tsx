import React, { useState, useEffect } from "react"
import { Table, Button, Modal, Form, Input, InputNumber, Select, message, Space, Card, Tag, Image } from "antd"
import { PlusOutlined, DeleteOutlined, EditOutlined, ShoppingOutlined } from "@ant-design/icons"

interface Product {
  id: string
  title: string
  handle: string
  description: string
  thumbnail: string
  category?: string
  status: string
  price: number
  badge?: string
}

export const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [form] = Form.useForm()

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const backendUrl = import.meta.env.VITE_MEDUSA_BACKEND_URL || "http://localhost:9000"
      const publishableKey = import.meta.env.VITE_MEDUSA_PUBLISHABLE_KEY || ""
      const res = await fetch(`${backendUrl}/store/products`, {
        headers: {
          ...(publishableKey ? { "x-publishable-api-key": publishableKey } : {}),
        },
      })
      const data = await res.json()
      const formatted = (data.products || []).map((p: any) => ({
        id: p.id,
        title: p.title,
        handle: p.handle,
        description: p.description,
        thumbnail: p.thumbnail,
        status: p.status,
        price: p.variants?.[0]?.prices?.[0]?.amount || 0,
        badge: p.metadata?.badge || "",
      }))
      setProducts(formatted)
    } catch (e) {
      message.error("Failed to load products from server")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleOpenModal = (prod?: Product) => {
    if (prod) {
      setEditingProduct(prod)
      form.setFieldsValue(prod)
    } else {
      setEditingProduct(null)
      form.resetFields()
    }
    setModalOpen(true)
  }

  const handleSave = async () => {
    try {
      const values = await form.validateFields()
      const payload = {
        ...values,
        id: editingProduct ? editingProduct.id : `prod_${Date.now()}`,
        handle: values.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      }

      const res = await fetch("http://localhost:9000/store/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        message.success(editingProduct ? "Product updated!" : "Product added successfully!")
        setModalOpen(false)
        fetchProducts()
      } else {
        message.error("Failed to save product")
      }
    } catch (e) {
      console.error(e)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:9000/store/admin/products?id=${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        message.success("Product deleted!")
        fetchProducts()
      }
    } catch {
      message.error("Failed to delete")
    }
  }

  const columns = [
    {
      title: "Image",
      dataIndex: "thumbnail",
      key: "thumbnail",
      width: 80,
      render: (src: string) => (
        <Image src={src} width={50} height={50} style={{ objectFit: "cover", borderRadius: 6 }} fallback="/images/fallback-no-image.png" />
      ),
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (t: string, r: Product) => (
        <div>
          <span style={{ fontWeight: 600 }}>{t}</span>
          {r.badge && <Tag color="gold" style={{ marginLeft: 8 }}>{r.badge}</Tag>}
        </div>
      ),
    },
    {
      title: "Price (INR)",
      dataIndex: "price",
      key: "price",
      render: (p: number) => `₹${p.toLocaleString("en-IN")}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (s?: string) => <Tag color={s === "published" ? "green" : "default"}>{(s || "DRAFT").toUpperCase()}</Tag>,
    },
    {
      title: "Actions",
      key: "actions",
      width: 140,
      render: (_: any, r: Product) => (
        <Space>
          <Button icon={<EditOutlined />} size="small" onClick={() => handleOpenModal(r)} />
          <Button icon={<DeleteOutlined />} size="small" danger onClick={() => handleDelete(r.id)} />
        </Space>
      ),
    },
  ]

  return (
    <div style={{ padding: 24 }}>
      <Card
        title={
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ShoppingOutlined style={{ fontSize: 20, color: "#4db6ac" }} />
            <span>Store Products</span>
          </div>
        }
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()} style={{ background: "#4db6ac" }}>
            Add Product
          </Button>
        }
      >
        <Table dataSource={products} columns={columns} rowKey="id" loading={loading} />
      </Card>

      <Modal
        title={editingProduct ? "Edit Product" : "Add New Product"}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => setModalOpen(false)}
        okText="Save Product"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Product Name" rules={[{ required: true, message: "Please enter title" }]}>
            <Input placeholder="e.g. Diamond Solitaire Ring" />
          </Form.Item>
          <Form.Item name="price" label="Price (₹ INR)" rules={[{ required: true, message: "Please enter price" }]}>
            <InputNumber style={{ width: "100%" }} placeholder="e.g. 14999" min={1} />
          </Form.Item>
          <Form.Item name="thumbnail" label="Image URL" rules={[{ required: true, message: "Please enter image URL" }]}>
            <Input placeholder="https://images.unsplash.com/..." />
          </Form.Item>
          <Form.Item name="badge" label="Badge / Tag (Optional)">
            <Select placeholder="Select Badge" allowClear>
              <Select.Option value="BESTSELLER">BESTSELLER</Select.Option>
              <Select.Option value="NEW">NEW</Select.Option>
              <Select.Option value="TRENDING">TRENDING</Select.Option>
              <Select.Option value="LIMITED">LIMITED</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="description" label="Description">
            <Input.TextArea rows={3} placeholder="Crafted with 925 sterling silver..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

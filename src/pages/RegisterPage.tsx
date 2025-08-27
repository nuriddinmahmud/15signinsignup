import { Card, Form, Input, Button, message } from "antd";
import { useRegister } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const nav = useNavigate();
  const { mutateAsync, isPending } = useRegister();

  async function onFinish(values: any) {
    try {
      await mutateAsync(values);
      message.success(
        "Registered! Check your email for the verification code."
      );
      nav("/verify", { state: { email: values.email } });
    } catch (e: any) {
      message.error(e?.response?.data?.message || "Registration failed");
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card title="Create Account" className="shadow">
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="fullname"
            label="Full name"
            rules={[{ required: true }]}
          >
            <Input placeholder="Your full name" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, min: 6 }]}
          >
            <Input.Password placeholder="••••••••" />
          </Form.Item>
          <Form.Item name="phone" label="Phone (optional)">
            <Input placeholder="+998..." />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={isPending} block>
            Register
          </Button>
        </Form>
      </Card>
    </div>
  );
}

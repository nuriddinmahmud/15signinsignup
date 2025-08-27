import { Card, Form, Input, Button, message } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { useVerify } from "../hooks/useAuth";

export default function VerifyPage() {
  const nav = useNavigate();
  const { state } = useLocation() as { state?: { email?: string } };
  const { mutateAsync, isPending } = useVerify();

  async function onFinish(values: any) {
    try {
      await mutateAsync(values);
      message.success("Email verified! You can log in now.");
      nav("/login", { replace: true });
    } catch (e: any) {
      message.error(e?.response?.data?.message || "Verification failed");
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card title="Verify Email (OTP)" className="shadow">
        <Form
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ email: state?.email }}
        >
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>
          <Form.Item
            name="code"
            label="Verification code"
            rules={[{ required: true }]}
          >
            <Input placeholder="Enter the code" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={isPending} block>
            Verify
          </Button>
        </Form>
      </Card>
    </div>
  );
}

import { Card, Form, Input, Button, message } from "antd";
import { useLogin } from "../hooks/useAuth";
import { useAppDispatch } from "../store";
import { setToken } from "../features/auth/authSlice";
import { useLocation, useNavigate } from "react-router-dom";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const nav = useNavigate();
  const location = useLocation() as any;
  const from = location.state?.from?.pathname || "/profile";
  const { mutateAsync, isPending } = useLogin();

  async function onFinish(values: any) {
    try {
      const res = await mutateAsync(values);
      dispatch(setToken(res.token));
      message.success("Logged in");
      nav(from, { replace: true });
    } catch (e: any) {
      message.error(e?.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card title="Login" className="shadow">
        <Form layout="vertical" onFinish={onFinish}>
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
            rules={[{ required: true }]}
          >
            <Input.Password placeholder="••••••••" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={isPending} block>
            Login
          </Button>
        </Form>
      </Card>
    </div>
  );
}

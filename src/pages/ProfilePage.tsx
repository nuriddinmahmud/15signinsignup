import { Card, Descriptions, Spin, Alert } from "antd";
import { useMe } from "../hooks/useAuth";

export default function ProfilePage() {
  const { data, isLoading, isError, error } = useMe(true);

  if (isLoading)
    return (
      <div className="grid place-items-center h-60">
        <Spin />
      </div>
    );
  if (isError)
    return (
      <Alert
        type="error"
        message={
          (error as any)?.response?.data?.message || "Failed to load profile"
        }
      />
    );

  const user = data;

  return (
    <div className="max-w-2xl mx-auto">
      <Card title="My Profile" className="shadow">
        <Descriptions bordered column={1} size="middle">
          {Object.entries(user).map(([k, v]) => (
            <Descriptions.Item key={k} label={k}>
              {typeof v === "object" ? JSON.stringify(v) : String(v)}
            </Descriptions.Item>
          ))}
        </Descriptions>
      </Card>
    </div>
  );
}

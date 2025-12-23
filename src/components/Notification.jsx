// src/components/Notification.jsx

export default function Notification({ notification }) {
  if (!notification) return null;

  return (
    <div
      className={`mb-4 p-3 rounded-lg ${
        notification.type === "success"
          ? "bg-green-500/20 border border-green-500"
          : "bg-red-500/20 border border-red-500"
      }`}
    >
      {notification.message}
    </div>
  );
}

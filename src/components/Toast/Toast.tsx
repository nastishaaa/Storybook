import { useEffect, useState } from "react";

type ToastProps = {
  message: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
};

export default function Toast({ message, duration = 3000 }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!visible) return null; 

  const icons = {
    success: "🟢",
    error: "🔴",
    warning: "🟡",
    info: "🔵"
  };

    return (
        <div
            style={{
                position: "fixed",
                bottom: "16px",
                color: 'white',
                right: "16px",
                padding: "12px 16px",
                borderRadius: "6px",
                background: "rgba(95, 76, 76, 0.1)",
                boxShadow: "0 4px 10px rgba(198, 188, 188, 0.1)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                opacity: visible ? 1 : 0,
                transition: "all 0.3s ease",
            }}
        >
            <span>{icons[message]}</span>
            <span>{message}</span>
        </div>
    );
}

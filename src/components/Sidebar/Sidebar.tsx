import { useState } from "react";

type MenuItem = {
  label: string;
  subItems?: MenuItem[];
};

type SidebarProps = {
  items: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({ items, isOpen, onClose }: SidebarProps) {
    const [expanded, setExpanded] = useState<string | null>(null);

    const toggleExpand = (label: string) => {
        setExpanded(expanded === label ? null : label);
    };

    return (
        <>
            {/* Фон */}
            {isOpen && (
                <div
                    onClick={onClose}
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100vw",
                        height: "100vh",
                        backgroundColor: "rgba(0,0,0,0.3)",
                        zIndex: 10,
                    }}
                />
            )}

            <div
                style={{
                    position: "fixed",
                    top: 0,
                    right: 0,
                    width: "250px",
                    height: "100vh",
                    backgroundColor: "#231e1eff",
                    boxShadow: "-4px 0 10px rgba(121, 97, 97, 0.1)",
                    color: '#fff',
                    transform: isOpen ? "translateX(0)" : "translateX(100%)",
                    transition: "transform 0.3s ease",
                    zIndex: 20,
                    padding: "16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                }}
            >
                {items.map((item) => (
                    <div key={item.label}>
                        <div
                            onClick={() => item.subItems && toggleExpand(item.label)}
                            style={{
                                cursor: item.subItems ? "pointer" : "default",
                                fontWeight: "bold",
                                padding: "8px 4px",
                                backgroundColor: expanded === item.label ? "#292020ff" : "transparent",
                            }}
                        >
                            {item.label}
                        </div>
                        {item.subItems && expanded === item.label && (
                            <div style={{ paddingLeft: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                                {item.subItems.map((sub) => (
                                    <div key={sub.label} style={{ padding: "4px 0" }}>
                                        {sub.label}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
}

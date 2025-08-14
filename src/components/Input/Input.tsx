import { useState } from "react";

type InputProps = {
    type: "text" | "password" | "number";
    clearable?: boolean;
};

export default function Input({ type, clearable = false }: InputProps) {
    const [value, setValue] = useState<string>('');
    const [showPassword, setShowPassword] = useState(false);

    const handleClear = () => setValue('');
    const togglePassword = () => setShowPassword((prev) => !prev);

    const inputType = type === "password" && showPassword ? "text" : type;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '300px' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '4px', textTransform: 'capitalize' }}>
                {type}
            </label>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <input
                    type={inputType}
                    value={value}
                    onChange={(e) => setValue(e.currentTarget.value)}
                    style={{
                        flex: 1,
                        padding: '8px 12px',
                        fontSize: '14px',
                        border: '1px solid #ccc',
                        borderRadius: '4px'
                    }}
                />

                {type === "password" && (
                    <button
                        type="button"
                        onClick={togglePassword}
                        style={{
                            padding: '8px',
                            minWidth: '40px',
                            height: '36px',
                        }}
                    >
                        {showPassword ? "🙈" : "👁"}
                    </button>
                )}

                {clearable && value && (
                    <button
                        type="button"
                        onClick={handleClear}
                        style={{
                            padding: '8px',
                            minWidth: '40px',
                            height: '36px',
                            cursor: 'pointer'
                        }}
                    >
                        X
                    </button>
                )}
            </div>
        </div>
    );
}

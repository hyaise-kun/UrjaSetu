const APPLIANCES = [
    { id: "fan", label: "Fan" },
    { id: "light", label: "Light" },
    { id: "ac", label: "AC" },
    { id: "fridge", label: "Fridge" }
];

export default function ApplianceSetup({ appliances, setAppliances }) {
    const toggle = (id) => {
        setAppliances((prev) =>
            prev.includes(id)
                ? prev.filter((a) => a !== id)
                : [...prev, id]
        );
    };

    return (
        <div>
            <h2 className="text-lg font-medium mb-4">
                Select appliances you use
            </h2>

            <div className="grid grid-cols-2 gap-4">
                {APPLIANCES.map((a) => (
                    <button
                        key={a.id}
                        onClick={() => toggle(a.id)}
                        className={`p-4 border rounded-lg ${appliances.includes(a.id)
                                ? "bg-green-100 border-green-500"
                                : "bg-white"
                            }`}
                    >
                        {a.label}
                    </button>
                ))}
            </div>
        </div>
    );
}

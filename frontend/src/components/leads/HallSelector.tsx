import type { Hall } from "../../types";
import { Button, SectionLabel } from "../ui";
import { currency, csvToArray } from "../../utils";

interface HallSelectorProps {
  halls: Hall[];
  selectedHallId: string | null;
  onSelect: (hallId: string) => void;
}

export default function HallSelector({
  halls,
  selectedHallId,
  onSelect,
}: HallSelectorProps) {
  return (
    <div>
      <SectionLabel>Available Halls</SectionLabel>

      <div
        style={{
          borderRadius: "var(--radius-lg)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          overflow: "hidden",
          background: "rgba(0,0,0,0.25)"
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, fontFamily: "var(--font-primary)" }}>
          <thead>
            <tr style={{ background: "rgba(255, 255, 255, 0.08)" }}>
              {["Property", "Location", "Capacity", "Types", "₹/Plate", ""].map((h) => (
                <th key={h} style={{ padding: "12px 14px", textAlign: "left", fontWeight: 700, color: "rgba(255,255,255,0.6)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {halls.map((hall) => {
              const active = selectedHallId === hall.id;
              const types = csvToArray(hall.event_types);
              return (
                <tr key={hall.id} style={{ borderTop: "1px solid rgba(255, 255, 255, 0.05)", background: active ? "rgba(20, 184, 166, 0.15)" : "transparent" }}>
                  <td style={{ padding: "14px", fontWeight: 700, color: "#fff" }}>{hall.name}</td>
                  <td style={{ padding: "14px", color: "rgba(255,255,255,0.7)" }}>{hall.location}</td>
                  <td style={{ padding: "14px", color: "rgba(255,255,255,0.7)" }}>{hall.capacity}</td>
                  <td style={{ padding: "14px" }}>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {types.map((t) => (
                        <span key={t} style={{ fontSize: 9, background: "rgba(255, 255, 255, 0.12)", padding: "3px 8px", borderRadius: 4, color: "#fff", fontWeight: 600, textTransform: "uppercase" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: "14px", fontWeight: 800, color: "#fff", fontSize: 14 }}>{currency(hall.cost_per_plate)}</td>
                  <td style={{ padding: "14px", textAlign: "right" }}>
                    <Button variant={active ? "primary" : "secondary"} onClick={() => onSelect(hall.id)} style={{ padding: "6px 16px", fontSize: 11, fontWeight: 700, borderRadius: 6 }}>
                      {active ? "✓ Selected" : "Select"}
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedHallId && (
        <div style={{ marginTop: 8, fontSize: 11.5, color: "var(--success)", fontWeight: 600, fontFamily: "var(--font-primary)" }}>
          ✓ Selecting a hall auto-advances this lead to Food Tasting
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import { ref, push, onValue, remove } from "firebase/database";
import { db } from "./firebase";

type NoteItem = { id: string; text: string };

export default function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState<NoteItem[]>([]);

  useEffect(() => {
    const notesRef = ref(db, "notes");
    const unsubscribe = onValue(notesRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) return setItems([]);
      setItems(
        Object.entries(data).map(([id, value]) => ({
          id,
          text: String((value as { text?: string })?.text ?? ""),
        }))
      );
    });
    return () => unsubscribe();
  }, []);

  const handleAdd = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    await push(ref(db, "notes"), { text: trimmed, createdAt: Date.now() });
    setText("");
  };

  const handleDelete = async (id: string) => {
    await remove(ref(db, `notes/${id}`));
  };

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 22, marginBottom: 16 }}>KONYOK - Realtime Database</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="พิมพ์ข้อมูล..." style={{ flex: 1, padding: "8px 12px" }} />
        <button onClick={handleAdd}>บันทึก</button>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.text} <button onClick={() => handleDelete(item.id)}>ลบ</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

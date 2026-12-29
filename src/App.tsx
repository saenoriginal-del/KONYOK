import { useEffect, useState, type CSSProperties } from "react";
import { ref, push, onValue, update, remove } from "firebase/database";
import { db } from "./firebase";
import {
  Truck,
  Clock,
  CheckCircle2,
  User,
  Volume2,
  VolumeX,
  MapPin,
  X,
} from "lucide-react";

type JobStatus = 0 | 1 | 2 | 3 | 4;

type Job = {
  id: string;
  title: string;
  location: string;
  price: string;
  note: string;
  status: JobStatus;
  createdAt: number;
};

const STEPS = [
  "รับงานแล้ว",
  "กำลังเดินทางไปยังจุดรับงาน",
  "ถึงหน้างานแล้ว",
  "กำลังโหลดสินค้า",
  "เสร็จสิ้นงาน",
];

export default function App() {
  const [role, setRole] = useState<"employer" | "worker">("employer");
  const [tab, setTab] = useState<"call" | "active" | "history" | "profile">("active");
  const [muted, setMuted] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [jobs, setJobs] = useState<Job[]>([]);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const jobsRef = ref(db, "jobs");
    const unsub = onValue(jobsRef, (snap) => {
      const data = snap.val();
      if (!data) {
        setJobs([]);
        return;
      }
      const list: Job[] = Object.entries(data).map(([id, val]: [string, any]) => ({
        id,
        title: val.title || "งานยกของทั่วไป",
        location: val.location || "ไม่ระบุสถานที่",
        price: val.price || "0",
        note: val.note || "",
        status: typeof val.status === "number" ? val.status : 0,
        createdAt: val.createdAt || Date.now(),
      }));
      list.sort((a, b) => b.createdAt - a.createdAt);
      setJobs(list);
    });
    return () => unsub();
  }, []);

  const createJob = async () => {
    if (!title.trim() || !location.trim()) return;
    await push(ref(db, "jobs"), {
      title: title.trim(),
      location: location.trim(),
      price: price.trim() || "500",
      note: note.trim(),
      status: 0,
      createdAt: Date.now(),
    });
    setTitle("");
    setLocation("");
    setPrice("");
    setNote("");
    setTab("active");
    setShowBanner(true);
  };

  const updateStatus = async (id: string, status: JobStatus) => {
    await update(ref(db, `jobs/${id}`), { status });
  };

  const deleteJob = async (id: string) => {
    await remove(ref(db, `jobs/${id}`));
  };

  const activeJobs = jobs.filter((j) => j.status < 4);
  const doneJobs = jobs.filter((j) => j.status === 4);
  const currentJob = activeJobs[0] || null;

  return (
    <div style={styles.app}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #070b14; color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.25); opacity: 0.4; }
        }
      `}</style>

      <header style={styles.header}>
        <div style={styles.brand}>
          <span style={{ fontWeight: 800, fontSize: 18, color: "#fff" }}>KONYOK</span>
          <span style={{ fontSize: 12, color: "#34d399", marginLeft: 6 }}>คนยก ออนไลน์</span>
        </div>

        <div style={styles.headerRight}>
          <div style={styles.roleSwitch}>
            <button
              onClick={() => setRole("employer")}
              style={{
                ...styles.roleBtn,
                background: role === "employer" ? "#1d4ed8" : "transparent",
                color: role === "employer" ? "#fff" : "#94a3b8",
              }}
            >
              นายจ้าง
            </button>
            <button
              onClick={() => setRole("worker")}
              style={{
                ...styles.roleBtn,
                background: role === "worker" ? "#059669" : "transparent",
                color: role === "worker" ? "#fff" : "#94a3b8",
              }}
            >
              คนยก
            </button>
          </div>

          <button style={styles.iconCircle} onClick={() => setTab("profile")}>
            <User size={18} color="#e2e8f0" />
          </button>
          <button
            style={{ ...styles.iconCircle, borderColor: muted ? "#475569" : "#10b981" }}
            onClick={() => setMuted(!muted)}
          >
            {muted ? <VolumeX size={18} color="#94a3b8" /> : <Volume2 size={18} color="#34d399" />}
          </button>
        </div>
      </header>

      {showBanner && (
        <div style={styles.banner}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 13, color: "#a7f3d0" }}>พร้อมใช้งาน!</div>
            <div style={{ fontSize: 12, color: "#d1fae5" }}>
              {role === "employer"
                ? "เปิดรับทีมคนยกแล้ว (กดเมนูเรียกคนยกเพื่อสร้างงาน)"
                : "โหมดคนยกพร้อมรับงานแล้ว"}
            </div>
          </div>
          <button onClick={() => setShowBanner(false)} style={styles.closeBtn}>
            <X size={16} color="#a7f3d0" />
          </button>
        </div>
      )}

      <main style={styles.main}>
        {tab === "active" && (
          <>
            <div style={styles.mapBox}>
              <div style={styles.mapGrid} />
              <div style={styles.onlinePill}>
                <span style={styles.greenDot} />
                คนยก ออนไลน์ ทั่วประเทศ
              </div>

              <svg viewBox="0 0 360 180" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                <path
                  d="M 105 115 Q 190 70 270 95"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
              </svg>

              <div style={{ position: "absolute", left: "16%", top: "46%" }}>
                <div style={styles.pinLabel}>จุดรับงานของคุณ</div>
                <div style={styles.myPin}>
                  <div style={styles.myPinInner} />
                </div>
              </div>

              <div style={{ ...styles.workerPin, left: "58%", top: "36%" }} />
              <div style={{ ...styles.workerPin, left: "74%", top: "50%" }} />
              <div style={{ ...styles.workerPin, left: "82%", top: "74%" }} />
            </div>

            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h2 style={styles.cardTitle}>สถานะการทำงาน</h2>
                <span style={styles.statusBadge}>
                  {currentJob ? STEPS[currentJob.status] : "กำลังรอทีมรับงาน"}
                </span>
              </div>

              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
                {STEPS.map((label, idx) => {
                  const done = currentJob ? currentJob.status >= idx : false;
                  return (
                    <div
                      key={label}
                      onClick={() =>
                        role === "worker" && currentJob && updateStatus(currentJob.id, idx as JobStatus)
                      }
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        cursor: role === "worker" && currentJob ? "pointer" : "default",
                      }}
                    >
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: "50%",
                          border: done ? "5px solid #10b981" : "2px solid #475569",
                          background: done ? "#064e3b" : "transparent",
                        }}
                      />
                      <span
                        style={{
                          fontSize: 14,
                          color: done ? "#f8fafc" : "#64748b",
                          fontWeight: done ? 600 : 400,
                        }}
                      >
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {role === "worker" && currentJob && currentJob.status < 4 && (
                <button
                  style={styles.primaryBtn}
                  onClick={() => updateStatus(currentJob.id, (currentJob.status + 1) as JobStatus)}
                >
                  อัปเดตเป็น: {STEPS[currentJob.status + 1]}
                </button>
              )}
            </div>

            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h2 style={styles.cardTitle}>สรุปรายละเอียดงาน</h2>
                <span style={{ fontSize: 12, color: "#60a5fa" }}>
                  {currentJob ? "เชื่อมต่อแล้ว" : "ยังไม่มีงาน"}
                </span>
              </div>

              {currentJob ? (
                <div style={{ marginTop: 12, fontSize: 14, color: "#cbd5e1", lineHeight: 1.7 }}>
                  <div><strong style={{ color: "#fff" }}>งาน:</strong> {currentJob.title}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <MapPin size={14} color="#60a5fa" /> {currentJob.location}
                  </div>
                  <div><strong style={{ color: "#34d399" }}>ค่าจ้าง:</strong> ฿{currentJob.price}</div>
                  {currentJob.note && <div>หมายเหตุ: {currentJob.note}</div>}
                </div>
              ) : (
                <p style={{ marginTop: 10, fontSize: 13, color: "#64748b" }}>
                  ยังไม่มีงานที่กำลังดำเนินการ กดเมนู “เรียกคนยก” เพื่อโพสต์งานใหม่ได้เลย
                </p>
              )}
            </div>
          </>
        )}

        {tab === "call" && (
          <div style={styles.card}>
            <h2 style={{ ...styles.cardTitle, marginBottom: 14 }}>เรียกคนยก / สร้างงานใหม่</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                style={styles.input}
                placeholder="รายละเอียดงาน เช่น ยกตู้เย็น 2 คน"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <input
                style={styles.input}
                placeholder="สถานที่รับงาน เช่น รังสิต คลอง 1"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <input
                style={styles.input}
                placeholder="ค่าจ้าง (บาท) เช่น 800"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
              <input
                style={styles.input}
                placeholder="หมายเหตุเพิ่มเติม (ถ้ามี)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <button style={styles.primaryBtn} onClick={createJob}>
                ยืนยันเรียกคนยก
              </button>
            </div>
          </div>
        )}

        {tab === "history" && (
          <div style={styles.card}>
            <h2 style={{ ...styles.cardTitle, marginBottom: 12 }}>ประวัติงานทั้งหมด ({jobs.length})</h2>
            {jobs.length === 0 ? (
              <p style={{ fontSize: 13, color: "#64748b" }}>ยังไม่มีประวัติงาน</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {jobs.map((job) => (
                  <div key={job.id} style={styles.historyItem}>
                    <div>
                      <div style={{ fontWeight: 600, color: "#fff" }}>{job.title}</div>
                      <div style={{ fontSize: 12, color: "#94a3b8" }}>{job.location}</div>
                      <div style={{ fontSize: 12, color: "#34d399" }}>฿{job.price} • {STEPS[job.status]}</div>
                    </div>
                    <button onClick={() => deleteJob(job.id)} style={styles.delBtn}>ลบ</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "profile" && (
          <div style={styles.card}>
            <h2 style={{ ...styles.cardTitle, marginBottom: 10 }}>โปรไฟล์ผู้ใช้งาน</h2>
            <p style={{ fontSize: 14, color: "#cbd5e1" }}>
              โหมดปัจจุบัน:{" "}
              <strong style={{ color: role === "employer" ? "#60a5fa" : "#34d399" }}>
                {role === "employer" ? "นายจ้าง" : "คนยก"}
              </strong>
            </p>
            <p style={{ fontSize: 13, color: "#94a3b8", marginTop: 8 }}>งานที่กำลังดำเนินการ: {activeJobs.length} งาน</p>
            <p style={{ fontSize: 13, color: "#94a3b8" }}>งานที่เสร็จสิ้นแล้ว: {doneJobs.length} งาน</p>
          </div>
        )}
      </main>

      <nav style={styles.nav}>
        <button style={styles.navBtn} onClick={() => setTab("call")}>
          <Truck size={20} color={tab === "call" ? "#fbbf24" : "#94a3b8"} />
          <span style={{ color: tab === "call" ? "#fbbf24" : "#94a3b8", fontSize: 11 }}>เรียกคนยก</span>
        </button>
        <button style={styles.navBtn} onClick={() => setTab("active")}>
          <Clock size={20} color={tab === "active" ? "#fbbf24" : "#94a3b8"} />
          <span style={{ color: tab === "active" ? "#fbbf24" : "#94a3b8", fontSize: 11 }}>งานที่ทำ</span>
        </button>
        <button style={styles.navBtn} onClick={() => setTab("history")}>
          <CheckCircle2 size={20} color={tab === "history" ? "#fbbf24" : "#94a3b8"} />
          <span style={{ color: tab === "history" ? "#fbbf24" : "#94a3b8", fontSize: 11 }}>ประวัติงาน</span>
        </button>
        <button style={styles.navBtn} onClick={() => setTab("profile")}>
          <User size={20} color={tab === "profile" ? "#fbbf24" : "#94a3b8"} />
          <span style={{ color: tab === "profile" ? "#fbbf24" : "#94a3b8", fontSize: 11 }}>โปรไฟล์</span>
        </button>
      </nav>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  app: { minHeight: "100vh", background: "#070b14", color: "#f1f5f9", paddingBottom: 80, maxWidth: 480, margin: "0 auto", position: "relative" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", background: "#0b1120", borderBottom: "1px solid #1e293b", position: "sticky", top: 0, zIndex: 20 },
  brand: { display: "flex", alignItems: "baseline" },
  headerRight: { display: "flex", alignItems: "center", gap: 8 },
  roleSwitch: { display: "flex", background: "#1e293b", borderRadius: 999, padding: 3 },
  roleBtn: { border: "none", borderRadius: 999, padding: "5px 10px", fontSize: 12, fontWeight: 600, cursor: "pointer" },
  iconCircle: { width: 34, height: 34, borderRadius: "50%", background: "#0f172a", border: "1px solid #334155", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
  banner: { margin: "10px 14px 0", padding: "10px 14px", borderRadius: 12, background: "linear-gradient(90deg, #064e3b, #022c22)", border: "1px solid #059669", display: "flex", alignItems: "center", justifyContent: "space-between" },
  closeBtn: { background: "transparent", border: "none", cursor: "pointer", padding: 4 },
  main: { padding: 14, display: "flex", flexDirection: "column", gap: 14 },
  mapBox: { position: "relative", height: 200, borderRadius: 16, background: "radial-gradient(circle at 30% 40%, #111c33, #060913)", border: "1px solid #1e293b", overflow: "hidden" },
  mapGrid: { position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)", backgroundSize: "36px 36px" },
  onlinePill: { position: "absolute", top: 12, right: 12, background: "rgba(15,23,42,0.85)", border: "1px solid #059669", borderRadius: 999, padding: "5px 12px", fontSize: 12, color: "#d1fae5", display: "flex", alignItems: "center", gap: 6 },
  greenDot: { width: 8, height: 8, borderRadius: "50%", background: "#10b981", display: "inline-block", animation: "pulse 1.6s infinite" },
  pinLabel: { background: "#0f172a", border: "1px solid #334155", color: "#f8fafc", fontSize: 11, padding: "4px 10px", borderRadius: 999, marginBottom: 6, whiteSpace: "nowrap" },
  myPin: { width: 24, height: 24, borderRadius: "50%", background: "rgba(59,130,246,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" },
  myPinInner: { width: 12, height: 12, borderRadius: "50%", background: "#2563eb", border: "2px solid #fff" },
  workerPin: { position: "absolute", width: 14, height: 14, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 12px 4px rgba(16,185,129,0.55)", border: "2px solid #a7f3d0" },
  card: { background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 16 },
  cardHeader: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  cardTitle: { fontSize: 16, fontWeight: 700, color: "#f8fafc" },
  statusBadge: { background: "#1e293b", color: "#60a5fa", fontSize: 12, padding: "4px 10px", borderRadius: 999, border: "1px solid #334155" },
  input: { width: "100%", padding: "11px 12px", borderRadius: 10, border: "1px solid #334155", background: "#020617", color: "#fff", fontSize: 14 },
  primaryBtn: { marginTop: 14, width: "100%", padding: "12px", borderRadius: 12, border: "none", background: "linear-gradient(90deg, #2563eb, #10b981)", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" },
  historyItem: { display: "flex", alignItems: "center", justifyContent: "space-between", background: "#020617", border: "1px solid #1e293b", borderRadius: 12, padding: 12 },
  delBtn: { background: "#7f1d1d", color: "#fecaca", border: "none", borderRadius: 8, padding: "6px 10px", fontSize: 12, cursor: "pointer" },
  nav: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: "#0b1120", borderTop: "1px solid #1e293b", display: "flex", justifyContent: "space-around", padding: "10px 0", zIndex: 30 },
  navBtn: { background: "transparent", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer" },
};

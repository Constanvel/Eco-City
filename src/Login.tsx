import { Seed, Park } from "./Art";
import { useState } from "react";
import { login, useDemo } from "./state";
export default function Login() {
  const profiles = useDemo((s) => s.profiles);
  const [register, set] = useState(false),
    [name, alias] = useState(""),
    [user, pick] = useState("Ayu");
  const duplicate = Object.keys(profiles).some(
    (k) => k.toLowerCase() === name.trim().toLowerCase(),
  );
  return (
    <div className="login">
      <div>
        <Park />
        <Seed happy={register} />
      </div>
      <form
        className="panel stack narrow"
        onSubmit={(e) => {
          e.preventDefault();
          login(register ? name.trim() : user);
        }}
      >
        <h2>{register ? "Buat profil simulasi" : "Gunakan profil demo"}</h2>
        <p>
          Sesi simulasi di perangkat ini. Gunakan nama fiktif. Data aktivitas
          tersimpan di browser.
        </p>
        {register ? (
          <label>
            Nama samaran
            <input
              required
              maxLength={24}
              value={name}
              onChange={(e) => alias(e.target.value)}
            />
            {duplicate && "Nama sudah terdaftar."}
          </label>
        ) : (
          <label>
            Profil
            <select value={user} onChange={(e) => pick(e.target.value)}>
              {Object.keys(profiles).map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        )}
        <button
          className="primary"
          disabled={register && (!name.trim() || duplicate)}
        >
          {register ? "Daftar & masuk" : "Masuk demo"}
        </button>
        <button type="button" onClick={() => set(!register)}>
          {register ? "Pilih profil" : "Daftar profil demo"}
        </button>
      </form>
    </div>
  );
}

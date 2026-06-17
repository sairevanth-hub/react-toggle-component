import { useState } from "react";
import ToggleSwitch from "./components/ToggleSwitch";

function App() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  return (
    <main className="page-shell">
      <section className="demo-card">
        <p className="eyebrow">Reusable React Component</p>
        <h1>Notification Preferences</h1>
        <p className="intro">
          Use the switch below to enable or disable application notifications.
        </p>

        <ToggleSwitch
          label="Email notifications"
          checked={notificationsEnabled}
          onChange={setNotificationsEnabled}
        />

        <div
          className={`status-message ${
            notificationsEnabled ? "status-enabled" : "status-disabled"
          }`}
          aria-live="polite"
        >
          Notifications are{" "}
          <strong>{notificationsEnabled ? "enabled" : "disabled"}</strong>.
        </div>
      </section>
    </main>
  );
}

export default App;

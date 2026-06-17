function ToggleSwitch({ label, checked, onChange }) {
  const handleToggle = () => {
    onChange(!checked);
  };

  return (
    <div className="toggle-row">
      <span className="toggle-label">{label}</span>

      <button
        type="button"
        className={`toggle ${checked ? "toggle-on" : ""}`}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={handleToggle}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );
}

export default ToggleSwitch;

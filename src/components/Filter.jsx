export default function Filter({ value, onChange }) {
    return (
        <input
            type="text"
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder="Find by name"
        />
    );
}

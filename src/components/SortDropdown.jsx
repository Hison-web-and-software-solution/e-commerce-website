export default function SortDropdown({ value, onChange }) {
  return (
    <label className="select-label">
      <span>Sort</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option>Featured</option>
        <option>Newest</option>
        <option>Price: Low to High</option>
        <option>Price: High to Low</option>
        <option>Highest Rated</option>
        <option>Most Popular</option>
      </select>
    </label>
  );
}

function SubjectFilter({ subject, onChange }) {
  return (
    <div className="filter">
      <label htmlFor="filter">Show: </label>
      <select id="filter" value={subject} onChange={(e) => onChange(e.target.value)}>
        <option>All</option>
        <option>React</option>
        <option>JavaScript</option>
        <option>DBMS</option>
        <option>Other</option>
      </select>
    </div>
  );
}

export default SubjectFilter;

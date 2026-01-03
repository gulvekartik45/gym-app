const SearchFilters = ({
  search,
  setSearch,
  bodyPart,
  setBodyPart,
  equipment,
  setEquipment,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search exercises..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 px-4 py-3 rounded-lg text-black"
      />

      {/* BODY PART */}
      <select
        value={bodyPart}
        onChange={(e) => setBodyPart(e.target.value)}
        className="px-4 py-3 rounded-lg text-black"
      >
        <option value="">Body Part</option>
        <option value="waist">Waist</option>
        <option value="chest">Chest</option>
        <option value="back">Back</option>
        <option value="legs">Legs</option>
        <option value="upper arms">Arms</option>
        <option value="shoulders">Shoulders</option>
      </select>

      {/* EQUIPMENT */}
      <select
        value={equipment}
        onChange={(e) => setEquipment(e.target.value)}
        className="px-4 py-3 rounded-lg text-black"
      >
        <option value="">Equipment</option>
        <option value="body weight">Body Weight</option>
        <option value="dumbbell">Dumbbell</option>
        <option value="barbell">Barbell</option>
        <option value="machine">Machine</option>
        <option value="cable">Cable</option>
        <option value="assisted">Assisted</option>
      </select>
    </div>
  );
};

export default SearchFilters;

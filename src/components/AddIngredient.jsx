export const AddIngredient = ({ ingredient, index, onUpdate }) => {
   return (
    <div className="ingredient-row">
      <input
        type="text"
        placeholder="שם הרכיב"
        value={ingredient.name}
        onChange={(e) => onUpdate(index, { name: e.target.value, amount: ingredient.amount })}
      />
      <input
        type="number"
        placeholder="כמות"
        min="0"
        step="any"
        value={ingredient.amount}
        onChange={(e) => onUpdate(index, { name: ingredient.name, amount: e.target.value })}
      />
    </div>
  )
}

export default AddIngredient



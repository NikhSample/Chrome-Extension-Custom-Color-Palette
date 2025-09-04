import React, { useState } from 'react';
import AddIcon from './assets/AddIcon.png';
import MoreIcon from './assets/moreIcon.png';
import MinusIcon from './assets/MinusIcon.png';
import './index.css'; // Importing CSS file

function ColorPicker() {
  const [colors, setColors] = useState(["#FFFFFF", "#FFFFFF", "#FFFFFF"]);
  const [patternName, setPatternName] = useState(""); // Initially empty input box
  const [savedPatterns, setSavedPatterns] = useState([]); // List of saved patterns
  const [showMoreOptions, setShowMoreOptions] = useState(false); // Toggle for "More" icon dropdown

  const addInputBox = () => {
    if (colors.length < 7) {
      setColors([...colors, "#FFFFFF"]);
    }
  };

  const removeInputBox = () => {
    if (colors.length > 3) {
      setColors(colors.slice(0, -1));
    }
  };

  const handleColorChange = (index, value) => {
    const newColors = [...colors];
    newColors[index] = value;
    setColors(newColors);
  };

  const savePattern = () => {
    const finalPatternName = patternName || "Pallate1";
    const newPattern = { name: finalPatternName, colors: [...colors] };
    setSavedPatterns([...savedPatterns, newPattern]);
    alert(`Pattern "${finalPatternName}" saved!`);
    setPatternName(""); // Clear input box after save
  };

  return (
    <div className="color-picker">
      <h1>Color Picker</h1>
      <div className="color-picker-container">
        {colors.map((color, index) => (
          <input
            key={index}
            className="input-box"
            type="color"
            value={color}
            onChange={(event) => handleColorChange(index, event.target.value)}
          />
        ))}
        <img
          className={`icon add ${colors.length >= 7 ? "disabled" : ""}`}
          src={AddIcon}
          alt="Add Icon"
          onClick={addInputBox}
          title="Add one more color"
        />
        <img
          className={`icon minus ${colors.length <= 3 ? "disabled" : ""}`}
          src={MinusIcon}
          alt="Minus Icon"
          onClick={removeInputBox}
          title="Delete the last color"
        />
      </div>
      <input
        type="text"
        className="save-name"
        value={patternName}
        onChange={(e) => setPatternName(e.target.value)}
        placeholder="pallete name"
      />
      <button className="save-btn" onClick={savePattern}>
        Save
      </button>
      <div className="more-container">
        <img
          className="icon more"
          src={MoreIcon}
          alt="More"
          onClick={() => setShowMoreOptions(!showMoreOptions)}
          title="Edit, Delete Pattern"
        />
        {showMoreOptions && (
          <ul className="more-options">
            <li>Edit Pattern</li>
            <li>Delete Pattern</li>
          </ul>
        )}
      </div>
    </div>
  );
}

export default ColorPicker;

import React, { useState } from "react";
import type { Painting } from "../type";


type Props = {
  paintings: Painting[];
};

const PaintingList: React.FC<Props> = ({ paintings }) => {
  const [selectedPainting, setSelectedPainting] = useState(paintings[0]);

  return (
    <div className="gallery">

      <div className="selected-painting">

        <div className="main-image">
          <img
            src={selectedPainting.image}
            alt={selectedPainting.title}
          />
        </div>

        <div className="painting-info">
          <h2>{selectedPainting.title}</h2>

          <p>Автор: {selectedPainting.author}</p>
          <p>Рік: {selectedPainting.year}</p>
          <p>Розміри: {selectedPainting.dimensions}</p>
          <p>Місцезнаходження: {selectedPainting.location}</p>
        </div>

      </div>

      <h3>Інші картини</h3>

      <div className="paintings-row">
        {paintings.map((painting) => (
          <div
            key={painting.id}
            className="painting-item"
            onClick={() => setSelectedPainting(painting)}
          >
            <img src={painting.image} alt={painting.title} />
            <span>{painting.title}</span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default PaintingList;


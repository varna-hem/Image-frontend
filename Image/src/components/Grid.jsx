import React from "react";

function Grid({ photos }) {
  return (
    <div>
      

      <div className="grid">
        {photos.map((photo) => (
          <div key={photo._id} className="grid__item">
    
            <img
                  src={photo.url}
                   alt="uploaded_image"
                    className="grid__image"
            />
          </div>
            ))}
              </div>
                     </div>
                          );
                   }

export default Grid;

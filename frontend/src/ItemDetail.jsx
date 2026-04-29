// Import the React library from the 'react' module. This is necessary for using JSX and React component features.
import React from 'react';

// Define a functional component named 'ItemDetail'. This component expects a prop named 'item'.
function ItemDetail({ item }) {
    // The component returns JSX, which is a syntax extension for JavaScript recommended for use with React to describe the UI.
    return (
        <div>
            {/* This header displays the name of the item. The 'item' object is expected to have a 'name' property. */}
            <h2>Details for {item.name}</h2>
            {/* This paragraph displays the price of the item. The 'item' object is expected to have a 'price' property. */}
            <p>Price: ${item.price}</p>
            {/* This paragraph displays the description of the item. The 'item' object is expected to have a 'description' property. */}
            <p>Description: {item.description}</p>
        </div>
    );
}

// Export the 'ItemDetail' component as a default export.
// This allows other files to import 'ItemDetail' without using curly braces.
export default ItemDetail;
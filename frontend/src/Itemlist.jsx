// Importing React and necessary hooks from the React library
import React, { useState, useEffect } from 'react';
// Importing Axios, a library for making HTTP requests
import axios from 'axios';
// Importing a custom component that will be used to display details about a selected item
import ItemDetail from './ItemDetail';

// Defining a functional component called ItemList
function ItemList() {
    // Using the useState hook to create 'items' state to store the list of items
    // Initially, 'items' is an empty array
    const [items, setItems] = useState([]);
    // Using the useState hook to create 'selectedItem' state to store the item selected by the user
    // Initially, 'selectedItem' is null, indicating no item is selected
    const [selectedItem, setSelectedItem] = useState(null);

    // Using the useEffect hook to perform a side effect (data fetching) when the component mounts
    useEffect(() => {
        // Making a GET request to the server to fetch items
        axios.get('http://localhost:8081/items')
            .then(response => {
                // On successful fetch, update the 'items' state with the fetched data
                setItems(response.data);
            })
            .catch(error => {
                // If there is an error during fetch, log it to the console
                console.error('Error fetching items:', error);
            });
    }, []); // The empty dependency array ensures this effect runs only once after the component mounts

    // Defining a function to handle clicks on list items
    const handleItemClick = (item) => {
        // When an item is clicked, update the 'selectedItem' state with that item
        setSelectedItem(item);
    };

    // The return statement describes what this component renders to the UI
    return (
        <div>
            <h1>Items List</h1> {/* Heading for the list */}
            <ul> {/* Unordered list to display items */}
                {items.map(item => ( // Mapping over the 'items' array to render list items
                    <li key={item.id} onClick={() => handleItemClick(item)}> {/* Each list item gets a unique key and an onClick handler */}
                        {item.name} - ${item.price} {/* Displaying the item name and price */}
                    </li>
                ))}
            </ul>
            {/* Conditionally rendering the ItemDetail component if an item is selected */}
            {selectedItem && <ItemDetail item={selectedItem} />}
        </div>
    );
}

// Exporting ItemList as the default export of this module
export default ItemList;
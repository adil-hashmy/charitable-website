// import { React, useEffect, useState } from "react";
// import AdminNav from "./AdminNav";
// import Footer from "./Footer";

// const AddCategory = () => {
//     const [title, setTitle] = useState("");

//     const handleSubmit = async (event) => {
//         event.preventDefault();

//         try {
//             // Send a POST request to the backend to create a new category
//             const response = await fetch("/category", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({ title }),
//             });

//             if (response.ok) {
//                 // Category created successfully
//                 console.log("Category created!");
//                 setTitle("");
//             } else {
//                 console.log("Failed to create category");
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     return (
//         <div>
//             <AdminNav />
//             <h3>Add Category</h3>
//             <form onSubmit={handleSubmit}>
//                 <label>
//                     Title:
//                     <input
//                         type="text"
//                         value={title}
//                         onChange={(event) => setTitle(event.target.value)}
//                     />
//                 </label>
//                 <button type="submit">Add Category</button>
//             </form>
//             <Footer />
//         </div>
//     );
// };

// export default AddCategory;
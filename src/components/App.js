
import React from "react";
import './../styles/App.css';
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import HomePage from "./HomePage";
import About from "./About";
import Layout from "./Layout";


const router=createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[
            {
        index: true,
        element:<HomePage/>
      },
      {
        path:"home",
        element:<HomePage/>
      },
      {
        path:"about",
        element:<About/>
      }
    ]
  }
])

const App = () => {
  return (
    <div>
        <RouterProvider router={router}/>
    </div>
  )
}

export default App

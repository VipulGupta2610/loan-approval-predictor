import React from 'react';
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Applayout from './Layout/Applayout';
import LoanApprovalUI from './Pages/LoanApprovalUI';

const App = () => {

  const router = createBrowserRouter([{
    path: "/",
    element: <Applayout />,
    children: [
      {
        path: "/",
        element: <LoanApprovalUI />
      }
    ]
  }])

  return <RouterProvider router={router}></RouterProvider>
}

export default App;

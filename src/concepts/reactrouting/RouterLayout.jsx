import React from 'react'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import MainPage from './components/MainPage'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import PrivateRouting from './privaterouting/PrivateRouting'

const RouterLayout = () => {
    // <Navbar/>
    const routes = createBrowserRouter([
        {
            path:"/",
            element:<MainPage/>,
            children:[
                {
                    path:"/home",
                    element:<Home/>
                },
                {
                    path:"/about",
                    element:<About/>
                },
                {
                    path:"/projects",
                    element:<Projects/>
                },
                {
                    path:"/contact",     
                    element:<Contact/>

                },
                {
                    path:"/login",
                    element:<Login/>
                },
                {
                    path:"/dashboard",
                    element:<PrivateRouting>
                        <Dashboard/>
                     </PrivateRouting>
                },



            ]
        }
    ])
   return <RouterProvider router={routes}/>
}

export default RouterLayout

import React from 'react'
import {Route, createBrowserRouter,createRoutesFromElements,RouterProvider} from 'react-router-dom'
import HomePage from './pages/HomePage'
import MainLayout from './layout/MainLayout.jsx'
import JobPage from './pages/JobPage.jsx'
import SingleJobPage from './pages/SingleJobPage.jsx'
import PageNotFound from './pages/PageNotFound.jsx'
import AddJob from './pages/AddJob.jsx'
import EditJobPage from './pages/EditJobPage.jsx'





function App() {
  //add job
 const addJob = async(newJob)=>{
  const response = await fetch('/api/jobs',{
    method: 'POST',
    headers:{
      'Content-Type':'application/json'
    },
    body: JSON.stringify(newJob)
  });
  return;
 
 };

 //delete job 
 const deleteJob = async(id)=>{
   await fetch(`/api/jobs/${id}`,{
    method: 'DELETE'
  });
  
  return;
 };


  const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<MainLayout />}> 
  <Route index element={<HomePage />}/>
  <Route path='/jobs' element={<JobPage />}/>
  <Route path='/jobs/:id' element={<SingleJobPage deleteJob={deleteJob}/>}/>
  <Route path='/edit-job/:id' element={<EditJobPage />}/>
  <Route path='/add-job' element={<AddJob addJobSubmit={addJob} />}/>


  <Route path='*' element={<PageNotFound />}/>


    </Route>)
)

  return (
    <RouterProvider router={router} />
  )
}

export default App
import React from 'react'

const page = () => {
  return (
    <div>
       <div className="bg-blue-100 min-h-screen">
      <div className="bg-blue-500 text-white p-3 flex justify-between">
        <h1>Travel Site</h1>
        <div>
          <a href="#" className="mr-3">Home</a>
          <a href="#">Trips</a>
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center p-6">
        <div className="flex-1 p-4">
          <h2 className="text-2xl mb-3">Adventure Awaits</h2>
          <p>See beaches, mountains and cities all over the world. Pack your bag and go explore.</p>
        </div>
        <div className="flex-1 p-4">
          <img src="/shari.jpg" alt="Travel" className="rounded" />
        </div>
      </div>
    </div>
    </div>
  )
}

export default page

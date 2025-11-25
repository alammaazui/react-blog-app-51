import React from 'react'

export default function New() {

    let is_pending =false
    let data = false
    let error = true

    let b = true
    let a = b &&  5
    
  return (
    <>
        {is_pending && <div>Loading ...</div>}
        {data && <div>Data</div>}
        {error && <div>Error</div>}
    </>
  )
}

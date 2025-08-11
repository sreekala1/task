import React from 'react'

const customerComponent = (props) => {
  return (
    <div className="card bg-base-100 shadow-sm">
  <figure>
    <img
      src={props.product.customerImage} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{props.product.customerName}</h2>
    <p>{props.product.customerAddress}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Add </button>
    </div>
  </div>
</div>
  )
}

export default customerComponent

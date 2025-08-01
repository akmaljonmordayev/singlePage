import React from "react";
import { useParams } from "react-router-dom";
import { data } from "../../assets/data";
function ProductSingle() {
  const { id } = useParams();
  let data1 = data[id - 1];
  return (
    <>
      <div>
        <img src={data1.img[0]} alt="" />
        <h2>{data1.description}</h2>
        <p>{data1.yulduz}</p>
        <p>{data1.price}</p>
        <p>{data1.name}</p>
      </div>
    </>
  );
}

export default ProductSingle;

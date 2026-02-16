import React, { useEffect, useState } from "react";
import HomeLayouts from "../layouts/HomeLayouts";

export default function Testing() {
  const [items, setItems] = useState([
    { name: "Item 1", price: 2000 },
    { name: "Item 2", price: 1000 },
  ]);
  //   const [total, setTotal] = useState(0); // ini data turunan

  //   useEffect(() => {
  //     setTotal(items.reduce((sum, item) => sum + item.price, 0));
  //   }, [items]);

  const total = items.reduce((sum, item) => sum + item.price, 0);
  return (
    <>
      <HomeLayouts>
        <p>Tottal: Rp {total}</p>
      </HomeLayouts>
    </>
  );
}

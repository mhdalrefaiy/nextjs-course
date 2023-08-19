import { useEffect, useState } from "react";
import useSWR from "swr";

const LastSales = (props) => {
  const [sales, setSales] = useState(props.sales);
  //   const [isLoading, setIsLoading] = useState(false);
  const url =
    "https://project-time-2d828-default-rtdb.firebaseio.com/sales.json";
  const fetcher = (url) => fetch(url).then((res) => res.json());
  const { data, error } = useSWR(url, fetcher);

  useEffect(() => {
    if (data) {
      const transformedData = [];

      for (const key in data) {
        transformedData.push({
          id: key,
          username: data[key].username,
          volume: data[key].volume,
        });
      }
      setSales(transformedData);
    }
  }, [data]);

  //   useEffect(() => {
  //     setIsLoading(true);
  //     fetch("https://project-time-2d828-default-rtdb.firebaseio.com/sales.json")
  //       .then((response) => response.json())
  //       .then((data) => {
  //         const transformedData = [];

  //         for (const key in data) {
  //           transformedData.push({
  //             id: key,
  //             username: data[key].username,
  //             volume: data[key].volume,
  //           });
  //         }
  //         setSales(transformedData);
  //         setIsLoading(false);
  //       });
  //   }, []);

  if (error) {
    return <p>Failed to fetch</p>;
  }

  if (!data || !sales) {
    return <p>Loading...</p>;
  }

  //   if (!sales) {
  //     return <p>No Sales</p>;
  //   }

  return (
    <ul>
      {sales.map((sale) => (
        <li key={sale.id} style={{ color: "#FFFFFF" }}>
          {sale.username} - ${sale.volume}
        </li>
      ))}
    </ul>
  );
};

export async function getStaticProps() {
  const response = await fetch(
    "https://project-time-2d828-default-rtdb.firebaseio.com/sales.json"
  );

  const data = await response.json();
  const transformedData = [];

  for (const key in data) {
    transformedData.push({
      id: key,
      username: data[key].username,
      volume: data[key].volume,
    });
  }

  return {
    props: {
        sales: transformedData
    }
  }
}

export default LastSales;

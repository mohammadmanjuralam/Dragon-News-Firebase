import React, { use } from "react";
import { NavLink } from "react-router";
const categoriesPromise = fetch("/categories.json").then((res) => res.json());

const Categories = () => {
  const categories = use(categoriesPromise);
  return (
    <div>
      <h2 className="font-bold">All Categories({categories.length})</h2>
      <div className="grid grid-cols-1 text-accent mt-5">
        {categories.map((category) => (
          <NavLink
            key={category.id}
            className={"border-0 btn bg-base-100 hover:bg-base-200"}
            to={`category/${category.id}`}
          >
            {category.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;

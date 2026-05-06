
"use client";


import React, { useState } from "react";
import { Button } from "../ui/button";
const categories = [
    "All",
    "Music",
    "Gaming",
    "News",
    "Sports",
    "Education",
    "Comedy",
    "Film",
    "Tech",
    "Travel",
    "Fashion",
    "Food",
    "Health",
    "Science",
    
];
const CategoryTabs = () => {

    const [activeCategory, setActiveCategory] =useState("All");
    return (
           
        <div className="flex gap-4 py-3">
            {categories.map((category) => (
                <Button
                    key={category}
                    variant={activeCategory === category ? "default" : "outline"}
                    className="whitespace-nowrap"
                    onClick={() => setActiveCategory(category)}
                >
                    {category}
                </Button>
        
            ))}
    
        </div>
    );
};


export default CategoryTabs;














"use client";
import React from "react";


export function LiveCard({ title, viewers, thumbnail }: { title: string; viewers: number; thumbnail: string }) {
return (
<div className="border rounded-xl p-3 bg-white shadow hover:shadow-md transition cursor-pointer">
<img src={thumbnail} alt={title} className="w-full h-40 object-cover rounded-lg" />
<div className="mt-3 flex justify-between items-center">
<h3 className="font-semibold text-gray-800">{title}</h3>
<span className="text-sm text-red-500">🔴 {viewers}</span>
</div>
</div>
);
}
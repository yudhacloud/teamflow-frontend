import { AppShell } from "@/components/app-shell";

const categories = [
  { name:"Design", count:"8 tasks", color:"#8b63c8" },
  { name:"Development", count:"12 tasks", color:"#5577d8" },
  { name:"Content", count:"5 tasks", color:"#19a77a" },
  { name:"Marketing", count:"4 tasks", color:"#df8a42" },
];

export default function CategoriesPage() {
  return (
    <AppShell title="Categories">
      <div className="page-heading">
        <div><h1>Categories</h1><p>Browse categories used across your tasks.</p></div>
      </div>
      <div className="category-grid">
        {categories.map((category) => (
          <article className="category-card" key={category.name}>
            <div className="category-dot" style={{background:category.color}}/>
            <strong>{category.name}</strong>
            <span>{category.count}</span>
          </article>
        ))}
      </div>
    </AppShell>
  );
}

import { useSearchParams } from "react-router-dom";

import { pizzas } from "../data/pizzas.js";
import PizzaCard from "../components/PizzaCard.jsx";

const filters = ["all", "vegetarian", "spicy"];

export default function Pizzas() {
    const [searchParams, setSearchParams] = useSearchParams();
    const filter = searchParams.get("filter") ?? "all";
    const visible = filter === "all" ? pizzas : pizzas.filter((p) => p.tags.includes(filter));

    return (
        <>
            <h1>Pick your pizza</h1>
            <div className="filters">
                {filters.map((f) => (
                    <button
                        key={f}
                        className={`chip ${f === filter ? "active" : ""}`}
                        onClick={() => setSearchParams(f === "all" ? {} : { filter: f })}
                    >
                        {f}
                    </button>
                ))}
            </div>
            <div className="grid">
                {visible.map((p) => (
                    <PizzaCard key={p.id} pizza={p} />
                ))}
            </div>
        </>
    );
}

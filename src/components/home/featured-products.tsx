import { Card } from "../ui/card";

export default function FeaturedProducts() {
  return (
    <section className="my-12 flex flex-col items-center gap-4">
        <h2 className="text-[42px] text-dark-indigo font-bold">Featured Products</h2>
        <Card>
            <h2 className="text-2xl font-bold p-4">Featured Products</h2>
        </Card>
    </section>
  )
}
import Container from "../Container";
import { ProductsGridItem } from "../ProductsGrid";

export default function ShopGrid() {
  return (
    <section className={`pb-16.5`}>
      <Container className="grid grid-cols-4 gap-7.5">
        {/* Row 1 */}
        <ProductsGridItem label="Juicy Orange Pack" />
        <ProductsGridItem label="syzygium malacce" />
        <ProductsGridItem label="Dried Fruit Mix" />
        <ProductsGridItem label="Brown Apples" />
        {/* Row 2 */}
        <ProductsGridItem label="Dried Fruit Mix" />
        <ProductsGridItem label="Tomato Fruits" />
        <ProductsGridItem label="Dragon Fruits" />
        <ProductsGridItem label="Yellow papyaa" />
        {/* Row 3 */}
        <ProductsGridItem label="Green Vegetables" />
        <ProductsGridItem label="Kamranga Moric" />
        <ProductsGridItem label="Dragon Fruits" />
        <ProductsGridItem label="Fresh Orange" />
      </Container>
    </section>
  );
}

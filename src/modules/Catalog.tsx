import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Title, Container } from "@mantine/core";
import { fetchProducts } from "../store/slices/productsSlice";
import { ProductGrid } from "../components/ProductGrid";
import { type AppDispatch, type RootState } from "../store/store";

export const Catalog = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items: products, loading } = useSelector(
    (state: RootState) => state.products,
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <Container size="xl" py="lg" style={{ backgroundColor: "#f4f6fa" }}>
      <Title order={2} mb="md">
        Catalog
      </Title>
      <ProductGrid products={products} isLoading={loading} />
    </Container>
  );
};

import { MarketplacePage } from './modules/marketplace/MarketplacePage';
import { PRODUCTS } from './modules/marketplace/data/products';
import ChatBot from "./modules/ChatBot";

export default function App() {
  return (
    <>
      <MarketplacePage />
      <ChatBot products={PRODUCTS} />
    </>
  );
}
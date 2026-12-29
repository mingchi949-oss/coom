import React, { useState } from 'react';
import { MarketplacePage } from './modules/marketplace/MarketplacePage';
import { PRODUCTS } from './modules/marketplace/data/products';
import ChatBot from './modules/ChatBot';
import ContactPage from './modules/contact/ContactPage';

export default function App() {
  const [page, setPage] = useState('marketplace');

  return (
    <>
      {page === 'contact' ? (
        <ContactPage onBackToShop={() => setPage('marketplace')} />
      ) : (
        <MarketplacePage onOpenContact={() => setPage('contact')} />
      )}
      <ChatBot products={PRODUCTS} />
    </>
  );
}

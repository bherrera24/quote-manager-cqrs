import { useState } from "react";
import type { Quote } from "./types/Quote";
import { QuoteCard } from "./components/QuoteCard";

function App(){
  const [quotes, setQuotes]=useState<Quote[]>([
    {id: 'Q-1',
      customerId: 'cust-123',
      premium: 1500,
      status: 'draft',
      createdAt: new Date(),
    },
      {
      id: 'Q-2',
      customerId: 'cust-456',
      premium: 2500,
      status: 'submitted',
      createdAt: new Date(),
    },
    {
      id: 'Q-3',
      customerId: 'cust-789',
      premium: 3000,
      status: 'approved',
      createdAt: new Date(),
    },
  ]);

  const handleSubmit=(quoteId:string)=>{
    setQuotes(quotes.map((q)=> q.id===quoteId?{...q, status:'submitted'}:q));
  };
  const handleApprove=(quoteId:string)=>{
    setQuotes(quotes.map((q)=>q.id===quoteId? {...q, status:'approved'}:q));
  };

  return(
    <div>
      <h1>Quote Manager</h1>
      <p>Total quotes:{quotes.length}</p>
      <div>{quotes.map((quote)=>(
        <QuoteCard
         key={quote.id}
         quote={quote}
         onSubmit={handleSubmit}
         onApprove={handleApprove}
        />
      ))}</div>
    </div>
  );
}
export default App;
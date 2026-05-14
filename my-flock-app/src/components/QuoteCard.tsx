import type { Quote } from "../types/Quote";

export type QuoteCardProps={
    quote:Quote;
    onSubmit:(id: string)=>void;
    onApprove:(id: string)=>void;
};

export const QuoteCard: React.FC<QuoteCardProps>=({
    quote,
    onSubmit,
    onApprove,
})=>{
    return (
    <div>
        <h3>{quote.id}</h3>
        <p>
            <strong>Customer:</strong>{quote.customerId}
        </p>
        <p>
            <strong>Premium:</strong>£{quote.premium}
        </p>
        <p>
            <strong>Status:</strong>{' '}
            <span>{quote.status}</span>
        </p>
        <div>
            {quote.status==='draft' && (
                <button onClick={()=>onSubmit(quote.id)}>Submit</button>
            )}
            {quote.status==='submitted' && (
                <button onClick={()=>onApprove(quote.id)}>Approve</button>
            )}
        </div>
    </div>
    )
};
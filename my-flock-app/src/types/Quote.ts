export type Quote={
    id: string;
    customerId:string;
    premium: number;
    status:'draft'|'submitted'|'approved'|'rejected';
    createdAt: Date;
}

export type Command=
|{
    type:"CREATE_QUOTE";
    payload:{
        customerId:string;
        premium:number;
    }
 }
 |{
    type: 'SUBMIT_QUOTE';
    payload: {
    quoteId: string;
   }
}
|{
    type:'APPROVE_QUOTE';
    payload:{
        quoteId:string;
    }
}
|{
    type:'REJECT_QUOTE';
    payload:{
        quoteId:string;
        reason:string;
    }
}

export function isApprovalCommand(cmd:Command):cmd is Command & {type:'APPROVE_QUOTE' | 'REJECT_QUOTE'}{
    return cmd.type==='APPROVE_QUOTE' || cmd.type==='REJECT_QUOTE';
}

export function handleCommand(cmd:Command):void{
      switch (cmd.type) {
    case 'CREATE_QUOTE':
      // ❓ TODO: Accede a cmd.payload.customerId y cmd.payload.premium
      // El type de TypeScript debería ayudarte (autocompletar)
      const {customerId, premium}= cmd.payload;
      console.log('Creating quote for:', customerId);
      console.log('Premium:', premium);
      break;

    case 'SUBMIT_QUOTE':{
      // ❓ TODO: Accede a cmd.payload.quoteId
      const {quoteId}= cmd.payload;
      console.log('Submitting quote:', quoteId);
      break;
      }
    case 'APPROVE_QUOTE':{
      // ✅ Este ya está completo - observa el pattern
      console.log('Approving quote:', cmd.payload.quoteId);
      break;
    }
    case 'REJECT_QUOTE':{
      // ❓ TODO: Accede a cmd.payload.quoteId y cmd.payload.reason
      const {quoteId, reason}=cmd.payload;
      console.log('Rejecting quote:', quoteId);
      console.log('Reason:', reason);
      break;
    }
    // TypeScript fuerza que hagas casos para TODOS los command types
    // Si olvidas uno, TypeScript te lo marca como error
  }
}
export function processQuote(quote: Quote | null): string {
  if (quote === null) {
    return 'No quote';
  }

  switch (quote.status) {
    case 'draft':
      return `Draft: £${quote.premium}`;
    case 'approved':
      return `Approved: £${quote.premium}`;
    default:
      return `Status: ${quote.status}`;
  }
}    
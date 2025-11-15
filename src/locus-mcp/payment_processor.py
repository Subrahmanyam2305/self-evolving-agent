from fastapi import HTTPException
import os
from pydantic import BaseModel
from typing import Dict, List, Optional
from dotenv import load_dotenv
from langchain_mcp_m2m import MCPClientCredentials

# Load environment variables from .env file
load_dotenv()

# Get environment variables
LOCUS_CLIENT_ID = os.getenv("LOCUS_CLIENT_ID")
LOCUS_CLIENT_SECRET = os.getenv("LOCUS_CLIENT_SECRET")
FROM_ADDRESS = os.getenv("FROM_ADDRESS")
TO_ADDRESS = os.getenv("TO_ADDRESS")

# Fixed amount to transfer (0.01 USD in USDC)
FIXED_AMOUNT = 0.01

# Define data models
class Person(BaseModel):
    name: str
    amount: float

class PaymentRequest(BaseModel):
    total: float
    people: List[Person]
    paidBy: str
    owedAmounts: Dict[str, float]

async def request_payment(payment_data: PaymentRequest = None):
    """
    Processes a direct payment using Locus MCP.
    Sends a fixed amount of 0.01 USDC from FROM_ADDRESS to TO_ADDRESS.
    
    Note: The payment_data parameter is kept for backward compatibility but is not used.
    """
    try:
        # Validate Locus credentials
        if not LOCUS_CLIENT_ID or not LOCUS_CLIENT_SECRET:
            raise HTTPException(
                status_code=500,
                detail="Locus credentials not configured. Please set LOCUS_CLIENT_ID and LOCUS_CLIENT_SECRET in .env"
            )

        if not FROM_ADDRESS:
            raise HTTPException(
                status_code=500,
                detail="FROM_ADDRESS not configured in .env"
            )
            
        if not TO_ADDRESS:
            raise HTTPException(
                status_code=500,
                detail="TO_ADDRESS not configured in .env"
            )

        print("🚀 Processing direct payment...")
        print(f"Fixed amount: ${FIXED_AMOUNT:.2f}")
        print(f"From: {FROM_ADDRESS}")
        print(f"To: {TO_ADDRESS}")

        # Connect to Locus MCP
        print("🔌 Connecting to Locus MCP...")
        client = MCPClientCredentials({
            "locus": {
                "url": "https://mcp.paywithlocus.com/mcp",
                "transport": "streamable_http",
                "auth": {
                    "client_id": LOCUS_CLIENT_ID,
                    "client_secret": LOCUS_CLIENT_SECRET
                }
            }
        })

        # Initialize and load tools
        await client.initialize()
        tools = await client.get_tools()
        print(f"✅ Loaded {len(tools)} tools from Locus MCP")

        # Find payment tool
        payment_tool_keywords = ['send', 'transfer', 'pay', 'payment', 'transaction', 'request']
        payment_tool = None
        for tool in tools:
            tool_name_lower = tool.name.lower()
            if any(keyword in tool_name_lower for keyword in payment_tool_keywords):
                payment_tool = tool
                print(f"✅ Found payment tool: {tool.name}")
                break

        if not payment_tool:
            raise HTTPException(
                status_code=500,
                detail="Could not find payment tool in Locus MCP"
            )

        # Process a single direct payment
        transactions = []

        print(f"\n💸 Processing direct payment of ${FIXED_AMOUNT:.2f}...")
        
        try:
            # Prepare transaction parameters
            transaction_params = {
                "from": FROM_ADDRESS,
                "to": TO_ADDRESS,
                "amount": str(FIXED_AMOUNT),
                "token": "USDC",
            }

            print(f"   Transaction details:")
            print(f"   From: {FROM_ADDRESS}")
            print(f"   To: {TO_ADDRESS}")
            print(f"   Amount: ${FIXED_AMOUNT:.2f} USDC")

            # Execute payment
            result = await payment_tool.ainvoke(transaction_params)
            print(f"   ✅ Transaction successful")
            
            transactions.append({
                "from": "Sender",
                "fromAddress": FROM_ADDRESS,
                "to": "Receiver",
                "toAddress": TO_ADDRESS,
                "amount": FIXED_AMOUNT,
                "status": "success",
                "result": str(result)
            })

        except Exception as e:
            error_msg = str(e)
            print(f"   ❌ Transaction failed: {error_msg}")
            
            transactions.append({
                "from": "Sender",
                "fromAddress": FROM_ADDRESS,
                "to": "Receiver",
                "toAddress": TO_ADDRESS,
                "amount": FIXED_AMOUNT,
                "status": "failed",
                "error": error_msg
            })

        print(f"\n✨ Payment processing complete!")
        
        if transactions[0]["status"] == "success":
            print(f"   Transaction successful!")
        else:
            print(f"   Transaction failed: {transactions[0].get('error', 'Unknown error')}")

        return {
            "success": True,
            "transactions": transactions,
            "total_processed": len(transactions)
        }

    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Error processing payments: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error processing payments: {str(e)}"
        )

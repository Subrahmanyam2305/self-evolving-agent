import asyncio
from payment_processor import request_payment
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

async def test_payment():
    """
    Test the direct payment processor
    """
    print("======= DIRECT PAYMENT TEST =======")
    print("Testing fixed amount transfer of $0.01 USDC")
    
    print("\nEnvironment check:")
    print(f"LOCUS_CLIENT_ID set: {'Yes' if os.getenv('LOCUS_CLIENT_ID') else 'No'}")
    print(f"LOCUS_CLIENT_SECRET set: {'Yes' if os.getenv('LOCUS_CLIENT_SECRET') else 'No'}")
    print(f"FROM_ADDRESS set: {'Yes' if os.getenv('FROM_ADDRESS') else 'No'}")
    print(f"TO_ADDRESS set: {'Yes' if os.getenv('TO_ADDRESS') else 'No'}")
    
    if not os.getenv('FROM_ADDRESS') or not os.getenv('TO_ADDRESS'):
        print("\n❌ Missing required environment variables!")
        print("Please make sure FROM_ADDRESS and TO_ADDRESS are set in your .env file.")
        return
    
    try:
        # Process the direct payment
        result = await request_payment()
        
        print("\n======= RESULT =======")
        print(f"Success: {result['success']}")
        print(f"Total processed: {result['total_processed']}")
        print("\nTransaction:")
        
        tx = result["transactions"][0]
        print(f"  {tx['fromAddress']} → {tx['toAddress']}: ${tx['amount']:.2f} - {tx['status']}")
        
        if tx['status'] == 'success':
            print("\n✅ Payment successful!")
        else:
            print(f"\n❌ Payment failed: {tx.get('error', 'Unknown error')}")
    
    except Exception as e:
        print(f"\n❌ Test failed: {str(e)}")

if __name__ == "__main__":
    # Run the test
    asyncio.run(test_payment())

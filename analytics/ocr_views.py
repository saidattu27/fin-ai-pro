from rest_framework import views, response, status
import time
import random

class OCRReceiptView(views.APIView):
    def post(self, request):
        # In a real app, we would use Tesseract or a Cloud OCR API here
        # For this demo, we simulate a 2-second "neural scan" of the receipt
        time.sleep(2)
        
        # Simulated "Extracted" Data
        vendors = ["Apple Store", "Amazon Web Services", "Starbucks", "WeWork", "Uber for Business"]
        amounts = [1299.00, 450.25, 12.50, 2500.00, 45.10]
        
        idx = random.randint(0, len(vendors)-1)
        
        data = {
            "customer_name": vendors[idx],
            "amount": amounts[idx],
            "date": "2024-02-14",
            "status": "pending",
            "confidence": 0.98
        }
        
        return response.Response(data, status=status.HTTP_200_OK)

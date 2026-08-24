#!/usr/bin/env python3
"""
Backend API Testing for Nivoram
Tests all API endpoints with success cases, validation, and MongoDB verification
"""

import requests
import os
import time
from pymongo import MongoClient

# Configuration
BASE_URL = os.getenv('NEXT_PUBLIC_BASE_URL', 'https://silver-moments-3.preview.emergentagent.com')
API_BASE = f"{BASE_URL}/api"
MONGO_URL = os.getenv('MONGO_URL', 'mongodb://localhost:27017')
DB_NAME = os.getenv('DB_NAME', 'your_database_name')

# MongoDB connection
mongo_client = MongoClient(MONGO_URL)
db = mongo_client[DB_NAME]

print(f"🔧 Configuration:")
print(f"   API Base URL: {API_BASE}")
print(f"   MongoDB URL: {MONGO_URL}")
print(f"   Database: {DB_NAME}")
print()

def test_api_health():
    """Test 1: GET /api/ - Health check endpoint"""
    print("=" * 80)
    print("TEST 1: API Health Endpoint (GET /api/)")
    print("=" * 80)
    
    try:
        # Allow generous timeout for cold start
        response = requests.get(f"{API_BASE}/", timeout=30)
        print(f"✓ Status Code: {response.status_code}")
        print(f"✓ Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get('ok') == True and data.get('service') == 'Nivoram API':
                print("✅ TEST PASSED: Health endpoint working correctly")
                return True
            else:
                print(f"❌ TEST FAILED: Unexpected response structure: {data}")
                return False
        else:
            print(f"❌ TEST FAILED: Expected 200, got {response.status_code}")
            return False
            
    except requests.exceptions.Timeout:
        print("⚠️  First request timed out (cold start). Retrying...")
        try:
            response = requests.get(f"{API_BASE}/", timeout=30)
            print(f"✓ Status Code: {response.status_code}")
            print(f"✓ Response: {response.json()}")
            
            if response.status_code == 200:
                data = response.json()
                if data.get('ok') == True and data.get('service') == 'Nivoram API':
                    print("✅ TEST PASSED: Health endpoint working correctly (after retry)")
                    return True
            print(f"❌ TEST FAILED after retry")
            return False
        except Exception as e:
            print(f"❌ TEST FAILED: Retry also failed - {str(e)}")
            return False
    except Exception as e:
        print(f"❌ TEST FAILED: {str(e)}")
        return False


def test_newsletter_valid():
    """Test 2a: POST /api/newsletter - Valid email"""
    print("\n" + "=" * 80)
    print("TEST 2a: Newsletter Subscribe - Valid Email")
    print("=" * 80)
    
    try:
        # Clean up test data first
        test_email = "asha.patel@example.com"
        db.newsletter.delete_many({"email": test_email})
        
        payload = {"email": test_email}
        response = requests.post(f"{API_BASE}/newsletter", json=payload, timeout=30)
        print(f"✓ Status Code: {response.status_code}")
        print(f"✓ Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get('ok') == True and 'id' in data:
                # Verify in MongoDB
                doc = db.newsletter.find_one({"email": test_email})
                if doc:
                    print(f"✓ MongoDB Verification: Document found with email={test_email}")
                    print(f"  Document: {doc}")
                    print("✅ TEST PASSED: Newsletter subscription working correctly")
                    return True
                else:
                    print(f"❌ TEST FAILED: Document not found in MongoDB")
                    return False
            else:
                print(f"❌ TEST FAILED: Unexpected response structure: {data}")
                return False
        else:
            print(f"❌ TEST FAILED: Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ TEST FAILED: {str(e)}")
        return False


def test_newsletter_idempotency():
    """Test 2b: POST /api/newsletter - Idempotency (duplicate email)"""
    print("\n" + "=" * 80)
    print("TEST 2b: Newsletter Subscribe - Idempotency Check")
    print("=" * 80)
    
    try:
        test_email = "rohan.sharma@example.com"
        db.newsletter.delete_many({"email": test_email})
        
        # First subscription
        payload = {"email": test_email}
        response1 = requests.post(f"{API_BASE}/newsletter", json=payload, timeout=30)
        print(f"✓ First POST - Status: {response1.status_code}")
        
        # Second subscription (duplicate)
        response2 = requests.post(f"{API_BASE}/newsletter", json=payload, timeout=30)
        print(f"✓ Second POST - Status: {response2.status_code}")
        
        # Check MongoDB - should only have ONE document
        count = db.newsletter.count_documents({"email": test_email})
        print(f"✓ MongoDB Count for {test_email}: {count}")
        
        if count == 1:
            print("✅ TEST PASSED: Idempotency working - no duplicate created")
            return True
        else:
            print(f"❌ TEST FAILED: Expected 1 document, found {count}")
            return False
            
    except Exception as e:
        print(f"❌ TEST FAILED: {str(e)}")
        return False


def test_newsletter_invalid():
    """Test 2c: POST /api/newsletter - Invalid email"""
    print("\n" + "=" * 80)
    print("TEST 2c: Newsletter Subscribe - Invalid Email Validation")
    print("=" * 80)
    
    try:
        # Test 1: Invalid email format
        payload1 = {"email": "not-an-email"}
        response1 = requests.post(f"{API_BASE}/newsletter", json=payload1, timeout=30)
        print(f"✓ Invalid format - Status: {response1.status_code}, Response: {response1.json()}")
        
        # Test 2: Empty payload
        payload2 = {}
        response2 = requests.post(f"{API_BASE}/newsletter", json=payload2, timeout=30)
        print(f"✓ Empty payload - Status: {response2.status_code}, Response: {response2.json()}")
        
        if response1.status_code == 400 and response2.status_code == 400:
            print("✅ TEST PASSED: Invalid email validation working correctly")
            return True
        else:
            print(f"❌ TEST FAILED: Expected 400 for both, got {response1.status_code} and {response2.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ TEST FAILED: {str(e)}")
        return False


def test_contact_valid():
    """Test 3a: POST /api/contact - Valid contact form"""
    print("\n" + "=" * 80)
    print("TEST 3a: Contact Form - Valid Submission")
    print("=" * 80)
    
    try:
        payload = {
            "name": "Asha Patel",
            "email": "asha.patel@example.com",
            "phone": "7760511222",
            "message": "I'm interested in the Ganesha idol collection for a wedding gift."
        }
        response = requests.post(f"{API_BASE}/contact", json=payload, timeout=30)
        print(f"✓ Status Code: {response.status_code}")
        print(f"✓ Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get('ok') == True and 'id' in data:
                # Verify in MongoDB
                doc = db.contact_messages.find_one({"name": "Asha Patel"})
                if doc:
                    print(f"✓ MongoDB Verification: Document found")
                    print(f"  Name: {doc.get('name')}, Email: {doc.get('email')}, Phone: {doc.get('phone')}")
                    print("✅ TEST PASSED: Contact form working correctly")
                    # Clean up
                    db.contact_messages.delete_one({"_id": doc["_id"]})
                    return True
                else:
                    print(f"❌ TEST FAILED: Document not found in MongoDB")
                    return False
            else:
                print(f"❌ TEST FAILED: Unexpected response structure: {data}")
                return False
        else:
            print(f"❌ TEST FAILED: Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ TEST FAILED: {str(e)}")
        return False


def test_contact_invalid():
    """Test 3b: POST /api/contact - Invalid submissions"""
    print("\n" + "=" * 80)
    print("TEST 3b: Contact Form - Validation (missing required fields)")
    print("=" * 80)
    
    try:
        # Test 1: Missing name
        payload1 = {"email": "test@example.com", "message": "Hello"}
        response1 = requests.post(f"{API_BASE}/contact", json=payload1, timeout=30)
        print(f"✓ Missing name - Status: {response1.status_code}, Response: {response1.json()}")
        
        # Test 2: Missing message
        payload2 = {"name": "Test User", "email": "test@example.com"}
        response2 = requests.post(f"{API_BASE}/contact", json=payload2, timeout=30)
        print(f"✓ Missing message - Status: {response2.status_code}, Response: {response2.json()}")
        
        if response1.status_code == 400 and response2.status_code == 400:
            print("✅ TEST PASSED: Contact form validation working correctly")
            return True
        else:
            print(f"❌ TEST FAILED: Expected 400 for both, got {response1.status_code} and {response2.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ TEST FAILED: {str(e)}")
        return False


def test_orders_valid():
    """Test 4a: POST /api/orders - Valid order"""
    print("\n" + "=" * 80)
    print("TEST 4a: Order Intent Capture - Valid Order")
    print("=" * 80)
    
    try:
        payload = {
            "items": [
                {
                    "slug": "ganesha-idol-blessing",
                    "name": "Blessing Ganesha Idol",
                    "priceINR": 4500,
                    "qty": 1
                }
            ],
            "customer": {
                "firstName": "Asha",
                "lastName": "Patel",
                "email": "asha.patel@example.com",
                "phone": "7760511222",
                "address": "123 MG Road, Bangalore",
                "region": "India"
            },
            "currency": "INR",
            "totalINR": 4500
        }
        response = requests.post(f"{API_BASE}/orders", json=payload, timeout=30)
        print(f"✓ Status Code: {response.status_code}")
        print(f"✓ Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get('ok') == True and 'orderId' in data:
                order_id = data['orderId']
                # Verify in MongoDB
                doc = db.orders.find_one({"id": order_id})
                if doc:
                    print(f"✓ MongoDB Verification: Order found with id={order_id}")
                    print(f"  Status: {doc.get('status')}, Total: {doc.get('totalINR')}, Currency: {doc.get('currency')}")
                    if doc.get('status') == 'pending':
                        print("✅ TEST PASSED: Order capture working correctly with status='pending'")
                        # Clean up
                        db.orders.delete_one({"_id": doc["_id"]})
                        return True
                    else:
                        print(f"❌ TEST FAILED: Expected status='pending', got '{doc.get('status')}'")
                        return False
                else:
                    print(f"❌ TEST FAILED: Order not found in MongoDB")
                    return False
            else:
                print(f"❌ TEST FAILED: Unexpected response structure: {data}")
                return False
        else:
            print(f"❌ TEST FAILED: Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ TEST FAILED: {str(e)}")
        return False


def test_orders_invalid():
    """Test 4b: POST /api/orders - Invalid order (empty items)"""
    print("\n" + "=" * 80)
    print("TEST 4b: Order Intent Capture - Validation (empty cart)")
    print("=" * 80)
    
    try:
        payload = {"items": []}
        response = requests.post(f"{API_BASE}/orders", json=payload, timeout=30)
        print(f"✓ Status Code: {response.status_code}")
        print(f"✓ Response: {response.json()}")
        
        if response.status_code == 400:
            print("✅ TEST PASSED: Empty cart validation working correctly")
            return True
        else:
            print(f"❌ TEST FAILED: Expected 400, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ TEST FAILED: {str(e)}")
        return False


def main():
    """Run all backend tests"""
    print("\n" + "🚀" * 40)
    print("NIVORAM BACKEND API TEST SUITE")
    print("🚀" * 40 + "\n")
    
    results = {}
    
    # Run all tests
    results['health'] = test_api_health()
    time.sleep(1)
    
    results['newsletter_valid'] = test_newsletter_valid()
    time.sleep(1)
    
    results['newsletter_idempotency'] = test_newsletter_idempotency()
    time.sleep(1)
    
    results['newsletter_invalid'] = test_newsletter_invalid()
    time.sleep(1)
    
    results['contact_valid'] = test_contact_valid()
    time.sleep(1)
    
    results['contact_invalid'] = test_contact_invalid()
    time.sleep(1)
    
    results['orders_valid'] = test_orders_valid()
    time.sleep(1)
    
    results['orders_invalid'] = test_orders_invalid()
    
    # Summary
    print("\n" + "=" * 80)
    print("TEST SUMMARY")
    print("=" * 80)
    
    passed = sum(1 for v in results.values() if v)
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{status}: {test_name}")
    
    print(f"\nTotal: {passed}/{total} tests passed")
    
    if passed == total:
        print("\n🎉 ALL TESTS PASSED! Backend API is working correctly.")
        return 0
    else:
        print(f"\n⚠️  {total - passed} test(s) failed. Please review the failures above.")
        return 1


if __name__ == "__main__":
    exit(main())

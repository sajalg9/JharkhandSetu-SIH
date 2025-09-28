# 🧪 Frontend Verification Testing Guide

## Prerequisites
- Backend server running on `http://localhost:3000`
- Frontend server running on `http://localhost:8081`
- Valid guide account (email: testguide@example.com, password: password123)

## Testing Steps

### 1. Login as Guide
- Navigate to: `http://localhost:8081`
- Login with: testguide@example.com / password123
- Verify you're redirected to guide dashboard

### 2. Access Verification
- In guide dashboard, click "Guide Verification" or navigate to `/guide-dashboard/verification`
- Should see "Start Your Verification Process" card

### 3. Test Verification Flow

#### Step 1: Start Verification
- Click "Start Verification" button
- Should see progress bar and step indicators
- Verify no console errors

#### Step 2: Aadhaar Upload
- Fill in Aadhaar number (12 digits)
- Upload front and back images
- Check OCR processing simulation
- Verify progress updates

#### Step 3: PAN Upload  
- Enter PAN number (format: ABCDE1234F)
- Upload PAN card image
- Verify validation messages

#### Step 4: Identity Photos
- Upload profile photo
- Upload selfie with ID
- Test face matching simulation
- Check progress indicators

#### Step 5: Emergency Contact
- Fill contact information
- Test OTP verification simulation
- Verify form validation

#### Step 6: Review & Submit
- Review all uploaded information
- Submit for admin review
- Check status updates

## Expected Behaviors

### ✅ Success Indicators:
- No console errors
- Smooth navigation between steps
- Progress bar updates correctly
- API calls successful (check Network tab)
- Status updates in real-time
- Form validations working
- File uploads processed

### ❌ Issues to Watch For:
- Console errors (check F12 Developer Tools)
- API call failures (Network tab shows 4xx/5xx errors)
- UI components not loading
- Navigation between steps broken
- Progress not updating
- File upload errors

## Browser Console Commands for Testing

Open F12 Developer Tools and run:

```javascript
// Check authentication token
console.log('Token:', localStorage.getItem('token'));

// Check current verification status
fetch('/api/verification/status', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
})
.then(r => r.json())
.then(console.log);

// Test Aadhaar upload
fetch('/api/verification/aadhaar', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    aadhaarNumber: '123456789012',
    documentType: 'front'
  })
})
.then(r => r.json())
.then(console.log);
```

## Troubleshooting

### If "Start Verification" doesn't work:
1. Check browser console for errors
2. Verify backend is running (http://localhost:3000)
3. Check Network tab for failed API calls
4. Ensure user is logged in (token in localStorage)

### If API calls fail:
1. Verify proxy configuration in vite.config.ts
2. Check CORS settings in backend
3. Verify authentication token is valid
4. Test backend endpoints directly

### If UI components don't load:
1. Check for missing Tailwind classes
2. Verify all imports are correct
3. Check for TypeScript compilation errors
4. Ensure all UI components exist in @/components/ui/

## Success Criteria
- ✅ All 5 verification steps load without errors
- ✅ API calls return successful responses
- ✅ Progress tracking works correctly
- ✅ File uploads are processed
- ✅ Navigation between steps is smooth
- ✅ Status updates reflect in UI
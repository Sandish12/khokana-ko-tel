# Order Workflow

## Customer journey
1. Customer discovers a product through the website or social media.
2. Customer opens WhatsApp and asks about a product.
3. Seller confirms product, quantity, current price and availability.
4. Seller confirms delivery address/area, delivery fee and expected delivery timing.
5. Seller sends the final order summary for customer confirmation.
6. Seller records the order in a private order tracker.
7. Seller fulfils the order and updates the status.
8. Seller confirms delivery and records payment status.

## Suggested order statuses
- New enquiry
- Awaiting customer confirmation
- Confirmed
- Preparing
- Dispatched
- Delivered
- Cancelled

## Order record fields
- Order ID
- Date/time
- Customer name
- Customer phone
- Delivery area/address (restrict access)
- Product and quantity
- Unit price
- Delivery fee
- Total
- Payment status
- Order status
- Notes

## Privacy
Keep customer records in a private, access-controlled system. Never commit customer names, phone numbers, addresses or order histories to this public-facing code repository.

## WhatsApp
The current website uses a prefilled WhatsApp enquiry link. This is not an automated order-management integration. Confirm each order manually until a secure integration is implemented.


## Website forms
The order and wholesale forms only prepare a WhatsApp message. The customer must press Send. Unit (litre or bottle) is the customer's request and must be confirmed.

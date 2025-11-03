import { RequestHandler } from "express";
import nodemailer from "nodemailer";
import { addOrder } from "../utils/data-manager";

interface OrderEmailRequest {
  customerName: string;
  customerEmail: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  paymentMethod: "in-person" | "online";
}

// Configure nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "adryinssnacks@gmail.com",
    // Use App Password for Gmail: https://myaccount.google.com/apppasswords
    pass: process.env.GMAIL_APP_PASSWORD || "",
  },
});

export const handleSendOrderEmail: RequestHandler = async (req, res) => {
  try {
    const { customerName, customerEmail, items, total, paymentMethod } =
      req.body as OrderEmailRequest;

    if (!customerName || !customerEmail || !items || total === undefined) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Generate order details HTML
    const itemsHTML = items
      .map(
        (item) =>
          `<tr>
            <td style="padding: 10px; border-bottom: 1px solid #ddd;">${item.name}</td>
            <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: center;">${item.quantity}</td>
            <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: right;">$${item.price.toFixed(2)}</td>
            <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
          </tr>`,
      )
      .join("");

    const paymentMethodText =
      paymentMethod === "in-person"
        ? "In Person (at school)"
        : "Online (Stripe)";

    // Email to customer
    const customerEmailHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #000; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
            .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 0 0 5px 5px; }
            .order-summary { margin-top: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th { background-color: #000; color: white; padding: 10px; text-align: left; }
            .total-row { font-weight: bold; font-size: 18px; background-color: #f0f0f0; }
            .footer { margin-top: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Order Confirmation</h1>
              <p>Adryin's Snacks</p>
            </div>
            <div class="content">
              <p>Hi ${customerName},</p>
              <p>Thank you for your order! Your order has been placed successfully.</p>
              
              <div class="order-summary">
                <h2>Order Details</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Qty</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${itemsHTML}
                  </tbody>
                </table>
              </div>

              <div style="margin-top: 20px; padding: 15px; background-color: #fff; border-left: 4px solid #000;">
                <p><strong>Payment Method:</strong> ${paymentMethodText}</p>
                <p><strong>Total Amount:</strong> $${total.toFixed(2)}</p>
              </div>

              <div class="footer">
                <p>If you have any questions, please contact Adryin's Snacks.</p>
                <p>Thank you for your business!</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send confirmation email to customer
    await transporter.sendMail({
      from: "adryinssnacks@gmail.com",
      to: customerEmail,
      subject: "Order Placed",
      html: customerEmailHTML,
    });

    // Send staff notification email
    const staffEmails = [
      "nicholasrobbins@mydasa.org",
      "adryinrodriguez@mydasa.org",
      "asherprice@mydasa.org",
    ];

    const staffEmailHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #000; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
            .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 0 0 5px 5px; }
            .order-summary { margin-top: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th { background-color: #000; color: white; padding: 10px; text-align: left; }
            .total-row { font-weight: bold; font-size: 18px; background-color: #f0f0f0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Order Received</h1>
              <p>Adryin's Snacks</p>
            </div>
            <div class="content">
              <p><strong>Customer Name:</strong> ${customerName}</p>
              <p><strong>Customer Email:</strong> ${customerEmail}</p>
              <p><strong>Payment Method:</strong> ${paymentMethodText}</p>
              
              <div class="order-summary">
                <h2>Order Details</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Qty</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${itemsHTML}
                  </tbody>
                </table>
              </div>

              <div style="margin-top: 20px; padding: 15px; background-color: #fff; border-left: 4px solid #000;">
                <p><strong>Total Amount:</strong> $${total.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send to all staff members
    await Promise.all(
      staffEmails.map((email) =>
        transporter.sendMail({
          from: "adryinssnacks@gmail.com",
          to: email,
          subject: "Order Placed",
          html: staffEmailHTML,
        }),
      ),
    );

    // Save order to file
    addOrder({
      id: Date.now().toString(),
      customerName,
      customerEmail,
      items,
      total,
      paymentMethod,
      timestamp: new Date().toISOString(),
    });

    res.json({ success: true, message: "Order emails sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send order emails" });
  }
};

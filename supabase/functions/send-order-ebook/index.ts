import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface OrderWebhook {
  email: string;
  name: string;
  order_number: string;
  total_price: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const webhookData: OrderWebhook = await req.json();
    
    console.log("Sending ebook for order:", webhookData.order_number);

    // Send email with ebook
    const emailResponse = await resend.emails.send({
      from: "StepWelly <noreply@stepwelly.com>",
      to: [webhookData.email],
      subject: `Your Free E-Book - Order #${webhookData.order_number}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">Thank You for Your Purchase! 🎁</h1>
          <p>Hi ${webhookData.name},</p>
          <p>Thank you for your order #${webhookData.order_number}!</p>
          <p>As promised, here's your <strong>FREE E-Book</strong> on foot care and comfort.</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #333; margin-top: 0;">📚 Your Free E-Book: "Ultimate Foot Comfort Guide"</h2>
            <p>This comprehensive guide includes:</p>
            <ul>
              <li>Proper footwear selection tips</li>
              <li>Foot care routines for optimal comfort</li>
              <li>Exercises to strengthen your feet</li>
              <li>Common foot problems and solutions</li>
            </ul>
            <!-- Replace this link with your actual ebook link -->
            <a href="YOUR_EBOOK_LINK_HERE" style="display: inline-block; background-color: #4CAF50; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin-top: 10px;">Download Your E-Book</a>
          </div>
          
          <p>If you have any questions about your order or the e-book, please don't hesitate to contact us at contact@stepwelly.com</p>
          
          <p>Best regards,<br>The StepWelly Team</p>
          
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
          <p style="color: #666; font-size: 12px;">Order Total: ${webhookData.total_price}</p>
        </div>
      `,
    });

    console.log("E-book email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-order-ebook function:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to send ebook email" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
